#!/usr/bin/env bash
# Publish only a correctly signed, newer APK. Usage: APK_PATH [SDK_BUILD_TOOLS_PATH]
set -euo pipefail

repo=JustTrySomthing/carmens-candy-shop
source_root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
apk=$(realpath -- "${1:?Specify the signed release APK}")
build_tools=${2:-"${ANDROID_HOME:?Set ANDROID_HOME or supply the build-tools directory}/build-tools/35.0.0"}
commit=$(git -C "$source_root" rev-parse HEAD)
remote_commit=$(gh api "repos/$repo/commits/main" --jq '.sha')
if [[ "$commit" != "$remote_commit" ]]; then
  echo 'Publish from the exact source commit at GitHub main.' >&2
  exit 1
fi

expected=$(openssl x509 -in "$source_root/signing/release-certificate.pem" -outform DER | sha256sum | cut -d' ' -f1)
signer=$("$build_tools/apksigner" verify --print-certs "$apk" | awk '/certificate SHA-256 digest:/{print $NF}')
if [[ "$signer" != "$expected" ]]; then
  echo 'APK signer differs from the installed app’s signing certificate.' >&2
  exit 1
fi

release_dir=$(mktemp -d)
trap 'rm -rf -- "$release_dir"' EXIT
cp -- "$apk" "$release_dir/carmens-candy-shop.apk"
python3 "$source_root/tools/release-manifest.py" "$release_dir/carmens-candy-shop.apk" --aapt2 "$build_tools/aapt2"
gh release download --repo "$repo" --pattern update.json --output "$release_dir/previous.json"
version=$(python3 - "$release_dir" <<'PY'
import json
import pathlib
import sys

directory = pathlib.Path(sys.argv[1])
previous = json.loads((directory / 'previous.json').read_text())
current = json.loads((directory / 'update.json').read_text())
if current['versionCode'] <= previous['versionCode']:
    sys.exit('The version code must be greater than the latest public release.')
print(current['versionName'])
PY
)
printf 'Download **carmens-candy-shop.apk** on Android and open it to install. Install over an existing Carmen’s Candy Shop to keep your progress.\n' > "$release_dir/notes.md"
gh release create "v$version" \
  --repo "$repo" --target "$commit" --latest \
  --title "Carmen’s Candy Shop $version" --notes-file "$release_dir/notes.md" \
  "$release_dir/carmens-candy-shop.apk" "$release_dir/update.json"
