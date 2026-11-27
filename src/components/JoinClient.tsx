"use client";

import { useEffect, useRef, useState } from "react";

interface JoinClientProps {
  code?: string;
}

export function JoinClient({ code = "ZR-65A2B5" }: JoinClientProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = () => {
    try {
      navigator.clipboard.writeText(code);
    } catch {}
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "var(--background)",
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
        color: "var(--text-primary)",
      }}
    >
      <div
        className="enter"
        style={{
          maxWidth: 480,
          margin: "0 auto",
          padding: "20px 24px 56px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ padding: "10px 0 24px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="lt"
            src="/assets/zora-logo-light.png"
            alt="Zora"
            width={132}
            style={{ width: 132, height: "auto" }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="dk"
            src="/assets/zora-logo-dark.png"
            alt="Zora"
            width={132}
            style={{ width: 132, height: "auto" }}
          />
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: "var(--font-gabarito), sans-serif",
            fontWeight: 700,
            fontSize: 36,
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
          }}
        >
          Join your class
        </h1>
        <p
          style={{
            margin: "14px 0 0",
            fontSize: 17,
            lineHeight: 1.55,
            color: "var(--text-secondary)",
          }}
        >
          Your class rep invited you to Zora. Install the app, then enter this code.
        </p>

        <div
          style={{
            marginTop: 28,
            border: "1px solid var(--field-border)",
            background: "var(--field-bg)",
            borderRadius: 16,
            padding: "18px 20px",
          }}
        >
          <p
            style={{
              margin: "0 0 6px",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            Invitation code
          </p>
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-dm-mono), monospace",
              fontSize: 34,
              lineHeight: 1.2,
              letterSpacing: "0.04em",
              color: "var(--text-primary)",
              fontVariantNumeric: "tabular-nums",
              wordBreak: "break-all",
            }}
          >
            {code}
          </p>
        </div>

        <button
          type="button"
          className="reset btn btn-secondary"
          onClick={handleCopy}
          style={{
            marginTop: 12,
            width: "100%",
            minHeight: 52,
            borderRadius: 14,
            fontSize: 16,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid var(--surface-border)",
            background: "var(--surface)",
          }}
        >
          {copied ? "Copied" : "Copy code"}
        </button>

        <a
          className="btn btn-primary"
          href="#"
          aria-label="Get Zora on Google Play"
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            minHeight: 56,
            borderRadius: 14,
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          <svg aria-hidden="true" width="18" height="20" viewBox="0 0 18 20" fill="#fff">
            <path d="M1.5 1.2c-.3.3-.5.8-.5 1.4v14.8c0 .6.2 1.1.5 1.4l.1.1L10.3 10v-.2L1.6 1.1z" />
            <path d="M13.2 12.9L10.3 10v-.2l2.9-2.9.1.1 3.4 1.9c1 .6 1 1.5 0 2.1l-3.4 1.9z" />
            <path d="M13.3 13L10.3 10 1.5 18.8c.3.4.9.4 1.5.1z" />
            <path d="M13.3 7L3 1.1c-.6-.3-1.2-.3-1.5.1L10.3 10z" />
          </svg>
          Get Zora on Google Play
        </a>
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 52,
            marginTop: 4,
            fontSize: 15,
            fontWeight: 600,
            color: "var(--accent-text)",
          }}
        >
          Get Zora on the App Store
        </a>

        <div style={{ marginTop: 28, borderTop: "1px solid var(--divider)" }}>
          {[
            "Install Zora",
            "Open it and choose Join with your class code",
            "Enter the code above. Your rep approves you.",
          ].map((step, idx) => (
            <div
              key={step}
              style={{
                display: "flex",
                gap: 16,
                padding: "18px 0",
                borderBottom: "1px solid var(--divider)",
              }}
            >
              <span
                style={{
                  flex: "0 0 28px",
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "var(--accent-dim)",
                  color: "var(--accent-text)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 600,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {idx + 1}
              </span>
              <span style={{ fontSize: 16, lineHeight: 1.5 }}>{step}</span>
            </div>
          ))}
        </div>

        <p
          style={{
            margin: "20px 0 0",
            fontSize: 14,
            lineHeight: 1.5,
            color: "var(--text-muted)",
          }}
        >
          Joining takes less than a minute. Zora is not run by any university.
        </p>

        <div style={{ marginTop: 36, display: "flex", justifyContent: "center" }}>
          <div
            style={{
              width: 220,
              background: "var(--phone)",
              padding: 6,
              borderRadius: 34,
              boxSizing: "border-box",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="lt"
              src="/assets/screen-join-class-light.png"
              alt="The Join your class screen in the app, with an invitation code field"
              style={{ width: "100%", height: "auto", borderRadius: 28, display: "block" }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="dk"
              src="/assets/screen-join-class-dark.png"
              alt="The Join your class screen in the app, dark theme"
              style={{ width: "100%", height: "auto", borderRadius: 28 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
