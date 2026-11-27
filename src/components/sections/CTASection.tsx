import React from "react";
import { ClockIcon, ShieldLockIcon, EyeOffIcon, GooglePlayIcon, AppleIcon } from "@/components/icons/Icons";

export function CTASection() {
  return (
    <section id="download" style={{ padding: "112px 24px 0" }}>
      <div className="cta">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/zora-watermark.png"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            right: -60,
            bottom: -120,
            width: 520,
            height: "auto",
            opacity: 0.09,
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative", flex: "1 1 420px", maxWidth: 600 }}>
          <p
            style={{
              margin: "0 0 16px",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: ".06em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.92)",
            }}
          >
            Your place to arrive
          </p>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--font-gabarito), sans-serif",
              fontWeight: 700,
              fontSize: "clamp(36px, 4.6vw, 60px)",
              lineHeight: 1.05,
              letterSpacing: "-.02em",
            }}
          >
            Get Zora for your class.
          </h2>
          <p
            style={{
              margin: "20px 0 0",
              maxWidth: 500,
              fontSize: 19,
              lineHeight: 1.55,
              color: "rgba(255,255,255,.92)",
            }}
          >
            Install it, then open the link your class rep shared. Your steps, your deadlines and your timetable will be waiting.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 28 }}>
            <div className="ctachk">
              <span className="ctaic">
                <ClockIcon />
              </span>
              <span>Joining takes less than a minute</span>
            </div>
            <div className="ctachk">
              <span className="ctaic">
                <ShieldLockIcon />
              </span>
              <span>Your rep approves you, so the class stays the class</span>
            </div>
            <div className="ctachk">
              <span className="ctaic">
                <EyeOffIcon />
              </span>
              <span>No money handled, no names shown to anyone</span>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>
            <a className="badge" href="#" aria-label="Get Zora on Google Play">
              <GooglePlayIcon />
              <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.1, textAlign: "left" }}>
                <span style={{ fontSize: 11, letterSpacing: ".02em" }}>GET IT ON</span>
                <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-.01em" }}>Google Play</span>
              </span>
            </a>
            <a className="badge" href="#" aria-label="Get Zora on the App Store">
              <AppleIcon />
              <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.1, textAlign: "left" }}>
                <span style={{ fontSize: 11, letterSpacing: ".02em" }}>Download on the</span>
                <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-.01em" }}>App Store</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
