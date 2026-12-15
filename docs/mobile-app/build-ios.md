---
sidebar_position: 21
title: "Build your iPhone app"
sidebar_label: "Build the iPhone app"
---

# Build your iPhone app

**You will:** create the build you upload to the App Store.

**You need:** a **Mac with Xcode**, an **Apple Developer account**, and the app set up in stage 5.

:::info Skip this if you are not publishing for iPhone
Apple only lets you build iPhone apps on a Mac.
:::

## Before you build: checklist

- [ ] **Bundle ID** is final and matches Firebase ([Set your package name](./change-package-name.md)).
- [ ] **Version and build number** are set, and the build number is higher than your last upload ([App version](./change-app-version.md)).
- [ ] **Admin Panel address** in `@@paths.app_config@@` is your live `https://` address.
- [ ] **Firebase file** `@@paths.google_service_info_plist@@` is in place.
- [ ] **Notifications** are set up for iPhone ([the Apple key in Firebase](./add-firebase-files.mdx#for-notifications)).
- [ ] **AdMob:** your own iOS App ID is in `@@paths.info_plist@@`, not a test one.
- [ ] **Google Maps:** if you chose Google, your iOS key is set ([Google Maps keys](./google-map.md)).
- [ ] **Sign in with Apple** is enabled in Firebase if you offer other social sign-ins ([Apple sign-in](./apple-signin.md)).
- [ ] **Associated Domains** shows your own website, not our demo address ([Deep links](./deep-link.md)).

## Step 1. Check signing in Xcode

1. Run this in the project folder, then open the project:

   ```bash
   flutter build ios --release
   open @@paths.ios_workspace@@
   ```

2. In Xcode select **Runner**, then **Signing & Capabilities**.
3. Make sure these are all set:
   - Your **Team** (your Apple Developer account)
   - A valid **provisioning profile** and **distribution certificate**
   - The right **Bundle Identifier**

<Shot id="app-release-02-xcode-signing" alt="Xcode Signing and Capabilities with team and bundle identifier set" desc="Xcode, Runner target, Signing & Capabilities tab with a team selected, 'Automatically manage signing' ticked and the bundle identifier shown." size="1200x700" />

## Step 2. Archive and upload

1. At the top of Xcode choose **Any iOS Device** as the target.
2. From the menu choose **Product**, then **Archive**.
3. When the archive finishes, the **Organizer** window opens. Choose **Distribute App**, then **App Store Connect**, and follow the screens to upload.

<Shot id="app-release-03-xcode-archive" alt="Xcode Organizer window with Distribute App highlighted" desc="Xcode Organizer showing the finished archive with the Distribute App button highlighted." size="1200x700" />

## Check it worked

Your build appears in **App Store Connect**, under your app, after a few minutes of processing.

## If something goes wrong

- **Error mentions iCloud or an iCloud container:** eClassify does not use iCloud. In Xcode open **Runner**, **Signing & Capabilities**, and delete the **iCloud** capability with its trash icon.
- Check your certificates and profiles are valid in your Apple Developer account.
- Check the **Bundle Identifier** in Xcode matches your app in App Store Connect.
- If signing fails, in Xcode tick **Automatically manage signing** and choose your team again.

## Next

[Publish your app](./app-deployment.md).
