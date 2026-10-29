---
sidebar_position: 6
title: "Change the website font"
sidebar_label: "Font"
---

# Change the website font

**You will:** use a different Google Font for all text on your website.

**You need:** the website files open in a code editor, and the exact name of a font from [Google Fonts](https://fonts.google.com/).

## Step 1. Choose your font

1. Go to [Google Fonts](https://fonts.google.com/) and pick a font.
2. Note its **exact name**, for example `Inter`, `Roboto` or `Poppins`.

:::caution The name must match exactly
It is case-sensitive. If the font name has spaces, write them with an underscore in the code: **Open Sans** becomes `Open_Sans`.
:::

## Step 2. Open the layout file

Open `@@paths.web_layout@@`. It currently uses the font **Manrope**. You will replace the name **in three places**.

## Step 3. Replace the font name

1. **The import line** at the top. Replace `Manrope` with your font:

   ```javascript
   import { Inter } from "next/font/google";
   ```

2. **The font setup.** Rename the variable to match your font:

   ```javascript
   const inter = Inter({
     subsets: ["latin"],
     display: "swap",
     weight: ["300", "400", "500", "600", "700"],
   });
   ```

   Keep `subsets` and `display` as they are. In `weight`, list only the weights you will use. Fewer weights make the website load faster.

3. **The class name** further down. Replace `${manrope.className}` with yours:

   ```javascript
   ${inter.className}
   ```

## Step 4. Test it

1. Save the file.
2. Restart the website on your computer or server (see [Test the website on your computer](./run-app.md)).
3. Open the website and check the new font.

## Check it worked

Text across the website shows your new font.

## Next

[Brand your website in the Admin Panel](./web-settings.md).
