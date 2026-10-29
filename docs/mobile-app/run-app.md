---
sidebar_position: 5
title: "Run the app"
sidebar_label: "Run the app"
---

# Run the app

**You will:** start your app on a phone or an emulator and see your marketplace running.

**You need:** the previous pages done, and either an **Android phone** with a USB cable or an **emulator** (a pretend phone on your computer).

## Step 1. Pick where to run it

- **Android phone:** turn on **Developer options** and **USB debugging** in your phone's settings, then plug it into your computer.
- **Android emulator:** in Android Studio open **Device Manager** and create or start a virtual device.
- **iPhone simulator:** needs a Mac. Open Xcode and start a simulator.

Check that Flutter can see it. Open the Android Studio **Terminal** and run:

```bash
flutter devices
```

Your phone or emulator should appear in the list.

## Step 2. Run

```bash
flutter run
```

The first run takes several minutes. Then your app opens on the phone or emulator.

<Shot id="app-run-01-first-launch" alt="App splash screen on an emulator" desc="eClassify splash screen on an Android emulator or phone, showing the app name and logo." size="800x1600" />

## Check it worked

The app opens and shows ads or categories from your Admin Panel. If it shows an error about loading data, check `hostUrl` in [Connect to your Admin Panel](./app-config.md).

## If something goes wrong

Common fixes, run in the project folder. **Try them in this order.**

**General clean-up**

```bash
flutter clean
flutter pub get
```

**If a package seems broken**

```bash
flutter clean
flutter pub cache repair
flutter pub get
```

**iPhone build errors (Mac only)**

```bash
flutter clean
rm -rf ios/Pods
rm -rf ios/.symlinks
rm -rf ios/Flutter/Flutter.framework
rm -f ios/Podfile.lock
cd ios
pod deintegrate
rm -rf ~/Library/Developer/Xcode/DerivedData
pod install
pod update
cd ..
flutter pub get
```

**Make an Android installer file you can share**

```bash
flutter build apk --split-per-abi
```

The file is in `build/app/outputs/flutter-apk/`.

## Next

Make the app yours: [App name](./change-app-name.md), then logo, colours and more.
