import React from "react";
import links from "@site/src/data/links.json";

export default function ExtLink({ k, children }) {
  const href = links[k];
  if (!href || k.startsWith("_")) {
    throw new Error(`<ExtLink k="${k}">: no such key in src/data/links.json`);
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
