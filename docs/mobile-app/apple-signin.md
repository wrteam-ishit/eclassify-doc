---
sidebar_position: 9
title: "Sign in with Apple"
sidebar_label: "Sign in: Apple"
---

# Sign in with Apple

**You will:** switch on "Sign in with Apple" for your iPhone app.

**You need:** your Firebase project. To use it in the app you also need an **Apple Developer account** and a **Mac with Xcode**.

:::info Only for iPhone
Skip this page if you are not publishing an iPhone app.
:::

## Steps

1. Open the Firebase console and choose your project.
2. Open **Authentication**, then the **Sign-in method** tab.
3. Click **Apple**, switch **Enable** on and click **Save**.

   <Shot id="firebase-auth-03-apple" alt="Firebase Apple sign-in switched on" desc="Firebase console, Authentication, Sign-in method, Apple with Enable switched on." size="1200x700" />

## Nothing to add in Xcode

Sign In with Apple is already switched on in the iPhone project we ship. In stage 5 you only choose your own Apple team: [Connect your app to Firebase](./add-firebase-files.mdx). Nothing more to do now.

## Check it worked

**Apple** shows as **Enabled** in the Sign-in method list.

## Next

[Sign in with phone number](./firebase-otp.md), or if you are not using Firebase for that, move on to [stage 4: choose your map provider](../admin-panel-config/map-settings.md).
