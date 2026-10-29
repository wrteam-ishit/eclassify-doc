---
sidebar_position: 19
title: "Sell plans on iPhone: in-app purchase"
sidebar_label: "iPhone in-app purchase"
---

# Sell plans on iPhone: in-app purchase

**You will:** set up Apple's in-app purchase, so customers can buy your plans in the iPhone app.

**You need:** an **Apple Developer account**, your app in App Store Connect, and your Admin Panel login.

:::info Only for iPhone, and only if you sell plans
Apple requires digital plans and subscriptions in iPhone apps to use Apple's own payment system. You cannot use another payment gateway for them in the iPhone app. On Android you can use your other payment gateways.
:::

## Step 1. Accept Apple's paid apps agreement

:::important Do this first
In-app purchases do not work until this is done. It can take a few days for Apple to approve.
:::

1. Log in to your [Apple Developer account](https://developer.apple.com).
2. Go to **Agreements, Tax, and Banking**.
3. Accept the **Paid Applications Agreement**.
4. Complete the banking and tax information.
5. Wait for Apple's approval.

## Step 2. Create the purchase in App Store Connect

1. Log in to [App Store Connect](https://appstoreconnect.apple.com) and open your app.
2. Go to **Features**, then **In-App Purchases**, and click **+**.
3. Choose **Consumable** as the type.
4. Fill in the **Reference Name**, the **Product ID** and the **Pricing**.

:::caution Write the Product ID down
You will need it in the next step, and it must match **exactly**.
:::

## Step 3. Add the Product ID to the Admin Panel

1. In the Admin Panel open **Subscription Plans**.
2. Add or edit a plan and type the **iOS Product ID** exactly as it is in App Store Connect.

<Shot id="app-iap-01-admin-plan" alt="Admin Panel subscription plan with the iOS Product ID field" desc="Admin Panel, Subscription Plans, add or edit plan with the iOS Product ID field highlighted." size="1200x700" />

More detail: <ExtLink k="in-app-purchase">in-app purchase guide</ExtLink>.

## Step 4. Test before going live

1. In App Store Connect create a **sandbox tester** account.
2. Buy a plan in the app with that account.
3. Check that the plan is activated.

## If purchases do not work

- The **Product ID** in the Admin Panel must match App Store Connect exactly.
- The app's **bundle ID** must match the one in App Store Connect.
- The provisioning profile must include the in-app purchase capability.
- Check that the **Paid Applications Agreement** is signed and approved.

## Next

Back to the list of [optional features](./deep-link.md).
