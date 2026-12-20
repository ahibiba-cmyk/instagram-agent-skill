#!/bin/bash
# Replaces only the sound of the delivery file: the picture stream is copied bit for bit, the new final mix is
# encoded as before. For revisions that touch the audio alone (e.g. a new narration voice conformed with
# voice/align_vo.py and remixed with audio_build/build_audio.py). Full rebuilds use render_all.sh + assemble.sh.
set -e
cd "$(dirname "$0")"
FINAL=../final/la-yujad-sinn-amin_1080p30.mp4; TMP=out/remux_tmp.mp4
mkdir -p out
ffmpeg -y -v error -i $FINAL -i ../audio/mix/final_mix.wav \
  -map 0:v:0 -map 1:a:0 -c:v copy \
  -c:a aac -b:a 256k -ar 48000 -ac 2 -movflags +faststart \
  -metadata title="لا يوجد سن آمن" \
  -metadata comment="2D motion graphics; narration: Vibi (young Egyptian male voice); score and SFX synthesized for this video" \
  $TMP
mv $TMP $FINAL
ffprobe -v error -show_entries format=duration,size -of compact $FINAL
