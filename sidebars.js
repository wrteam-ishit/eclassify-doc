// @ts-check

// One linear guide. Read top to bottom; Next/Previous buttons follow this order.
/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  guide: [
    {
      type: "category",
      label: "1. Before you start",
      items: [
        "start-here/overview",
        "start-here/install-roadmap",
        "start-here/requirements",
        "start-here/accounts-checklist",
      ],
    },
    {
      type: "category",
      label: "2. Install the Admin Panel",
      items: [
        "admin-panel/prerequisite",
        "admin-panel/installation-steps",
        "admin-panel-config/general-settings",
        "admin-panel-config/cron-job-setup",
      ],
    },
    {
      type: "category",
      label: "3. Connect Firebase",
      items: [
        "mobile-app/integrate-firebase",
        "mobile-app/notification-fcm",
        "mobile-app/email-password-signin",
        "mobile-app/google-signin",
        "mobile-app/apple-signin",
        "mobile-app/firebase-otp",
        "web-setup/integrate-firebase",
      ],
    },
    {
      type: "category",
      label: "4. Choose your map (Google optional)",
      items: [
        "admin-panel-config/map-settings",
        "admin-panel-config/google-maps-setup",
      ],
    },
    {
      type: "category",
      label: "5. Set up the Mobile App",
      items: [
        "mobile-app/setup-jdk",
        "mobile-app/change-package-name",
        "mobile-app/app-config",
        "mobile-app/add-firebase-files",
        "mobile-app/run-app",
        {
          type: "category",
          label: "Make it yours",
          items: [
            "mobile-app/change-app-name",
            "mobile-app/change-app-version",
            "mobile-app/change-app-logo",
            "mobile-app/change-splash-image",
            "mobile-app/asset-image",
            "mobile-app/change-app-theme",
            "mobile-app/change-font",
          ],
        },
        {
          type: "category",
          label: "Optional features",
          items: [
            "mobile-app/google-map",
            "mobile-app/deep-link",
            "mobile-app/admob-settings",
            "mobile-app/in-app-purchase-setup",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "6. Publish the Mobile App",
      items: [
        "mobile-app/generate-release-version",
        "mobile-app/build-ios",
        "mobile-app/app-deployment",
      ],
    },
    {
      type: "category",
      label: "7. Set up the Website (optional)",
      items: [
        "web-setup/install-video",
        "web-setup/how-to-setup",
        {
          type: "category",
          label: "Configure",
          items: [
            "web-setup/set-domain-url",
            "web-setup/firebase-keys",
            "web-setup/change-app-name",
            "web-setup/change-fonts",
            "web-setup/web-settings",
            "web-setup/setup-sitemap",
          ],
        },
        {
          type: "category",
          label: "Optional features",
          items: [
            "web-setup/get-place-api-key",
            "web-setup/add-adsense",
          ],
        },
        {
          type: "category",
          label: "Go live",
          items: [
            "web-setup/run-app",
            "web-setup/deploy-to-server",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "8. Optional extras",
      items: [
        "mobile-app/add-language",
        "mobile-app/change-default-language",
        "admin-panel-config/twilio-setup",
        "admin-panel-config/two-factor-setup",
        "admin-panel-config/webhook-configuration",
        "admin-panel-config/gemini-ai-setup",
        "admin-panel-config/addon-plugins",
      ],
    },
    {
      type: "category",
      label: "9. Updating later",
      items: [
        "admin-panel-config/admin-system-update",
        "mobile-app/how-to-update",
        "web-setup/update-site",
      ],
    },
    {
      type: "category",
      label: "Help and reference",
      items: [
        "faqs/index",
        "reference/troubleshooting",
        "start-here/glossary",
        "reference/versions",
        "change-log",
        "features",
        "support/index",
        "contact/index",
        "rating/index",
      ],
    },
  ],
};

export default sidebars;
