#!/bin/sh
# uso: sh run.sh <comando manage.py ...>   (ambiente de captura do vídeo; código em ../../src)
AQUI="$(cd "$(dirname "$0")" && pwd)"
SRC="$AQUI/../../src"
cd "$SRC" && PYTHONPATH="$AQUI:$SRC" DJANGO_SETTINGS_MODULE=settings_video exec .venv/bin/python "$@"
