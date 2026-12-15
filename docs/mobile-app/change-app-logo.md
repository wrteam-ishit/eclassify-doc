---
sidebar_position: 8
title: "Change the app logo"
sidebar_label: "App logo"
---

# Change the app logo

**You will:** replace the eClassify icon with your own logo on the phone's home screen.

**You need:** your logo as a square image (PNG or SVG, at least 1024 x 1024 pixels is best), and the app project open on your computer.

The icon is not changed from the Admin Panel or a setting. You make your icon files with a free website, then copy them into the project.

## Step 1. Make your icon files

1. Open [icon.kitchen](https://icon.kitchen/) in your browser.
2. Upload your logo, or pick one of its image or text options.
3. Adjust the **background colour** and **padding** until the preview looks right. Android phones crop icons into shapes (circle, square, and so on), so keep your logo away from the edges.
4. Click **Download**. You get a `.zip` file with icons for Android and iPhone. Unzip it.

<Shot id="app-logo-01-iconkitchen" alt="icon.kitchen with a logo uploaded and the Download button highlighted" desc="icon.kitchen editor with a sample logo uploaded, the preview of the Android and iPhone icons visible, and the Download button highlighted." size="1200x700" />

## Step 2. Replace the Android icon

1. In the unzipped folder, open the `android` folder. Inside you will see folders starting with `mipmap-`.
2. In your project, open `android/app/src/main/res`.
3. Copy the `mipmap-` folders from the download into it, and choose **Replace** when your computer asks about files with the same names.

## Step 3. Replace the iPhone icon (Mac only)

1. In the unzipped folder, open the `ios` folder and find the **AppIcon** folder (it ends in `.appiconset`).
2. In your project, open `ios/Runner/Assets.xcassets`.
3. Delete the existing `AppIcon.appiconset` folder and copy the new one in its place.

## Step 4. Run the app again

Stop the app and start it again so the new icon is picked up:

```bash
flutter clean
flutter run
```

<Shot id="app-logo-02-result" alt="Phone home screen showing the new app icon" desc="Phone home screen with the app's new custom icon visible among other apps." size="800x800" />

## Check it worked

Your logo shows on the phone's home screen, in place of the eClassify icon.

:::tip The icon looks old
Phones keep icons in a cache. Uninstall the app from the phone, then run it again.
:::

## Next

[Change the splash screen image](./change-splash-image.md).
