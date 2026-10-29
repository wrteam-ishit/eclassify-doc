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

![Google Sign In](/images/app/googleSignIn.png)

## Android: add your SHA keys

:::important Do not skip this
Google sign-in will not work on Android until your **SHA1** and **SHA256** keys are added in Firebase. <ExtLink k="firebase-sha-keys">Follow the SHA keys steps</ExtLink>. If you already did this for notifications, you are done.
:::

## iPhone: URL scheme

:::important Do not skip this
Google sign-in on iPhone needs a **URL scheme** set up. <ExtLink k="firebase-ios-auth">Follow the iOS authentication steps</ExtLink>.
:::

## Check it worked

**Google** shows as **Enabled** in the Sign-in method list. You can test the full sign-in once your app is running (stage 5).

## Next

[Sign in with Apple](./apple-signin.md), or skip to [phone number](./firebase-otp.md).
