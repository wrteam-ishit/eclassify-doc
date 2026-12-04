---
sidebar_position: 10
title: "Turn on push notifications"
sidebar_label: "Turn on notifications"
---

# Turn on push notifications

**You will:** connect your Admin Panel to Firebase so it can send notifications, and prepare your iPhone app to receive them.

**You need:** your Firebase project from the last page, and your Admin Panel login. For iPhone you also need a **Mac with Xcode** and an **Apple Developer account**.

Notifications let you message your customers (for example "someone replied to your ad"). The Admin Panel sends them through Firebase.

## Step 1. Copy your project ID

1. In the Firebase console, click the **gear icon** next to Project Overview and open **Project settings**.
2. On the **General** tab, find **Project ID** and copy it.

<Shot id="firebase-fcm-01-project-id" alt="Firebase project settings with the Project ID highlighted" desc="Firebase console, Project settings, General tab, with Project ID highlighted. Blur the value." size="1200x700" />

## Step 2. Download the private key file

1. Still in **Project settings**, open the **Service accounts** tab.
2. Click **Generate new private key**, then confirm. A small file ending in `.json` downloads.

<Shot id="firebase-fcm-02-private-key" alt="Service accounts tab with Generate new private key highlighted" desc="Firebase console, Project settings, Service accounts tab, with the Generate new private key button highlighted." size="1200x700" />

:::danger Keep this file private
This file lets anyone send notifications as you. Do not share it, post it online or send it by chat. Store it safely.
:::

## Step 3. Add both to the Admin Panel

1. Log in to your Admin Panel.
2. Go to **Settings** then **Notification Settings**.
3. Paste your **Project ID** and upload the **JSON file**.
4. Click **Save**.

<Shot id="firebase-fcm-03-admin-settings" alt="Admin Panel Notification Settings with Project ID and JSON file" desc="Admin Panel, Settings, Notification Settings, with the Project ID field, the JSON file upload and the Save button. Blur the values." size="1200x700" />

## Step 4. Android

There is nothing to code, and no file to add yet. Everything Android needs for notifications is already in the app. Your Firebase file is created in stage 5: [Connect your app to Firebase](./add-firebase-files.md).

## Step 5. iPhone

:::info Only for iPhone
Skip this step if you are not publishing an iPhone app. These steps need the app project on your Mac. If you have not opened it yet, finish [Install Flutter and Java](./setup-jdk.mdx) first, or come back here during stage 5.
:::

iPhone needs a few extra settings, and they are the same for every app we make. <ExtLink k="notifications">Open the notifications guide</ExtLink> and follow its **iOS** section. In short, you will:

1. In **Xcode**, switch on **Push Notifications**, and under **Background Modes** switch on **Remote notifications** and **Background fetch**.
2. In the **Apple Developer** portal, switch on push notifications for your app and create an **APNs key** (a `.p8` file). A certificate (`.p12`) also works, but the key is recommended.
3. In **Firebase**, open **Project settings**, then **Cloud Messaging**, and upload the key under **Apple app configuration** with its **Key ID** and your **Team ID**.

:::caution Apple lets you download the key only once
Save the `.p8` file somewhere safe as soon as you download it.
:::

Then come back to this page. If the guide asks you to download or replace `GoogleService-Info.plist`, skip that: you create it in [stage 5](./add-firebase-files.md).

## Check it worked

- The Notification Settings page in the Admin Panel shows your saved Project ID.
- For iPhone, Firebase shows your APNs key under **Apple app configuration**.

You can send a test notification once your app is running (stage 5).

## Next

Choose how your customers sign in. Start with [email and password](./email-password-signin.md).
