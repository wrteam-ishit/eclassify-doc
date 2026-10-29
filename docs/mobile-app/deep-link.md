---
sidebar_position: 16
title: "Open the app from shared links (optional)"
sidebar_label: "Deep links (optional)"
---

# Open the app from shared links (optional)

**You will:** make a shared ad link open your app when the app is installed, and your website when it is not.

**You need:** your website address, your Admin Panel login, and your app project open in Android Studio (and Xcode on a Mac).

:::info Optional
Skip this if you do not need shared links to open the app. Your marketplace works without it.
:::

## Choose a method

| | **Method A: custom scheme** | **Method B: direct https links** |
|---|---|---|
| How it works | The shared link opens your **website**, which then tries to open the app | The shared link opens the **app** directly if installed |
| Reliability | Good, with flexible fallbacks | Best, built into Android and iPhone |
| Needs | Your website | Your website, plus two small files on your domain |
| Works with | Any installed app | **Only apps installed from Google Play or the App Store** |

We suggest **Method B** if you can host the two files. You can use both: https links as the main way and the custom scheme as a backup.

## Method A: custom scheme through your website

A custom scheme is a short word, such as `eclassify://`, that opens your app.

### 1. Set the scheme in the Admin Panel

Go to **Settings**, then **Deep Link Scheme**, and type your scheme name, for example `eclassify`. Do **not** include `http` or `https`.

![Admin Panel Deep Link Scheme](/images/app/deeplink1.png)

### 2. iPhone

In Xcode go to **Info**, then **URL Types**, and add a URL Scheme that matches the one in the Admin Panel.

![iOS URL Types](/images/app/deeplink2.png)

### 3. Android

In `AndroidManifest.xml`, update your scheme and host in the intent filter.

![Android Manifest Intent Filter](/images/app/deeplink3.png)

### 4. Set your website in the app

In `lib/app_config.dart`, set your website address as `shareDomain`.

![Flutter App Settings Host](/images/app/deeplink4.png)

## Method B: direct https links

Links like `https://yourdomain.com/item/123` open the app if it is installed, otherwise your website.

### Android: App Links

1. In [Google Play Console](https://play.google.com/console/developers/app/keymanagement) open your app and scroll to the **Digital Asset Links JSON** content.
2. Create a file named `assetlinks.json` and paste that content in.
3. Upload it so it is available at:

   ```text
   https://yourdomain.com/.well-known/assetlinks.json
   ```

:::note Check it
The file must be on the **root** of your domain and open over https. Open the address in a browser; you should see the JSON text.
:::

### iPhone: Universal Links

1. In Xcode go to **Runner**, then **Signing & Capabilities**, then **Associated Domains**. Add `applinks:yourdomain.com`.

   ![iOS Associated Domains](/images/app/deeplink5.png)

2. Create a file named `apple-app-site-association` and upload it to **one** of these places:
   - `https://yourdomain.com/.well-known/apple-app-site-association`
   - `https://yourdomain.com/apple-app-site-association`

:::warning No file extension
The file must be named exactly `apple-app-site-association`, with **no** `.json` or other ending.
:::

Put this in the file. Replace `TEAMID` with your Apple **Team ID** (in your Apple Developer account) and `com.yourcompany.eclassify` with your **bundle ID** (in Xcode: Runner, General, Identity). Keep the rest as it is.

```json
{
  "applinks": {
    "apps": [],
    "details": [
      {
        "appIDs": ["TEAMID.com.yourcompany.eclassify"],
        "components": [
          { "/": "/ad-details/*" },
          { "/": "/seller/*" }
        ]
      }
    ]
  }
}
```

## Check it worked

- **Android:** open a share link such as `https://yourdomain.com/item/123` on a phone with the app installed from Google Play. The app opens.
- **iPhone:** tap the same link in Safari or Messages. The app opens. If your website opens instead, check that the file is in the right place and Associated Domains is set.

## Next

Other optional features: [Google Maps keys](./google-map.md), [ads](./admob-settings.md), [iPhone in-app purchase](./in-app-purchase-setup.md). When you are ready to publish, go to [stage 6](./generate-release-version.md).
