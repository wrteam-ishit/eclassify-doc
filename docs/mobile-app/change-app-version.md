---
sidebar_position: 7
title: "Change the app version"
sidebar_label: "App version"
---

# Change the app version

**You will:** set the version number of your app. You do this again for every update you publish.

**You need:** the app project open in Android Studio.

## What a version looks like

A version is written `A.B.C+X`, for example `1.0.0+1`.

| Part | Meaning | Example |
|------|---------|---------|
| `A.B.C` | The version people see | `1.0.0` |
| `X` (after the `+`) | A build number. It must **go up by 1** with every upload to a store. | `1`, `2`, `3` |

## Steps

1. Open `pubspec.yaml` in the main folder.
2. Find the line starting `version:` and change it, for example `version: 1.0.0+1`.
3. Run this in the **Terminal** so the change is picked up:

   ```bash
   flutter pub get
   ```

![Android Version Change](/images/app/android_version_change.png)

The same line sets the iPhone version. On an iPhone, `A.B.C` is the *short version* and `X` is the *build number*.

![iOS Version Change](/images/app/ios_version_change.png)

### Extra step for iPhone (Mac only)

1. Open the iOS project in **Xcode**.
2. Go to **Runner**, then **Build Settings**.
3. Search for `FLUTTER_BUILD_NAME` and `FLUTTER_BUILD_NUMBER`.
4. Set them to match the version you chose.

![iOS Build Settings](/images/app/change_version_ios1.png)

## Check it worked

After running the app, the version in your phone's app info matches.

## Next

[Change the app logo](./change-app-logo.md).
