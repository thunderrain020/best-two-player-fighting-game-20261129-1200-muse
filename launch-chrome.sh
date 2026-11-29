#!/bin/bash
# Launch headless Chrome with CDP on :9222 for Anvil & Silk screenshot capture.
# This VM's Chromium build requires the Hatch WebGL domain policy flags.
CH=/opt/meta-chromium/chrome
POL=/var/lib/hatch-browser/rootfs-base/usr/share/hatch/chromium/webgl-allowed-domains.txt
SHA=$(sha256sum "$POL" | cut -d' ' -f1)
EXTRA="$@"
exec "$CH" --headless=new --disable-gpu --no-sandbox --disable-dev-shm-usage \
  --user-data-dir=/tmp/chrome-fight --no-first-run --window-size=1280,720 \
  --force-device-scale-factor=1 --no-proxy-server --allow-file-access-from-files \
  --hatch-webgl-allowed-domains-file="$POL" --hatch-webgl-allowed-domains-sha256="$SHA" \
  --remote-debugging-port=9222 about:blank $EXTRA
