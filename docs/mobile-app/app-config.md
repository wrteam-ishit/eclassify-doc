---
sidebar_position: 2
title: "Connect the app to your Admin Panel"
sidebar_label: "Connect to your Admin Panel"
---

# Connect the app to your Admin Panel

**You will:** tell the app where your Admin Panel lives and set a few starting values.

**You need:** your Admin Panel address from stage 2, for example `https://admin.yourdomain.com`.

All of the app's main settings are in one file, so you edit just one place.

## Step 1. Open the file

In Android Studio open `@@paths.app_config@@`. It looks like this:

```dart
class AppConfig {
  static const String applicationName = 'eClassify';

  static const String hostUrl = "https://admin.yourdomain.com";

  static const String shareDomain = "https://yourdomain.com";

  static LeafLocation defaultLocation = LeafLocation.global();

  static double defaultLatitude = 25.0760224;
  static double defaultLongitude = 55.2274879;

  static const String defaultCountryCode = 'IN';
  static const String defaultPhoneCode = '91';

  static const bool showCompanyLogo = true;
}
```

## Step 2. Change the values

| Setting | What to put | Example |
|---------|-------------|---------|
| `applicationName` | Your marketplace name. Shown under the logo on the splash screen. | `'My Marketplace'` |
| `hostUrl` | Your **Admin Panel address**. The app gets all its data from here. **No slash at the end.** | `"https://admin.yourdomain.com"` |
| `shareDomain` | Your **website address** (never your Admin Panel address), used for links people share. A website is required for shared links to work. **No website? Leave it empty (`""`).** **No slash at the end.** | `"https://yourdomain.com"` |
| `defaultLocation` | Fallback location when the phone's location is not available. `LeafLocation.global()` means the whole world. | see below |
| `defaultLatitude`, `defaultLongitude` | Where the map opens if the user has not chosen a location. Set both to `0.0` to use the defaults from your Admin Panel instead. | `25.07`, `55.22` |
| `defaultCountryCode` | Two-letter country code. Find yours on [countrycode.org](https://countrycode.org/). | `'IN'` |
| `defaultPhoneCode` | Country calling code **without** the `+`. Used for phone numbers. | `'91'` |
| `showCompanyLogo` | `true` shows your company logo at the bottom of the splash screen. If `true`, replace `@@paths.company_logo@@` with your logo. | `true` |

A custom default location:

```dart
LeafLocation(
  country: LocalizedString(canonical: 'India'),
  state: LocalizedString(canonical: 'Gujarat'),
  city: LocalizedString(canonical: 'Bhuj'),
)
```

:::note
Translations are not supported for the default location yet.
:::

:::info Deep links
`shareDomain` also decides how shared links open your app. See [Deep links](./deep-link.md) if you want that.
:::

## Check it worked

`hostUrl` is your Admin Panel address with `https://` and no slash at the end. Open that address in a browser: you should see your Admin Panel login.

## Next

Connect the app to Firebase: [Connect your app to Firebase](./add-firebase-files.mdx).
