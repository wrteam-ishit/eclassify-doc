---
sidebar_position: 5
title: "Create your Firebase project"
sidebar_label: "Create your Firebase project"
---

# Create your Firebase project

**You will:** create a free Firebase project and connect your Android and iPhone apps to it.

**You need:** your Google account, and the **package name** you have chosen for your app (see Step 1).

## Why Firebase?

Firebase is Google's service that eClassify uses for:

- **Push notifications** to your customers' phones. Required.
- **Sign-in** with Google, Apple or email and password.
- **Phone number login (OTP)**, if you choose Firebase for it. You can use Twilio or 2Factor.in instead.

You need a Firebase project even if you send phone codes another way, because notifications and the other sign-in methods depend on it.

## Step 1. Choose your package name now

Your app has a unique name, called the **package name** (Android) and **bundle ID** (iPhone). It looks like this:

```text
com.yourcompany.yourmarketplace
```

Rules: lowercase letters only, words separated by dots, no spaces, and it must be different from every other app in the world.

:::caution Decide once, use everywhere
Firebase asks for this name now. In stage 5 you will set the **same name** in the app. If they differ, Firebase will not work with your app. Pick the final name before you continue.
:::

More about naming: <ExtLink k="package-name">package name guide</ExtLink>.

## Step 2. Create the project and add your apps

The steps to create a Firebase project and add an Android and an iPhone app are the same for every app we build, so they live in one shared guide.

<ExtLink k="firebase">Open the Firebase setup guide</ExtLink> in a new tab and follow it. In short, you will:

1. Create a new project in the Firebase console.
2. Add an **Android app** using your package name.
3. Add an **iOS app** using your bundle ID.
4. Download the two configuration files Firebase gives you.
5. Do the extra iOS notification settings.

:::note Building the website too?
The website is added to the same project on the last page of this stage. Do not add it now.
:::

:::info Come back here when you are done
When the shared guide says your apps are added, return to this page and use **Next** below. Keep the downloaded files safe. You will need them in stage 5.
:::

<Shot id="firebase-project-01-overview" alt="Firebase console project overview showing an Android app and an iOS app added" desc="Firebase console, project home page. Show the project name and, under 'Your apps', one Android and one iOS app listed. Blur project id." size="1200x700" />

## Check it worked

In the Firebase console, your project shows **two apps**: one Android and one iOS.

## Next

Turn on notifications: [notifications setup](./notification-fcm.md).
