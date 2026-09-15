# TrackMyOJT

## Overview
TrackMyOJT is an application designed to help students track their On-the-Job Training (OJT) hours and activities. It provides a convenient way to log daily shifts, monitor progress towards required hours, and generate reports.

## Features
- **Dashboard**: View real-time progress, total hours logged, and remaining hours.
- **Activity Logging**: Log daily activities, including start/end times, break durations, and task descriptions.
- **Profile Management**: Set up student profile, company details, and required OJT hours.
- **Reports**: Generate and view reports of logged activities.
- **Settings**:
    - Push Notifications & Reminders
    - Biometric/PIN Lock security
    - Dark Mode support
    - Backup & Restore data
    - Self-hosted OTA APK updates
- **Data Privacy**: All data is stored locally on your device.

## Usage
1. **Profile Setup**: Enter your name, school, course, company, and required hours on the Profile screen.
2. **Logging**: Use the "Log OJT Shift" feature to record your daily activities.
3. **Tracking**: Monitor your progress on the Dashboard.
4. **Reports**: View a summary of your activities in the Reports section.

## OTA Updates
TrackMyOJT can check a self-hosted update manifest, download a newer APK, and open Android's installer from the Profile screen.

Configure the manifest URL when building:

```properties
trackmyojt.versionCode=3
trackmyojt.versionName=1.1.1
trackmyojt.updateManifestUrl=https://kenth09.github.io/TrackMyOJT-app/update.json
```

The host-ready GitHub Pages files are in `docs/`. Enable GitHub Pages for the repository and publish from the `docs` folder. The manifest should look like this:

```json
{
  "versionCode": 3,
  "versionName": "1.1.1",
  "apkUrl": "https://kenth09.github.io/TrackMyOJT-app/TrackMyOJT-1.1.1.apk",
  "releaseNotes": "Bug fixes and improvements.",
  "apkSha256": "optional lowercase sha256",
  "minSdk": 24
}
```

Each OTA release must have a `versionCode` greater than the installed app, and the APK must be signed with the same signing key as the installed version.

### First-time activation

1. The confirmed GitHub repository is `kenth09/TrackMyOJT-app`. The app is configured to check `https://kenth09.github.io/TrackMyOJT-app/update.json`.
2. Upload hosting files to the existing repository's `docs` folder, keeping that folder name.
3. In the repository, open Settings > Pages. Select "Deploy from a branch", select your uploaded branch (usually `main`), select `/docs`, and save.
4. Wait for deployment to finish. Open your manifest URL in a browser: it must return JSON. Open the `apkUrl` from that JSON and confirm that it downloads the APK.
5. Install `docs/TrackMyOJT-1.1.1.apk` once on the phone to replace the old placeholder URL. This is a debug build for testing. For distribution, generate a signed release APK in Android Studio and keep that signing key for every future update. Do not commit signing keys or passwords.
6. Open Profile > App Updates > Check for Updates. With version code 3 installed and version code 3 hosted, "up to date" is the expected result.

GitHub publishing instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Publishing the next update

1. Increase `trackmyojt.versionCode` in `gradle.properties` (next: 4), and set the new version name (for example, `1.1.2`).
2. Build an APK with the same application ID and signing key as the installed app. Use a signed APK, not an Android App Bundle (`.aab`).
3. Place the APK in `docs` with a new filename, such as `TrackMyOJT-1.1.1.apk`.
4. Calculate its checksum in PowerShell:

   ```powershell
   (Get-FileHash -LiteralPath .\docs\TrackMyOJT-1.1.1.apk -Algorithm SHA256).Hash.ToLowerInvariant()
   ```

5. Update `docs/update.json` with the APK's actual version code, version name, download URL, checksum, and release notes. Keep `ota/update.json` synchronized if retaining that example. Update the download link in `docs/index.html` too.
6. Upload the changed hosting files to the publishing branch and wait for Pages deployment. Verify the live manifest and APK before testing on the phone.
7. On the older installed app, tap Check for Updates > Download & Install. If Android requests permission, allow TrackMyOJT to install unknown apps, return to the app, and tap Install Downloaded Update. Confirm installation in Android's installer.

Updates require user confirmation; they are not silent installations. A debug installation requires an APK signed with that same debug key. Switching to a different release key will not update that installation in place. Back up app data before any uninstall.

## Disclaimer
This application is designed solely for personal time tracking. Users are responsible for ensuring that all recorded hours align with official institution records. Please cross-reference your logs with your supervisor regularly.
