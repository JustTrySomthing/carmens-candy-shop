Carmen’s Candy Shop

An Android puzzle game with 1,000 levels across 126 districts.
Tap groups of two or more matching candies to fill orders. Groups of 5, 7,
and 10 or more make a Soda Rocket, Bonbon Bomb, and Rainbow Drop.
Adjacent specials combine, and surprise specials can drop during play.
Candy Paint recolors a candy to grow its largest neighboring group.
Claim supplies through Star rewards in Settings. Campaign progress,
the current board, rewards, and preferences are stored on the device.
Existing saved boards switch to tap controls. A board without a legal
tap reshuffles once without spending a move.

Install and update
Download carmens-candy-shop.apk from the latest GitHub release and open
it on Android 8.0 or later. Android may ask you to allow installs from
the app that opened the APK. Follow Android's install confirmation.

Automatic updates are enabled by default. The app schedules a daily
network check and checks when opened if its last successful check was
at least a day ago. Android can defer background jobs when offline or
restricted. The app prepares verified updates automatically. Use the
Settings gear to check manually or to start the Android installer.
Android's install confirmation preserves the user's choice.

Development
Open the directory in Android Studio and install SDK Platform 35.
The Gradle wrapper builds the Android app. The browser game lives in
app/src/main/assets and can be served from a local HTTP server.
Bundled font licenses are included there.

Campaign content
The original 24 levels live in engine.js. campaign.js contains the later
districts. Each district has a name, artwork theme, description, and an
ordered list of stops. A stop stores its title, move limit, candy order,
palette size, frosting grid, and opening candy placements. In a frosting
grid, a dot is a plain tile, f adds one layer, and g adds two layers.

Levels use their position in this list as the save ID. Append new levels
and districts in release order so existing saves keep their meaning.
Playtest order targets and move limits before releasing a new batch.

Releasing an update
1. Increase versionCode and set a new versionName in app/build.gradle.
2. Build the release APK using the existing app signing key. The updater
   checks the package name, increasing version code, SHA-256, and signer.
   Keep the signing key and passwords outside the repository.
3. Copy the signed APK to a release directory as carmens-candy-shop.apk.
4. Run python3 tools/release-manifest.py PATH_TO_APK --aapt2 PATH_TO_AAPT2.
   It produces update.json alongside the APK.
5. Publish both files to a public non-prerelease GitHub release named
   vVERSION, such as v1.6, and mark the release as latest.

Release and recovery
See docs/ANDROID_RELEASE.md for the existing signing identity, GitHub Actions
setup, release tooling, and the steps a future maintainer should follow.
