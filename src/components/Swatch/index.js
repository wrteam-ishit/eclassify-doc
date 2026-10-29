import React from "react";

// Small colour chip with its hex code: <Swatch hex="#00B2CA" />
export default function Swatch({ hex }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", whiteSpace: "nowrap" }}>
      <span
        aria-hidden="true"
        style={{
          width: "1.1rem",
          height: "1.1rem",
          borderRadius: "4px",
          background: hex,
          border: "1px solid var(--ifm-color-emphasis-400)",
          flex: "none",
        }}
      />
      <code>{hex}</code>
    </span>
  );
}
