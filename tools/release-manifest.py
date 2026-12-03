"""Generate the update metadata from the exact APK being released."""
import argparse
import hashlib
import json
import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZipFile


class PageAssets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.names = set()

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        reference = attributes.get("src") if tag == "script" else None
        if tag == "link" and attributes.get("rel") == "stylesheet":
            reference = attributes.get("href")
        if reference:
            self.names.add(urlsplit(reference).path.lstrip("/"))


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

# Android serves only explicit paths through MainActivity's local WebView client.
activity = Path(__file__).resolve().parents[1] / "app/src/main/java/com/bonbonalley/game/MainActivity.java"
allowed = set(re.findall(r'case "/([^"]+)":', activity.read_text(encoding="utf-8")))
with ZipFile(args.apk) as apk:
    packaged = set(apk.namelist())
    for page in ("index.html", "bonus.html"):
        references = PageAssets()
        try:
            references.feed(apk.read(f"assets/{page}").decode("utf-8"))
        except KeyError:
            parser.error(f"APK is missing {page}.")
        for name in sorted(references.names | {page}):
            if name not in allowed:
                parser.error(f"{page} requires {name}, which the Android WebView does not serve.")
            if f"assets/{name}" not in packaged:
                parser.error(f"{page} requires {name}, which the APK does not contain.")

with args.apk.open("rb") as release:
    checksum = hashlib.file_digest(release, "sha256").hexdigest()
metadata = {"versionCode": int(package.group(2)), "versionName": package.group(3), "sha256": checksum}
args.apk.with_name("update.json").write_text(json.dumps(metadata, indent=2) + "\n", encoding="utf-8")
