---
sidebar_position: 2
title: "Troubleshooting"
---

# Troubleshooting

Find what you **see**, then follow the fix. If it does not help, [contact our support team](../support/index.md) with a screenshot of the error.

:::info Before you write to us
Check the [FAQs](../faqs/index.md), and check that your version is the latest in the [change log](../change-log.md).
:::

## Admin Panel

### The installation wizard does not open, or the address needs an extra folder name

You uploaded the **Admin Panel folder itself** instead of what is **inside** it. Upload the contents of the folder into your sub-domain's folder. See [Upload the Admin Panel files](../admin-panel/prerequisite.mdx).

### Errors after you upload and extract the files

Check two things on your server:
- The **PHP version** is **@@php@@ or higher**.
- The **`exif`** PHP extension is turned on.

A lower PHP version, or a missing `exif`, causes errors. Ask your host to change them if you cannot.

### "Unknown host" while setting up the database

The **`nd_pdo_mysql`** PHP extension is probably not installed. Install it and try again.

### Scheduled tasks do not run (cron job)

1. Check the address in the command is exactly your Admin Panel's, with `https://`.
2. Ask your host whether `curl` or `wget` is available.
3. Make sure your hosting plan allows cron jobs.
4. Look at your server's error log.

More: [Set up the cron job](../admin-panel-config/cron-job-setup.md).

### Phone codes do not arrive with Twilio

A Twilio **trial** account only sends to numbers you have verified in Twilio. Verify your own number first, or use a paid account. See [Twilio](../admin-panel-config/twilio-setup.md).

### Location search fails with `REQUEST_DENIED`

This applies if you use Google Maps. Check that the **server key** allows every API listed on the page, and that all of them are enabled in your Google project. See [Google Maps keys](../admin-panel-config/google-maps-setup.md).

## Mobile App

### The app shows an error about loading data

Check `hostUrl` in the app settings. It must be your Admin Panel address, with `https://` and **no slash at the end**. See [Connect to your Admin Panel](../mobile-app/app-config.md).

### The app will not build or start

Run these in the project folder, **in this order**:

```bash
flutter clean
flutter pub get
```

If a package still seems broken:

```bash
flutter clean
flutter pub cache repair
flutter pub get
```

More fixes: [Run the app](../mobile-app/run-app.md).

### Phone sign-in or Google sign-in does not work on Android

Firebase needs your app's **SHA1 and SHA256** keys. Your **release** build and the Google Play signing key have different keys from your test build. Add them in Firebase, then run `flutterfire configure` again. See [Connect your app to Firebase](../mobile-app/add-firebase-files.mdx) and [Build your Android app](../mobile-app/generate-release-version.mdx).

### "Keystore file not found" or "Wrong password" when building for Android

The `.jks` file must be in `@@paths.android_app_dir@@` and `storeFile` must match its name exactly. The passwords in `@@paths.android_key_properties@@` must match the ones you chose when you created the key.

### The iPhone build error mentions iCloud

eClassify does not use iCloud. In Xcode open **Runner**, then **Signing & Capabilities**, and delete the **iCloud** capability.

### iPhone signing fails

In Xcode tick **Automatically manage signing** and choose your team again. Also check that the **Bundle Identifier** matches your app in App Store Connect. See [Build the iPhone app](../mobile-app/build-ios.md).

### Shared links do not open the app

Deep links need your **website**. Check that `shareDomain` is your website address, and that the scheme, domain and files match everywhere. See [Open the app from shared links](../mobile-app/deep-link.md).

## Website

### The website shows an error about loading data

Check the Admin Panel address in the website settings. See [Connect the website to your Admin Panel](../web-setup/set-domain-url.md).

### The website will not start on your server

Run `pm2 logs`, read the last lines, and send us a screenshot. See [Put the website on your server](../web-setup/deploy-to-server.md).

## Updating

### The system update fails

Check that your server's PHP version is **@@php@@ or higher** and that the `exif` extension is on. Take a backup before you try again. See [Update the Admin Panel](../admin-panel-config/admin-system-update.md).
