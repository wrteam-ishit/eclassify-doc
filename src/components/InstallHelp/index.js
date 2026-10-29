import React from "react";
import Link from "@docusaurus/Link";
import links from "@site/src/data/links.json";
import styles from "./styles.module.css";

// Slim "we can install it for you" bar. Link comes from src/data/links.json.
export default function InstallHelp() {
  return (
    <div className={styles.bar}>
      <span className={styles.text}>
        <strong>Prefer not to do this yourself?</strong> Our team can install
        eClassify for you.
      </span>
      <Link className="button button--outline button--primary button--sm" href={links["install-service"]}>
        Ask about installation
      </Link>
    </div>
  );
}
