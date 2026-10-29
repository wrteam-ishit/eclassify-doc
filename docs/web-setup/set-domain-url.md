---
sidebar_position: 3
title: "Connect the website to your Admin Panel"
sidebar_label: "Connect to your Admin Panel"
---

# Connect the website to your Admin Panel

**You will:** tell the website where your Admin Panel is and what its own address is.

**You need:** your Admin Panel address (stage 2) and your website address, and the website files uploaded to your server.

All website settings live in one file called `@@paths.web_env@@` in the main folder.

## Step 1. Open the file

Open `@@paths.web_env@@` for editing. If you do not see it, show hidden files first (see the tip on the last page).

## Step 2. Set your Admin Panel address

Find this line and put your **Admin Panel address** between the quotes. Use `https://`, and **no slash at the end**:

```bash
NEXT_PUBLIC_API_URL="https://admin.yourdomain.com"
```

![Admin URL](/images/web/adminurl.png)

## Step 3. Set your website address

Find this line and put your **website address**, the main domain:

```bash
NEXT_PUBLIC_WEB_URL="https://yourdomain.com"
```

![Website URL](/images/web/web_url.png)

This address is used to build your [sitemap](./setup-sitemap.md), so it must be correct.

:::danger Do not change these two lines
Leave `NEXT_PUBLIC_WEB_VERSION` and `NEXT_PUBLIC_END_POINT` exactly as they are.
:::

## Check it worked

Both addresses start with `https://`, have no slash at the end, and open in a browser.

## Next

[Add your Firebase keys to the website](./firebase-keys.md).
