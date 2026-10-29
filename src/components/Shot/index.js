import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import styles from "./styles.module.css";

/**
 * Screenshot with placeholder fallback.
 *   <Shot id="firebase-create-project-01" alt="..." desc="..." size="1200x700" />
 * When the image exists, pass src="/images/app/firebase-create-project-01.png".
 * Without src, a placeholder box describing the needed image is shown
 * (hidden when customFields.hideShotPlaceholders is true).
 */
export default function Shot({ id, alt, desc, size, src }) {
  const { siteConfig } = useDocusaurusContext();
  const resolved = useBaseUrl(src || "/");
  if (!id || !alt) {
    throw new Error("<Shot> needs both id and alt");
  }
  if (src) {
    return <img src={resolved} alt={alt} loading="lazy" />;
  }
  if (siteConfig.customFields.hideShotPlaceholders) {
    return null;
  }
  return (
    <figure className={styles.placeholder} data-shot-id={id}>
      <strong>Screenshot needed: {id}</strong>
      <span>{desc || alt}</span>
      {size ? <em>Size: {size}</em> : null}
    </figure>
  );
}
