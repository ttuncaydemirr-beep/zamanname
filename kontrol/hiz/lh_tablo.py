import json, sys, glob, statistics, pathlib
# Kullanım: python3 kontrol/hiz/lh_tablo.py <klasör> [klasör ...]  (lighthouse.sh çıktılarının ortanca değerleri)
for et in sys.argv[1:]:
  print(f"== {et}")
  for u in ["/", "/h/istanbulun-fethi-1453/", "/ar/", "/de/h/istanbulun-fethi-1453/"]:
    ad = u.replace("/", "_"); rs = []
    for f in sorted(glob.glob(str(pathlib.Path(et) / f"{ad}.*.json"))):
      j = json.load(open(f)); a = j["audits"]; c = j["categories"]
      rs.append(dict(perf=c["performance"]["score"]*100, seo=c["seo"]["score"]*100, bp=c["best-practices"]["score"]*100, a11y=c["accessibility"]["score"]*100,
        lcp=a["largest-contentful-paint"]["numericValue"], fcp=a["first-contentful-paint"]["numericValue"], cls=a["cumulative-layout-shift"]["numericValue"],
        tbt=a["total-blocking-time"]["numericValue"], kb=a["total-byte-weight"]["numericValue"]/1024))
    if not rs: print(u, "yok"); continue
    m = {k: statistics.median(r[k] for r in rs) for k in rs[0]}
    print(f"{u:32} perf {m['perf']:.0f} | seo {m['seo']:.0f} | bp {m['bp']:.0f} | a11y {m['a11y']:.0f} | FCP {m['fcp']/1000:.2f}s | LCP {m['lcp']/1000:.2f}s | CLS {m['cls']:.3f} | TBT {m['tbt']:.0f}ms | {m['kb']:.0f} KB  (n={len(rs)})")
