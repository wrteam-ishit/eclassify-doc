---
sidebar_position: 5
title: "Set your website title and description"
sidebar_label: "Title and description"
---

# Set your website title and description

**You will:** set the name, description and keywords people see on Google and in browser tabs, and the default country.

**You need:** the website `@@paths.web_env@@` file open for editing.

## Step 1. Set title, description and keywords

Find these three lines near the bottom and replace the text inside the quotes:

```bash
NEXT_PUBLIC_META_TITLE="Your marketplace name - what you sell"
NEXT_PUBLIC_META_DESCRIPTION="One or two sentences that describe your marketplace."
NEXT_PUBLIC_META_KEYWORDS="word one, word two, word three"
```

- **Title:** shown in the browser tab and as the headline on Google.
- **Description:** the short text under the headline on Google.
- **Keywords:** words people might search for, separated by commas.

![Title, description and keywords](/images/web/webapp_name.png)

## Step 2. Set the default country

Find this line and use the **two-letter country code in small letters**, for example `in` for India or `us` for the United States:

```bash
NEXT_PUBLIC_DEFAULT_COUNTRY=in
```

The list of country codes is on [Google's country codes page](https://developers.google.com/hotels/hotel-prices/dev-guide/country-codes).

## Check it worked

Save the file. After you run the website, the browser tab shows your title.

## Next

[Change the website font](./change-fonts.md).
