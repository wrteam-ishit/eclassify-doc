---
sidebar_position: 8
title: "Set up your sitemap"
sidebar_label: "Sitemap"
---

# Set up your sitemap

**You will:** make sure search engines can find all your pages.

**You need:** your website address set in `@@paths.web_env@@`.

A **sitemap** is a list of all your pages that you give to Google, so it can find your ads and listings.

## What to do

1. Make sure `NEXT_PUBLIC_WEB_URL` in `@@paths.web_env@@` is your correct website address. You set it in [Connect the website to your Admin Panel](./set-domain-url.md).

   ![Website URL](/images/web/web_url.png)

2. That is all. The sitemap is made **automatically** when the website is built, and it refreshes **every week**, so new listings are included.

## Check it worked

After the website is live, open `https://yourdomain.com/sitemap.xml` in a browser. You see a list of addresses.

## Next

Optional: [Google Maps on your website](./get-place-api-key.md) and [Google AdSense](./add-adsense.md). Otherwise, [test the website](./run-app.md).
