import React from "react";
import { STATS_DATA } from "@/data";

export function StatsSection() {
  return (
    <section style={{ padding: "32px 24px 0" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          background: "var(--surface)",
          border: "1px solid var(--surface-border)",
          borderRadius: 20,
          padding: "24px 36px",
          boxShadow: "var(--lift)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 24,
          alignItems: "center",
        }}
      >
        {STATS_DATA.map((item) => (
          <div key={item.label} style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "var(--font-gabarito), sans-serif",
                fontSize: "clamp(32px, 3.4vw, 44px)",
                fontWeight: 700,
                color: "#2563EB",
                lineHeight: 1.1,
              }}
            >
              {item.value}
            </div>
            <div
              style={{
                marginTop: 4,
                fontSize: 14,
                fontWeight: 600,
                color: "var(--text-secondary)",
              }}
            >
              {item.label}
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.sublabel}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
