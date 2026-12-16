import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import styles from "./styles.module.css";

/**
 * Screenshot with placeholder fallback.
 *   <Shot id="firebase-create-project-01" alt="..." desc="..." size="1200x700" />
 * Drop the image at src/assets/shots/<id>.png and it is picked up by id.
 * Or pass src="/images/app/firebase-create-project-01.png".
 * Without src, a placeholder box describing the needed image is shown
 * (hidden when customFields.hideShotPlaceholders is true).
 */
// Any file in src/assets/shots named <id>.png is used automatically.
const shotFiles = require.context("@site/src/assets/shots", false, /\.(png|jpe?g|webp)$/);
const shotsById = {};
shotFiles.keys().forEach((k) => {
  const id = k.replace(/^\.\//, "").replace(/\.[^.]+$/, "");
  const mod = shotFiles(k);
  shotsById[id] = mod.default || mod;
});

export default function Shot({ id, alt, desc, size, src }) {
  const { siteConfig } = useDocusaurusContext();
  const resolved = useBaseUrl(src || "/");
  if (!id || !alt) {
    throw new Error("<Shot> needs both id and alt");
  }
  if (src) {
    return <img src={resolved} alt={alt} loading="lazy" />;
  }
  if (shotsById[id]) {
    return <img src={shotsById[id]} alt={alt} loading="lazy" />;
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
