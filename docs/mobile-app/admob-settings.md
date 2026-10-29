---
sidebar_position: 18
title: "Show ads with AdMob (optional)"
sidebar_label: "Ads: AdMob (optional)"
---

# Show ads with AdMob (optional)

**You will:** show Google ads inside your app and earn from them.

**You need:** a free [Google AdMob](https://admob.google.com/home/) account.

:::info Optional
Skip this if you do not want ads in your app. You can turn ads off at any time in the Admin Panel.
:::

A longer guide covers the same steps for any Flutter app: <ExtLink k="admob">Google AdMob setup guide</ExtLink>.

## Step 1. Create your apps in AdMob

In AdMob, create one **Android app** and one **iOS app**. Note each **App ID**.

## Step 2. Add the App IDs to the app

### Android

Open `@@paths.android_manifest@@`. Inside the `<application>` tag, **before** the `<activity>` tag, add this line with your Android App ID:

```xml
<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="YOUR_ADMOB_ANDROID_APP_ID" />
```

<Shot id="app-admob-03-manifest" alt="AndroidManifest.xml with the AdMob App ID" desc="The Android manifest with the AdMob meta-data line inside the application tag." size="1200x700" />

### iPhone

Open `@@paths.info_plist@@` and add this with your iOS App ID:

```xml
<key>GADApplicationIdentifier</key>
<string>YOUR_ADMOB_IOS_APP_ID</string>
```

<Shot id="app-admob-02-info-plist" alt="Info.plist with GADApplicationIdentifier" desc="Info.plist open with the GADApplicationIdentifier key and the App ID value." size="1200x700" />

## Step 3. Create ad units

In AdMob create **ad units** for the ad types you want: **Banner**, **Interstitial** and **Native**. Copy each **Ad Unit ID**.

## Step 4. Add the ad unit IDs to the Admin Panel

In the Admin Panel go to **Settings**, then **AdMob Settings**. Paste the Ad Unit IDs and save. You can also turn ads on or off here.

<Shot id="app-admob-01-admin" alt="Admin Panel AdMob settings" desc="Admin Panel, Settings, AdMob Settings with ad unit ID fields and the on/off switch." size="1200x700" />

## Check it worked

Run the app. Test ads appear where ads are enabled.

## Next

Back to the list of [optional features](./deep-link.md).
