---
sidebar_position: 9
title: "Change the splash screen image"
sidebar_label: "Splash screen"
---

# Change the splash screen image

**You will:** replace the picture shown when the app starts.

**You need:** your image, ideally in SVG format.

## Steps

1. In the project, open the folder `assets/icons/branding`.
2. Replace the existing image with yours. **Give your file the same name** as the one you replace.

![Splash Screen](/images/app/splash_screen.png)

:::note Image type
We recommend **SVG**. You can use `.png`, `.jpg` or `.jpeg` instead, but then you must also adjust `lib/ui/screens/splash_screen.dart`.
:::

## Check it worked

Run the app. Your image shows while the app starts.

## Next

[Change other images](./asset-image.md).
