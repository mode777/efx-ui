#!/bin/sh
# Assemble the standalone demo resource root under demo/.
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$ROOT"

rm -rf demo
mkdir -p demo/fonts
cp dist/efx-ui.js demo/efx-ui.js
cp fonts/ChakraPetch-Regular.ttf fonts/ChakraPetch-SemiBold.ttf fonts/OFL.txt demo/fonts/
cp examples/demo/main.js demo/main.js
node --check demo/main.js
node --check demo/efx-ui.js
echo "Demo built at demo/"
