#!/bin/sh
# Rebuild the repo index and add the SmartSiri depiction links
set -e
cd "$(dirname "$0")"
dpkg-scanpackages -m debs /dev/null > Packages
sed -i '/^Depiction:/d; /^SileoDepiction:/d' Packages
sed -i '/^Package: com\.0xmanda\.smartsiri$/a Depiction: https://0xmanda.github.io/depictions/smartsiri.html\nSileoDepiction: https://0xmanda.github.io/depictions/smartsiri.json' Packages
gzip -9nc Packages > Packages.gz
bzip2 -9kf Packages
