"""Generate the update metadata from the exact APK being released."""
import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("apk", type=Path)
parser.add_argument("--aapt2", default="aapt2")
args = parser.parse_args()
if args.apk.name != "carmens-candy-shop.apk":
    parser.error("The release asset must be named carmens-candy-shop.apk.")
badging = subprocess.check_output([args.aapt2, "dump", "badging", str(args.apk)], text=True)
package = re.search(r"package: name='([^']+)' versionCode='([1-9][0-9]*)' versionName='([0-9]+(?:\.[0-9]+){1,3})'", badging)
if not package or package.group(1) != "com.bonbonalley.game":
    parser.error("Invalid release package or version.")
with args.apk.open("rb") as release:
    checksum = hashlib.file_digest(release, "sha256").hexdigest()
metadata = {"versionCode": int(package.group(2)), "versionName": package.group(3), "sha256": checksum}
args.apk.with_name("update.json").write_text(json.dumps(metadata, indent=2) + "\n", encoding="utf-8")
