import React from "react";
import ExtLink from "@site/src/components/ExtLink";
import data from "@site/src/data/features.json";
import styles from "./styles.module.css";

const Icon = ({ name }) => (
  <i className={`fa-solid ${name} ${styles.icon}`} aria-hidden="true" />
);

// Most features work on both the app and the website, so only exceptions are noted.
function only({ platforms }) {
  const app = platforms.includes("App");
  const web = platforms.includes("Web");
  if (app === web) return null;
  return app ? "App only" : "Website only";
}

function Card({ item }) {
  return (
    <details className={styles.card}>
      <summary className={styles.summary}>
        <Icon name={item.icon} />
        <span>
          <strong>{item.name}</strong>
          <span className={styles.line}>{item.line}</span>
          {(item.addon || only(item) || item.chip) && (
            <span className={styles.chips}>
              {item.addon && <span className={styles.badge}>Add-on</span>}
              {only(item) && <span className={styles.chip}>{only(item)}</span>}
              {item.chip && <span className={styles.chip}>{item.chip}</span>}
            </span>
          )}
        </span>
      </summary>
      {item.points.length > 0 && (
        <ul className={styles.points}>
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      {(item.needs || item.addon) && (
        <p className={styles.meta}>
          {item.needs && <span>Needs: {item.needs}</span>}
          {item.addon && (
            <span>
              Sold separately: {item.addon}.{" "}
              <ExtLink k={item.addonLink}>Get this add-on</ExtLink>
            </span>
          )}
        </p>
      )}
    </details>
  );
}

const Grid = ({ items }) => (
  <div className={styles.grid}>
    {items.map((item) => (
      <Card key={item.name} item={item} />
    ))}
  </div>
);

export function Highlights() {
  return (
    <div className={styles.highlights}>
      {data.highlights.map((name) => {
        const item = data.items.find((i) => i.name === name);
        return (
          <div key={name} className={styles.highlight}>
            <Icon name={item.icon} />
            <strong>{item.name}</strong>
            <span>{item.line}</span>
          </div>
        );
      })}
    </div>
  );
}

export function Area({ name }) {
  return (
    <Grid items={data.items.filter((i) => i.area === name && !i.addon)} />
  );
}

export function Addons() {
  return <Grid items={data.items.filter((i) => i.addon)} />;
}
