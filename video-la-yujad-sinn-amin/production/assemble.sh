#!/bin/bash
# Joins the rendered chunks into the picture master, then encodes the delivery file with the final mix.
# Run after render_all.sh and audio_build/build_audio.py.
set -e
cd "$(dirname "$0")"
OUT=out; FINAL=../final/la-yujad-sinn-amin_1080p30.mp4
printf "file 'chunks/c0.mp4'\nfile 'chunks/c1.mp4'\nfile 'chunks/c2.mp4'\nfile 'chunks/c3.mp4'\n" > $OUT/concat.txt
ffmpeg -y -v error -f concat -safe 0 -i $OUT/concat.txt -c copy $OUT/master_video_crf17.mp4
ffmpeg -y -v error -i $OUT/master_video_crf17.mp4 -i ../audio/mix/final_mix.wav \
  -map 0:v:0 -map 1:a:0 -c:v libx264 -preset slow -crf 23 -profile:v high -level 4.1 -pix_fmt yuv420p -g 60 -bf 2 \
  -c:a aac -b:a 256k -ar 48000 -ac 2 -movflags +faststart \
  -metadata title="لا يوجد سن آمن" \
  -metadata comment="2D motion graphics; narration: Vibi (young Egyptian male voice); score and SFX synthesized for this video" \
  $FINAL
ffprobe -v error -show_entries format=duration,size -of compact $FINAL
