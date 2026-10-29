---
sidebar_position: 4
title: "Add your Firebase files to the app"
sidebar_label: "Add your Firebase files"
---

# Add your Firebase files to the app

:::caution Draft
The exact folders for these files are being confirmed against the app code. Until then, follow the shared Firebase guide linked below, which covers the standard locations.
:::

**You will:** place the two files Firebase gave you into your app project.

**You need:** the Android and iPhone configuration files you downloaded in [Create your Firebase project](./integrate-firebase.md).

## What the files are

| File | For | Name |
|------|-----|------|
| Android configuration | Android app | `google-services.json` |
| iPhone configuration | iPhone app | `GoogleService-Info.plist` |

They tell your app which Firebase project is yours.

## Step 1. Put the files in the project

Follow the file placement steps in the <ExtLink k="firebase">shared Firebase guide</ExtLink>.

<Shot id="app-firebase-01-files" alt="Android Studio project tree showing google-services.json inside the android/app folder" desc="Android Studio Project panel with google-services.json highlighted in its folder, and GoogleService-Info.plist in the ios/Runner folder. Blur nothing, filenames only." size="1200x700" />

## Check it worked

Both files are in your project, and your Android package name and iPhone bundle ID match what you registered in Firebase.

## Next

Run your app for the first time: [Run the app](./run-app.md).
