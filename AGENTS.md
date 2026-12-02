# Maintaining Carmen’s Candy Shop

Start with [Android release and recovery](docs/ANDROID_RELEASE.md).
Read the latest public GitHub release and its update.json before choosing a new version.

- Keep the Android package ID, WebView save origin and installed signing identity stable.
- Keep the board and action controls inside the usable viewport. Settings, the level map and rewards are independently scrollable.
- Use the current release signing key for updates. Keep private signing material out of commits and release assets.
- Publish the verified APK and generated update.json together. The public release is the app's update feed.
- Update the recovery document when signing custody or publishing changes.
