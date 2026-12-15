---
sidebar_position: 6
title: "Sign in with phone number (OTP)"
sidebar_label: "Sign in: phone number (OTP)"
---

# Sign in with phone number (OTP)

**You will:** let customers sign in with a code sent by SMS, using Firebase.

**You need:** your Firebase project, and Firebase's paid **Blaze** plan.

## Choose one OTP provider

There are three ways to send the SMS code. Use **one**.

| Provider | Needs | Where |
|----------|-------|-------|
| **Firebase** | Your Firebase project and the **Blaze** plan | This page |
| **Twilio** | A Twilio account | [Twilio setup](../admin-panel-config/twilio-setup.md) |
| **2Factor.in** | A 2Factor.in account | Page coming soon |

If you will use Twilio or 2Factor.in, you can skip this page.

## Step 1. Switch to the Blaze plan

Firebase's free plan (**Spark**) cannot send phone codes. **Blaze** is pay-as-you-go: you add a payment method, and Google charges only for usage above its free allowance.

1. In the Firebase console, find the plan name (it says **Spark**) at the bottom of the left menu.
2. Click **Upgrade** and choose **Blaze**.
3. Add your payment method and confirm.

<Shot id="firebase-otp-01-blaze" alt="Firebase console upgrade screen with the Blaze plan selected" desc="Firebase console plan upgrade dialog with Blaze highlighted. Blur payment details." size="1200x700" />

## Step 2. Turn on phone sign-in

1. Open **Authentication**, then the **Sign-in method** tab.
2. Click **Phone**, switch **Enable** on and click **Save**.

   <Shot id="firebase-auth-04-phone" alt="Firebase Phone sign-in switched on" desc="Firebase console, Authentication, Sign-in method, Phone with Enable switched on." size="1200x700" />

3. Open **Settings** in Authentication, then **SMS region policy**. Choose one:

   | Option | What to do | Result |
   |--------|-----------|--------|
   | **Only some countries** (recommended) | Select **Allow** and add every country your customers are in | Codes are sent only to those countries |
   | **All countries** | Select **Deny** and add **no** countries | Nothing is blocked, so codes are sent to every country |

   :::caution All countries can cost more
   On the Blaze plan you pay for SMS messages. Leaving every country open makes it easier for abusers to trigger large numbers of codes. Allow only the countries you serve if you can.
   :::

   <Shot id="firebase-auth-05-sms-region" alt="Firebase SMS region policy with allowed countries" desc="Firebase console, Authentication, Settings, SMS region policy, showing the Allow and Deny choices, with Allow selected and example countries added." size="1200x700" />

## Android and iPhone extras come later

Phone sign-in also needs your app's **SHA keys** (Android) and a **URL scheme** (iPhone). Both need the app project, so you do them in stage 5: [Connect your app to Firebase](./add-firebase-files.mdx). Nothing to do now.

## Check it worked

**Phone** shows as **Enabled**, and your SMS region policy is set the way you chose. You can test a real code once your app is running (stage 5).

## Next

Building the website too? [Add your website to Firebase](../web-setup/integrate-firebase.md). Otherwise, Firebase is done. Next is [stage 4: choose your map provider](../admin-panel-config/map-settings.md).
