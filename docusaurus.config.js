// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const siteBaseUrl = process.env.BASE_URL || '/eclassify-doc/';
const versions = require("./src/data/versions.json");
const links = require("./src/data/links.json");
if (versions._verify && versions._verify.length) {
  console.warn(`[versions] still to verify: ${versions._verify.join(", ")}`);
}
const paths = require("./src/data/paths.json");
if (paths._verify && paths._verify.length) {
  console.warn(`[paths] still to verify: ${paths._verify.join(", ")}`);
}

const config = {
  title: "eClassify Documentation",
  tagline: "Documentation for eClassify Admin Panel, Mobile App, and Web",
  favicon: "images/logo/favicon.png",

  // Set the production url of your site here
  url: process.env.SITE_URL || 'https://wrteam-in.github.io', // Your GitHub Pages URL
  baseUrl: siteBaseUrl, // The repository name, preceded by a slash
  noIndex: process.env.NO_INDEX === 'true', // keep preview builds out of search engines
  organizationName: 'WRTeam-in', // Your GitHub username
  projectName: 'eclassify-doc', // Your repository name
  trailingSlash: true,
  deploymentBranch: "gh-pages", // Deployment branch for GitHub Pages
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',
  onBrokenAnchors: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  // Add local search plugin with a unique ID to avoid conflicts
  plugins: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      // Keep pages searchable even when NO_INDEX=true hides them from search engines (preview builds).
      { forceIgnoreNoIndex: true },
    ],
  ],

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: "./sidebars.js",
          remarkPlugins: [require("./plugins/remark-version-tokens.js")],
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //   'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: "images/logo/favicon.png",
      announcementBar: {
        id: "admin_major_update_notice",
        content:
          `⚠️ <strong>Admin Major Update Notice:</strong> Please follow the <a href="${siteBaseUrl}docs/admin-panel-config/admin-system-update/">Pre-Update Instructions</a> carefully before updating your Admin Panel.`,
        backgroundColor: "#e6a700",
        textColor: "#000000",
        isCloseable: true,
      },
      navbar: {
        title: "eClassify",
        logo: {
          alt: "eClassify Logo",
          src: "images/logo/favicon.png",
        },
        items: [
          { to: "/docs/features", label: "Features", position: "left" },
          { type: "docSidebar", sidebarId: "guide", position: "left", label: "Guide" },
          {
            type: "dropdown",
            label: "Help",
            position: "left",
            items: [
              { to: "/docs/reference/troubleshooting", label: "Troubleshooting" },
              { to: "/docs/faqs", label: "FAQs" },
              { to: "/docs/support", label: "Support and feedback" },
              { to: "/docs/change-log", label: "Change log" },
              { to: "/docs/start-here/glossary", label: "Glossary" },
            ],
          },
          {
            type: "search",
            position: "right",
          },
          {
            href: links["support-teams"],
            label: "Support",
            position: "right",
          },
          {
            href: "https://wrteam.in/",
            label: "WRTeam",
            position: "right",
          },
        ],
      },
      footer: {
        copyright: `<a href="${siteBaseUrl}docs/support/#rate-us">Rate us</a> &middot; Version ${versions.product} (updated ${versions.updated}) &middot; &copy; ${new Date().getFullYear()} WRTeam`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
      colorMode: {
        defaultMode: "dark",
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
    }),

  clientModules: [require.resolve("./src/clientModules/hashScroll.js")],

  customFields: {
    // true on production builds to hide screenshot placeholders
    hideShotPlaceholders: process.env.HIDE_SHOT_PLACEHOLDERS === 'true',
  },

  // Add Font Awesome for icons
  stylesheets: [
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css",
  ],
};

export default config;
