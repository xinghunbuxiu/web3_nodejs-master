#!/usr/bin/env python3
"""Generate an evidence-based ECC research progress report from GitHub Actions artifacts."""
import argparse, datetime as dt, io, json, os, shutil, statistics, subprocess, tempfile, urllib.parse, urllib.request, zipfile
from collections import defaultdict
from pathlib import Path

API="https://api.github.com"
HINTS=("full-window-consensus","seven-piece","ecc-math-validation","affine-distortion","missing-boundary","spurious-boundary","blind-boundary","outlier-robustness","trajectory")

class StripAuthOnCrossHostRedirect(urllib.request.HTTPRedirectHandler):
    """Keep GitHub auth on API requests, but never forward it to signed blob hosts."""
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        redirected = super().redirect_request(req, fp, code, msg, headers, newurl)
        if redirected:
            old_host = urllib.parse.urlsplit(req.full_url).netloc
            new_host = urllib.parse.urlsplit(newurl).netloc
            if old_host.lower() != new_host.lower():
                redirected.remove_header("Authorization")
                redirected.remove_header("authorization")
                redirected.remove_unredirected_header("Authorization")
                redirected.remove_unredirected_header("authorization")
        return redirected

OPENER = urllib.request.build_opener(StripAuthOnCrossHostRedirect())

def get(url, token=None):
    h={"Accept":"application/vnd.github+json","User-Agent":"ecc-progress-report/1.0"}
    if token: h["Authorization"]="Bearer "+token
    request=urllib.request.Request(url,headers=h)
    with OPENER.open(request,timeout=60) as r: return r.read()
def api(url,t): return json.loads(get(url,t))
def walk(x):
    if isinstance(x,dict):
        yield x
        for v in x.values(): yield from walk(v)
    elif isinstance(x,list):
        for v in x: yield from walk(v)
def rows_of(obj):
    found=[]
    for x in walk(obj):
        if any(k in x for k in ("trueRank","top1","skipped")) and any(k in x for k in ("commonCount","dropRate","join")): found.append(x)
    return list({json.dumps(x,sort_keys=True):x for x in found}.values())
def parse_json_bytes(raw):
    text=raw.decode("utf-8")
    # Tolerate one legacy artifact that accidentally wrote the two characters \\ and n after JSON.
    if text.endswith("\\\\n"): text=text[:-2]
    return json.loads(text)

def add_zip(blob,label,entries,warnings):
    try:
        with zipfile.ZipFile(io.BytesIO(blob)) as z:
            for n in z.namelist():
                if n.endswith(".json"):
                    try: entries.append({"source":label+":"+n,"data":parse_json_bytes(z.read(n))})
                    except Exception as e: warnings.append(f"JSON parse {label}:{n}: {e}")
    except Exception as e: warnings.append(f"ZIP parse {label}: {e}")
def main():
    p=argparse.ArgumentParser()
    p.add_argument("--repo",default=os.getenv("GITHUB_REPOSITORY",""))
    p.add_argument("--branch",default="research/ecc-math-validation")
    p.add_argument("--limit",type=int,default=80)
    p.add_argument("--artifacts-dir",type=Path,default=Path("artifacts/ecc-progress-input"))
    p.add_argument("--output",type=Path,default=Path("RESEARCH_PROGRESS.md"))
    p.add_argument("--json-output",type=Path,default=Path("research/progress-summary.json"))
    p.add_argument("--local-only",action="store_true")
    a=p.parse_args(); entries=[]; runs=[]; warnings=[]
    if a.artifacts_dir.exists():
        for f in a.artifacts_dir.rglob("*.json"):
            try: entries.append({"source":str(f),"data":parse_json_bytes(f.read_bytes())})
            except Exception as e: warnings.append(f"JSON parse {f}: {e}")
        for f in a.artifacts_dir.rglob("*.zip"): add_zip(f.read_bytes(),str(f),entries,warnings)
    token=os.getenv("GITHUB_TOKEN") or os.getenv("GH_TOKEN")
    if not a.local_only and a.repo and token:
        owner,name=a.repo.split("/",1); q=urllib.parse.urlencode({"branch":a.branch,"per_page":min(100,max(1,a.limit))})
        try: workflow_runs=api(f"{API}/repos/{owner}/{name}/actions/runs?{q}",token).get("workflow_runs",[])
        except Exception as e: workflow_runs=[]; warnings.append(f"List workflow runs failed: {e}")
        for r in workflow_runs:
            label=((r.get("name") or "")+" "+(r.get("path") or "")).lower()
            if not any(h in label for h in HINTS): continue
            runs.append({k:r.get(k) for k in ("id","name","path","status","conclusion","created_at","updated_at","html_url","head_sha")})
            try:
                arts=api(f"{API}/repos/{owner}/{name}/actions/runs/{r['id']}/artifacts",token).get("artifacts",[])
                for art in arts:
                    artifact_name=(art.get("name") or "").lower()
                    relevant=("full-window","seven-piece","blind-boundary","affine-distortion",
                              "missing-boundary","spurious-boundary","outlier-robustness","trajectory-scale","confidence-gate")
                    if not any(key in artifact_name for key in relevant): continue
                    if art.get("expired"): warnings.append(f"Expired artifact run={r['id']} name={art.get('name')}"); continue
                    try:
                        # gh CLI handles GitHub's temporary artifact-download redirects and auth.
                        if not shutil.which("gh"):
                            raise RuntimeError("GitHub CLI (gh) is unavailable")
                        with tempfile.TemporaryDirectory(prefix="ecc-artifact-") as tmp:
                            cmd=["gh","run","download",str(r["id"]),"--repo",a.repo,"--name",art.get("name",""),"--dir",tmp]
                            proc=subprocess.run(cmd,env={**os.environ,"GH_TOKEN":token},capture_output=True,text=True,timeout=180)
                            if proc.returncode:
                                raise RuntimeError((proc.stderr or proc.stdout or "gh run download failed").strip())
                            found=0
                            for jf in Path(tmp).rglob("*.json"):
                                try:
                                    entries.append({"source":f"run-{r['id']}/{art.get('name')}/{jf.relative_to(tmp)}","data":json.loads(jf.read_text(encoding="utf-8"))})
                                    found+=1
                                except Exception as e:
                                    warnings.append(f"JSON parse run={r['id']} {jf.name}: {e}")
                            if not found: warnings.append(f"Artifact contained no JSON run={r['id']} name={art.get('name')}")
                    except Exception as e: warnings.append(f"Download artifact run={r['id']} {art.get('name')}: {e}")
            except Exception as e: warnings.append(f"List artifacts run={r['id']}: {e}")
    elif not a.local_only: warnings.append("GitHub API skipped: repository or GITHUB_TOKEN is unavailable.")
    if runs and not entries:
        detail="; ".join(warnings[:8]) or "no matching artifacts found"
        raise SystemExit(f"Artifact collection failed: zero JSON files were downloaded; refusing to publish an empty report. Details: {detail}")
    records=[]; raw_record_count=0; skipped_count=0
    seen_rows=set(); seen_skips=set()
    for e in entries:
        payload=e["data"]
        if isinstance(payload,dict):
            experiment=str(payload.get("experiment","unknown"))
            seed=str(payload.get("seed",e["source"]))
            if isinstance(payload.get("rows"),list):
                for row in payload["rows"]:
                    row_key=(experiment,seed,json.dumps(row,sort_keys=True,ensure_ascii=False))
                    if row_key in seen_rows: continue
                    seen_rows.add(row_key); raw_record_count += 1
                    if "top1" in row and "trueRank" in row and not row.get("skipped"):
                        v=dict(row); v["_source"]=e["source"]; v["_experiment"]=experiment; v["_seed"]=seed
                        records.append(v)
                skip_n=int(payload.get("skippedCases",0) or 0)
                skip_key=(experiment,seed,skip_n)
                if skip_n and skip_key not in seen_skips:
                    seen_skips.add(skip_key); skipped_count += skip_n
            else:
                for r in rows_of(payload):
                    v=dict(r); v["_source"]=e["source"]; v["_experiment"]=experiment; v["_seed"]=seed
                    records.append(v)
        else:
            for r in rows_of(payload):
                v=dict(r); v["_source"]=e["source"]; records.append(v)
    valid=[r for r in records if "top1" in r and "trueRank" in r and not r.get("skipped")]
    if raw_record_count == 0: raw_record_count=len(records)+skipped_count
    groups=defaultdict(list)
    for r in valid: groups[str(r.get("commonCount","unknown"))].append(r)
    out=["# ECC 研究进展（自动汇总）","",
      f"> 生成时间：{dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}  ",
      f"> 分支：{a.branch}  ",
      "> 来源：GitHub Actions runs 与 artifacts；统计仅基于成功解析的逐样本原始 JSON。","",
      "## 1. 自动采集概况","",
      f"- 匹配的 Actions 运行：**{len(runs)}**",
      f"- 成功运行：**{sum(x.get('conclusion')=='success' for x in runs)}**",
      f"- JSON 文件：**{len(entries)}**",
      f"- 原始记录：**{raw_record_count}**",
      f"- 有效记录：**{len(valid)}**",
      f"- 跳过记录：**{skipped_count}**","",
      "## 2. Full-window consensus 实测指标",""]
    if valid:
        out += ["| 真实共享点数 | 有效记录 | Top-1 | 中位真实排名 |","|---:|---:|---:|---:|"]
        for k in sorted(groups,key=lambda z:(not z.isdigit(),int(z) if z.isdigit() else z)):
            g=groups[k]; hit=sum(bool(x.get("top1")) for x in g); ranks=[float(x["trueRank"]) for x in g if x.get("trueRank") is not None]
            out.append(f"| {k} | {len(g)} | {hit/len(g):.1%} | {statistics.median(ranks):.2f} |" if ranks else f"| {k} | {len(g)} | {hit/len(g):.1%} | n/a |")
        hit=sum(bool(x.get("top1")) for x in valid); ranks=[float(x["trueRank"]) for x in valid if x.get("trueRank") is not None]
        four_plus=[x for x in valid if isinstance(x.get("commonCount"),(int,float)) and x["commonCount"]>=4]
        four_hits=sum(bool(x.get("top1")) for x in four_plus)
        wrong=[x for x in valid if not x.get("top1")]
        zero_margin=sum(x.get("topScoreMargin")==0 for x in wrong)
        out += ["",f"- 总体 Top-1：**{hit/len(valid):.1%}**（{hit}/{len(valid)}）",
          f"- 中位真实排名：**{statistics.median(ranks):.2f}**" if ranks else "- 中位真实排名：n/a",
          f"- 共享点数不少于 4 的 Top-1：**{four_hits/len(four_plus):.1%}**（{four_hits}/{len(four_plus)}）" if four_plus else "- 共享点数不少于 4：无样本",
          f"- 错误排名中 score margin 为 0：**{zero_margin}/{len(wrong)}**" if wrong else "- 无错误排名样本",
          "- 同一合成轨迹可能在不同网格、丢失率和连接边界下重复采样；记录数不等于独立轨迹数。"]
    else: out.append("未解析到逐样本指标；本报告不会引用未由本次采集核验的历史百分比。")
    gate_rows=[r for r in valid if r.get("_experiment")=="fresh-seed confidence gate confirmation" and isinstance(r.get("bestRmse"),(int,float))]
    if gate_rows:
        accepted=[r for r in gate_rows if r["bestRmse"]<=0.005]
        gate_hits=sum(bool(r.get("top1")) for r in accepted)
        out += ["","## 3. 置信度拒绝机制（冻结阈值 0.005）","",
          f"- 新种子测试记录：**{len(gate_rows)}**",
          f"- 接受：**{len(accepted)}**；拒绝：**{len(gate_rows)-len(accepted)}**；覆盖率：**{len(accepted)/len(gate_rows):.1%}**",
          f"- 接受集 Top-1：**{gate_hits/len(accepted):.1%}**（{gate_hits}/{len(accepted)}）" if accepted else "- 接受集无样本",
          "| 共享点数 | 测试数 | 接受数 | 接受集 Top-1 |",
          "|---:|---:|---:|---:|"]
        for k in [3,4,5,6]:
            g=[r for r in gate_rows if r.get("commonCount")==k]
            a2=[r for r in g if r["bestRmse"]<=0.005]
            h=sum(bool(r.get("top1")) for r in a2)
            out.append(f"| {k} | {len(g)} | {len(a2)} | {h/len(a2):.1%} |" if a2 else f"| {k} | {len(g)} | 0 | n/a |")
    out += ["","## 4. Actions 运行记录","","| Workflow | Run | 结论 | 更新时间 |","|---|---:|---|---|"]
    for r in runs:
        title=(r.get("name") or r.get("path") or "workflow").replace("|","\\|")
        link=f"[{r.get('id')}]({r.get('html_url')})" if r.get("html_url") else str(r.get("id"))
        out.append(f"| {title} | {link} | {r.get('conclusion') or r.get('status')} | {r.get('updated_at') or 'n/a'} |")
    if not runs: out.append("| — | — | 未发现匹配运行 | — |")
    out += ["","## 5. 已确认的研究边界","",
      "1. 43 轮 comb multiplication 的中间状态可用于重建该实现的 scalar digit 路径，并与独立标量乘法交叉验证。",
      "2. 完整轨迹统一缩放后再切段保留整体几何关系；各段独立拟合会破坏段间相对位置和尺度。",
      "3. 对应点已知时，两个不同匹配点可确定保方向二维相似变换；一个点不足以确定旋转和尺度。",
      "4. Full-window monotonic consensus 加入全窗口一致性约束；三点重叠仍有歧义，应使用排名置信度与拒绝机制。",
      "5. 当前证据以合成、有序点列为主，尚未证明适用于真实图片点云、无序检测、遮挡或未知边界。","",
      "## 6. 下一步","",
      "- 推进真实图片点云提取、去噪、骨架/轨迹候选生成和局部边缘窗口匹配。",
      "- 加入第一/第二名共识差、同分候选数、跨尺度稳定性等拒绝机制。",
      "- Holdout 按轨迹/seed 分组，避免同一轨迹的不同参数组合泄漏。",
      "- 保存原图哈希、预处理参数、阈值、坐标变换与 Artifact，确保复现。",
      "- 几何实验只验证轨迹结构与匹配方法；**不能据此反推出 ECC 私钥**."]
    if warnings: out += ["","## 7. 采集警告",""]+[f"- {x}" for x in warnings[:30]]
    summary={"generated_at":dt.datetime.now(dt.timezone.utc).isoformat(),"branch":a.branch,"run_count":len(runs),"json_files":len(entries),"raw_records":raw_record_count,"valid_records":len(valid),"skipped_records":skipped_count,"top1_hits":sum(bool(x.get("top1")) for x in valid),"top1_rate":sum(bool(x.get("top1")) for x in valid)/len(valid) if valid else None,"four_plus_count":sum(isinstance(x.get("commonCount"),(int,float)) and x["commonCount"]>=4 for x in valid),"four_plus_top1_rate":sum(bool(x.get("top1")) for x in valid if isinstance(x.get("commonCount"),(int,float)) and x["commonCount"]>=4)/sum(1 for x in valid if isinstance(x.get("commonCount"),(int,float)) and x["commonCount"]>=4) if any(isinstance(x.get("commonCount"),(int,float)) and x["commonCount"]>=4 for x in valid) else None,"wrong_zero_margin_count":sum(not x.get("top1") and x.get("topScoreMargin")==0 for x in valid),"runs":runs,"warnings":warnings,"sources":[x["source"] for x in entries]}
    a.output.parent.mkdir(parents=True,exist_ok=True); a.json_output.parent.mkdir(parents=True,exist_ok=True)
    a.output.write_text("\n".join(out)+"\n",encoding="utf-8"); a.json_output.write_text(json.dumps(summary,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(f"Generated {a.output}; runs={len(runs)} records={raw_record_count} valid={len(valid)} skipped={skipped_count}")
if __name__=="__main__": main()
