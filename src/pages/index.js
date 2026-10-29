import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import styles from "./index.module.css";
import logo from "../../static/images/logo/favicon.png";
import versions from "../data/versions.json";

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title="eClassify Documentation"
      description="Step-by-step guide to set up eClassify: Admin Panel, Mobile App and Website."
    >
      <header className={clsx("hero hero--primary", styles.hero)}>
        <div className="container">
          <img src={logo} alt="eClassify Logo" width="88" height="88" className={styles.logo} />
          <h1 className="hero__title">{siteConfig.title}</h1>
          <p className={styles.lead}>
            A step-by-step guide to set up eClassify. No technical knowledge needed.
          </p>
          <Link className="button button--secondary button--lg" to="/docs/start-here/overview">
            Start the guide
          </Link>
          <p className={styles.badge}>
            For eClassify v{versions.product} &middot; updated {versions.updated}
          </p>
        </div>
      </header>
      <main className="container">
        <section className={styles.path}>
          <h2>What you will set up</h2>
          <ol>
            <li><strong>Admin Panel.</strong> The website where you manage everything.</li>
            <li><strong>Mobile App.</strong> The Android and iPhone app for your customers.</li>
            <li><strong>Website</strong> (optional). Needs a VPS server.</li>
          </ol>
          <p>
            Just follow the pages in order. Each page ends with a <strong>Next</strong> button.
          </p>
          <p className={styles.small}>
            Already installed? Jump to <Link to="/docs/admin-panel-config/admin-system-update">updating</Link>,{" "}
            the <Link to="/docs/faqs">FAQs</Link> or <Link to="/docs/support">support</Link>.
          </p>
        </section>
      </main>
    </Layout>
  );
}
