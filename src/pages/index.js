import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import styles from "./index.module.css";
import logo from "../../static/images/logo/favicon.png";
import versions from "../data/versions.json";

function Hero() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx("hero hero--primary", styles.heroBanner)}>
      <div className="container">
        <div className={styles.logoContainer}>
          <img src={logo} alt="eClassify Logo" width="96" height="96" className={styles.logo} />
        </div>
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <p className={styles.badge}>
          For eClassify v{versions.product} &middot; updated {versions.updated}
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/start-here/install-roadmap">
            I just bought it. Start here
          </Link>
          <Link className="button button--outline button--secondary button--lg" to="/docs/start-here/overview">
            What is eClassify?
          </Link>
        </div>
      </div>
    </header>
  );
}

function Section({ title, intro, children }) {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2>{title}</h2>
        {intro ? <p className={styles.intro}>{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}

function Tile({ to, title, children }) {
  return (
    <Link to={to} className={styles.tile}>
      <h3>{title}</h3>
      <p>{children}</p>
    </Link>
  );
}

const ROADMAP = [
  ["Check requirements", "/docs/start-here/requirements"],
  ["Install the Admin Panel", "/docs/admin-panel/prerequisite"],
  ["Connect Firebase and Maps", "/docs/integrations"],
  ["Set up the Mobile App", "/docs/mobile-app/setup-jdk"],
  ["Set up the Web App", "/docs/web-setup/how-to-setup"],
  ["Go live", "/docs/mobile-app/app-deployment"],
];

export default function Home() {
  return (
    <Layout title="eClassify Documentation" description="Set up, customise and update eClassify: Admin Panel, Mobile App and Web App.">
      <Hero />
      <main>
        <Section title="Thinking of buying?" intro="What you should know before you decide.">
          <div className={styles.grid}>
            <Tile to="/docs/start-here/overview" title="What you get">
              An Admin Panel, an Android and iOS app, and a website, all working together.
            </Tile>
            <Tile to="/docs/start-here/requirements" title="What you need">
              Admin Panel and App run on normal hosting. The website needs a VPS. See every requirement.
            </Tile>
            <Tile to="/docs/faqs#license--usage" title="Licence">
              What you can modify, and how many domains one purchase covers.
            </Tile>
            <Tile to="/docs/support" title="Support">
              What our support includes and what it does not.
            </Tile>
            <Tile to="/docs/admin-panel-config/addon-plugins" title="Add-ons">
              Optional extras sold separately.
            </Tile>
            <Tile to="/docs/features" title="Features">
              Everything eClassify can do.
            </Tile>
          </div>
        </Section>

        <Section title="Just bought it?" intro="Follow these steps in order. Each one needs the one before it.">
          <ol className={styles.steps}>
            {ROADMAP.map(([label, to], i) => (
              <li key={to}>
                <Link to={to}>
                  <span className={styles.stepNo}>{i + 1}</span>
                  {label}
                </Link>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="What do you want to do?">
          <div className={styles.grid}>
            <Tile to="/docs/mobile-app/app-config" title="Customise my app">
              Name, logo, colours, fonts, languages.
            </Tile>
            <Tile to="/docs/admin-panel-config/admin-system-update" title="Update to a new version">
              Back up first, then update one version at a time.
            </Tile>
            <Tile to="/docs/reference/troubleshooting" title="Something is not working">
              Find the fix by what you see on screen.
            </Tile>
            <Tile to="/docs/integrations" title="Connect a service">
              Firebase, Google Maps, Twilio, AdMob, Gemini and more.
            </Tile>
          </div>
        </Section>

        <Section title="By product">
          <div className={styles.grid}>
            <Tile to="/docs/admin-panel/prerequisite" title="Admin Panel">
              Install it, set it up, keep it updated.
            </Tile>
            <Tile to="/docs/mobile-app/setup-jdk" title="Mobile App">
              Build, brand and publish the Android and iOS app.
            </Tile>
            <Tile to="/docs/web-setup/how-to-setup" title="Web App">
              Put your website online.
            </Tile>
          </div>
        </Section>

        <Section title="Reference">
          <div className={styles.grid}>
            <Tile to="/docs/reference/versions" title="Versions">The exact tool versions to use.</Tile>
            <Tile to="/docs/change-log" title="Changelog">What changed in each release.</Tile>
            <Tile to="/docs/faqs" title="FAQs">Quick answers.</Tile>
            <Tile to="/docs/start-here/glossary" title="Glossary">Plain-language meanings.</Tile>
          </div>
        </Section>

        <Section title="Need a person?" intro="Check the FAQ and troubleshooting first. If you are still stuck, contact us.">
          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to="/docs/support">Contact support</Link>
          </div>
        </Section>
      </main>
    </Layout>
  );
}
