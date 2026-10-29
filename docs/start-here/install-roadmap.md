# Install roadmap

:::caution Draft
This page is being rewritten. Links point to the current pages, which will be rewritten later.
:::

Follow these steps in order. Each step needs the one before it.

1. **Check requirements.** Make sure your server and computer are ready: [Requirements](./requirements.md).
2. **Install the Admin Panel.** Everything else reads from it: [Admin Panel prerequisites](../admin-panel/prerequisite.mdx), then [installation steps](../admin-panel/installation-steps.md).
3. **Set up Firebase.** Needed for login by phone or Google, and for notifications: [Firebase](../mobile-app/integrate-firebase.md).
4. **Set up Google Maps.** Needed for location search: [Google Maps](../admin-panel-config/google-maps-setup.md).
5. **Set up the Mobile App.** Install Flutter, point the app at your Admin Panel, build it: [Mobile App setup](../mobile-app/setup-jdk.mdx), then [App configuration](../mobile-app/app-config.md).
6. **Set up the Web App** (optional, needs a VPS): [Web App setup](../web-setup/how-to-setup.mdx).
7. **Go live.** Publish the app and deploy the website: [Publish the app](../mobile-app/app-deployment.md), [Deploy the web app](../web-setup/deploy-to-server.md).

Steps 5 and 6 can be done in any order, or only one of them if you need only the app or only the website.
