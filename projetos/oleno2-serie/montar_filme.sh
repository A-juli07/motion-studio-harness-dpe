#!/bin/sh
# Monta o filme: ep0 inteiro + os outros a partir de 3,6 s. Rodar dentro de entregas/.
EPS="ep1_2023 ep2_2024 ep3_2025 ep4_2026 ep5_itinerante ep6_comparativo"
I="-i oleno_ep0_abertura_16x9_voz_masculina.mp4"; FC="[0:a]anull[a0];"; L="[0:v][a0]"; n=1
for e in $EPS; do f="oleno_${e}_16x9_voz_masculina.mp4"; [ -f "$f" ] || continue
  I="$I -ss 3.6 -i $f"; FC="$FC[$n:a]afade=t=in:d=0.12[a$n];"; L="$L[$n:v][a$n]"; n=$((n+1)); done
ffmpeg -y $I -filter_complex "${FC}${L}concat=n=$n:v=1:a=1[v][ar];[ar]loudnorm=I=-14:TP=-1:LRA=11[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart oleno_serie_completa_16x9.mp4
