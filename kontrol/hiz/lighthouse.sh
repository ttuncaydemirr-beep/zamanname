#!/bin/bash
# Kullanım: kontrol/hiz/lighthouse.sh <port> <klasör>   (önce: python3 kontrol/hiz/gzsunucu.py dist <port>)
# Mobil Lighthouse, 4 sayfa × 3 tekrar; reklam ağı engellenir (yalnızca sitenin kendi hızı ölçülür).
# Gereken: Node + npx (lighthouse@12 indirilir), CHROME_PATH (yoksa Playwright Chromium'u kullanılır).
export CHROME_PATH=${CHROME_PATH:-$(python3 -c "from playwright.sync_api import sync_playwright as s
with s() as p: print(p.chromium.executable_path)")}
mkdir -p "$2"
for u in "/" "/h/istanbulun-fethi-1453/" "/ar/" "/de/h/istanbulun-fethi-1453/"; do
  ad=$(echo "$u" | tr '/' '_')
  for run in 1 2 3; do
    npx -y lighthouse@12 "http://localhost:$1$u" --quiet --output=json --output-path="$2/$ad.$run.json" \
      --form-factor=mobile --only-categories=performance,seo,best-practices,accessibility \
      --blocked-url-patterns='*googlesyndication*' --blocked-url-patterns='*doubleclick*' \
      --chrome-flags="--headless=new --no-sandbox" >/dev/null 2>&1
  done
done
