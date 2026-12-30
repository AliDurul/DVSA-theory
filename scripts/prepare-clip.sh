#!/usr/bin/env bash
# Turn a phone/dashcam recording into a hazard perception practice clip.
#
#   scripts/prepare-clip.sh <input-video> <clip-id> <from> <to> [sheet-dir]
#
#   <from>/<to>  part of the recording to keep, e.g. 00:01:10 and 00:02:05 (about 1 minute is ideal)
#   [sheet-dir]  optional folder for contact sheets: frames every 0.5 s, 30 per image
#                (sheet N covers seconds 15*(N-1) to 15*N), used to find when a hazard starts.
#
# Output: public/clips/<clip-id>.mp4 (720p, H.264, no sound, starts fast on the web)
#         public/clips/<clip-id>.jpg (poster)
# Record in landscape with the phone fixed to the windscreen, showing the road ahead.
set -euo pipefail
[ $# -ge 4 ] || { sed -n 2,13p "$0"; exit 1; }
in=$1 id=$2 from=$3 to=$4 sheets=${5:-}
root=$(cd "$(dirname "$0")/.." && pwd)
out="$root/public/clips"
mkdir -p "$out"

ffmpeg -hide_banner -loglevel error -y -ss "$from" -to "$to" -i "$in" \
  -an -vf "scale=-2:720:flags=lanczos,fps=30" \
  -c:v libx264 -preset slow -crf 28 -profile:v high -pix_fmt yuv420p -movflags +faststart \
  "$out/$id.mp4"
ffmpeg -hide_banner -loglevel error -y -ss 1 -i "$out/$id.mp4" -frames:v 1 -vf "scale=-2:360" -q:v 4 "$out/$id.jpg"

if [ -n "$sheets" ]; then
  mkdir -p "$sheets"
  ffmpeg -hide_banner -loglevel error -y -i "$out/$id.mp4" -vf "fps=2,scale=320:-2,tile=6x5" -q:v 4 "$sheets/$id-%02d.jpg"
fi

dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out/$id.mp4")
size=$(du -h "$out/$id.mp4" | cut -f1)
echo "Wrote public/clips/$id.mp4 ($size, ${dur%.*} s) and $id.jpg"
