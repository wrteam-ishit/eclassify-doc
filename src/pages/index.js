import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import styles from "./index.module.css";
import logo from "../../static/images/logo/favicon.png";
import versions from "../data/versions.json";

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx("hero hero--primary", styles.heroBanner)}>
      <div className="container">
        <img
          src={logo}
          alt="eClassify Logo"
          width="64"
          height="64"
          className={styles.logo}
        />
        <div className={styles.heroText}>
          <h1 className="hero__title">{siteConfig.title}</h1>
          <p className="hero__subtitle">{siteConfig.tagline}</p>
          <span className={styles.version}>
            v{versions.product} &middot; updated {versions.updated}
          </span>
        </div>
      </div>
    </header>
  );
}

function Welcome() {
  return (
    <section className={styles.welcomeSection}>
      <div className="container">
        <div className={styles.welcome}>
          <p>
            <strong>Welcome!</strong> You are about to launch your own online
            marketplace. This guide walks you from purchase to a live Admin
            Panel, mobile apps and website, step by step.
          </p>
          <Link
            className="button button--primary button--lg"
            to="/docs/start-here/overview"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}

const CARDS = [
  {
    icon: "fa-screwdriver-wrench",
    title: "Admin Panel",
    text: "Install the panel you use to manage your whole eClassify.",
    to: "/docs/admin-panel/prerequisite",
  },
  {
    icon: "fa-mobile-screen",
    title: "Mobile Application",
    text: "Build, brand and publish the Android and iOS app with Flutter.",
    to: "/docs/mobile-app/setup-jdk",
  },
  {
    icon: "fa-globe",
    title: "Web Application",
    text: "Put your responsive website online. Needs a VPS server.",
    to: "/docs/web-setup/how-to-setup",
  },
  {
    icon: "fa-circle-question",
    title: "FAQs",
    text: "Quick answers to the questions we hear most often.",
    to: "/docs/faqs",
  },
  {
    icon: "fa-headset",
    title: "Support",
    text: "See what our support covers and how to reach us.",
    to: "/docs/support",
  },
  {
    icon: "fa-star",
    title: "Rate Us",
    text: "Enjoying eClassify? Your honest feedback helps us improve.",
    to: "/docs/rating",
  },
];

function HomepageCards() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.cardGrid}>
          {CARDS.map((card) => (
            <Link key={card.to} to={card.to} className={styles.card}>
              <span className={styles.cardIcon}>
                <i className={`fa-solid ${card.icon}`} aria-hidden="true"></i>
              </span>
              <span className={styles.cardBody}>
                <span className={styles.cardTitle}>{card.title}</span>
                <span className={styles.cardText}>{card.text}</span>
              </span>
              <i className={`fa-solid fa-arrow-right ${styles.cardArrow}`} aria-hidden="true"></i>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function AdminUpdateNotice() {
  return (
    <section className={styles.warningSection}>
      <div className="container">
        <div className={styles.warningCard}>
          <div className={styles.warningCardLeft}>
            <div className={styles.warningIconBadge}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="28"
                height="28"
                fill="currentColor"
              >
                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
              </svg>
            </div>
            <div className={styles.warningContent}>
              <div className={styles.warningHeader}>
                <span className={styles.warningBadge}>Important Notice</span>
                <h3 className={styles.warningTitle}>
                  Admin Panel Major Update Required Steps
                </h3>
              </div>
              <p className={styles.warningText}>
                Before updating your Admin Panel (e.g. <strong>v3.0.0+</strong>),
                make sure to follow the mandatory pre-update instructions
                including <strong>PHP 8.3+</strong>, the <strong>EXIF</strong> extension requirement, and manual file
                replacements.
              </p>
            </div>
          </div>
          <div className={styles.warningCardRight}>
            <Link
              className={styles.warningBtn}
              to="/docs/admin-panel-config/admin-system-update#version-specific-pre-update-instructions"
            >
              Follow Update Guide &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <HomepageHeader />
      <main>
        <Welcome />
        <AdminUpdateNotice />
        <HomepageCards />
      </main>
    </Layout>
  );
}
