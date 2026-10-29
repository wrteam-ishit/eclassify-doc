---
sidebar_position: 5
title: "Send phone codes with Twilio (optional)"
sidebar_label: "Phone codes: Twilio"
---

# Send phone codes with Twilio (optional)

**You will:** use Twilio to send the SMS login codes (OTP) to your customers.

**You need:** a Twilio account, a payment method for it, and your Admin Panel login.

:::info Choose one phone code provider
You can send codes with **Firebase**, **Twilio** or **2Factor.in**. Use one. If you chose another, skip this page. See [Sign in with phone number](../mobile-app/firebase-otp.md) for the comparison.
:::

## Step 1. Create a Twilio account and copy your keys

1. Go to [console.twilio.com](https://console.twilio.com/) and create an account.

   ![Create Twilio Account](/images/admin/twilio-setup-1.png)
   ![Create Twilio Account](/images/admin/twilio-setup-2.png)

2. On the console page, copy your **Account SID** and **Auth Token**.

   ![Copy Account SID and Auth Token](/images/admin/twilio-setup-3.jpg)

## Step 2. Add the keys to the Admin Panel

1. Log in to your Admin Panel.
2. Go to **Settings**, then **OTP Provider Settings**.
3. Paste the **Account SID** and **Auth Token**.

![OTP Provider Settings](/images/admin/twilio-setup-4.png)

## Step 3. Get a Twilio phone number

The codes are sent **from** a Twilio phone number. Get one of these:

1. **Buy an available number.**

   ![Buy Available Number](/images/admin/twilio-setup-5.png)

2. **Or take the free trial number.**

   ![Get Trial Number](/images/admin/twilio-setup-6.png)

Then copy the number, paste it into **OTP Provider Settings** in the Admin Panel, and **save**.

![Copy Number to OTP Settings](/images/admin/twilio-setup-7.jpg)

## Trial accounts: verify your own number

:::caution Trial accounts send only to verified numbers
With a Twilio **trial** account, phone numbers are not verified automatically. To test, you must verify your own number in Twilio first. A paid account does not have this limit.
:::

![Verify Number in Twilio](/images/admin/twilio-setup-8.jpg)

## Check it worked

Sign in to the app with a phone number. The SMS code arrives.

## Next

[Take payments with a payment gateway](./webhook-configuration.md).
