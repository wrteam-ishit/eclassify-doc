---
sidebar_position: 12
title: "Change the font"
sidebar_label: "Font"
---

# Change the font

**You will:** use your own font for all text in the app.

**You need:** your font file(s), in `.ttf` format.

## Steps

1. Copy your `.ttf` font files into the `assets/fonts` folder.

   ![Change Font](/images/app/changeFont.png)

2. Open `pubspec.yaml` and add your font, as in the picture.

   ![Change Font 1](/images/app/changeFont1.png)

3. Open `lib/app/app_theme.dart` and change `fontFamily` to your font's name.

   ![Font Change Theme](/images/app/fontChangeTheme.png)

4. In the **Terminal** run:

   ```bash
   flutter pub get
   ```

## Check it worked

Run the app. The text uses your font.

## Next

[Add a language](./add-language.md).
