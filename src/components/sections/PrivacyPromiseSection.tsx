import React from "react";

export function PrivacyPromiseSection() {
  return (
    <section id="promise" style={{ padding: "112px 0 0" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          flexWrap: "wrap",
          gap: "40px 96px",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: "1 1 360px", maxWidth: 520 }}>
          <p className="kicker">Who sees what</p>
          <h2 className="h2">
            The class gets organised.{" "}
            <span style={{ color: "var(--text-muted)" }}>Nobody gets exposed.</span>
          </h2>
          <p
            style={{
              margin: "20px 0 0",
              fontSize: 18,
              lineHeight: 1.6,
              color: "var(--text-secondary)",
            }}
          >
            Zora is not run by any university, and it never handles money. Your rep decides who joins. Your grades stay on your phone.
          </p>
        </div>
        <div
          style={{
            flex: "1 1 360px",
            maxWidth: 520,
            background: "var(--sky)",
            color: "var(--text-primary)",
            border: "1px solid var(--sky-border)",
            borderRadius: 16,
            padding: 28,
            boxSizing: "border-box",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: ".06em",
              textTransform: "uppercase",
            }}
          >
            What the rep sees
          </p>
          <p style={{ margin: "6px 0 18px", fontSize: 13, color: "var(--text-secondary)" }}>
            Demo class · Part 2 Chemistry
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "12px 0",
              borderTop: "1px dashed var(--sky-border)",
              fontSize: 15,
            }}
          >
            <span style={{ color: "var(--text-secondary)" }}>Still have steps left</span>
            <b style={{ fontVariantNumeric: "tabular-nums" }}>40 of 45</b>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "12px 0",
              borderTop: "1px dashed var(--sky-border)",
              fontSize: 15,
            }}
          >
            <span style={{ color: "var(--text-secondary)" }}>Money handled</span>
            <b>Never</b>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              paddingTop: 16,
              borderTop: "1px dashed var(--sky-border)",
            }}
          >
            <span
              style={{
                fontSize: 14,
                color: "var(--text-secondary)",
                maxWidth: 180,
                lineHeight: 1.4,
              }}
            >
              Student names shown on progress
            </span>
            <span
              style={{
                fontSize: 56,
                lineHeight: 0.9,
                fontWeight: 600,
                letterSpacing: "-.02em",
              }}
            >
              0
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
