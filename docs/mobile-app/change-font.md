---
sidebar_position: 12
title: "Change the font"
sidebar_label: "Font"
---

# Change the font

**You will:** use your own font for all text in the app.

**You need:** your font file(s), in `.ttf` format.

## Steps

1. Copy your `.ttf` font files into the `@@paths.fonts_dir@@` folder.

   <Shot id="app-font-01-folder" alt="Fonts folder with font files" desc="The fonts folder in the editor with two .ttf font files added." size="1200x700" />

2. Open `pubspec.yaml` and add your font, as in the picture.

   <Shot id="app-font-02-pubspec" alt="pubspec.yaml fonts section" desc="pubspec.yaml with the fonts section showing the custom font family and file paths." size="1200x700" />

3. Open `@@paths.app_theme@@` and change `fontFamily` to your font's name.

   <Shot id="app-font-03-theme" alt="app_theme file with fontFamily highlighted" desc="The theme file open with the fontFamily line highlighted." size="1200x700" />

4. In the **Terminal** run:

   ```bash
   flutter pub get
   ```

## Check it worked

Run the app. The text uses your font.

## Next

Your app now looks like yours. Next come the optional features, starting with [Google Maps keys](./google-map.md). Or, when you are ready to publish, go to [stage 6](./generate-release-version.mdx).
