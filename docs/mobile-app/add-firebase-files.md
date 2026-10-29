---
sidebar_position: 4
title: "Add your Firebase files to the app"
sidebar_label: "Add your Firebase files"
---

# Add your Firebase files to the app

**You will:** place the two files Firebase gave you into your app project.

**You need:** the Android and iPhone configuration files you downloaded in [Create your Firebase project](./integrate-firebase.md).

## What the files are

They tell your app which Firebase project is yours.

| File | For | Put it here |
|------|-----|-------------|
| `google-services.json` | Android app | `@@paths.google_services_json@@` |
| `GoogleService-Info.plist` | iPhone app | `@@paths.google_service_info_plist@@` |

## Steps

1. Copy `google-services.json` into the `android/app` folder of your project, so the full location is `@@paths.google_services_json@@`.
2. Copy `GoogleService-Info.plist` into the `ios/Runner` folder, so the full location is `@@paths.google_service_info_plist@@`.

<Shot id="app-firebase-01-files" alt="Project folder tree with both Firebase files in place" desc="The project folder tree with google-services.json inside android/app and GoogleService-Info.plist inside ios/Runner, both highlighted." size="1200x700" />

:::caution Replace, do not add a second copy
If a file with the same name is already there, **replace** it with yours. Two copies, or a file with a different name, will not work.
:::

## Check it worked

Both files are in the folders above, and the **package name** in `google-services.json` and the **bundle ID** in `GoogleService-Info.plist` match what you set in [Set your package name](./change-package-name.md).

## Next

Run your app for the first time: [Run the app](./run-app.md).
