---
sidebar_position: 5
title: "Create your Firebase project"
sidebar_label: "Create your Firebase project"
---

# Create your Firebase project

**You will:** create your Firebase project. You switch features on in the next pages, and connect your app to it later, in stage 5.

**You need:** your Google account.

## Why Firebase?

Firebase is Google's service that eClassify uses for:

- **Push notifications** to your customers' phones. Required.
- **Sign-in** with Google, Apple or email and password.
- **Phone number login (OTP)**, if you choose Firebase for it. You can use Twilio or 2Factor.in instead.

You need a Firebase project even if you send phone codes another way, because notifications and the other sign-in methods depend on it.

## Create the project

<ExtLink k="firebase">Open the Firebase setup guide</ExtLink> in a new tab and follow **only** the section **Create a Firebase Project**:

1. In the Firebase console click **Create a Project**.
2. Enter your project name and continue through the screens.
3. Wait for the setup to finish.

<Shot id="firebase-project-01-overview" alt="Firebase console project overview of a new project" desc="Firebase console, project home page of a newly created project. Show the project name. Blur the project id." size="1200x700" />

:::caution Stop after creating the project
Do **not** connect your app to Firebase yet. The files that connect it record which features are switched on, so you create them **once**, in stage 5, after everything here is switched on.
:::

:::note One project for everything
Use this same project for the app, the website and the Admin Panel.
:::

## Check it worked

Your new project opens in the Firebase console.

## Next

Turn on notifications: [notifications setup](./notification-fcm.md).
