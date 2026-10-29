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

   ![Phone Auth](/images/app/phone1.png)

3. Open **Settings** in Authentication, then **SMS region policy**. Under **Allow**, add every country your customers are in.

   ![SMS Region Policy](/images/app/phone2.png)

## Step 3. Android and iPhone extras

:::important Android
Add your **SHA1** and **SHA256** keys in Firebase. <ExtLink k="firebase-sha-keys">Follow the SHA keys steps</ExtLink>. Phone sign-in will not work on Android without them.
:::

:::important iPhone
Set up the **URL scheme**. <ExtLink k="firebase-ios-auth">Follow the iOS authentication steps</ExtLink>.
:::

## Check it worked

**Phone** shows as **Enabled**, and your countries are listed under SMS region policy. You can test a real code once your app is running (stage 5).

## Next

Building the website too? [Add your website to Firebase](../web-setup/integrate-firebase.md). Otherwise, Firebase is done. Next is [stage 4: choose your map provider](../admin-panel-config/map-settings.md).
