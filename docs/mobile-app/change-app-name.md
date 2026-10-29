---
sidebar_position: 6
title: "Change the app name"
sidebar_label: "App name"
---

# Change the app name

**You will:** set the name that appears under your app's icon on phones.

**You need:** the app project open in Android Studio (and Xcode on a Mac for iPhone).

## Android

1. Open `android/app/src/main/AndroidManifest.xml`.
2. Find the app label and replace the text `eClassify` with your app name, as in the picture.

![Android App Name](/images/app/androidAppName.png)

## iPhone

1. Open the project in **Xcode**.
2. Type your app name into the **Display Name** field, as in the picture.

![iOS App Name](/images/app/iosAppName.png)

## Splash screen name

The name on the splash screen comes from `lib/app_config.dart`. You already set `applicationName` in [Connect to your Admin Panel](./app-config.md).

## Check it worked

After you run the app, the icon on the phone shows your name.

## Next

[Change the app version](./change-app-version.md).
