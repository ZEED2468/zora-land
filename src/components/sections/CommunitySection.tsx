import React from "react";
import { COMMUNITY_PERSONAS } from "@/data";

export function CommunitySection() {
  return (
    <section id="who" style={{ padding: "112px 0 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <p className="kicker">Our community</p>
        <h2 className="h2" style={{ maxWidth: 640 }}>
          Made for the people{" "}
          <span style={{ color: "var(--text-muted)" }}>in your class.</span>
        </h2>
        <p
          style={{
            margin: "14px 0 0",
            maxWidth: 560,
            fontSize: 17,
            lineHeight: 1.6,
            color: "var(--text-secondary)",
          }}
        >
          Zora works for students, class reps and department contacts. Here is who you will meet.
        </p>
        <div className="gal">
          {COMMUNITY_PERSONAS.map((p) => (
            <div key={p.title} className={`gtile ${p.className}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image}
                alt={p.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <div className="gcap2">
                <b>{p.title}</b>
                <span>{p.tagline}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
