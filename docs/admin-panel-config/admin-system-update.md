---
sidebar_position: 6
title: "Update the Admin Panel"
sidebar_label: "Update the Admin Panel"
---

# Update the Admin Panel

**You will:** move your Admin Panel to a newer version of eClassify, safely.

**You need:** the new eClassify download, your purchase code, your Admin Panel login, and about 30 minutes.

:::tip Update the Admin Panel first
The Mobile App and the website get their data from the Admin Panel. Update the Admin Panel first, then the [app](../mobile-app/how-to-update.md) and the [website](../web-setup/update-site.md).
:::

:::info Updating to version 3.0.0?
There are **extra steps** to do before the normal update. They are further down this page, in [Version-specific instructions](#version-specific-pre-update-instructions).
:::

## Step 1. Take a backup

Before anything else, save a copy of **your current code** and **your database**. If something goes wrong you can go back to it.

## Step 2. Get the new version

1. Download the latest eClassify package (from CodeCanyon or from our official marketplace).
2. Unzip it, then unzip the **admin code** inside it.
3. Open the `update` folder inside the admin code. It holds the update files.

## Step 3. Run the update

1. Log in to your Admin Panel and open **System Update**.
2. Enter your **purchase code**.
3. Upload the update zip for the version **you are moving to**. For example, if you are on `2.10.0`, upload `Update-2.10.0-to-2.10.1.zip`.
4. Click **Save** and wait for the update to finish.

<Shot id="admin-update-01-system-update" alt="Admin Panel System Update screen with purchase code and zip upload" desc="Admin Panel, System Update screen with the purchase code box, the file upload and the Save button. Blur the purchase code." size="1200x700" />

## Update one version at a time

:::important Do not skip versions
Since version `2.13.1`, the download includes update files for the **last 3 versions** only. You must update **one version at a time**, in order. If you are on `2.10.0`, go to `2.10.1` first, then `2.11.0`, and so on until you reach the latest.
:::

After **each** update:

1. Check that everything works.
2. Take a **fresh backup** before the next update.

## Check it worked

The System Update screen shows the new version, and your marketplace works as before.

---

## Version-Specific Pre-Update Instructions

Some versions require **additional manual steps** before running the System Update. Expand the relevant version below for instructions.

<details open>
<summary><strong>v3.0.0 — Important Steps Before Updating</strong></summary>

If you are updating to version `3.0.0`, there are **additional manual steps** required before running the system update. Follow the steps below carefully.

#### Step 1 — Download & Extract the Latest Code

1. **Download the latest code** from CodeCanyon.
2. **Extract the downloaded zip**, then extract the **admin code** from within it.
3. Locate and **extract the fresh installation zip** from the extracted admin code.

#### Step 2 — Prepare the Required Files

From the **fresh installation** folder, collect the following files and folders:

- `vendor/` folder
- `composer.json`
- `composer.lock`
- `bootstrap/` folder

Compress all of the above into a **single zip file**.

#### Step 3 — Replace Files on Your Hosted Server

:::caution
This step involves deleting files from your live server. Make sure you have a **full backup** before proceeding.
:::

1. **Upload** the zip you created in Step 2 to your hosted server (where your current `2.14.0` version code is running).
2. **Before extracting**, delete the following existing files/folders from your server:
   - `bootstrap/` folder
   - `vendor/` folder
   - `composer.json`
   - `composer.lock`
3. **Extract the zip** you uploaded.
4. Verify that all the contents of the zip have been **extracted properly**.

:::warning PHP Version & Extension Requirement
After uploading and extracting the files, make sure that:
- Your server's **PHP version is 8.3 or above**.
- The **`exif`** PHP extension is enabled in your server configuration (required for image processing and upload handling).

Proceeding with a lower PHP version or without the `exif` extension will cause errors.
:::

#### Step 4 — Replace `config/app.php`

1. Download the updated **`app.php`** file from [Google Drive](https://drive.google.com/file/d/1aVOeEk8H8-M9bY-jZLoOFLhC5RXMWOaE/view?usp=drive_link).
2. Replace the existing **`config/app.php`** on your hosted server with the downloaded file.

#### Step 5 — Proceed with the 3.0.0 Update

Once all the above steps are complete, proceed with the standard **System Update** process in your Admin Panel to apply the `3.0.0` update.

</details>
