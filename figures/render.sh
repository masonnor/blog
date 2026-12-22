#!/bin/bash
# 그림을 src/images/에 다시 찍는다: bash figures/render.sh [id...]
cd "$(dirname "$0")/.."
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for id in ${@:-$(grep -o '<section id="[^"]*' figures/figures.html | cut -d'"' -f2)}; do
  tmp=$(mktemp -d)
  "$chrome" --headless=new --user-data-dir="$tmp" --hide-scrollbars --force-device-scale-factor=2 --window-size=800,450 \
    --virtual-time-budget=2000 --screenshot="$PWD/src/images/$id.png" "file://$PWD/figures/figures.html#$id" 2>/dev/null &
done
wait
