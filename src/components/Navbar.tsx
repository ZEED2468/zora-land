"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface NavbarProps {
  isHome?: boolean;
}

const NAV_ITEMS = [
  { label: "Our story", hash: "#story" },
  { label: "Campus", hash: "#inside" },
  { label: "Who it's for", hash: "#who" },
  { label: "Institutions", hash: "#institutions" },
  { label: "Who sees what", hash: "#promise" },
  { label: "FAQ", hash: "#faq" },
];

export function Navbar({ isHome = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefix = isHome ? "" : "/";

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div style={{ position: "sticky", top: 0, zIndex: 50, background: "var(--background)" }}>
      <nav
        className="znav"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "12px 24px",
          minHeight: 72,
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          gap: 16,
        }}
      >
        <Link
          href={isHome ? "#top" : "/"}
          aria-label="Zora home"
          onClick={() => setMenuOpen(false)}
          style={{ display: "block", width: 132, padding: "10px 0" }}
        >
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
        </Link>

        <div className="navlinks" style={{ display: "flex", gap: 6, justifyContent: "center" }}>
          {NAV_ITEMS.map((item) => (
            <Link key={item.hash} className="navlink" href={`${prefix}${item.hash}`}>
              {item.label}
            </Link>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 10 }}>
          <Link className="navcta" href="/waitlist">
            Join the waitlist
          </Link>
          <button
            type="button"
            className="nav-mobile-toggle min-[901px]:hidden"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMenuOpen(true)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="nav-mobile-overlay min-[901px]:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "var(--background)",
            display: "flex",
            flexDirection: "column",
            padding: "12px 24px 32px",
            boxSizing: "border-box",
            overflowY: "auto",
          }}
        >
          {/* Top header: Logo + Close X */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              minHeight: 48,
              paddingBottom: 24,
            }}
          >
            <Link
              href={isHome ? "#top" : "/"}
              aria-label="Zora home"
              onClick={() => setMenuOpen(false)}
              style={{ display: "block", width: 132, padding: "10px 0" }}
            >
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
            </Link>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 44,
                height: 44,
                padding: 0,
                border: 0,
                background: "transparent",
                color: "var(--text-primary)",
                cursor: "pointer",
                borderRadius: 12,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Large vertical navigation links */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 8 }}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.hash}
                className="nav-mobile-link-fs"
                href={`${prefix}${item.hash}`}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 0",
                  fontFamily: "var(--font-gabarito), sans-serif",
                  fontSize: 28,
                  fontWeight: 600,
                  lineHeight: 1.2,
                  letterSpacing: "-0.015em",
                  color: "var(--text-primary)",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Bottom full-width Join the waitlist pill button */}
          <div style={{ marginTop: "auto", paddingTop: 32 }}>
            <Link
              href="/waitlist"
              onClick={() => setMenuOpen(false)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                minHeight: 56,
                borderRadius: 999,
                background: "var(--hero)",
                color: "#fff",
                fontSize: 16,
                fontWeight: 600,
                boxShadow: "0 0 0 4px var(--accent-dim)",
              }}
            >
              Join the waitlist
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
