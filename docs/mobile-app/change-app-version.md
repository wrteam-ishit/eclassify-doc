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

<Shot id="app-version-01-pubspec" alt="pubspec.yaml with the version line highlighted" desc="pubspec.yaml open with the version: 1.0.0+1 line highlighted and the parts before and after the + labelled." size="1200x700" />

The same line sets the iPhone version. On an iPhone, `A.B.C` is the *short version* and `X` is the *build number*.

<Shot id="app-version-02-pubspec-ios" alt="pubspec.yaml version line labelled for iPhone" desc="Same pubspec.yaml version line, labelled to show which part is the iPhone short version and which is the build number." size="1200x700" />

### Extra step for iPhone (Mac only)

1. Open the iOS project in **Xcode**.
2. Go to **Runner**, then **Build Settings**.
3. Search for `FLUTTER_BUILD_NAME` and `FLUTTER_BUILD_NUMBER`.
4. Set them to match the version you chose.

<Shot id="app-version-03-xcode-build-settings" alt="Xcode Build Settings with FLUTTER_BUILD_NAME and FLUTTER_BUILD_NUMBER" desc="Xcode, Runner, Build Settings, search box containing FLUTTER_BUILD, with both settings visible." size="1200x700" />

## Check it worked

After running the app, the version in your phone's app info matches.

## Next

[Change the app logo](./change-app-logo.md).
