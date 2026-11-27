import React from "react";
import Link from "next/link";
import { HeroFilm } from "@/components/HeroFilm";
import { GooglePlayIcon, AppleIcon } from "@/components/icons/Icons";

export function HeroSection() {
  return (
    <header id="top" style={{ padding: "8px 24px 0" }}>
      <div
        style={{
          position: "relative",
          maxWidth: 1200,
          margin: "0 auto",
          background: "var(--hero)",
          borderRadius: 20,
          overflow: "hidden",
          color: "#fff",
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        <div
          className="hcopy"
          style={{
            position: "relative",
            flex: "1.1 1 460px",
            minWidth: 0,
            padding: "88px 56px 80px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <p
            className="enter"
            style={{
              margin: "0 0 20px",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: ".06em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.92)",
            }}
          >
            Class companion
          </p>
          <h1
            className="enter e2"
            style={{
              margin: 0,
              fontFamily: "var(--font-gabarito), sans-serif",
              fontWeight: 700,
              fontSize: "clamp(40px, 5.2vw, 68px)",
              lineHeight: 1.05,
              letterSpacing: "-.02em",
            }}
          >
            Course registration, made clear.
          </h1>
          <p
            className="enter e3"
            style={{
              margin: "24px 0 0",
              maxWidth: 520,
              fontSize: 19,
              lineHeight: 1.55,
              color: "rgba(255,255,255,.92)",
            }}
          >
            One link to join. Every step and deadline in one place.
          </p>
          <div
            className="enter e4"
            style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 32 }}
          >
            {/* Top row: White pill CTA + 2-line Zora summary */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 20px", justifyContent: "inherit" }}>
              <Link
                className="btn"
                href="/waitlist"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: 54,
                  padding: "0 28px",
                  borderRadius: 999,
                  background: "#FFFFFF",
                  color: "#0F172A",
                  fontSize: 16,
                  fontWeight: 600,
                  boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.3)",
                }}
              >
                Join the waitlist
              </Link>
              <div style={{ display: "flex", flexDirection: "column", gap: 2, textAlign: "left" }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.3 }}>
                  Route, Steps, CGPA and Alerts.
                </span>
                <span style={{ fontSize: 14, color: "rgba(255, 255, 255, 0.8)", lineHeight: 1.35 }}>
                  Open to all students in Nigeria.
                </span>
              </div>
            </div>

            {/* Bottom row: Google Play & App Store pill badges */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "inherit" }}>
              <a
                className="badge"
                href="#download"
                aria-label="Get Zora on Google Play"
                style={{ borderRadius: 999, minHeight: 54, padding: "0 22px 0 18px" }}
              >
                <GooglePlayIcon />
                <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.1, textAlign: "left" }}>
                  <span style={{ fontSize: 10, letterSpacing: ".02em", opacity: 0.85 }}>GET IT ON</span>
                  <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-.01em" }}>Google Play</span>
                </span>
              </a>
              <a
                className="badge"
                href="#download"
                aria-label="Download Zora on the App Store"
                style={{ borderRadius: 999, minHeight: 54, padding: "0 22px 0 18px" }}
              >
                <AppleIcon />
                <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.1, textAlign: "left" }}>
                  <span style={{ fontSize: 10, letterSpacing: ".02em", opacity: 0.85 }}>Download on the</span>
                  <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-.01em" }}>App Store</span>
                </span>
              </a>
            </div>
          </div>
        </div>
        <HeroFilm />
      </div>
    </header>
  );
}
