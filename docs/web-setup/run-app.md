---
sidebar_position: 11
title: "Test the website on your computer"
sidebar_label: "Test it on your computer"
---

# Test the website on your computer

**You will:** run the website on your own computer to check your settings before you put it online.

**You need:** the website files on your computer, and **Node.js** installed (version <Ver k="node" />).

:::info Optional, but worth doing
It is much easier to fix a mistake on your computer than on your live server.
:::

## Steps

1. Open a terminal **inside the website folder** (in VS Code, press **Cmd+J** or **Ctrl+J**).
2. Install the pieces the website is made from. This takes a few minutes:

   ```bash
   npm install
   ```

3. Start the website in test mode:

   ```bash
   npm run dev
   ```

4. Open the address it shows, usually `http://localhost:3000`, in your browser.

<Shot id="web-run-01-localhost" alt="Browser showing the website running at localhost:3000" desc="Browser with the eClassify website home page open at localhost:3000, showing ads and categories from the Admin Panel." size="1200x700" />

## Check it worked

The website opens and shows categories and ads from your Admin Panel. If it shows an error about loading data, check the Admin Panel address in [Connect the website to your Admin Panel](./set-domain-url.md).

Press **Ctrl+C** in the terminal to stop it.

## Next

[Put the website on your server](./deploy-to-server.md).
