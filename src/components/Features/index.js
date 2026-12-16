import React from "react";
import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import ExtLink from "@site/src/components/ExtLink";
import data from "@site/src/data/features.json";
import styles from "./styles.module.css";

const Icon = ({ name }) => (
  <i className={`fa-solid ${name} ${styles.icon}`} aria-hidden="true" />
);

export function Flow() {
  return (
    <ol className={styles.flow}>
      {data.flow.map((step) => (
        <li key={step.text} className={styles.step}>
          <Icon name={step.icon} />
          <strong>{step.who}</strong>
          <span>{step.text}</span>
        </li>
      ))}
    </ol>
  );
}

function Card({ item }) {
  return (
    <details className={styles.card}>
      <summary className={styles.summary}>
        <Icon name={item.icon} />
        <span>
          <strong>{item.name}</strong>
          {item.addon && <span className={styles.badge}>Add-on</span>}
          <span className={styles.line}>{item.line}</span>
        </span>
      </summary>
      {item.points.length > 0 && (
        <ul className={styles.points}>
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      <p className={styles.meta}>
        Available on: {item.platforms.join(", ")}
        {item.needs && (
          <>
            <br />
            Needs: {item.needs}
          </>
        )}
        {item.addon && (
          <>
            <br />
            Sold separately: {item.addon}.{" "}
            <ExtLink k="addons">See add-ons</ExtLink>
          </>
        )}
      </p>
    </details>
  );
}

export default function Features() {
  return (
    <Tabs groupId="feature-audience" queryString>
      {data.tabs.map((tab) => (
        <TabItem key={tab.id} value={tab.id} label={tab.label}>
          {data.areas.map((area) => {
            const items = data.items.filter(
              (item) => item.area === area && item.for.includes(tab.id)
            );
            if (!items.length) return null;
            return (
              <div key={area}>
                <p className={styles.area}>{area}</p>
                <div className={styles.grid}>
                  {items.map((item) => (
                    <Card key={item.name} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
        </TabItem>
      ))}
    </Tabs>
  );
}
