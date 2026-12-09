#!/bin/bash
# build_next.sh EP — narration in ../ep8-style/zip/epNN.mp3 -> mahabharat/<slug>.mp4 + _cover.jpg
set -e
EP=$1; HERE=$(cd "$(dirname "$0")" && pwd); B=$HERE/../build
python3 "$HERE/../ep8-style/prep.py" $EP > "$B/prep$EP.log"
mkdir -p "$B/cute$EP"; cp "$B/ep$EP/data.json" "$B/ep$EP/mix.m4a" "$B/cute$EP/"
node "$HERE/run_cute.js" $EP cover
node "$HERE/run_cute.js" $EP video
SLUG=$(python3 -c "import sys; sys.path.insert(0,'$HERE'); import meta_next as m; print(m.E[$EP]['slug'])")
cp "$B/cute$EP/video.mp4" "$HERE/../../mahabharat/$SLUG.mp4"
cp "$B/cute$EP/cover.jpg" "$HERE/../../mahabharat/${SLUG}_cover.jpg"
echo "EP$EP done: $SLUG $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$B/cute$EP/video.mp4")s"
