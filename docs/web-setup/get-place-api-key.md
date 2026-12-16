---
sidebar_position: 7
title: "Google Maps on your website (optional)"
sidebar_label: "Google Maps (optional)"
---

# Google Maps on your website (optional)

**You will:** make sure your website can use the Google Maps keys you already created.

**You need:** your keys from [Get your Google Maps keys](../admin-panel-config/google-maps-setup.mdx), already added to the Admin Panel.

:::info Only if you chose Google
Skip this page if your Map Provider is the default (OpenStreetMap). Your website then needs nothing extra.
:::

## Good news: nothing to paste in the website files

The website reads its map settings from your Admin Panel, so you do not put a Google key in any website file.

## One thing to check

Your **Web key** is limited to the website addresses you gave it. Make sure your website's address is allowed:

1. Open [Google Cloud Console](https://console.cloud.google.com), then **APIs and Services**, then **Credentials**.
2. Open your **Web key**.
3. Under **Application restrictions**, check that your website address is in the list, for example `yourdomain.com/*`. Add it if it is not.
4. Save.

<Shot id="maps-web-01-referrer" alt="Google Cloud API key editor with the website address listed under website restrictions" desc="Google Cloud Credentials, Web key, Application restrictions set to Websites with the user's website URL in the list. Blur the key." size="1200x700" />

## Check it worked

When your website is running, the map and location search load without errors. If search shows no results, check that billing is on in Google Cloud.

## Next

Optional: [Google AdSense](./add-adsense.md). Otherwise, [test the website](./run-app.md).
