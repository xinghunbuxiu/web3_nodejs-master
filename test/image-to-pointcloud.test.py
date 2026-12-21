import importlib.util
import tempfile
import unittest
from pathlib import Path

from PIL import Image

SCRIPT = Path(__file__).resolve().parents[1] / "research" / "image-to-pointcloud.py"
SPEC = importlib.util.spec_from_file_location("image_to_pointcloud", SCRIPT)
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)


class PointCloudExtractionTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        self.image_path = self.root / "fixture.png"
        image = Image.new("L", (6, 4), 255)
        pixels = image.load()
        pixels[0, 0] = 0
        pixels[1, 0] = 32
        pixels[4, 2] = 100
        pixels[5, 3] = 127
        image.save(self.image_path)

    def tearDown(self):
        self.temp.cleanup()

    def test_dark_threshold_and_centroid_aggregation(self):
        result = MODULE.extract_points(self.image_path, threshold=127,
                                        polarity="dark", cell_size=2)
        self.assertEqual(result["foregroundPixels"], 4)
        self.assertEqual(result["pointCount"], 2)
        self.assertEqual(result["points"][0]["pixels"], 2)
        self.assertAlmostEqual(result["points"][0]["x"], 0.5)
        self.assertAlmostEqual(result["points"][0]["y"], 0.0)

    def test_light_polarity_and_min_pixels(self):
        result = MODULE.extract_points(self.image_path, threshold=200,
                                        polarity="light", cell_size=2,
                                        min_pixels=4)
        self.assertGreater(result["foregroundPixels"], 0)
        self.assertEqual(result["pointCount"], 4)

    def test_normalized_coordinates_and_svg_output(self):
        result = MODULE.extract_points(self.image_path, threshold=127,
                                        polarity="dark", cell_size=1)
        self.assertTrue(all(0 <= p["u"] <= 1 and 0 <= p["v"] <= 1
                            for p in result["points"]))
        svg_path = self.root / "points.svg"
        MODULE.write_svg(result, svg_path)
        self.assertIn("<svg", svg_path.read_text(encoding="utf-8"))
        self.assertEqual(result["pointCount"], 4)



    def test_skeleton_representation_thins_a_thick_stroke(self):
        thick_path = self.root / "thick-stroke.png"
        image = Image.new("L", (11, 9), 255)
        for y in (3, 4, 5):
            for x in range(2, 9):
                image.putpixel((x, y), 0)
        image.save(thick_path)
        result = MODULE.extract_points(thick_path, threshold=127,
                                        polarity="dark", cell_size=3,
                                        representation="skeleton")
        self.assertEqual(result["representation"], "skeleton")
        self.assertEqual(result["foregroundPixels"], 21)
        self.assertGreater(result["pointCount"], 0)
        self.assertLess(result["pointCount"], result["foregroundPixels"])
        self.assertEqual(result["cellSize"], 1)
        self.assertEqual(result["skeletonTopology"]["components"], 1)
        self.assertEqual(result["skeletonTopology"]["endpoints"], 2)
        self.assertEqual(result["endpointConnectionCandidates"]["candidateCount"], 0)


    def test_rejects_centroid_only_filter_for_other_representations(self):
        with self.assertRaisesRegex(ValueError, "only applicable to centroids"):
            MODULE.extract_points(self.image_path, representation="skeleton",
                                  min_pixels=2)

    def test_rejects_unknown_polarity(self):
        with self.assertRaisesRegex(ValueError, "polarity must be dark or light"):
            MODULE.extract_points(self.image_path, polarity="automatic")


    def test_skeleton_topology_counts_components_endpoints_and_breaks(self):
        connected = [
            [False, False, False, False, False],
            [True, True, True, True, True],
            [False, False, False, False, False],
        ]
        topology = MODULE.skeleton_topology(connected)
        self.assertEqual(topology["components"], 1)
        self.assertEqual(topology["endpoints"], 2)
        self.assertEqual(topology["junctions"], 0)

        broken = [
            [False, False, False, False, False],
            [True, True, False, True, True],
            [False, False, False, False, False],
        ]
        broken_topology = MODULE.skeleton_topology(broken)
        self.assertEqual(broken_topology["components"], 2)
        self.assertEqual(broken_topology["endpoints"], 4)


    def test_endpoint_link_candidates_rank_facing_broken_strokes(self):
        broken = [[False] * 20 for _ in range(7)]
        for x in range(1, 6):
            broken[3][x] = True
        for x in range(8, 13):
            broken[3][x] = True
        result = MODULE.endpoint_connection_candidates(
            broken, max_gap_ratio=0.2, min_alignment=0.5)
        self.assertEqual(result["endpointCount"], 4)
        self.assertEqual(result["candidateCount"], 1)
        candidate = result["candidates"][0]
        self.assertEqual(candidate["a"], [5, 3])
        self.assertEqual(candidate["b"], [8, 3])
        self.assertAlmostEqual(candidate["alignment"], 1.0)
        self.assertAlmostEqual(candidate["distancePixels"], 3.0)

    def test_endpoint_link_candidates_validate_parameters(self):
        mask = [[False, True, False]]
        with self.assertRaisesRegex(ValueError, "max_gap_ratio"):
            MODULE.endpoint_connection_candidates(mask, max_gap_ratio=0)
        with self.assertRaisesRegex(ValueError, "min_alignment"):
            MODULE.endpoint_connection_candidates(mask, min_alignment=1.1)
        with self.assertRaisesRegex(ValueError, "equal width"):
            MODULE.endpoint_connection_candidates([[True], [True, False]])

    def test_transparent_pixels_are_composited_as_background(self):
        rgba_path = self.root / "transparent.png"
        image = Image.new("RGBA", (3, 2), (0, 0, 0, 0))
        image.putpixel((2, 1), (0, 0, 0, 255))
        image.save(rgba_path)
        result = MODULE.extract_points(rgba_path, threshold=127,
                                        polarity="dark", cell_size=1)
        self.assertEqual(result["foregroundPixels"], 1)
        self.assertEqual(result["pointCount"], 1)
        self.assertEqual(result["alphaComposite"], "white")
        self.assertEqual(len(result["sourceSha256"]), 64)


if __name__ == "__main__":
    unittest.main()
