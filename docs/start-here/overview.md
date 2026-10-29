# What is eClassify?

:::caution Draft
This page is being rewritten. Content is accurate but not final.
:::

eClassify is a ready-made **online classifieds marketplace**. People use it to post ads (cars, property, jobs and more), browse by category and location, chat with sellers and pay for featured listings.

You get three parts that work together:

| Part | What it is | Who uses it |
|------|-----------|-------------|
| **Admin Panel** | A website you run on your server to manage everything: categories, users, ads, plans, payments, settings. | You and your staff |
| **Mobile App** | Android and iOS app built with Flutter. | Your customers |
| **Web App** | A public website built with Next.js. | Your customers |

The Mobile App and the Web App both read their data from the Admin Panel. **Install the Admin Panel first.**

<Shot id="overview-architecture-01" alt="Diagram showing the Admin Panel in the middle, connected to the Mobile App and the Web App, with Firebase and Google Maps on the side" desc="Simple diagram: Admin Panel (centre) feeds Mobile App and Web App. Firebase (notifications, login) and Google Maps (location search) shown as outside services. Use brand colours, no more than 5 boxes." size="1200x600" />

## Where to go next

- New here? Follow the [install roadmap](./install-roadmap.md).
- Not sure your server is ready? Check the [requirements](./requirements.md).
