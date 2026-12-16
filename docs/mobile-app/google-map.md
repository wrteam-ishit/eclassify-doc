---
sidebar_position: 15
title: "Add Google Maps keys to the app (optional)"
sidebar_label: "Google Maps keys (optional)"
---

# Add Google Maps keys to the app (optional)

**You will:** put your Android and iOS keys into the app so it can show Google Maps.

**You need:** your **Android key** and **iOS key** from [Get your Google Maps keys](../admin-panel-config/google-maps-setup.mdx), and your app project open in your code editor.

:::info Only if you chose Google
Skip this page if your Map Provider is the default (OpenStreetMap). The app needs no key then.
:::

## Android

1. Open `@@paths.android_strings@@`.
2. Find the line named `@@paths.str_maps_key@@`. It is empty at first. Put your **Android key** between the tags:

   ```xml
   <string name="@@paths.str_maps_key@@">YOUR_ANDROID_KEY</string>
   ```

<Shot id="app-maps-01-strings" alt="strings.xml with the Google Maps key entry" desc="The Android strings.xml file with the google_maps_key entry filled in, key blurred." size="1200x700" />

:::note Edit the strings file, not the manifest
The Android manifest reads this value from `strings.xml`. Do not edit the manifest.
:::

## iPhone

1. Open the file `@@paths.app_delegate@@`.
2. Paste this line where the picture shows. Replace `YOUR_API_KEY_HERE` with your **iOS key**.

```swift
GMSServices.provideAPIKey("YOUR_API_KEY_HERE")
```

<Shot id="app-maps-02-app-delegate" alt="AppDelegate.swift with the Google Maps key line" desc="AppDelegate.swift with the GMSServices.provideAPIKey line, key blurred." size="1200x700" />

:::caution Keep the quotes
Only replace the text `YOUR_API_KEY_HERE`. Leave the quote marks around the iOS key.
:::

## Check it worked

Both files are saved with your keys in them. You will see maps load when you run the app in [Run the app](./run-app.md).
