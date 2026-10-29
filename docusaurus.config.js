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
if (versions._verify && versions._verify.length) {
  console.warn(`[versions] still to verify: ${versions._verify.join(", ")}`);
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
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  // Add local search plugin with a unique ID to avoid conflicts
  plugins: [require.resolve("@easyops-cn/docusaurus-search-local")],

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
          { type: "docSidebar", sidebarId: "startHere", position: "left", label: "Start Here" },
          { type: "docSidebar", sidebarId: "admin", position: "left", label: "Admin Panel" },
          { type: "docSidebar", sidebarId: "mobile", position: "left", label: "Mobile App" },
          { type: "docSidebar", sidebarId: "web", position: "left", label: "Web App" },
          { type: "docSidebar", sidebarId: "integrations", position: "left", label: "Integrations" },
          { type: "docSidebar", sidebarId: "reference", position: "left", label: "Reference" },
          { type: "docSidebar", sidebarId: "support", position: "left", label: "Support" },
          {
            type: "search",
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
        style: "dark",
        copyright: `Copyright © ${new Date().getFullYear()} WRTeam. All rights reserved.`,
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
