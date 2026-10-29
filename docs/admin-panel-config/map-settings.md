---
sidebar_position: 7
title: "Add the keys to the Admin Panel"
sidebar_label: "Add keys to the Admin Panel"
---

# Add the keys to the Admin Panel

**You will:** tell your Admin Panel which keys to use and how to find locations.

**You need:** the keys from the last page, and your Admin Panel login.

## Steps

1. Log in to your Admin Panel.
2. Go to **Settings**, then find the **Map settings** section.
3. Paste your keys:

   | Field | Paste |
   |-------|-------|
   | **Google Map Key** | Your **Web key** |
   | **Places API Key** | Your **Server key** |

   If you used the single quick key, paste the same key in both fields.

4. Under **Map Provider**, choose how locations are found:
   - **Free API:** uses the locations that come with eClassify. You add missing countries, states and cities yourself.
   - **Place API (Google):** uses Google Places for accurate results. Needs billing (see the last page).
5. Click **Save**.

<Shot id="maps-admin-01-map-settings" alt="Admin Panel Map settings section with the Google Map Key, Places API Key and Map Provider fields" desc="Current Admin Panel Settings page, Map settings section, showing Google Map Key, Places API Key and Map Provider. Blur real key values." size="1200x800" />

:::info The app uses these settings too
The Mobile App also reads the map provider from here. The Android and iOS keys do not go in the Admin Panel. They go in the app, in stage 5.
:::

## Check it worked

The fields show your saved values after you reload the page. You will test real location search once your app is running (stage 5).

## Next

Stage 5 sets up your Mobile App. Start with [Flutter and Java setup](../mobile-app/setup-jdk.mdx).
