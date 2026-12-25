#!/usr/bin/env bash
set -euo pipefail
function check_clip(){
 local frames
 frames=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of default=nw=1:nk=1 "build/part-$1.mp4")
 [[ "$frames" = 720 ]] || { echo "Invalid frame count for part $1" >&2; return 1; }
}
if [[ $# = 0 ]]; then set -- Start Middle Pass Blackout Wave Bridge Raft Island; fi
for name; do
 case "$name" in
   Start) clip=18;;
   Middle) clip=19;;
   Pass) clip=20;;
   Blackout) clip=film; base=0;;
   Wave) clip=39;;
   Bridge) clip=40;;
   Raft) clip=41;;
   Island) clip=film; base=21;;
   *) exit 2;;
 esac
 if [[ "$clip" = film ]]; then
   for i in $(seq "$base" "$((base+17))"); do
     check_clip "$i"
     printf "file 'part-%d.mp4'\nduration 30.000\n" "$i"
   done >build/sequence.txt
   input=(-f concat -safe 0 -i build/sequence.txt)
 else
   check_clip "$clip"
   input=(-i "build/part-$clip.mp4")
 fi
 title=$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["title"])' "film/$name.json")
 # Portrait cuts already include the English text in the picture.
 subtitle_input=()
 subtitle_output=()
 if [[ "$clip" = film ]]; then
   subtitle_input=(-i "film/$name.en.srt")
   subtitle_output=(-map 2:s -c:s mov_text -metadata:s:s:0 language=eng -disposition:s:0 0)
 fi
 ffmpeg -y -v error "${input[@]}" -i "build/$name/English.m4a" "${subtitle_input[@]}" \
   -map 0:v -map 1:a "${subtitle_output[@]}" -c:v copy -c:a copy -metadata title="$title" \
   -metadata:s:a:0 language=eng -movflags +faststart "film/$name.mp4"
done
