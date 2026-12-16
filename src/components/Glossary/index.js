import React, { useMemo, useState } from "react";
import Link from "@docusaurus/Link";
import entries from "@site/src/data/glossary.json";
import styles from "./styles.module.css";

const GROUPS = [...new Set(entries.map((e) => e.group))];

export default function Glossary() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries
      .filter((e) => group === "All" || e.group === group)
      .filter(
        (e) =>
          !q ||
          e.term.toLowerCase().includes(q) ||
          e.meaning.toLowerCase().includes(q)
      )
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [query, group]);

  return (
    <div>
      <input
        className={styles.search}
        type="search"
        placeholder="Search a word..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search the glossary"
      />
      <div className={styles.chips}>
        {["All", ...GROUPS].map((g) => (
          <button
            key={g}
            type="button"
            className={g === group ? `${styles.chip} ${styles.chipOn}` : styles.chip}
            onClick={() => setGroup(g)}
          >
            {g}
          </button>
        ))}
      </div>
      <div className={styles.grid}>
        {shown.map((e) => (
          <div key={e.term} className={styles.card}>
            <h3 className={styles.term}>{e.term}</h3>
            <p className={styles.meaning}>{e.meaning}</p>
            <div className={styles.meta}>
              <span className={styles.group}>{e.group}</span>
              {e.to ? (
                <Link to={e.to} className={styles.more}>
                  {e.label} &rarr;
                </Link>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className={styles.empty}>No word found. Try another search.</p>
      ) : null}
    </div>
  );
}
