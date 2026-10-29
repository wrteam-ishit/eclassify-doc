---
sidebar_position: 6
title: "Get your Google Maps keys"
sidebar_label: "Get your Google Maps keys"
---

# Get your Google Maps keys

**You will:** create the Google Maps keys that let your Admin Panel, app and website show maps and find places.

**You need:** your Google account (the same one you used for Firebase).

## What Google Maps does in eClassify

- **Shows maps** in the Admin Panel, the app and the website.
- **Finds locations** when someone searches for a city or place.

A **key** is a long secret code that tells Google "this request comes from my eClassify". You will create a few keys and give each to the right place.

## First, choose how locations are found

| | **Free map data** | **Google Places** (recommended) |
|---|---|---|
| Location results | From the locations that come with eClassify. It may not include every country, state or city, so you add the missing ones yourself in the Admin Panel. | Accurate and up to date, straight from Google |
| Google billing needed | No | **Yes**, for Google's Places API only |
| Best for | Trying things out, or a small area | A real marketplace |

Map display needs the keys below in both cases. **Billing is only needed if you choose Google Places.** You can start free and switch later.

## Step 1. Open Google Cloud

1. Go to [console.cloud.google.com](https://console.cloud.google.com) and sign in with your Google account.
2. At the top, open the project picker and choose **your Firebase project**. Firebase projects also appear here, so you can use the same one.

<Shot id="maps-keys-01-project" alt="Google Cloud Console with the project picker open and the Firebase project selected" desc="Google Cloud Console top bar, project picker dialog with the user's Firebase project highlighted." size="1200x700" />

## Step 2. Turn on the Google services (APIs)

1. Open the menu, then **APIs and Services**, then **Library**.
2. Search for each name below, open it and click **Enable**.

**Always enable these:**

- Maps SDK for Android
- Maps SDK for iOS
- Maps JavaScript API
- Geocoding API
- Geolocation API

**Only if you chose Google Places, also enable:**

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
If you chose Google Places, location search will not work in the app, Admin Panel or website until billing is on. Google sets its own prices and gives a free monthly allowance. Check Google's current prices before you turn it on.
:::

## Check it worked

You have a note with these keys, and the APIs show as **Enabled** under **APIs and Services**:

- Server key
- Web key
- Android key
- iOS key

## Next

Put the keys into your Admin Panel: [Add the keys to the Admin Panel](./map-settings.md).
