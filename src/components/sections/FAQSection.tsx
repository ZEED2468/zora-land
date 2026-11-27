import React from "react";
import Link from "next/link";
import { FAQ_DATA } from "@/data";

export function FAQSection() {
  return (
    <section id="faq" style={{ padding: "112px 0 0" }}>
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
        <div style={{ flex: "1 1 300px", maxWidth: 400 }}>
          <p
            className="kicker"
            style={{ fontSize: 24, letterSpacing: ".02em", color: "var(--accent-text)" }}
          >
            FAQ
          </p>
          <p
            style={{
              margin: "18px 0 0",
              fontSize: 17,
              lineHeight: 1.6,
              color: "var(--text-secondary)",
            }}
          >
            Quick answers to what students and class reps ask most before they start: how joining works, what stays private, and what Zora does not do.
          </p>
          <Link
            href="/waitlist"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 44,
              marginTop: 12,
              fontSize: 16,
              fontWeight: 600,
              color: "var(--accent-text)",
            }}
          >
            Still unsure? Join the waitlist
          </Link>
        </div>
        <div
          style={{
            flex: "2 1 520px",
            maxWidth: 720,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {FAQ_DATA.map((faq) => (
            <details key={faq.question} className="faq faqrow" open={faq.defaultOpen}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
