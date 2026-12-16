---
sidebar_position: 6
title: "Choose your map provider"
sidebar_label: "Choose your map provider"
---

# Choose your map provider

**You will:** decide how maps and locations work in your marketplace. For most people this takes a minute and needs no setup.

**You need:** your Admin Panel login.

## Good news: it works out of the box

eClassify does **not** need Google to show maps. By default it uses:

- **OpenStreetMap** to show maps. It is free and needs no key or account.
- **Its own built-in location database** (countries, states and cities) to find places.

So you can skip Google completely and go straight to the app.

## Which should I choose?

| | **Default: OpenStreetMap** | **Google** |
|---|---|---|
| Setup | None | Create Google Maps keys |
| Cost | Free | Needs a **Google billing account**. Google sets its own prices and gives a free monthly allowance. |
| Maps look | OpenStreetMap style | Google Maps style |
| Finding locations | Uses eClassify's built-in database. If your country, state or city is missing, you add it in the Admin Panel. | Google's Places API gives accurate, up-to-date results |
| Best for | Getting started fast, most marketplaces | If you want Google Maps and Google's location data |

:::caution Choose once, before you go live
Each option has its own location data, and ads saved with one may not line up with the other. Settle on your map now, before your first users post ads.
:::

:::note The two choices do not mix
**Default** means OpenStreetMap for maps **and** eClassify's built-in database for locations. **Google** means Google Maps **and** Google Places for locations. You pick one or the other, so with Google the Places API is required.
:::

## Set your choice

1. Log in to your Admin Panel.
2. Go to **Settings**, then find the **Map settings** section.
3. Under **Map Provider**, choose your option and click **Save**.

<Shot id="maps-admin-01-map-settings" alt="Admin Panel Map settings section with the Map Provider dropdown" desc="Current Admin Panel Settings page, Map settings section, showing the Map Provider dropdown with both options visible. Blur any key values." size="1200x800" />

## Check it worked

The Map Provider field shows your choice after you reload the page.

## Next

- **Staying with the default?** You are done with this stage. Go to [stage 5: set up the Mobile App](../mobile-app/setup-jdk.mdx).
- **Choosing Google?** Continue to [get your Google Maps keys](./google-maps-setup.mdx).
