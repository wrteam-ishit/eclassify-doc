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

## Step 1. Open the Firebase console

Go to [console.firebase.google.com](https://console.firebase.google.com/) and sign in with your Google account.

## Step 2. Create the project

1. Click **Create a project** (it may say **Create a new Firebase project**).
2. Type a name for your project, for example your marketplace name, and click **Continue**.
3. Firebase may offer extras such as Google Analytics. You can keep the suggested choices. Click **Continue** until you reach the last screen.
4. Click **Create project** and wait until it is ready.
5. Click **Continue** to open your project.

<Shot id="firebase-project-02-create" alt="Firebase console create project screen with a project name typed in" desc="Firebase console, first screen of creating a project, with an example project name typed and the Continue button highlighted." size="1200x700" />

<Shot id="firebase-project-01-overview" alt="Firebase console project overview of a new project" desc="Firebase console, project home page of a newly created project. Show the project name. Blur the project id." size="1200x700" />

:::caution Do not connect your app yet
Firebase may invite you to add an app. Skip that for now. The files that connect your app record which features are switched on, so you create them **once**, in stage 5, after everything here is switched on.
:::

:::note One project for everything
Use this same project for the app, the website and the Admin Panel.
:::

## Check it worked

Your new project opens in the Firebase console.

## Next

Turn on notifications: [notifications setup](./notification-fcm.md).
