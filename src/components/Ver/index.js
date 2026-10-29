import React from "react";
import versions from "@site/src/data/versions.json";

export default function Ver({ k }) {
  const value = versions[k];
  if (value === undefined || k.startsWith("_")) {
    throw new Error(`<Ver k="${k}" />: no such key in src/data/versions.json`);
  }
  return <strong>{value}</strong>;
}
