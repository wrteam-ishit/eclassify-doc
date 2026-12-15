---
sidebar_position: 22
title: "Publish your app on the stores"
sidebar_label: "Publish on the stores"
pagination_next: web-setup/how-to-setup
---

# Publish your app on the stores

**You will:** put your app on Google Play and the Apple App Store.

**You need:** your built app from the last two pages, and a store account for each store you use.

Publishing steps (creating the listing, uploading, submitting for review) are the same for every app we make, so the full, screen-by-screen steps are in one shared guide: <ExtLink k="deployment">Deployment guide</ExtLink>. This page tells you what to prepare and what to watch for.

## Step 1. Get your store accounts

| Store | Account | Uses |
|-------|---------|------|
| **Google Play** | Google Play Developer account | Your Android app bundle (`.aab`) |
| **Apple App Store** | Apple Developer account | Your iPhone build from Xcode |

## Step 2. Prepare what both stores ask for

Have all of this ready before you start. Missing items are the most common reason for delays.

- **Privacy policy** (a web page address). You can write yours in the Admin Panel's static pages.
- **App icon** in the sizes the store asks for
- **Screenshots** of your app
- **App description** and **keywords**
- **Support web address** or email
- Any marketing pictures

## Step 3. Follow the shared guide

Open the <ExtLink k="deployment">Deployment guide</ExtLink> and follow the section for each store:

1. Create a new app listing.
2. Upload your build.
3. Complete the store listing.
4. Submit for review.

## Step 4. Wait for review

- Review can take **several days**.
- If your app is **rejected**, read the reason carefully. It is usually something you can fix and resubmit.
- Test your release build on a real phone before you submit.

:::tip Use the same names everywhere
The package name, app name and logo you set up earlier must match what you enter in the store.
:::

## Check it worked

Your app shows as **Live** on Google Play and **Ready for Sale** in App Store Connect.

## After you publish

- **Phone sign-in or Google sign-in not working on Android?** Add the Play App Signing SHA keys to Firebase (see [Build your Android app](./generate-release-version.mdx), Step 3).
- **iPhone plans** need [in-app purchase](./in-app-purchase-setup.md) set up before they work.
- To release new versions later, see [Updating later](../admin-panel-config/admin-system-update.md).

## Troubleshooting

If you have trouble:

1. Re-read the store's own guidelines.
2. Make sure every required item in Step 2 is provided.
3. Make sure your app meets the store's technical requirements.
4. If rejected, read the reasons carefully before you change anything.

## Next

:::tip Your app is done
The **Mobile App** is complete. You have set up the Admin Panel, Firebase and the app, and published it.

**Next: set up your website.** This is optional, but it is needed for shared links and for a public marketplace site.

**[Start the website setup (stage 7)](../web-setup/how-to-setup.mdx)**

Not building the website? Skip to the [optional extras](../admin-panel-config/twilio-setup.md).
:::
