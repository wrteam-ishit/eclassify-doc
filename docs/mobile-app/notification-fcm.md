---
sidebar_position: 10
title: "Turn on push notifications"
sidebar_label: "Turn on notifications"
---

# Turn on push notifications

**You will:** give your Admin Panel the key it needs to send push notifications to your app.

**You need:** your Firebase project from the last page, and your Admin Panel login.

Notifications let you message your customers (for example "someone replied to your ad"). The Admin Panel sends them through Firebase.

## Step 1. Copy your project ID

1. In the Firebase console, click the **gear icon** next to Project Overview and open **Project settings**.
2. On the **General** tab, find **Project ID** and copy it.

![Project ID in Firebase](/images/app/fcm_11.png)

## Step 2. Download the private key file

1. Still in **Project settings**, open the **Service accounts** tab.
2. Click **Generate new private key**, then confirm. A small file ending in `.json` downloads.

![Generate private key](/images/app/fcm_12.png)

:::danger Keep this file private
This file lets anyone send notifications as you. Do not share it, post it online or send it by chat. Store it safely.
:::

## Step 3. Add both to the Admin Panel

1. Log in to your Admin Panel.
2. Go to **Settings** then **Notification Settings**.
3. Paste your **Project ID** and upload the **JSON file**.
4. Click **Save**.

![Notification settings in the Admin Panel](/images/app/fcm4.png)

## Step 4. Add your SHA keys (Android)

Android needs two security fingerprints, called **SHA1** and **SHA256**, added to Firebase for notifications to work on your Android app.

<ExtLink k="firebase-sha-keys">Follow the SHA keys steps</ExtLink> in the shared Firebase guide, then come back.

:::note You can do this later
You get your SHA keys when you build the app. If you do not have them yet, finish this page and add them at stage 5 or 6. Do not skip it, or Android notifications will not work.
:::

## Step 5. Set up iPhone notifications

iPhone needs a few extra settings before it can receive notifications. <ExtLink k="firebase">Follow the iOS notification settings in the shared Firebase guide</ExtLink>, then come back.

:::info Only for iPhone
Skip this step if you are not publishing an iPhone app.
:::

## Check it worked

The Notification Settings page in the Admin Panel shows your saved Project ID. You can send a test notification once your app is running (stage 5). Background reading: <ExtLink k="notifications">the shared notifications guide</ExtLink>.

## Next

Choose how your customers sign in. Start with [email and password](./email-password-signin.md).
