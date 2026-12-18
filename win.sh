#!/bin/sh
# Roda um comando do harness no WINDOWS (16 GB), na cópia C:\Users\anaju\motion-studio-harness.
#   sh win.sh "node motor/render.mjs projetos/dpe-play final"
# Antes, sincronize a cópia: sh win.sh --sync   (rsync do WSL para C:, sem src/ e node_modules/)
if [ "$1" = "--sync" ]; then
  cd "$(dirname "$0")" && rsync -a --exclude node_modules --exclude 'projetos/*/src' --exclude 'projetos/*/src_master' --exclude '.venv' --exclude 'telas/.venv' --exclude 'projetos/*/telas/django/.venv' --exclude 'projetos/*/out' --exclude '.git' --exclude entregas ./ /mnt/c/Users/anaju/motion-studio-harness/
  exit
fi
powershell.exe -NoProfile -Command "\$env:PYTHONUTF8='1'; \$env:Path='C:\Users\anaju\tools\ffmpeg-master-latest-win64-gpl\bin;C:\Users\anaju\.local\bin;'+\$env:Path; cd C:\Users\anaju\motion-studio-harness; $*"
