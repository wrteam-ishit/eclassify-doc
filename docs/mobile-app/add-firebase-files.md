---
sidebar_position: 4
title: "Connect your app to Firebase"
sidebar_label: "Connect to Firebase"
---

# Connect your app to Firebase

**You will:** connect your app project to your Firebase project, which creates the two Firebase files in your app.

**You need:** your package name set ([Set your package name](./change-package-name.md)), the sign-in methods you want switched on in Firebase (stage 3), and the app project open in Android Studio.

:::tip Why now?
The Firebase files record which sign-in methods are on. Because you switched them on first, you create the files once and they are already up to date.
:::

## Step 1. Install the Firebase tools

Run these in the **Terminal** tab of Android Studio.

1. Install the **Firebase CLI** by following [Google's install page](https://firebase.google.com/docs/cli). If you already have Node.js, this one command does it:

   ```bash
   npm install -g firebase-tools
   ```

2. Install the **FlutterFire** tool:

   ```bash
   dart pub global activate flutterfire_cli
   ```

:::note "Command not found" later?
When the FlutterFire install finishes, it may warn that a folder is not on your PATH. Add the folder it names to your PATH, then close and reopen the terminal.
:::

## Step 2. Sign in to Firebase

```bash
firebase login
```

Your browser opens. Sign in with the **same Google account** you used to create the project.

## Step 3. Connect the app

1. Make sure the terminal is in your app project folder, then run:

   ```bash
   flutterfire configure
   ```

2. Choose the Firebase project you created in stage 3. Use the arrow keys and press **Enter**.
3. When asked for platforms, keep **android** and **ios** selected. The website is connected separately, so you do not need **web** here.
4. Check that the package name and bundle ID it shows are yours.
5. If it asks to overwrite existing Firebase files, answer **yes**.

<Shot id="app-firebase-03-configure" alt="Terminal running flutterfire configure with the project and platforms chosen" desc="Terminal during flutterfire configure showing the project selected and android and ios ticked. Blur project ids." size="1200x700" />

## Step 4. Check the two files

| File | For | You should find it here |
|------|-----|-------------------------|
| `google-services.json` | Android app | `@@paths.google_services_json@@` |
| `GoogleService-Info.plist` | iPhone app | `@@paths.google_service_info_plist@@` |

<Shot id="app-firebase-01-files" alt="Project folder tree with both Firebase files in place" desc="The project folder tree with google-services.json inside android/app and GoogleService-Info.plist inside ios/Runner, both highlighted." size="1200x700" />

## Step 5. Android: add your SHA keys

Google sign-in and phone codes need your app's **SHA1** and **SHA256** fingerprints.

1. In the terminal, from your project folder, run:

   **Mac or Linux:**

   ```bash
   cd android
   ./gradlew signingReport
   ```

   **Windows:**

   ```bash
   cd android
   gradlew signingReport
   ```

2. In the output, find the **debug** section and copy the **SHA1** and **SHA-256** lines.
3. Go back to your project folder:

   ```bash
   cd ..
   ```

4. In the Firebase console open **Project settings**, then the **General** tab. Under **Your apps** choose your Android app, click **Add fingerprint**, and add each key.

These are your **test** keys. You add the release keys later, when you [build the app for the store](./generate-release-version.md).

## Step 6. Refresh the files

Adding SHA keys changes what is inside the Firebase files. Run this again and answer the same way:

```bash
flutterfire configure
```

:::important The one rule to remember
Whenever you **change a sign-in method** or **add a SHA key** in Firebase, run `flutterfire configure` again before you build the app.
:::

## Step 7. iPhone settings

:::info Only for iPhone
Skip this step if you are not publishing an iPhone app.
:::

### For Google or phone sign-in: URL schemes

1. Open the project's `ios` folder in **Xcode**, select your target, then the **Info** tab, and open **URL Types**.
2. Open `@@paths.google_service_info_plist@@` and copy the value of **REVERSED_CLIENT_ID**.
3. In Xcode click **+** under URL Types and paste it into **URL Schemes**.
4. In the Firebase console open **Project settings**, choose your **Apple app**, and copy the **Encoded App ID**.
5. In Xcode click **+** again and paste it into a second **URL Schemes** field.

<Shot id="app-firebase-04-url-schemes" alt="Xcode Info tab with two URL schemes added" desc="Xcode, target, Info tab, URL Types expanded showing the reversed client id and the encoded app id schemes. Blur the values." size="1200x700" />

### For Apple sign-in

In Xcode open **Signing & Capabilities**, click **+ Capability**, add **Sign In with Apple**, and choose your team.

<Shot id="app-firebase-02-apple-capability" alt="Xcode Signing and Capabilities with Sign In With Apple added" desc="Xcode, Runner target, Signing & Capabilities, with the Sign In With Apple capability added and a team selected." size="1200x700" />

### For notifications

iPhone notifications need a key from Apple, added to Firebase. You need an **Apple Developer account**.

:::info Already done for you
**Push Notifications** and **Background Modes** (remote notifications and background fetch) are already switched on in the iPhone project we ship. There is nothing to enable in Xcode.
:::

**1. Check your App ID**

In the [Apple Developer portal](https://developer.apple.com/account/) open **Certificates, Identifiers & Profiles**, then **Identifiers**. Open the App ID that matches your bundle ID and make sure **Push Notifications** is ticked. If your App ID is not listed yet, first choose your team in Xcode under **Signing & Capabilities**.

**2. Create the key**

1. Open **Keys** and click **+**.
2. Give the key a name, tick **Apple Push Notifications service (APNs)**, then click **Continue** and **Register**.
3. **Download** the `.p8` file, and note the **Key ID**. Your **Team ID** is shown in your account's membership details.

:::caution Apple lets you download the key only once
Save the `.p8` file somewhere safe as soon as you download it.
:::

<Shot id="app-apns-01-create-key" alt="Apple Developer portal creating a key with Apple Push Notifications service ticked" desc="Apple Developer portal, Keys, new key screen with a name typed and Apple Push Notifications service (APNs) ticked." size="1200x700" />

**3. Add the key to Firebase**

1. In the Firebase console open **Project settings**, then **Cloud Messaging**.
2. Under **Apple app configuration** choose your iPhone app.
3. Under **APNs Authentication Key** click **Upload**, choose the `.p8` file, and type the **Key ID** and **Team ID**.

<Shot id="app-apns-02-upload-key" alt="Firebase Cloud Messaging with the APNs authentication key upload" desc="Firebase Project settings, Cloud Messaging, Apple app configuration, APNs Authentication Key upload dialog. Blur Key ID and Team ID." size="1200x700" />

## Check it worked

Both files are in the folders above, and the package name in `google-services.json` and the bundle ID in `GoogleService-Info.plist` match what you set in [Set your package name](./change-package-name.md).

More background: <ExtLink k="firebase">our shared Firebase guide</ExtLink>.

## Next

Run your app for the first time: [Run the app](./run-app.md).
