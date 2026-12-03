# Continue Carmen’s Candy Shop from GitHub

Clone [the public repository](https://github.com/JustTrySomthing/carmens-candy-shop).
Open it in Android Studio or build a development APK with JDK 17 and Android SDK
Platform 35 using `./gradlew :app:assembleDebug`. The game UI is in
`app/src/main/assets`. For local browser testing, serve that folder over HTTP.
The development APK uses a development signature.

The published app uses:

| Setting | Value |
| --- | --- |
| Package ID | `com.bonbonalley.game` |
| Browser origin used by Android saves | `https://appassets.androidplatform.net` |
| Public certificate | [release-certificate.pem](../signing/release-certificate.pem) |
| Certificate SHA-256 | `11bd795115d5bee1d691a581471552cc7fc77bcf5767a8663b415538a3658a1a` |
| Update metadata | [latest/update.json](https://github.com/JustTrySomthing/carmens-candy-shop/releases/latest/download/update.json) |
| Latest signed APK | [carmens-candy-shop.apk](https://github.com/JustTrySomthing/carmens-candy-shop/releases/latest/download/carmens-candy-shop.apk) |

Preserve these values and the local save format. A signed update with a higher
version code replaces the existing app in place and preserves its data.

## Signing custody

The public certificate identifies valid updates. To release an update, the
maintainer needs the original private signing key and its credentials.
Keep that material in an owner-controlled encrypted backup or in the repository's
protected GitHub Actions environment. Never place private key material in Git,
release assets, or logs.

### Provision GitHub signing

Create an Actions environment called `android-release`, restrict it to the
`main` branch, and add the following environment secrets using the original key.
Only grant release access to maintainers authorized to sign updates.

| Secret | Value |
| --- | --- |
| `CARMENS_RELEASE_KEYSTORE` | Base64 of the original signing keystore |
| `CARMENS_STORE_PASSWORD` | Keystore password |
| `CARMENS_KEY_ALIAS` | Key alias |
| `CARMENS_KEY_PASSWORD` | Key password |

For example, from a trusted terminal with GitHub CLI access to environment secrets:

```sh
base64 -w 0 /secure/path/carmens-release.p12 |
  gh secret set CARMENS_RELEASE_KEYSTORE -R JustTrySomthing/carmens-candy-shop -e android-release
for name in CARMENS_STORE_PASSWORD CARMENS_KEY_ALIAS CARMENS_KEY_PASSWORD; do
  gh secret set "$name" -R JustTrySomthing/carmens-candy-shop -e android-release
done
```

**Custody status as of the 1.8 release:** The original key signed the release in
the existing build workspace. The public repository contains its certificate
and release tooling. GitHub denied the credential permission to provision the
protected signing environment, so its secrets are still pending. Transfer the
original key to durable protected custody before retiring that workspace.
Creating a replacement key would prevent existing installs from updating.

## Publish an update

1. Increase both `versionCode` and `versionName` in `app/build.gradle`. Check
   [the latest release](https://github.com/JustTrySomthing/carmens-candy-shop/releases/latest)
   first. Push the finished source to `main`.
2. With signing secrets provisioned, run **Signed Android release** from Actions
   on `main`. The workflow builds with the stored key and calls the same
   verification and publishing script used below.
3. For a local release, set `CARMENS_KEYSTORE` to the secure keystore path and
   supply `CARMENS_STORE_PASSWORD`, `CARMENS_KEY_ALIAS`, and
   `CARMENS_KEY_PASSWORD` through a secure environment. Build and publish:

```sh
./gradlew :app:assembleRelease
tools/publish-android-release.sh app/build/outputs/apk/release/app-release.apk
```

The publish script verifies the signature against the public certificate, checks
that the version code increases, then publishes the APK and matching SHA-256
metadata together. Confirm the latest public release and both downloads after
publication. On a fresh device, install the latest APK once. Subsequent
versions appear in the game through Settings. **Check for Update** downloads and
verifies a newer release, then opens the Android installer. Android may first
ask the player to allow installs from Carmen’s Candy Shop. The player can also
manage that one-time setting in the **Install permission** link in **Settings → App Updates**.
Android remembers the setting and still handles the final install confirmation.
Automatic checks run in the background and stage updates for later installation.
