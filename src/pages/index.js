import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import styles from "./index.module.css";
import logo from "../../static/images/logo/favicon.png";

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
            <strong>Welcome aboard!</strong> You are just a few steps away from
            launching your very own online marketplace. We will walk with you
            all the way, from purchase to a live Admin Panel, mobile apps and
            website. Let&apos;s get building!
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
    icon: "fa-rotate",
    title: "Updating Later",
    text: "Already running eClassify? Update the Admin Panel, app and website safely.",
    to: "/docs/admin-panel-config/admin-system-update",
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

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <HomepageHeader />
      <main>
        <Welcome />
        <HomepageCards />
      </main>
    </Layout>
  );
}
