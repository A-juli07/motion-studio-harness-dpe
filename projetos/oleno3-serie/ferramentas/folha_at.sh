#!/bin/bash
# folha_at.sh <pasta com jpgs> <saida.jpg> <colunas> [largura de cada quadro]
d="$1"; out="$2"; cols="${3:-3}"; w="${4:-960}"
n=$(ls "$d"/*.jpg | wc -l); rows=$(( (n + cols - 1) / cols ))
ffmpeg -v error -y -pattern_type glob -framerate 1 -i "$d/*.jpg" -vf "scale=$w:-1,tile=${cols}x${rows}:padding=6:color=black" -frames:v 1 -q:v 3 "$out"
