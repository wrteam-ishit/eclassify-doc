---
sidebar_position: 5
title: "Glossary"
---

# Glossary

Plain meanings for words used in this guide.

## Hosting and servers

**VPS (virtual private server).** A server you rent that is all yours. Your website needs one, because it cannot run on normal shared hosting.

**Shared hosting.** A cheaper kind of hosting where many websites share one server. The Admin Panel can run on it, the website cannot.

**Domain.** Your website name, such as `yourdomain.com`.

**Sub-domain.** A name in front of your domain, such as `admin.yourdomain.com`. We suggest one for your Admin Panel.

**SSL.** The padlock in the browser. It keeps traffic private. Your addresses should start with `https://`.

**SSH.** A way to type commands on your server from your own computer.

**Terminal.** A window where you type commands. On Windows it is Command Prompt or PowerShell. On Mac it is Terminal.

**Cron job.** A task your server runs by itself on a schedule. The Admin Panel needs one for background work.

**File Manager and FTP.** Two ways to upload files to your server. File Manager is a page in your hosting control panel. FTP uses a program such as FileZilla.

## eClassify parts

**Admin Panel.** The website you use to manage categories, users, ads, plans, payments and settings.

**Mobile App.** The Android and iPhone app your customers use.

**Web App.** The public website. It is optional.

**Purchase code.** The code you get when you buy eClassify, from CodeCanyon or the WRTeam marketplace. The installer asks for it.

## Firebase and sign-in

**Firebase.** A free Google service eClassify uses for sign-in and notifications.

**Blaze plan.** The pay-as-you-go Firebase plan. You need it for phone-code sign-in through Firebase.

**FCM (Firebase Cloud Messaging).** The part of Firebase that sends notifications.

**OTP (phone code).** The code sent by SMS when someone signs in with their phone number. You can send it with Firebase, Twilio or 2Factor.in.

**SHA1 and SHA256 keys.** Fingerprints of your Android app. Firebase needs them so Google sign-in and phone sign-in work.

**APNs key.** A key from Apple that lets Firebase send notifications to iPhones.

## Maps

**OpenStreetMap.** The free map eClassify uses by default.

**Google Maps.** An optional map. It needs Google API keys and a billing account.

**API key.** A secret code that lets your app or server use another company's service, such as Google Maps.

## Building and publishing

**Flutter.** The tool the Mobile App is built with.

**JDK (Java).** A tool Android builds need.

**Package name or bundle ID.** The unique name of your app, such as `com.yourcompany.yourmarketplace`. Android calls it a package name. iPhone calls it a bundle ID.

**APK and AAB.** The files you build for Android. An **AAB** is what Google Play asks for. An **APK** installs directly on a phone.

**Keystore.** The private key file that signs your Android app. You need it for every update, so keep a safe copy.

**Deep link.** A shared link that opens your app if it is installed, and your website if it is not.

**Store.** Google Play for Android, the App Store for iPhone.

**Xcode.** The Apple tool used to build iPhone apps. It runs only on a Mac.
