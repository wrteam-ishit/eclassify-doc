---
sidebar_position: 4
title: "Add your Firebase keys to the website"
sidebar_label: "Add Firebase keys"
---

# Add your Firebase keys to the website

**You will:** paste your Firebase values into two files of your website.

**You need:** the website files uploaded to your server, and the note with your Firebase values from [Add your website to Firebase](./integrate-firebase.md).

## Step 1. Open the `.env` file

The `@@paths.web_env@@` file is in the main folder of your website. It starts with a dot, which makes computers **hide** it.

- **In File Manager:** open **Settings** and tick **Show Hidden Files**.
- **In an editor** such as VS Code: it shows normally.

Open `@@paths.web_env@@` for editing.

## Step 2. Paste the Firebase values

Find the section called `# Firebase config`. Replace each `xxxx` with your value. Use no quotes, except for the web push key.

```bash
# Firebase config
NEXT_PUBLIC_API_KEY=your_api_key
NEXT_PUBLIC_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_PROJECT_ID=your_project_id
NEXT_PUBLIC_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_APP_ID=your_app_id
NEXT_PUBLIC_MEASUREMENT_ID=your_measurement_id

# Web push key
NEXT_PUBLIC_VAPID_KEY="your_web_push_key"
```

![The .env file](/images/web/firebaseCopyCreds.png)

Save the file.

## Step 3. Paste the same values in the notification file

Open the file `@@paths.web_sw@@` (the `public` folder, then this file). Near the top, find `firebaseConfig` and paste your values:

```js
const firebaseConfig = {
  apiKey: "your_api_key",
  authDomain: "your_auth_domain",
  projectId: "your_project_id",
  storageBucket: "your_storage_bucket",
  messagingSenderId: "your_messaging_sender_id",
  appId: "your_app_id",
  measurementId: "your_measurement_id",
};
```

![The firebase-messaging-sw.js file](/images/web/firebase-messaging.png)

Save the file.

:::caution Both files, same values
The website reads the `.env` file, and your visitors' browsers read `firebase-messaging-sw.js`. If you update one, update the other.
:::

## Check it worked

The seven values are the same in both files, and the web push key is in `.env`. You will see it working when you run the website in a later page.

## Next

[Run the website](./run-app.md).
