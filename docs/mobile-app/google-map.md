---
sidebar_position: 12
title: "Add Google Maps keys to the app"
sidebar_label: "Add Google Maps keys"
---

# Add Google Maps keys to the app

**You will:** put your Android and iOS keys into the app so it can show maps.

**You need:** your **Android key** and **iOS key** from [Get your Google Maps keys](../admin-panel-config/google-maps-setup.md), and your app project open in your code editor.

## Android

1. Open the file `android/app/src/main/AndroidManifest.xml`.
2. Find the `<application ...>` tag. Inside it, **before** the `<activity ...>` tag, paste this line. Replace `YOUR_API_KEY_HERE` with your **Android key**.

```xml
<meta-data android:name="com.google.android.geo.API_KEY" android:value="YOUR_API_KEY_HERE" />
```

![AndroidManifest.xml with the key added](/images/app/mapAPI7.png)

## iPhone

1. Open the file `ios/Runner/AppDelegate.swift`.
2. Paste this line where the picture shows. Replace `YOUR_API_KEY_HERE` with your **iOS key**.

```swift
GMSServices.provideAPIKey("YOUR_API_KEY_HERE")
```

![AppDelegate.swift with the key added](/images/app/mapAPI8.png)

:::caution Keep the quotes
Only replace the text `YOUR_API_KEY_HERE`. Leave the quote marks around the iOS key.
:::

## Check it worked

Both files are saved with your keys in them. You will see maps load when you run the app in [Run the app](./run-app.md).
