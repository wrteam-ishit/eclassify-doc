---
sidebar_position: 9
title: "Sign in with Apple"
sidebar_label: "Sign in: Apple"
---

# Sign in with Apple

**You will:** switch on "Sign in with Apple" for your iPhone app.

**You need:** your Firebase project, an **Apple Developer account**, and a **Mac with Xcode**.

:::info Only for iPhone
Skip this page if you are not publishing an iPhone app.
:::

## Steps

1. Open the Firebase console and choose your project.
2. Open **Authentication**, then the **Sign-in method** tab.
3. Click **Apple**, switch **Enable** on and click **Save**.

   ![Apple Sign In](/images/app/apple1.png)

4. In **Xcode**, open your project's **Signing & Capabilities** tab. Click **+ Capability**, add **Sign In with Apple**, and choose your team under **Signing**.

   ![Apple Sign In Xcode](/images/app/apple2.png)

5. Xcode now creates and sets up your App ID in the **Certificates, Identifiers & Profiles** section of the Apple Developer website. You do not need to do anything there.

## iPhone: URL scheme

:::important Do not skip this
<ExtLink k="firebase-ios-auth">Follow the iOS authentication steps</ExtLink> to set up the URL scheme.
:::

## Check it worked

**Apple** shows as **Enabled** in the Sign-in method list, and Xcode shows **Sign In with Apple** under Capabilities.

## Next

[Sign in with phone number](./firebase-otp.md), or if you are not using Firebase for that, move on to [stage 4: choose your map provider](../admin-panel-config/map-settings.md).
