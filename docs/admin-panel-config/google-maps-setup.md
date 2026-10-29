---
sidebar_position: 7
title: "Get your Google Maps keys (optional)"
sidebar_label: "Google Maps keys (optional)"
---

# Get your Google Maps keys (optional)

**You will:** create the Google Maps keys for your Admin Panel, app and website.

**You need:** your Google account (the same one you used for Firebase).

:::info Only needed if you chose Google
Do this page **only** if you set **Map Provider** to **Google** on the last page. With the default (OpenStreetMap and the built-in locations) you need no keys. [Skip to stage 5](../mobile-app/setup-jdk.mdx).
:::

## What the keys do

A **key** is a long secret code that tells Google "this request comes from my eClassify". You will create a few keys and give each to the right place.

## What needs billing?

| You want | Needs a Google billing account? |
|----------|--------------------------------|
| Google Maps shown in the app, Admin Panel and website | No |
| Google **Places** for accurate location search (optional, recommended) | **Yes** |

## Step 1. Open Google Cloud

1. Go to [console.cloud.google.com](https://console.cloud.google.com) and sign in with your Google account.
2. At the top, open the project picker and choose **your Firebase project**. Firebase projects also appear here, so you can use the same one.

<Shot id="maps-keys-01-project" alt="Google Cloud Console with the project picker open and the Firebase project selected" desc="Google Cloud Console top bar, project picker dialog with the user's Firebase project highlighted." size="1200x700" />

## Step 2. Turn on the Google services (APIs)

1. Open the menu, then **APIs and Services**, then **Library**.
2. Search for each name below, open it and click **Enable**.

**To show Google Maps, enable these:**

- Maps SDK for Android
- Maps SDK for iOS
- Maps JavaScript API
- Geocoding API
- Geolocation API

**For accurate location search with Google Places, also enable:**

- Places API

<Shot id="maps-keys-02-enable-api" alt="Google Cloud API Library page for one Maps API with the Enable button highlighted" desc="Google Cloud API Library page for 'Maps JavaScript API' with the blue Enable button highlighted." size="1200x700" />

## Step 3. Create your keys

Go to **APIs and Services**, then **Credentials**, then **Create credentials**, then **API key**. Create the keys in the table. Copy each one into a safe note as you go.

| Key | What it is used for | Allow only these APIs | Restrict by |
|-----|--------------------|----------------------|-------------|
| **Server key** | Finding locations | Geocoding, Geolocation and, if used, Places | Your **server's IP address** (add the IPv4 and, if you have one, IPv6 address) |
| **Web key** | Showing maps in the Admin Panel and website | Maps JavaScript API | Your **website addresses** (the Admin Panel and the website) |
| **Android key** | Maps in the Android app | Maps SDK for Android | Your app's **package name** and **SHA1** |
| **iOS key** | Maps in the iPhone app | Maps SDK for iOS | Your app's **bundle ID** |

<Shot id="maps-keys-03-create-key" alt="Google Cloud Credentials page showing a new API key with restriction options" desc="Google Cloud, Credentials, Edit API key screen. Show 'API restrictions' with selected APIs and 'Application restrictions' set to Websites or IP addresses. Blur the key value." size="1200x800" />

:::tip Why so many keys?
Restricting each key to one job and one place means a stolen key is useless to anyone else. If a key is not restricted and you have billing on, someone could run up charges on your account.
:::

:::note Firebase may have already made your Android and iOS keys
If you added your apps in Firebase, look under **Credentials** for keys named like "Android key" and "iOS key". You can use those. Add the restrictions from the table.
:::

### The quick way, for testing only

You can create **one key** with all of the APIs enabled and **no restrictions**, and use it everywhere. It is quicker, but **not safe for a live marketplace**. Switch to the restricted keys before you go live.

## Step 4. Only for Google Places: turn on billing

1. In Google Cloud, open **Billing**.
2. Link a billing account and add a payment method.

:::danger Google Places will not work without billing
If you use Google Places, location search will not work in the app, Admin Panel or website until billing is on. Google sets its own prices and gives a free monthly allowance. Check Google's current prices before you turn it on.
:::

## Step 5. Add the keys to your Admin Panel

1. Log in to your Admin Panel and go to **Settings**, then the **Map settings** section.
2. Paste your keys:

   | Field | Paste |
   |-------|-------|
   | **Google Map Key** | Your **Web key** |
   | **Places API Key** | Your **Server key** (leave empty if you are not using Google Places) |

   If you used the single quick key, paste the same key in both fields.

3. Make sure **Map Provider** is set to **Google**, then click **Save**.

<Shot id="maps-admin-02-keys" alt="Admin Panel Map settings section with Google Map Key and Places API Key filled in" desc="Current Admin Panel Map settings section with both key fields filled and Map Provider set to Google. Blur key values." size="1200x800" />

:::info Android and iOS keys go in the app
The Android and iOS keys do not go in the Admin Panel. You add them to the app in stage 5.
:::

## Check it worked

- The APIs show as **Enabled** under **APIs and Services**.
- Your Admin Panel shows your saved keys after a reload.
- You have a note with the Android key and iOS key for stage 5.

## Next

Go to [stage 5: set up the Mobile App](../mobile-app/setup-jdk.mdx).
