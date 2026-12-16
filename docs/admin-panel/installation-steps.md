---
sidebar_position: 2
title: "Run the installer"
sidebar_label: "Run the installer"
---

<div className="install-banner-top">
  <DocBanner />
</div>

# Run the installer

**You will:** click through the installer's screens to finish installing the Admin Panel.

**You need:** the page from the last step open at your sub-domain, your **purchase code** (from CodeCanyon or our official marketplace), and your **database name, user and password**.

The installer has 7 screens. Do them in order.

## Screen 1. Welcome

Read the welcome message and click the button to continue.

![Installation Screen](/images/admin/1.png)

## Screen 2. Server requirements

The installer checks your server. Every line should have a green tick.

<Shot id="admin-install-02-requirements" alt="Installer checking the server requirements, with a green tick on every line" desc="" size="1017x675" />

- **All green?** Click to continue.
- **Something red?** Your server is missing something, usually PHP below <Ver k="php" /> or a missing extension. Send the red items to your hosting company and ask them to fix it. Then reload the page.

:::important Two extensions that are required
`exif` and `pdo_mysql` (some hosts call it `nd_pdo_mysql`) must both be on. If the later database screen says "unknown host", the database extension is the usual reason.
:::

## Screen 3. Folder permissions

The installer must be able to write to some folders. The list should be green.

![Permission Screen](/images/admin/3.png)

- **A folder is red?** In your File Manager, right-click that folder, choose **Permissions** (or **Change Permissions**) and make sure **read** and **write** are ticked for the owner. Reload.

## Screen 4. Purchase code

Paste your **purchase code**. This confirms you bought eClassify. A code from CodeCanyon or from our official marketplace both work.

![Purchase Code Validation](/images/admin/4.png)

Bought on CodeCanyon and not sure where your code is? See <ExtLink k="envato-purchase-code">where is my purchase code</ExtLink>. Bought on our official marketplace? Your code is with your order on <ExtLink k="wrteam-marketplace">marketplace.wrteam.in</ExtLink>.

## Screen 5. Database details

Type in the three things you wrote down earlier: the database **name**, **user** and **password**. If a **host** is asked for, use what your hosting company gave you. Many hosts use `localhost`.

![Database Configuration](/images/admin/5.png)

## Screen 6. Database connection

The installer tests the connection and shows a result.

![Database Connection](/images/admin/6.png)

- **Success:** continue.
- **Error:** double-check the name, user and password for typos. Make sure the user was added to the database with **All Privileges**. If it says "unknown host", see Screen 2.

## Screen 7. Done

If everything worked, the installer shows your **Super Admin login details**.

![Installation Complete](/images/admin/7.png)

:::tip Save your login now
Copy the email and password into your password manager before you leave this page.
:::

Then log in.

![Admin Login](/images/admin/8.png)

## Check it worked

You can log in and see the Admin Panel dashboard.

<Shot id="admin-install-09-dashboard" alt="The Admin Panel dashboard after the first login" desc="Admin Panel dashboard right after first login. Blur any personal data." size="1200x700" />

## Next

Set up your first settings: [your first settings](../admin-panel-config/general-settings.md).
