---
sidebar_position: 3
title: "Set your package name"
sidebar_label: "Set your package name"
---

# Set your package name

**You will:** give your app its own unique name, so Android and iPhone treat it as yours.

**You need:** the app project open in Android Studio.

:::caution Decide once
Choose your final name now. In the next pages you connect the app to Firebase with it, and the stores use it for good.
:::

A package name looks like `com.yourcompany.yourmarketplace`: lowercase, words separated by dots, no spaces. More about naming: <ExtLink k="package-name">package name guide</ExtLink>.

## Step 1. Get the project ready

In the Android Studio **Terminal** run:

```bash
flutter pub get
```

**On a Mac, if you will also build for iPhone**, run these too:

```bash
cd ios
pod install
cd ..
```

## Step 2. Change the Android package name

First, make sure the tool that renames the package is installed. This is safe to run even if it is already there:

```bash
dart pub add --dev change_app_package_name
```

Then run this, replacing `com.yourcompany.yourmarketplace` with your name:

```bash
dart run change_app_package_name:main com.yourcompany.yourmarketplace
```

## Step 3. Change the iPhone bundle ID (Mac only)

1. Open the `ios` folder of the project in **Xcode**.
2. Select **Runner**, then **Targets**, then **General**, then **Identity**.
3. Type your name into **Bundle Identifier**.

<Shot id="app-package-01-xcode-bundle" alt="Xcode showing the Bundle Identifier field" desc="Xcode, Runner target, General tab, Identity section, with the Bundle Identifier field highlighted." size="1200x700" />

## Check it worked

The command in Step 2 finishes without errors. On a Mac, Xcode shows your name under Bundle Identifier.

## Next

Connect the app to your Admin Panel: [App configuration](./app-config.md).
