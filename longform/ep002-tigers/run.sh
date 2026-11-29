#!/bin/bash
# full EP2 build: VO (Eric) -> frames 1.5x -> timeline -> video -> mix -> final mp4 + srt + thumbnail
set -e; cd "$(dirname "$0")"
node -e "require('../ink.js');require('./episode.js');require('fs').writeFileSync('vo/lines.json',JSON.stringify(EP.ROWS.map(r=>r.vo)))"
RATE=-5% python3 tts_all.py  # skips lines that already exist (owner voice cut by ../voice/align.py)
node ../shoot.js frames.html frames 1.5 > /dev/null
PAD=.95 node build.js timeline && node build.js video
python3 mix.py
ffmpeg -loglevel error -y -i ep002-video.mp4 -i soundtrack.m4a -c:v libx264 -preset medium -tune stillimage -crf 28 -pix_fmt yuv420p -c:a copy -shortest -movflags +faststart ep002-tigers.mp4
ffmpeg -loglevel error -y -i frames/thumb.png -vf scale=1280:720 -q:v 2 thumbnail.jpg
ls -la ep002-tigers.mp4 thumbnail.jpg
