#!/bin/sh
# Assemble the GitHub Pages site under _site/.
#
# Requires the EFX web player build (player_web.js/.wasm/.data). Point
# EFX_WEB_BUILD at that directory; defaults to ../efx/build-web.
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$ROOT"

EFX_WEB_BUILD=${EFX_WEB_BUILD:-../efx/build-web}
case "$EFX_WEB_BUILD" in
  /*) ;;
  *) EFX_WEB_BUILD="$ROOT/$EFX_WEB_BUILD" ;;
esac

for f in player_web.js player_web.wasm player_web.data; do
  if [ ! -f "$EFX_WEB_BUILD/$f" ]; then
    echo "build-site: missing $EFX_WEB_BUILD/$f" >&2
    echo "Build the EFX web player first (target player_web) or set EFX_WEB_BUILD." >&2
    exit 1
  fi
done

npm run build:demo

rm -rf _site
mkdir -p _site/player
cp site-src/index.html site-src/runner.html _site/
touch _site/.nojekyll
cp "$EFX_WEB_BUILD/player_web.js" "$EFX_WEB_BUILD/player_web.wasm" "$EFX_WEB_BUILD/player_web.data" _site/player/
( cd demo && zip -q -r ../_site/demo-assets.zip main.js efx-ui.js fonts )

for f in _site/index.html _site/runner.html _site/player/player_web.js _site/player/player_web.wasm _site/player/player_web.data _site/demo-assets.zip; do
  if [ ! -f "$f" ]; then
    echo "build-site: missing output $f" >&2
    exit 1
  fi
done

echo "Site built at _site/"
