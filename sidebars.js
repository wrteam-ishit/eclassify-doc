// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  startHere: [
    "start-here/overview",
    "start-here/install-roadmap",
    "start-here/requirements",
    "start-here/accounts-checklist",
    "start-here/glossary",
  ],

  admin: [
    {
      type: "category",
      label: "Install",
      collapsed: false,
      items: ["admin-panel/prerequisite", "admin-panel/installation-steps"],
    },
    {
      type: "category",
      label: "Settings",
      items: [
        "admin-panel-config/general-settings",
        "admin-panel-config/webhook-configuration",
      ],
    },
    {
      type: "category",
      label: "Keep it running",
      items: [
        "admin-panel-config/cron-job-setup",
        "admin-panel-config/admin-system-update",
        "admin-panel-config/addon-plugins",
      ],
    },
  ],

  mobile: [
    {
      type: "category",
      label: "Prepare",
      collapsed: false,
      items: ["mobile-app/setup-jdk", "mobile-app/run-app"],
    },
    {
      type: "category",
      label: "Configure",
      items: [
        "mobile-app/app-config",
        "mobile-app/change-package-name",
        "mobile-app/change-app-version",
        "mobile-app/change-app-name",
      ],
    },
    {
      type: "category",
      label: "Branding and language",
      items: [
        "mobile-app/change-app-logo",
        "mobile-app/change-splash-image",
        "mobile-app/asset-image",
        "mobile-app/change-app-theme",
        "mobile-app/change-font",
        "mobile-app/add-language",
        "mobile-app/change-default-language",
      ],
    },
    {
      type: "category",
      label: "Release",
      items: [
        "mobile-app/generate-release-version",
        "mobile-app/app-deployment",
        "mobile-app/how-to-update",
      ],
    },
  ],

  web: [
    {
      type: "category",
      label: "Prepare",
      collapsed: false,
      items: [
        "web-setup/install-video",
        "web-setup/how-to-setup",
        "web-setup/set-domain-url",
      ],
    },
    {
      type: "category",
      label: "Configure",
      items: [
        "web-setup/change-app-name",
        "web-setup/change-fonts",
        "web-setup/web-settings",
        "web-setup/setup-sitemap",
      ],
    },
    {
      type: "category",
      label: "Run and deploy",
      items: [
        "web-setup/run-app",
        "web-setup/deploy-to-server",
        "web-setup/update-site",
      ],
    },
  ],

  integrations: [
    "integrations/index",
    {
      type: "category",
      label: "Firebase",
      items: [
        "mobile-app/integrate-firebase",
        "web-setup/integrate-firebase",
        "mobile-app/firebase-otp",
        "mobile-app/email-password-signin",
        "mobile-app/google-signin",
        "mobile-app/apple-signin",
        "mobile-app/notification-fcm",
      ],
    },
    {
      type: "category",
      label: "Google Maps",
      items: [
        "admin-panel-config/google-maps-setup",
        "mobile-app/google-map",
        "web-setup/get-place-api-key",
      ],
    },
    {
      type: "category",
      label: "SMS and AI",
      items: [
        "admin-panel-config/twilio-setup",
        "admin-panel-config/gemini-ai-setup",
      ],
    },
    {
      type: "category",
      label: "Ads and payments",
      items: [
        "mobile-app/admob-settings",
        "web-setup/add-adsense",
        "mobile-app/in-app-purchase-setup",
      ],
    },
    "mobile-app/deep-link",
  ],

  reference: [
    "reference/versions",
    "change-log",
    "features",
    "faqs/index",
    "reference/troubleshooting",
  ],

  support: ["support/index", "contact/index", "rating/index"],
};

export default sidebars;
