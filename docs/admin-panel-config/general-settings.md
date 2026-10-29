---
sidebar_position: 1
sidebar_label: "Your first settings"
---

# Your first settings

**You will:** fill in the basics of your marketplace so the Admin Panel, app and website show your own details.

**You need:** to be logged in to your Admin Panel.

You do not have to do everything today. Start with the **basics**. Come back for the rest when you are ready.

## The basics

:::info Recommended, not required
You can skip this page for now and come back after your app is running. Do it now if you want your own name and logo in the Admin Panel straight away.
:::

1. **General settings.** Company name, email, contact number, address, currency, logos and links. These show in your app and website.

   <Shot id="admin-settings-02-general" alt="General Settings screen of the Admin Panel" desc="Admin Panel, Settings, General Settings screen as it looks in the current version. Fresh screenshot needed; the old one is out of date." size="1200x800" />

2. **Languages.** Add the languages your app and website will support. See [add a language](../mobile-app/add-language.md) and [default language](../mobile-app/change-default-language.md).
3. **Categories and subcategories.** Create your main categories, for example Cars, Property, Jobs.
4. **Custom fields.** Add extra fields for a category, for example Mileage for Cars.

## Set these up when you are ready

- **Subscription plans:** free and paid packages, with limits for featured and regular ads.
- **Payment gateways:** add the API keys for the ones you want (for example Stripe, Razorpay, Paystack, Flutterwave, PhonePe, Bank Transfer).
- **Slider banners and home sections:** the pictures and lists on your home screen.
- **Staff:** create admin roles and permissions for your team (optional).
- **Static pages:** Terms, Privacy Policy, About Us.
- **Authentication:** turn sign-in methods on or off and choose how phone OTP (SMS codes) is sent: Firebase, Twilio or 2Factor.in.
- **Seller verification:** the extra details sellers must give.
- **Country data:** import the country you serve.
- **Ad report reasons** and **safety tips:** help users stay safe.
- **Blogs:** optional.
- **Email templates.**
- **Google AdMob:** switch on ads in the app.

:::info Two things that come next in this guide
**Notifications** need Firebase (stage 3) and **location search** needs Google Maps (stage 4). You will set both up there, so skip them for now.
:::

<Shot id="admin-settings-01-menu" alt="Admin Panel left menu with the Settings section expanded" desc="Admin Panel with Settings menu open, showing General Settings, Notification Settings, Map Settings and other items. Highlight General Settings." size="1200x700" />

## Check it worked

Open your Admin Panel dashboard. If you filled in General settings, your company name and logo should appear where you set them.

## Next

One more thing on your server: [turn on scheduled tasks](./cron-job-setup.md).
