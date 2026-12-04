---
sidebar_position: 4
title: "Add your website to Firebase"
sidebar_label: "Add your website to Firebase"
---

# Add your website to Firebase (optional)

**You will:** register your website in your Firebase project and collect the values the website needs.

**You need:** your Firebase project from the first page of this stage, and the web address of your website, for example `yourdomain.com`.

:::info Only if you are building the website
Skip this page if you are using only the Admin Panel and the Mobile App. You will use the values you collect here in stage 7, when the website is on your server.
:::

Creating the Firebase project itself is already done. This page covers only what the website adds.

## Step 1. Add a web app to your project

1. Open the Firebase console and choose your project.
2. Click the **gear icon** next to **Project Overview**, then **Project settings**.
3. On the **General** tab scroll to **Your apps** and click **Add app**, then choose the **web** icon (it looks like `</>`).

   <Shot id="firebase-web-03-add-app" alt="Firebase project settings with Add app and the web icon" desc="Firebase console, Project settings, General tab, Your apps, with Add app clicked and the web (</>) icon highlighted." size="1200x700" />

4. Type a nickname for the app, for example `eClassify Web`, and click **Register app**.

   <Shot id="firebase-web-04-register" alt="Firebase register web app screen with a nickname" desc="Firebase console, register web app screen with the nickname eClassify Web typed and Register app highlighted." size="1200x700" />

5. Click **Continue to console**. You do not need to copy the code Firebase shows on this screen.

## Step 2. Copy your Firebase config

1. Still in **Project settings**, scroll to **Your apps** and click your new **web app**.
2. Under **SDK setup and configuration**, choose **Config**.
3. You will see seven values. Copy them into a safe note for now.

<Shot id="firebase-web-01-config" alt="Firebase project settings showing the web app and its Config box with seven values" desc="Firebase Project settings, General tab, Your apps, web app selected, SDK setup and configuration set to Config. Show the box with apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId, measurementId. Blur all values." size="1200x800" />

| Firebase calls it | You will paste it in stage 7 as |
|-------------------|----------------------------------|
| `apiKey` | `NEXT_PUBLIC_API_KEY` |
| `authDomain` | `NEXT_PUBLIC_AUTH_DOMAIN` |
| `projectId` | `NEXT_PUBLIC_PROJECT_ID` |
| `storageBucket` | `NEXT_PUBLIC_STORAGE_BUCKET` |
| `messagingSenderId` | `NEXT_PUBLIC_MESSAGING_SENDER_ID` |
| `appId` | `NEXT_PUBLIC_APP_ID` |
| `measurementId` | `NEXT_PUBLIC_MEASUREMENT_ID` |

## Step 3. Allow your website's address

Firebase only allows sign-in (Google, phone) from addresses you approve.

1. In the Firebase console open **Authentication**, then the **Settings** tab.
2. Open **Authorized domains** and click **Add domain**.
3. Type your website address **without** `http://`, `https://` or `www.`. For example: `yourdomain.com`.
4. Click **Add**.

<Shot id="firebase-web-05-authorized-domains" alt="Firebase Authorized domains with Add domain" desc="Firebase console, Authentication, Settings, Authorized domains, with Add domain highlighted and an example domain listed." size="1200x700" />

## Step 4. Copy the web push key

This key lets your website send notifications.

1. In **Project settings**, open the **Cloud Messaging** tab.
2. Scroll to **Web configuration**, then **Web Push certificates**.
3. Under **Key pair**, copy the long key. If there is none yet, click **Generate key pair** first.

<Shot id="firebase-web-02-vapid" alt="Firebase Cloud Messaging tab with Web Push certificates and the key pair highlighted" desc="Firebase Project settings, Cloud Messaging tab, scrolled to Web configuration, Web Push certificates, with the Key pair row highlighted. Blur the key. Crop out the Server key and Sender ID sections above it." size="1200x700" />

Save it with your other values. You will paste it in stage 7 as `NEXT_PUBLIC_VAPID_KEY`.

:::danger Do not share screenshots of this tab
The Cloud Messaging tab can show private keys. If you ask for help, crop them out.
:::

## Check it worked

- **Project settings** lists your web app under **Your apps**.
- Your website address is in **Authorized domains**.
- You have a note with seven config values and the web push key.

## Next

Carry on with [stage 4: choose your map provider](../admin-panel-config/map-settings.md). When you reach the website stage, you will [paste these values into your website](./firebase-keys.md).
