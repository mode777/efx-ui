#!/bin/sh
# Build an EFX web player with the high-DPI patch applied.
#
# Prerequisites: an activated Emscripten SDK (emcmake/cmake in PATH) and a local
# clone of mode777/efx. Usage:
#   ./scripts/build-efx-web.sh [efx-checkout] [ref] [out-dir]
# Defaults: ../efx, v0.7.0, .tmp/efx-web
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
EFX_SRC=${1:-../efx}
REF=${2:-v0.7.0}
OUT=${3:-.tmp/efx-web}

case "$EFX_SRC" in
  /*) ;;
  *) EFX_SRC="$ROOT/$EFX_SRC" ;;
esac
case "$OUT" in
  /*) ;;
  *) OUT="$ROOT/$OUT" ;;
esac

if ! command -v emcmake >/dev/null 2>&1; then
  echo "build-efx-web: emcmake not found; activate emsdk 3.1.64 first" >&2
  exit 1
fi

rm -rf "$OUT"
mkdir -p "$OUT/src"
git -C "$EFX_SRC" archive "$REF" | tar -x -C "$OUT/src"
patch -p1 -d "$OUT/src" < "$ROOT/site-src/efx-web-high-dpi.patch"
emcmake cmake -S "$OUT/src" -B "$OUT/build" -DCMAKE_BUILD_TYPE=Release
cmake --build "$OUT/build" --target player_web -j4
echo "High-DPI EFX web player built at $OUT/build"
