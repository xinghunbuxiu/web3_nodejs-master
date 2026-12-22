#!/usr/bin/env python3
"""Regression tests for raster-to-point-cloud extraction.

These tests cover image measurement only. They do not perform ECC key or
secret-scalar inference.
"""
from __future__ import annotations

import importlib.util
import tempfile
import unittest
from pathlib import Path

from PIL import Image, ImageDraw

MODULE_PATH = Path(__file__).with_name("image-to-pointcloud.py")
SPEC = importlib.util.spec_from_file_location("image_to_pointcloud", MODULE_PATH)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(MODULE)


class ImagePointCloudTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp_dir.cleanup)
        self.root = Path(self.temp_dir.name)

    def save_line(self, name="line.png"):
        path = self.root / name
        image = Image.new("RGB", (10, 7), "white")
        ImageDraw.Draw(image).line((1, 3, 7, 3), fill="black", width=1)
        image.save(path)
        return path

    def test_pixel_representation_preserves_foreground_pixels_and_hash(self):
        path = self.save_line()
        result = MODULE.extract_points(path, threshold=128, representation="pixels")
        self.assertEqual(result["foregroundPixels"], 7)
        self.assertEqual(result["pointCount"], 7)
        self.assertEqual(len(result["sourceSha256"]), 64)
        self.assertEqual(result["points"][0]["x"], 1.0)
        self.assertEqual(result["points"][-1]["x"], 7.0)

    def test_centroids_reduce_dense_pixels_without_losing_bins(self):
        result = MODULE.extract_points(
            self.save_line(), threshold=128, representation="centroids",
            cell_size=3,
        )
        self.assertEqual(result["foregroundPixels"], 7)
        self.assertEqual(result["pointCount"], 3)
        self.assertEqual([p["pixels"] for p in result["points"]], [2, 3, 2])

    def test_skeleton_reports_line_topology(self):
        result = MODULE.extract_points(
            self.save_line(), threshold=128, representation="skeleton",
        )
        topology = result["skeletonTopology"]
        self.assertEqual(topology["components"], 1)
        self.assertEqual(topology["endpoints"], 2)
        self.assertEqual(topology["skeletonPixels"], 7)
        self.assertEqual(result["pointCount"], 7)

    def test_transparent_black_pixels_are_composited_on_white(self):
        path = self.root / "transparent.png"
        image = Image.new("RGBA", (3, 3), (0, 0, 0, 0))
        image.putpixel((1, 1), (0, 0, 0, 255))
        image.save(path)
        result = MODULE.extract_points(path, threshold=128, representation="pixels")
        self.assertEqual(result["foregroundPixels"], 1)
        self.assertEqual(result["points"][0]["x"], 1.0)
        self.assertEqual(result["points"][0]["y"], 1.0)

    def test_transparent_pixels_are_excluded_for_light_polarity(self):
        path = self.root / "transparent-light.png"
        image = Image.new("RGBA", (3, 3), (0, 0, 0, 0))
        image.putpixel((1, 1), (255, 255, 255, 255))
        image.save(path)
        result = MODULE.extract_points(
            path, threshold=250, polarity="light", representation="pixels",
        )
        self.assertEqual(result["foregroundPixels"], 1)
        self.assertEqual(result["pointCount"], 1)
        self.assertEqual(result["points"][0]["x"], 1.0)
        self.assertEqual(result["points"][0]["y"], 1.0)

    def test_skeleton_thinning_handles_strokes_touching_image_border(self):
        path = self.root / "border-stroke.png"
        image = Image.new("RGB", (9, 9), "white")
        ImageDraw.Draw(image).rectangle((0, 1, 2, 7), fill="black")
        image.save(path)
        result = MODULE.extract_points(
            path, threshold=128, representation="skeleton",
        )
        self.assertEqual(result["skeletonTopology"]["components"], 1)
        self.assertLessEqual(result["skeletonTopology"]["skeletonPixels"], 9)
        self.assertGreater(result["skeletonTopology"]["endpoints"], 0)

    def test_topology_detects_four_arms_of_crossing_structure(self):
        mask = [[False] * 9 for _ in range(9)]
        for y in range(1, 8):
            mask[y][4] = True
        for x in range(1, 8):
            mask[4][x] = True
        topology = MODULE.skeleton_topology(mask)
        self.assertEqual(topology["components"], 1)
        self.assertEqual(topology["endpoints"], 4)
        self.assertGreater(topology["junctions"], 0)

    def test_topology_counts_disconnected_stroke_components(self):
        mask = [[False] * 12 for _ in range(5)]
        for x in (1, 2, 3, 8, 9, 10):
            mask[2][x] = True
        topology = MODULE.skeleton_topology(mask)
        self.assertEqual(topology["components"], 2)
        self.assertEqual(topology["endpoints"], 4)
        self.assertEqual(topology["skeletonPixels"], 6)

    def test_endpoint_candidates_are_diagnostics_not_automatic_joins(self):
        mask = [[False] * 10 for _ in range(7)]
        for x in (1, 2, 3, 6, 7, 8):
            mask[3][x] = True
        result = MODULE.endpoint_connection_candidates(
            mask, max_gap_ratio=0.5, min_alignment=0.5,
        )
        self.assertGreaterEqual(result["candidateCount"], 1)
        self.assertIn("candidates", result)
        self.assertNotIn("joinedMask", result)


BENCHMARK_PATH = Path(__file__).with_name("image-pointcloud-benchmark.py")
BENCHMARK_SPEC = importlib.util.spec_from_file_location("image_pointcloud_benchmark", BENCHMARK_PATH)
BENCHMARK = importlib.util.module_from_spec(BENCHMARK_SPEC)
assert BENCHMARK_SPEC and BENCHMARK_SPEC.loader
BENCHMARK_SPEC.loader.exec_module(BENCHMARK)


class GeometricTruthBenchmarkTests(unittest.TestCase):
    def test_small_benchmark_reports_known_geometry_metrics(self):
        report = BENCHMARK.run_benchmark(
            sizes=(64,), widths=(1, 3), angles=(0, 45, 90),
        )
        self.assertEqual(report["summary"]["fixtureCount"], 6)
        self.assertEqual(len(report["fixtures"]), 6)
        self.assertEqual(report["summary"]["componentCountExactRate"], 1.0)
        self.assertIn("meanCenterlineErrorDiagonal",
                      report["fixtures"][0])
        self.assertIn("meanEndpointErrorDiagonal",
                      report["fixtures"][0])
        self.assertIn("symmetricMeanDistanceDiagonal",
                      report["fixtures"][0])
        self.assertIn("truthCoverageRateAt1_5px",
                      report["fixtures"][0])
        self.assertIn("crossingNumberJunctionPixels",
                      report["fixtures"][0])
        self.assertEqual(report["purpose"],
                         "known synthetic line geometry; not real-image validation")

    def test_symmetric_metric_detects_missing_half_of_segment(self):
        start, end = (0.0, 0.0), (20.0, 0.0)
        partial_skeleton = [(float(x), 0.0) for x in range(0, 11)]
        metrics = BENCHMARK.symmetric_geometry_metrics(
            partial_skeleton, start, end, diagonal=30.0,
        )
        self.assertEqual(metrics["meanSkeletonToTruthDiagonal"], 0.0)
        self.assertLess(metrics["truthCoverageRateAt1_5px"], 0.7)
        self.assertGreater(metrics["meanTruthToSkeletonDiagonal"], 0.08)

    def test_crossing_number_distinguishes_line_from_crossing(self):
        line = [[False] * 9 for _ in range(9)]
        for x in range(1, 8):
            line[4][x] = True
        cross = [row[:] for row in line]
        for y in range(1, 8):
            cross[y][4] = True
        self.assertEqual(BENCHMARK.crossing_number_junction_count(line), 0)
        self.assertGreater(BENCHMARK.crossing_number_junction_count(cross), 0)


    def test_eight_neighbor_degree_does_not_mislabel_60_degree_raster_lines(self):
        # A staircase-like 8-connected skeleton can contain many degree>=3
        # pixels without representing a real branch. Crossing number should
        # remain branch-free for these analytically single-segment fixtures.
        for stroke_width in (3, 5):
            image, _, _ = BENCHMARK.make_fixture(
                128, 128, stroke_width, 60,
            )
            grayscale = image.convert("L")
            mask = [
                [grayscale.getpixel((x, y)) <= 128 for x in range(128)]
                for y in range(128)
            ]
            thinned = MODULE.zhang_suen_thinning(mask)
            topology = MODULE.skeleton_topology(thinned)
            self.assertGreater(topology["junctions"], 0)
            self.assertEqual(
                BENCHMARK.crossing_number_junction_count(thinned), 0,
            )


    def test_degradation_benchmark_covers_gaps_noise_blur_and_jpeg(self):
        report = BENCHMARK.run_benchmark(
            sizes=(64,), widths=(1,), angles=(0,),
        )
        fixtures = {row["kind"]: row for row in report["degradationFixtures"]}
        self.assertEqual(set(fixtures), {
            "gap", "salt_noise", "pepper_noise", "blur", "jpeg",
        })
        self.assertGreater(fixtures["gap"]["components"], 1)
        self.assertGreater(fixtures["salt_noise"]["isolatedPixels"], 0)
        self.assertEqual(report["degradationSummary"]["fixtureCount"], 5)
        self.assertIn("JPEG quality 35", fixtures["jpeg"]["degradation"])
        self.assertGreater(fixtures["gap"]["symmetricMeanDistanceDiagonal"], 0)
        for row in fixtures.values():
            self.assertIn("truthCoverageRateAt1_5px", row)
            self.assertIn("symmetricMeanDistanceDiagonal", row)

    def test_topology_benchmark_covers_crossing_breaks_and_noise(self):
        report = BENCHMARK.run_benchmark(
            sizes=(64,), widths=(1,), angles=(0,),
        )
        fixtures = {row["kind"]: row for row in report["topologyFixtures"]}
        self.assertEqual(set(fixtures), {
            "cross", "tee", "broken", "isolated_noise",
        })
        self.assertTrue(fixtures["cross"]["componentCountExact"])
        self.assertTrue(fixtures["tee"]["componentCountExact"])
        self.assertTrue(fixtures["broken"]["componentCountExact"])
        self.assertTrue(fixtures["isolated_noise"]["componentCountExact"])
        self.assertTrue(fixtures["cross"]["junctionPresenceExact"])
        self.assertTrue(fixtures["tee"]["junctionPresenceExact"])
        self.assertTrue(fixtures["broken"]["junctionPresenceExact"])
        self.assertTrue(fixtures["isolated_noise"]["junctionPresenceExact"])
        self.assertEqual(report["topologySummary"]["fixtureCount"], 4)


FILTER_BENCHMARK_PATH = Path(__file__).with_name("image-pointcloud-filter-benchmark.py")
FILTER_SPEC = importlib.util.spec_from_file_location("image_pointcloud_filter_benchmark", FILTER_BENCHMARK_PATH)
FILTER_BENCHMARK = importlib.util.module_from_spec(FILTER_SPEC)
assert FILTER_SPEC and FILTER_SPEC.loader
FILTER_SPEC.loader.exec_module(FILTER_BENCHMARK)


class PointCloudFilterBenchmarkTests(unittest.TestCase):
    def test_filters_remove_isolated_noise_without_erasing_short_feature(self):
        report = FILTER_BENCHMARK.run_benchmark()
        self.assertEqual(report["fixtureCount"], 2)
        self.assertEqual(report["strategyCount"], 9)
        rows = {(row["fixture"], row["strategy"]): row for row in report["rows"]}
        raw = rows[("short_feature_and_specks", "none")]
        component = rows[("short_feature_and_specks", "component_min_2")]
        density = rows[("short_feature_and_specks", "density_r1.5_n1")]
        self.assertEqual(raw["noisePixelsRetained"], 8)
        self.assertEqual(component["noisePixelsRetained"], 0)
        self.assertEqual(component["shortFeaturePreservationRate"], 1.0)
        self.assertEqual(density["noisePixelsRetained"], 0)
        self.assertEqual(density["shortFeaturePreservationRate"], 1.0)
        self.assertGreater(component["recall"], 0.99)
        self.assertGreater(density["recall"], 0.99)



STRESS_PATH = Path(__file__).with_name("image-pointcloud-filter-stress-benchmark.py")
STRESS_SPEC = importlib.util.spec_from_file_location("image_pointcloud_filter_stress", STRESS_PATH)
STRESS = importlib.util.module_from_spec(STRESS_SPEC)
assert STRESS_SPEC and STRESS_SPEC.loader
STRESS_SPEC.loader.exec_module(STRESS)


class PointCloudFilterStressTests(unittest.TestCase):
    def test_filter_boundary_is_explicit_for_one_to_four_pixel_features(self):
        report = STRESS.evaluate()
        self.assertEqual(report["fixtureCount"], 4)
        self.assertEqual(report["strategyCount"], 9)
        rows = {(row["featureLength"], row["strategy"]): row
                for row in report["rows"]}

        # A one-pixel true feature is indistinguishable from isolated specks
        # under component-size filtering; preserving it also preserves noise.
        one_pixel = rows[(1, "component_min_2")]
        self.assertEqual(one_pixel["featurePixelsRetained"], 0)
        self.assertEqual(one_pixel["noisePixelsRetained"], 0)

        two_pixel = rows[(2, "component_min_2")]
        self.assertEqual(two_pixel["featurePixelsRetained"], 2)
        self.assertEqual(two_pixel["noisePixelsRetained"], 0)

        three_pixel = rows[(3, "component_min_3")]
        self.assertEqual(three_pixel["featurePixelsRetained"], 3)
        self.assertEqual(three_pixel["noisePixelsRetained"], 0)

        four_pixel = rows[(4, "component_min_4")]
        self.assertEqual(four_pixel["featurePixelsRetained"], 4)
        self.assertEqual(four_pixel["noisePixelsRetained"], 0)

        # A wider local radius can retain a noise pixel adjacent to a feature.
        nearby_noise = rows[(3, "density_r2_n1")]
        self.assertEqual(nearby_noise["nearFeatureNoiseRetained"], 1)


    def test_component_audit_flags_without_mutating_source_mask(self):
        mask = [[False] * 14 for _ in range(8)]
        # Main stroke.
        for x in range(2, 11):
            mask[3][x] = True
        # A single isolated mark and a nearby two-pixel feature.
        mask[0][0] = True
        mask[3][12] = True
        mask[4][12] = True
        original = [row[:] for row in mask]
        audit = MODULE.component_audit(mask, near_distance=2.0)
        self.assertEqual(mask, original)
        self.assertFalse(audit["sourceMaskModified"])
        self.assertEqual(audit["foregroundPixels"], 12)
        flagged = [item for item in audit["components"]
                   if item["status"] == "review_candidate"]
        # Proximity is symmetric: both sides of a nearby pair are flagged.
        self.assertEqual(len(flagged), 3)
        single = next(item for item in flagged if item["pixels"] == 1)
        self.assertIn("single_pixel_component", single["reviewReasons"])
        short = next(item for item in flagged if item["pixels"] == 2)
        self.assertIn("short_component", short["reviewReasons"])
        self.assertIn("nearby_component_bbox", short["reviewReasons"])
        main = next(item for item in flagged if item["pixels"] == 9)
        self.assertIn("nearby_component_bbox", main["reviewReasons"])



    def test_local_tangent_field_detects_horizontal_vertical_and_diagonal_axes(self):
        cases = [
            ("horizontal", 25, 13, [(x, 6) for x in range(4, 21)], 0.0),
            ("vertical", 13, 25, [(6, y) for y in range(4, 21)], 90.0),
            ("diagonal", 25, 25, [(x, x) for x in range(4, 21)], 45.0),
        ]
        for name, width, height, points, expected in cases:
            with self.subTest(name=name):
                mask = [[False] * width for _ in range(height)]
                for x, y in points:
                    mask[y][x] = True
                field = MODULE.local_tangent_field(mask, radius=4.5, min_samples=3)
                center = min(field["points"], key=lambda p:
                             (p["x"]-12)**2 + (p["y"]-12)**2)
                self.assertEqual(center["status"], "oriented")
                delta = abs((center["angleDegrees"]-expected+90) % 180-90)
                self.assertLessEqual(delta, 5.0)
                self.assertGreater(center["anisotropy"], 0.8)

    def test_local_tangent_field_marks_crossing_center_ambiguous(self):
        mask = [[False] * 21 for _ in range(21)]
        for value in range(4, 17):
            mask[10][value] = True
            mask[value][10] = True
        field = MODULE.local_tangent_field(mask, radius=4.5, min_samples=3)
        center = next(p for p in field["points"] if (p["x"], p["y"]) == (10, 10))
        self.assertEqual(center["status"], "isotropic")
        self.assertLess(center["anisotropy"], 0.15)
        self.assertFalse(field["sourceMaskModified"])

    def test_local_tangent_field_short_support_is_not_overconfident(self):
        mask = [[False] * 9 for _ in range(9)]
        for x in range(3, 6):
            mask[4][x] = True
        field = MODULE.local_tangent_field(mask, radius=1.1, min_samples=4)
        self.assertEqual(field["orientedCount"], 0)
        self.assertTrue(all(p["status"] == "insufficient_support" for p in field["points"]))

    def test_local_tangent_field_rejects_invalid_parameters_and_ragged_masks(self):
        with self.assertRaises(ValueError):
            MODULE.local_tangent_field([[True]], radius=0)
        with self.assertRaises(ValueError):
            MODULE.local_tangent_field([[True]], min_samples=1)
        with self.assertRaises(ValueError):
            MODULE.local_tangent_field([[True], [True, False]])


    def test_local_tangent_field_tracks_curvature_without_flattening(self):
        mask = [[False] * 81 for _ in range(81)]
        for x in range(10, 71):
            dx = x - 40
            y = round(40 + 0.012 * dx * dx + 0.0008 * dx * dx * dx)
            if 0 <= y < 81:
                mask[y][x] = True
        field = MODULE.local_tangent_field(mask, radius=3.2, min_samples=3)
        left = min((p for p in field["points"] if p["x"] in range(22, 27)),
                   key=lambda p: abs(p["x"] - 24))
        right = min((p for p in field["points"] if p["x"] in range(54, 59)),
                    key=lambda p: abs(p["x"] - 56))
        self.assertEqual(left["status"], "oriented")
        self.assertEqual(right["status"], "oriented")
        self.assertGreater(right["angleDegrees"], left["angleDegrees"] + 10.0)
        self.assertTrue(all(p["status"] != "insufficient_support"
                            for p in (left, right)))

    def test_local_tangent_field_is_non_destructive_and_radius_is_explicit(self):
        mask = [[False] * 31 for _ in range(31)]
        for x in range(4, 27):
            mask[round(15 + 0.025 * (x - 15) ** 2)][x] = True
        original = [row[:] for row in mask]
        narrow = MODULE.local_tangent_field(mask, radius=2.5, min_samples=3)
        broad = MODULE.local_tangent_field(mask, radius=6.0, min_samples=3)
        self.assertEqual(mask, original)
        self.assertFalse(narrow["sourceMaskModified"])
        self.assertFalse(broad["sourceMaskModified"])
        self.assertEqual(narrow["radiusPixels"], 2.5)
        self.assertEqual(broad["radiusPixels"], 6.0)


    def test_local_orientation_distribution_separates_cross_and_t_axes(self):
        cross = [[False] * 25 for _ in range(25)]
        tee = [[False] * 25 for _ in range(25)]
        for value in range(5, 20):
            cross[12][value] = True
            cross[value][12] = True
            tee[8][value] = True
        for value in range(8, 20):
            tee[value][12] = True
        cross_result = MODULE.local_orientation_distribution(cross, radius=4.5)
        tee_result = MODULE.local_orientation_distribution(tee, radius=4.5)
        cross_center = next(p for p in cross_result["points"]
                            if (p["x"], p["y"]) == (12, 12))
        tee_center = next(p for p in tee_result["points"]
                          if (p["x"], p["y"]) == (12, 8))
        self.assertEqual(cross_center["peakCount"], 2)
        self.assertEqual(tee_center["peakCount"], 2)
        self.assertEqual(cross_center["status"], "multi_direction")
        self.assertEqual(tee_center["status"], "multi_direction")
        self.assertFalse(cross_result["sourceMaskModified"])
        self.assertFalse(tee_result["sourceMaskModified"])

    def test_local_orientation_distribution_is_single_axis_on_straight_line(self):
        mask = [[False] * 25 for _ in range(15)]
        for x in range(4, 21):
            mask[7][x] = True
        result = MODULE.local_orientation_distribution(mask, radius=4.5)
        center = next(p for p in result["points"] if (p["x"], p["y"]) == (12, 7))
        self.assertEqual(center["peakCount"], 1)
        self.assertAlmostEqual(center["orientationPeaks"][0]["angleDegrees"], 5.0)
        self.assertGreater(center["sampleCount"], 0)


    def test_local_orientation_distribution_keeps_parallel_strokes_as_one_axis(self):
        mask = [[False] * 31 for _ in range(21)]
        for x in range(4, 27):
            mask[8][x] = True
            mask[10][x] = True
        original = [row[:] for row in mask]
        result = MODULE.local_orientation_distribution(mask, radius=4.5)
        center = next(p for p in result["points"]
                      if (p["x"], p["y"]) == (15, 8))
        self.assertEqual(mask, original)
        self.assertFalse(result["sourceMaskModified"])
        self.assertEqual(MODULE.skeleton_topology(mask)["components"], 2)
        # Two nearby, disconnected strokes share an axis; orientation
        # similarity must not be mistaken for topological connectivity.
        self.assertEqual(center["peakCount"], 1)
        self.assertAlmostEqual(center["orientationPeaks"][0]["angleDegrees"], 5.0)
        self.assertGreater(center["sampleCount"], 10)



    def test_local_orientation_distribution_isolates_remote_noise_and_keeps_gaps(self):
        clean = [[False] * 41 for _ in range(25)]
        noisy = [[False] * 41 for _ in range(25)]
        # Two collinear but disconnected stroke fragments.
        for x in range(4, 14):
            clean[12][x] = True
            noisy[12][x] = True
        for x in range(18, 29):
            clean[12][x] = True
            noisy[12][x] = True
        # Remote isolated noise must not contaminate a local neighborhood.
        for x, y in ((35, 2), (38, 5), (33, 21), (39, 19)):
            noisy[y][x] = True

        narrow = MODULE.local_orientation_distribution(
            clean, radius=2.5, bin_count=18,
        )
        wide = MODULE.local_orientation_distribution(
            clean, radius=5.0, bin_count=18,
        )
        noisy_result = MODULE.local_orientation_distribution(
            noisy, radius=2.5, bin_count=18,
        )
        left = next(p for p in narrow["points"] if (p["x"], p["y"]) == (10, 12))
        left_wide = next(p for p in wide["points"] if (p["x"], p["y"]) == (10, 12))
        left_noisy = next(p for p in noisy_result["points"]
                          if (p["x"], p["y"]) == (10, 12))
        self.assertEqual(MODULE.skeleton_topology(clean)["components"], 2)
        self.assertEqual(left["peakCount"], 1)
        self.assertEqual(left_wide["peakCount"], 1)
        self.assertEqual(left_noisy["peakCount"], 1)
        self.assertEqual(left["orientationPeaks"], left_noisy["orientationPeaks"])
        self.assertGreater(left_wide["sampleCount"], left["sampleCount"])
        self.assertFalse(narrow["sourceMaskModified"])
        self.assertFalse(wide["sourceMaskModified"])
        self.assertFalse(noisy_result["sourceMaskModified"])



    def test_local_orientation_distribution_reports_close_spur_threshold_sensitivity(self):
        clean = [[False] * 41 for _ in range(31)]
        spurred = [[False] * 41 for _ in range(31)]
        for x in range(5, 36):
            clean[15][x] = True
            spurred[15][x] = True
        # A short, attached vertical spur is intentionally ambiguous: it may
        # be a real branch or a raster artifact. The histogram must expose
        # threshold sensitivity rather than silently deleting it.
        for y in range(12, 15):
            spurred[y][20] = True

        clean_result = MODULE.local_orientation_distribution(
            clean, radius=4.5, min_peak_ratio=0.25,
        )
        permissive = MODULE.local_orientation_distribution(
            spurred, radius=4.5, min_peak_ratio=0.25,
        )
        conservative = MODULE.local_orientation_distribution(
            spurred, radius=4.5, min_peak_ratio=0.5,
        )
        clean_center = next(p for p in clean_result["points"]
                            if (p["x"], p["y"]) == (20, 15))
        permissive_center = next(p for p in permissive["points"]
                                 if (p["x"], p["y"]) == (20, 15))
        conservative_center = next(p for p in conservative["points"]
                                   if (p["x"], p["y"]) == (20, 15))
        self.assertEqual(clean_center["peakCount"], 1)
        self.assertGreaterEqual(permissive_center["peakCount"], 2)
        self.assertEqual(conservative_center["peakCount"], 1)
        self.assertEqual(MODULE.skeleton_topology(spurred)["components"], 1)
        self.assertFalse(permissive["sourceMaskModified"])
        self.assertFalse(conservative["sourceMaskModified"])


    def test_local_orientation_distribution_validates_parameters_and_mask(self):
        with self.assertRaises(ValueError):
            MODULE.local_orientation_distribution([[True]], radius=0)
        with self.assertRaises(ValueError):
            MODULE.local_orientation_distribution([[True]], bin_count=3)
        with self.assertRaises(ValueError):
            MODULE.local_orientation_distribution([[True]], min_peak_ratio=0)
        with self.assertRaises(ValueError):
            MODULE.local_orientation_distribution([[True], [True, False]])



    def test_orientation_sensitivity_benchmark_has_expected_sweep_shape(self):
        import importlib.util
        from pathlib import Path
        benchmark_path = Path(__file__).with_name(
            "image-pointcloud-orientation-stress-benchmark.py"
        )
        spec = importlib.util.spec_from_file_location(
            "orientation_sensitivity_benchmark", benchmark_path
        )
        benchmark = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(benchmark)
        report = benchmark.evaluate()
        self.assertEqual(len(report["summary"]), 12)
        self.assertEqual(len(report["rows"]), 252)
        self.assertTrue(all(
            0.0 <= row["straightFalseMultiDirectionRate"] <= 1.0 and
            0.0 <= row["branchSecondDirectionRecall"] <= 1.0
            for row in report["summary"]
        ))
        self.assertIn("not semantic branch-vs-artifact classification",
                      report["purpose"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
