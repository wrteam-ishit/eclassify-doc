---
sidebar_position: 8
title: "Sign in with Google"
sidebar_label: "Sign in: Google"
---

# Sign in with Google

**You will:** switch on "Sign in with Google" in Firebase.

**You need:** your Firebase project.

## Steps

1. Open the Firebase console and choose your project.
2. Open **Authentication**, then the **Sign-in method** tab.
3. Click **Google**.
4. Switch **Enable** on, choose a support email, and click **Save**.

<Shot id="firebase-auth-02-google" alt="Firebase Google sign-in switched on" desc="Firebase console, Authentication, Sign-in method, Google with Enable switched on and a support email chosen. Blur the email." size="1200x700" />

## Android and iPhone extras come later

Google sign-in also needs your app's **SHA keys** (Android) and a **URL scheme** (iPhone). Both need the app project, so you do them in stage 5: [Connect your app to Firebase](./add-firebase-files.mdx). Nothing to do now.

## Check it worked

**Google** shows as **Enabled** in the Sign-in method list. You can test the full sign-in once your app is running (stage 5).

## Next

[Sign in with Apple](./apple-signin.md), or skip to [phone number](./firebase-otp.md).
