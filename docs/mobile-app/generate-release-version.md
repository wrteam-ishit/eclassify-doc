---
sidebar_position: 20
title: "Build your Android app"
sidebar_label: "Build the Android app"
---

# Build your Android app

**You will:** create the signed file you upload to Google Play.

**You need:** the app set up in stage 5, and Java installed (you did this in [Install Flutter and Java](./setup-jdk.mdx)).

## Before you build: checklist

Go through this list first. Fixing these after you publish is much harder.

- [ ] **Package name** is final and matches Firebase ([Set your package name](./change-package-name.md)).
- [ ] **Version** is set ([App version](./change-app-version.md)). Each upload must have a higher build number than the last.
- [ ] **Admin Panel address** in `@@paths.app_config@@` is your live `https://` address, not a test one.
- [ ] **AdMob:** if you use ads, you replaced Google's test App ID with your own ([AdMob](./admob-settings.md)).
- [ ] **Google Maps:** if you chose Google, your Android key is set ([Google Maps keys](./google-map.md)).
- [ ] **Firebase files** are in place ([Connect your app to Firebase](./add-firebase-files.mdx)).

## Step 1. Create your signing key (keystore)

Google Play needs every app to be **signed** with a private key. This one file proves the app is really yours, and you need it for **every future update**.

1. Open a terminal in the folder `@@paths.android_app_dir@@` of your project.
2. Run the command for your computer. Replace `YOUR-KEYSTORE-FILE` and `YOUR-ALIAS` with names you choose.

   **Mac or Linux:**

   ```bash
   keytool -genkey -v -keystore YOUR-KEYSTORE-FILE.jks -keyalg RSA -keysize 2048 -validity 10000 -alias YOUR-ALIAS
   ```

   **Windows:**

   ```bash
   keytool -genkey -v -keystore YOUR-KEYSTORE-FILE.jks -storetype JKS -keyalg RSA -keysize 2048 -validity 10000 -alias YOUR-ALIAS
   ```

3. Answer the questions. When it asks for a **password**, choose a strong one and **write it down**. Note your alias too.

:::danger Back this file up today
- Save a copy of the `.jks` file and its passwords in a safe place **outside** the project (for example a password manager).
- If you lose them you can **never update your app on Google Play**.
- Never share them or upload them anywhere public.
:::

## Step 2. Tell the app about your key

1. Put the `.jks` file in the folder `@@paths.android_app_dir@@`.
2. Open `@@paths.android_key_properties@@` and fill it in with the values you chose:

   ```text
   storePassword=YOUR_KEYSTORE_PASSWORD
   keyPassword=YOUR_KEY_PASSWORD
   keyAlias=YOUR-ALIAS
   storeFile=YOUR-KEYSTORE-FILE.jks
   ```

<Shot id="app-release-01-key-properties" alt="key.properties file filled in with keystore details" desc="The key.properties file open in the editor with the four lines filled in using example values. Blur any real password." size="1200x600" />

3. Check that `@@paths.android_build_gradle@@` uses this key for release builds. In the `buildTypes` section, the `release` part should use the `release` signing key, **not** `debug`:

   ```kotlin
   buildTypes {
       release {
           signingConfig = signingConfigs.getByName("release")
       }
   }
   ```

## Step 3. Add your release key to Firebase

Google sign-in, phone codes and notifications on Android only work if Firebase knows your app's **SHA1 and SHA256** fingerprints. Your **release** key has different ones from the test key you used so far.

1. Show them with this command (use your own file name and alias):

   ```bash
   keytool -list -v -keystore YOUR-KEYSTORE-FILE.jks -alias YOUR-ALIAS
   ```

2. Copy the **SHA1** and **SHA256** lines.
3. Add them in Firebase: <ExtLink k="firebase-sha-keys">follow the SHA keys steps</ExtLink>.

4. **Run `flutterfire configure` again** after adding the keys (see [Connect your app to Firebase](./add-firebase-files.mdx), Step 6), then build.

:::note If you use Play App Signing
Google Play can re-sign your app with its own key. After your first upload, open **Play Console, Setup, App signing** and also add the SHA1 and SHA256 shown there to Firebase.
:::

## Step 4. Build

In the project folder run:

```bash
flutter build appbundle --release
```

This makes an **app bundle** (`.aab`), the file Google Play asks for. It is saved at:

```text
build/app/outputs/bundle/release/app-release.aab
```

:::info Want an APK instead?
An APK is useful to install directly on a phone for testing, or to share outside Google Play:

```bash
flutter build apk --release
```

It is saved at `build/app/outputs/flutter-apk/app-release.apk`.
:::

## Check it worked

The command ends with "Built build/app/outputs/…" and the file exists in that folder.

## If something goes wrong

- **"Keystore file not found":** the `.jks` file must be in `@@paths.android_app_dir@@`, and `storeFile` must match its name exactly.
- **"Wrong password":** the passwords in `@@paths.android_key_properties@@` must match what you typed when you created the key.
- **Signing errors:** check that the release build uses the `release` signing key, as in Step 2.

## Next

Building for iPhone too? [Build the iPhone app](./build-ios.md). Otherwise go to [publish your app](./app-deployment.md).
