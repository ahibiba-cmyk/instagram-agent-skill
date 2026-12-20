#!/bin/bash
# Renders the whole picture in 4 parallel chunks (frame-exact boundaries at 30 fps).
# Needs Node with Playwright (Chromium) and ffmpeg. Output: out/chunks/c0..c3.mp4 (CRF 17, no audio).
set -e
cd "$(dirname "$0")/engine"
mkdir -p ../out/chunks ../out/logs
B=(0 114.23333 228.46667 342.7 456.9)
for i in 0 1 2 3; do
  node render.js video ../out/chunks/c$i.mp4 ${B[$i]} ${B[$((i+1))]} > ../out/logs/c$i.log 2>&1 &
done
wait
grep -h "PAGE ERROR" ../out/logs/*.log && { echo "render errors, see out/logs"; exit 1; }
echo ALL_DONE
