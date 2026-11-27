import React from "react";
import Link from "next/link";
import { INSTITUTIONS_DATA } from "@/data";

export function InstitutionsSection() {
  return (
    <section id="institutions" style={{ padding: "112px 0 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <p className="kicker">Institutions &amp; Campus Leadership</p>
        <h2 className="h2" style={{ maxWidth: 760 }}>
          Built for institutions.{" "}
          <span style={{ color: "var(--text-muted)" }}>Loved by everyone on campus.</span>
        </h2>
        <p
          style={{
            margin: "16px 0 0",
            maxWidth: 640,
            fontSize: 18,
            lineHeight: 1.6,
            color: "var(--text-secondary)",
          }}
        >
          From federal and state university faculties to department part advisers, class reps, and first-year freshers, here is why every stakeholder relies on Zora during registration week.
        </p>

        <div className="institutions-grid">
          {INSTITUTIONS_DATA.map((item) => (
            <div
              key={item.title}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--surface-border)",
                borderRadius: 24,
                padding: 16,
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
                transition: "transform .2s ease, box-shadow .2s ease",
              }}
            >
              <div style={{ position: "relative", height: 230, borderRadius: 18, overflow: "hidden" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.alt}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <div style={{ padding: "20px 8px 8px", display: "flex", flexDirection: "column", flex: 1 }}>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-gabarito), sans-serif",
                    fontWeight: 600,
                    fontSize: 20,
                    lineHeight: 1.3,
                    color: "var(--text-primary)",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: "10px 0 0",
                    fontSize: 14.5,
                    lineHeight: 1.6,
                    color: "var(--text-secondary)",
                    flex: 1,
                  }}
                >
                  {item.description}
                </p>
                <div className="neon-btn-wrapper">
                  <Link
                    href={item.actionHref}
                    className="neon-btn-inner"
                  >
                    {item.actionText}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
