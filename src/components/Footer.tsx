import Link from "next/link";

interface FooterProps {
  isHome?: boolean;
}

export function Footer({ isHome = false }: FooterProps) {
  const prefix = isHome ? "" : "/";
  return (
    <footer style={{ padding: "96px 24px 24px" }}>
      <div className="ft">
        <div className="ftglow" aria-hidden="true" />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "48px 64px",
            padding: "56px 56px 0",
          }}
        >
          <div style={{ flex: "1 1 280px", maxWidth: 360 }}>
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
            <p
              style={{
                margin: "18px 0 0",
                fontSize: 16,
                lineHeight: 1.55,
                color: "var(--text-secondary)",
              }}
            >
              A clear route with a place to arrive. Made for Nigerian university students.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 72px" }}>
            <div style={{ display: "flex", flexDirection: "column", minWidth: 140 }}>
              <span className="fh">Product</span>
              <Link className="fl" href={`${prefix}#story`}>
                The route
              </Link>
              <Link className="fl" href={`${prefix}#inside`}>
                Campus
              </Link>
              <Link className="fl" href={`${prefix}#institutions`}>
                Institutions
              </Link>
              <Link className="fl" href={`${prefix}#promise`}>
                Who sees what
              </Link>
              <Link className="fl" href={`${prefix}#faq`}>
                FAQ
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", minWidth: 140 }}>
              <span className="fh">For</span>
              <Link className="fl" href={`${prefix}#download`}>
                Students
              </Link>
              <Link className="fl" href={`${prefix}#institutions`}>
                Institutions
              </Link>
              <Link className="fl" href={`${prefix}#who`}>
                Class Reps
              </Link>
              <Link className="fl" href={`${prefix}#institutions`}>
                part advisers
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", minWidth: 140 }}>
              <span className="fh">Company</span>
              <Link className="fl" href="/privacy">
                Privacy
              </Link>
              <Link className="fl" href="/terms">
                Terms
              </Link>
              <a className="fl" href="#">
                Contact
              </a>
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          style={{
            position: "relative",
            marginTop: 48,
            padding: "0 24px",
            fontFamily: "var(--font-gabarito), sans-serif",
            fontWeight: 700,
            fontSize: "clamp(130px, 31vw, 430px)",
            lineHeight: 0.8,
            letterSpacing: "-.045em",
            height: ".66em",
            overflow: "hidden",
            whiteSpace: "nowrap",
            textAlign: "center",
            userSelect: "none",
            color: "var(--text-primary)",
            background: "linear-gradient(to bottom, var(--text-primary) -10%, transparent 90%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            opacity: 0.45,
          }}
        >
          Zora
        </div>
      </div>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "20px 8px 8px",
          fontSize: 14,
          color: "var(--text-muted)",
        }}
      >
        © 2026 Zora. All rights reserved.
      </div>
    </footer>
  );
}
