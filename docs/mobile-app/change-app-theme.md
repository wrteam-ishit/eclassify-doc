---
sidebar_position: 11
title: "Change the app colours"
sidebar_label: "Colours"
---

# Change the app colours

**You will:** set your brand colours across the app, for both light mode and dark mode.

**You need:** your colour codes, for example `#00B2CA`, and the app project open in Android Studio.

## Steps

1. Open `@@paths.theme_colors@@`.
2. Find the colour you want to change in the tables below and replace its value with yours.
3. Save and run the app.

A colour in the file looks like this:

```dart
static const primaryColor = Color(0xff00B2CA);
```

Keep `0xff` and replace the six characters after it with your hex code **without the `#`**. So `#00B2CA` becomes `0xff00B2CA`.

:::tip Change light and dark together
The app has a **light mode** and a **dark mode**. Each has its own set of colours, and each colour in one set has a partner in the other. If you change only one set, the app will look different depending on the user's phone setting.
:::

## Light mode colours

| Colour name | What it does | Default |
|-------------|--------------|---------|
| `primaryColor` | Your **main brand colour**. Used for the most important buttons, links and highlights. | <Swatch hex="#00B2CA" /> |
| `onPrimaryColor` | The colour of text and icons that sit **on top of** the main colour, such as the label on a main button. | <Swatch hex="#FFFFFF" /> |
| `lightBackgroundColor` | The **page background** behind everything. | <Swatch hex="#F6F5FA" /> |
| `lightTextColor` | The **main text** colour. | <Swatch hex="#000000" /> |
| `accentColor` | A **second highlight colour** for things that should stand out from the main colour. | <Swatch hex="#FA6353" /> |
| `onAccentColor` | Text and icons that sit **on top of** the accent colour. | <Swatch hex="#FFFFFF" /> |
| `cardBackgroundColor` | The background of **cards and panels**, such as ad cards, that sit on the page. | <Swatch hex="#FFFFFF" /> |
| `borderColor` | Thin **lines and outlines** around cards and fields. | <Swatch hex="#E6E5E5" /> |

## Dark mode colours

| Colour name | What it does | Default |
|-------------|--------------|---------|
| `darkPrimaryColor` | Your **main brand colour** in dark mode. | <Swatch hex="#00B2CA" /> |
| `onDarkPrimaryColor` | Text and icons **on top of** the main colour in dark mode. | <Swatch hex="#FFFFFF" /> |
| `darkBackgroundColor` | The **page background** in dark mode. | <Swatch hex="#121212" /> |
| `darkTextColor` | The **main text** colour in dark mode. | <Swatch hex="#FDFDFD" /> |
| `darkAccentColor` | The **second highlight colour** in dark mode. | <Swatch hex="#FA6353" /> |
| `onDarkAccentColor` | Text and icons **on top of** the accent colour in dark mode. | <Swatch hex="#FFFFFF" /> |
| `darkCardBackgroundColor` | The background of **cards and panels** in dark mode. | <Swatch hex="#1C1C1C" /> |
| `darkBorderColor` | Thin **lines and outlines** in dark mode. | <Swatch hex="#444444" /> |

<Shot id="app-theme-01-annotated" alt="App screens with each colour numbered" desc="Annotated screenshots of the app in light and dark mode (home, ad details, profile) with every colour above numbered, so readers can see exactly where each one is used." size="1200x900" />

## Choosing colours that work

- **Readable text:** a text colour must stand out clearly from the colour behind it. Colours whose name starts with `on` go on top of the colour they are named after, so pick one that contrasts with it. For a dark main colour, use white. For a light main colour, use black.
- **Dark mode needs different backgrounds:** use a very dark background and a slightly lighter card colour, so cards are still visible.
- **Keep it simple:** change the primary and accent colours first. The rest can stay as they are.

## Check it worked

Run the app and look at both light and dark mode. Buttons, highlights, backgrounds and cards use your new colours.

## Next

[Change the font](./change-font.md).
