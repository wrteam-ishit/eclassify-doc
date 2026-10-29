---
sidebar_position: 6
title: "Change the app name"
sidebar_label: "App name"
---

# Change the app name

**You will:** set the name that appears under your app's icon on phones.

**You need:** the app project open in Android Studio (and Xcode on a Mac for iPhone).

:::info Set the name in three places
The same name must be set in **three** places so every screen matches: Android, iPhone, and the app's own settings. Do all three.
:::

## 1. Android

1. Open `@@paths.android_strings@@`.
2. Find the line named `@@paths.str_app_name@@` and replace `eClassify` with your app name:

   ```xml
   <string name="@@paths.str_app_name@@">My Marketplace</string>
   ```

<Shot id="app-name-01-android" alt="strings.xml with the app name entry highlighted" desc="The Android strings.xml file open in the editor with the app_name entry highlighted." size="1200x700" />

## 2. iPhone

1. Open the project in **Xcode**.
2. Type your app name into the **Display Name** field. (This is saved as `CFBundleDisplayName` in `@@paths.info_plist@@`.)

<Shot id="app-name-02-ios" alt="Xcode with the Display Name field highlighted" desc="Xcode, Runner target, General tab, Identity section, with the Display Name field highlighted." size="1200x700" />

## 3. The app's own settings

The name shown on the splash screen comes from `applicationName` in `@@paths.app_config@@`. You set it in [Connect to your Admin Panel](./app-config.md). Make sure it is the same name.

## Check it worked

After you run the app, the icon on the phone and the splash screen both show your name.

## Next

[Change the app version](./change-app-version.md).
