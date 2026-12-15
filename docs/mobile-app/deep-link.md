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

:::danger You need a website for this
Deep links **do not work without your website**. Both methods build the shared link on your **website address**, and Method B needs two files hosted on it. If you are not building the website (stage 7), skip this page.

Without a website, **leave `shareDomain` empty** in `@@paths.app_config@@` (`shareDomain = ""`).
:::

:::caution Never use your Admin Panel address for shared links
Do not set your **Admin Panel** address as the website for shared links, and do not generate the links from the Admin Panel. Shared links are public, so they would show your Admin Panel address to everyone and invite attacks on it. Always use your **website** address.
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

<Shot id="app-deeplink-01-admin" alt="Admin Panel Deep Link Scheme setting" desc="Admin Panel, Settings, Deep Link Scheme field with an example scheme such as eclassify." size="1200x700" />

### 2. iPhone

In Xcode go to **Info**, then **URL Types**, and add a URL Scheme that matches the one in the Admin Panel.

<Shot id="app-deeplink-02-xcode-url-types" alt="Xcode URL Types" desc="Xcode, Runner, Info tab, URL Types with a URL Scheme added." size="1200x700" />

### 3. Android

Open `@@paths.android_strings@@` and set these two lines:

```xml
<string name="@@paths.str_deeplink_scheme@@">eclassify</string>
<string name="@@paths.str_deeplink_host@@">yourdomain.com</string>
```

- `@@paths.str_deeplink_scheme@@`: your scheme, the same word as in the Admin Panel. Use **lowercase letters, digits and `+ - .` only**. No underscores or spaces.
- `@@paths.str_deeplink_host@@`: your website address **without** `https://`.

<Shot id="app-deeplink-03-strings" alt="strings.xml with the deep link scheme and host entries" desc="The Android strings.xml file with the deep_link_scheme and deep_link_host entries highlighted." size="1200x700" />

:::important Everything must match
Your scheme and website address must be the **same everywhere**. The checklist at the end of this page shows where.
:::

### 4. Set your website in the app

In `@@paths.app_config@@`, set your website address as `shareDomain`.

<Shot id="app-deeplink-04-app-config" alt="app_config file with shareDomain" desc="The app config file with the shareDomain line highlighted." size="1200x700" />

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

1. **Associated Domains** is already switched on in the iPhone project we ship, but it holds **our demo address**. Open `@@paths.ios_entitlements@@` (or in Xcode: **Runner**, **Signing & Capabilities**, **Associated Domains**) and replace it with yours:

   ```text
   applinks:yourdomain.com
   ```

   <Shot id="app-deeplink-05-xcode-associated-domains" alt="Xcode Associated Domains with your own domain" desc="Xcode, Runner, Signing and Capabilities, Associated Domains showing applinks:yourdomain.com in place of the demo domain." size="1200x700" />

2. Create a file named `apple-app-site-association` and upload it to **one** of these places:
   - `https://yourdomain.com/.well-known/apple-app-site-association`
   - `https://yourdomain.com/apple-app-site-association`

:::warning No file extension
The file must be named exactly `apple-app-site-association`, with **no** `.json` or other ending.
:::

Put this in the file. Replace `YOUR APP ID` with your Apple **Team ID** and your **bundle ID** joined by a dot, like `TEAMID.com.yourcompany.eclassify`. You find the Team ID in your Apple Developer account, and the bundle ID in Xcode (Runner, General, Identity). Keep the rest as it is.

```json
{
  "applinks": {
    "details": [
      {
        "appIDs": [
          "YOUR APP ID"
        ],
        "components": [
          {
            "/": "/*/ad-details/*"
          },
          {
            "/": "/*/seller/*"
          },
          {
            "/": "/*/reel/*"
          },
          {
            "/": "/*/blogs/*"
          }
        ]
      }
    ]
  }
}
```

## Everything must match

| Setting | Where | Must equal |
|---------|-------|------------|
| Scheme | Admin Panel, **Deep Link Scheme** | `@@paths.str_deeplink_scheme@@` in `@@paths.android_strings@@` and the URL Scheme in Xcode (`CFBundleURLSchemes` in `@@paths.info_plist@@`) |
| Website address | `shareDomain` in `@@paths.app_config@@` (with `https://`) | `@@paths.str_deeplink_host@@` in `@@paths.android_strings@@` (without `https://`) and `applinks:yourdomain.com` in `@@paths.ios_entitlements@@` |

## Check it worked

- **Android:** open a share link such as `https://yourdomain.com/item/123` on a phone with the app installed from Google Play. The app opens.
- **iPhone:** tap the same link in Safari or Messages. The app opens. If your website opens instead, check that the file is in the right place and Associated Domains is set.

## Next

Other optional features: [Google Maps keys](./google-map.md), [ads](./admob-settings.md), [iPhone in-app purchase](./in-app-purchase-setup.md). When you are ready to publish, go to [stage 6](./generate-release-version.mdx).
