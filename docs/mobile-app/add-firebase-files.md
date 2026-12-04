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

## Step 1. Connect the app

<ExtLink k="firebase">Open the Firebase setup guide</ExtLink> and follow these sections, using the **same Firebase project** you created in stage 3:

1. Install the **Firebase CLI**.
2. **Create a Firebase App for Flutter**.
3. **Log in to Firebase** from the terminal.
4. Run the **Firebase initialization commands**.

## Step 2. Check the two files

| File | For | You should find it here |
|------|-----|-------------------------|
| `google-services.json` | Android app | `@@paths.google_services_json@@` |
| `GoogleService-Info.plist` | iPhone app | `@@paths.google_service_info_plist@@` |

<Shot id="app-firebase-01-files" alt="Project folder tree with both Firebase files in place" desc="The project folder tree with google-services.json inside android/app and GoogleService-Info.plist inside ios/Runner, both highlighted." size="1200x700" />

## Step 3. Android: add your SHA keys

Google sign-in and phone codes need your app's **SHA1** and **SHA256** fingerprints.

<ExtLink k="firebase-sha-keys">Follow the SHA keys section</ExtLink> for the **Debug build**. You add the release keys later, when you [build the app for the store](./generate-release-version.md).

## Step 4. Refresh the files

Adding SHA keys changes what is inside the Firebase files. Run the initialization command from Step 1 again, **or** download the files from the Firebase console (**Project settings**, **Your apps**) and replace the ones in your project.

:::important The one rule to remember
Whenever you **change a sign-in method** or **add a SHA key** in Firebase, refresh these two files before you build the app again.
:::

## Step 5. iPhone settings

:::info Only for iPhone
Skip this step if you are not publishing an iPhone app.
:::

- **Google or phone sign-in:** add the URL schemes. <ExtLink k="firebase-ios-auth">Follow the iOS authentication section</ExtLink>.
- **Apple sign-in:** in **Xcode**, open **Signing & Capabilities**, click **+ Capability**, add **Sign In with Apple**, and choose your team.

  <Shot id="app-firebase-02-apple-capability" alt="Xcode Signing and Capabilities with Sign In With Apple added" desc="Xcode, Runner target, Signing & Capabilities, with the Sign In With Apple capability added and a team selected." size="1200x700" />

- **Notifications:** if you skipped it in stage 3, do [the iPhone notification settings](./notification-fcm.md) now.

## Check it worked

Both files are in the folders above, and the package name in `google-services.json` and the bundle ID in `GoogleService-Info.plist` match what you set in [Set your package name](./change-package-name.md).

## Next

Run your app for the first time: [Run the app](./run-app.md).
