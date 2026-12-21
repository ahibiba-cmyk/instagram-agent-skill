#!/bin/bash
# Joins the rendered chunks into the picture master, then encodes the delivery file with the final mix.
# Run after render_all.sh and audio_build/build_audio.py.
set -e
cd "$(dirname "$0")"
OUT=out; FINAL=../final/al-wasim-wal-kazino_1080p30.mp4
printf "file 'chunks/c0.mp4'\nfile 'chunks/c1.mp4'\nfile 'chunks/c2.mp4'\nfile 'chunks/c3.mp4'\n" > $OUT/concat.txt
ffmpeg -y -v error -f concat -safe 0 -i $OUT/concat.txt -c copy $OUT/master_video_crf17.mp4
# Two-pass at a fixed bitrate so the file stays under GitHub's 100 MB limit (film grain makes CRF sizes unpredictable).
VB=1420k
X264="-c:v libx264 -preset slow -b:v $VB -maxrate 4M -bufsize 8M -profile:v high -level 4.1 -pix_fmt yuv420p -g 60 -bf 2"
ffmpeg -y -v error -i $OUT/master_video_crf17.mp4 -map 0:v:0 $X264 -pass 1 -passlogfile $OUT/x264pass -an -f mp4 /dev/null
ffmpeg -y -v error -i $OUT/master_video_crf17.mp4 -i ../audio/mix/final_mix.wav \
  -map 0:v:0 -map 1:a:0 $X264 -pass 2 -passlogfile $OUT/x264pass \
  -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart \
  -metadata title="الوسيم والكازينو" \
  -metadata comment="2D motion graphics; narration: Vibi (young Egyptian male voice); score and SFX synthesized for this video" \
  $FINAL
ffprobe -v error -show_entries format=duration,size -of compact $FINAL
