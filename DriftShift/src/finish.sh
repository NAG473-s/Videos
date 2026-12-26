#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
python3 titles.py
export XDG_CACHE_HOME="$PWD/build/cache"
mkdir -p "$XDG_CACHE_HOME"
function encode_film() {
  local mode="$1" frames="$2" name="$3" folder="${4:-}"
  local gain=0.8
  case "$mode" in
    bank|brakes) gain=0 ;;
    lift) gain=-0.75 ;;
  esac
  local filter="scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,eq=saturation=1.09:contrast=1.038:brightness=-0.006,ass=build/$mode.ass:fontsdir=fonts"
  if [ "${REUSE_ENCODE:-0}" != "1" ]; then
    ffmpeg -y -hide_banner -loglevel warning -nostats -framerate 24 -i "build/${mode}1920/%05d.jpg" -i "build/$mode.wav" \
      -filter_threads 2 -vf "$filter" -af "volume=${gain}dB" -c:v libx264 -preset fast -crf 17 -maxrate 9400k -bufsize 15000k -threads 4 -pix_fmt yuv420p \
      -profile:v high -level:v 4.1 -g 48 -colorspace bt709 -color_trc bt709 -color_primaries bt709 -color_range tv \
      -c:a aac -b:a 256k -ar 48000 -movflags +faststart -metadata title="$name" -metadata:s:a:0 language=eng "build/$name.mp4"
  fi
  # Preserve explicit BT.709 tags even when the browser supplies a JPEG ICC profile.
  ffmpeg -y -loglevel error -i "build/$name.mp4" -map 0 -c copy \
    -bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1 \
    -colorspace bt709 -color_trc bt709 -color_primaries bt709 -movflags +faststart "../$folder$name.mp4"
  test "$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of default=noprint_wrappers=1:nokey=1 "../$folder$name.mp4")" = "$frames"
}
case "$1" in
  wide) encode_film wide 1680 Drift-Shift ;;
  short) encode_film short 702 Drift-Shift-Short ;;
  bank|brakes|lift)
    case "$1" in
      bank) folder=Floor-09/; name=Piggy-Bank ;;
      brakes) folder=Floor-10/; name=Brake-Wire ;;
      lift) folder=Floor-11/; name=Balloon-Leak ;;
    esac
    for num in $(seq 564 575); do
      printf -v frame "%05d" "$num"
      cp "../$folder$name.jpg" "build/${1}1920/$frame.jpg"
    done
    encode_film "$1" 576 "$name" "$folder" ;;
  tunnel|coin)
    if [ "$1" = tunnel ]; then
      folder=Floor-07/
      name=Toll-Pass
    else
      folder=Floor-08/
      name=Last-Coin
    fi
    for num in $(seq 516 527); do
      printf -v frame "%05d" "$num"
      cp "../$folder$name.jpg" "build/${1}1920/$frame.jpg"
    done
    encode_film "$1" 528 "$name" "$folder" ;;
  bells|cars|gifts|tracks|snow)
    if [ "$1" = "snow" ]; then
      folder=Floor-06/
      name=Snow-Car
    elif [ "$1" = "tracks" ]; then
      folder=Floor-05/
      name=Star-Track
    elif [ "$1" = "gifts" ]; then
      folder=Floor-04/
      name=Gift-Horn
    elif [ "$1" = "cars" ]; then
      folder=Floor-03/
      name=Real-Car
    else
      folder=Floor-02/
      name=Which-Bell
    fi
    for num in $(seq 636 647); do
      printf -v frame "%05d" "$num"
      cp "../$folder$name.jpg" "build/${1}1920/$frame.jpg"
    done
    encode_film "$1" 648 "$name" "$folder" ;;
  *) exit 2 ;;
esac
