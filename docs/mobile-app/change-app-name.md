---
sidebar_position: 6
title: "Change the app name"
sidebar_label: "App name"
---

# Change the app name

**You will:** set the name that appears under your app's icon on phones.

**You need:** the app project open in Android Studio (and Xcode on a Mac for iPhone).

## Android

1. Open `@@paths.android_manifest@@`.
2. Find the app label and replace the text `eClassify` with your app name, as in the picture.

<Shot id="app-name-01-android" alt="AndroidManifest.xml with the app name highlighted" desc="The Android manifest file open in the editor with the app label (the app name) highlighted." size="1200x700" />

## iPhone

1. Open the project in **Xcode**.
2. Type your app name into the **Display Name** field, as in the picture.

<Shot id="app-name-02-ios" alt="Xcode with the Display Name field highlighted" desc="Xcode, Runner target, General tab, Identity section, with the Display Name field highlighted." size="1200x700" />

## Splash screen name

The name on the splash screen comes from `@@paths.app_config@@`. You already set `applicationName` in [Connect to your Admin Panel](./app-config.md).

## Check it worked

After you run the app, the icon on the phone shows your name.

## Next

[Change the app version](./change-app-version.md).
