import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata: Metadata = {
  title: "Join the Zora waitlist",
};

export default function WaitlistPage() {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
        color: "var(--text-primary)",
        background: "var(--background)",
      }}
    >
      <Navbar />
      <main
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "56px 24px 120px",
          display: "flex",
          flexWrap: "wrap",
          gap: "48px 80px",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <div className="enter" style={{ flex: "1 1 380px", maxWidth: 560 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--font-gabarito), sans-serif",
              fontWeight: 600,
              fontSize: "clamp(36px, 4.5vw, 58px)",
              lineHeight: 1.05,
              letterSpacing: "-.025em",
            }}
          >
            Join the waitlist.
          </h1>
          <p
            style={{
              margin: "20px 0 0",
              fontSize: 20,
              lineHeight: 1.55,
              color: "var(--text-secondary)",
            }}
          >
            Be first in when Zora opens at your school. Already have a link from your class rep? Open it and join straight away.
          </p>
          <div
            className="art-wl"
            style={{
              marginTop: 40,
              position: "relative",
              height: 320,
              borderRadius: 20,
              overflow: "hidden",
              border: "1px solid var(--surface-border)",
              boxShadow: "var(--lift)",
            }}
          >
            <Image
              src="/assets/ng-oau-students-walk.jpg"
              alt="Students walking across Obafemi Awolowo University (OAU) campus"
              fill
              sizes="(max-width: 768px) 100vw, 520px"
              style={{ objectFit: "cover", objectPosition: "center 55%" }}
              priority
            />
            <div
              style={{
                position: "absolute",
                bottom: 16,
                left: 16,
                right: 16,
                padding: "10px 16px",
                borderRadius: 12,
                background: "rgba(15, 23, 42, 0.78)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Verified Campus Route</span>
                <span style={{ opacity: 0.6 }}>•</span>
                <span style={{ fontSize: 12, opacity: 0.85 }}>UNILAG, OAU, UI & more</span>
              </div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: ".04em",
                  textTransform: "uppercase",
                  padding: "4px 8px",
                  borderRadius: 6,
                  background: "#2563EB",
                  color: "#FFFFFF",
                }}
              >
                2026/2027
              </span>
            </div>
          </div>
        </div>
        <WaitlistForm />
      </main>
      <Footer />
    </div>
  );
}
