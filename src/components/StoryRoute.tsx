"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PHASES = [
  {
    num: "1",
    tag: "The Chaos",
    title: "Registration week is noise.",
    body: "Two hundred messages, three versions of the deadline, and nobody sure what comes first. WhatsApp class groups overflow with the same questions, and vital requirements get buried.",
    quote: "“Rep, please is course form out? Does Remita payment need faculty clearance first?”",
    chip: "214 unread",
  },
  {
    num: "2",
    tag: "The Turn",
    title: "One link makes it a route.",
    body: "Your class rep shares a single link in the group. Everyone enters their invitation code and lines up behind the exact same five steps verified for your department.",
    quote: "“Class route is live on Zora. Open the link, enter our code, and follow the steps.”",
    chip: "One link shared",
  },
  {
    num: "3",
    tag: "The Route",
    title: "You see your next step.",
    body: "Your steps are yours alone. Fees and clearance ticked off, course form active. The countdown turns amber inside seven days. Your rep sees class counts, never names.",
    quote: "“Step 3 of 5 active. Faculty clearance deadline in 6 days.”",
    chip: "Deadline in 6 days",
  },
  {
    num: "4",
    tag: "The Outcome",
    title: "You arrive. Nothing slipped.",
    body: "Every step ticked, signed, and submitted before the portal closes. When the semester officially begins, your timetable and past papers are already waiting.",
    quote: "“All steps verified. 45 of 45 students registered. Semester ready.”",
    chip: "Registered. Nothing slipped.",
  },
];

const LABELS = ["Pay fees", "Clearance", "Course form", "Level adviser", "Submit"];

const SCATTER = [
  { l: 14, t: 40, r: -8 },
  { l: 120, t: 90, r: 6 },
  { l: 30, t: 150, r: -4 },
  { l: 110, t: 215, r: 9 },
  { l: 20, t: 290, r: -7 },
];

export function StoryRoute() {
  const [stage, setStage] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoPlay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setStage((prev) => (prev + 1) % 4);
    }, 4500);
  }, []);

  useEffect(() => {
    startAutoPlay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startAutoPlay]);

  const selectStage = (index: number) => {
    setStage(index);
    startAutoPlay();
  };

  const cur = PHASES[stage];
  const lineH = stage === 0 ? "0px" : "336px";

  return (
    <section id="story" style={{ padding: "112px 0 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div>
          <p className="kicker">One registration week</p>
          <h2 className="h2" style={{ maxWidth: 680 }}>
            Chaos goes in. <span style={{ color: "var(--text-muted)" }}>A route comes out.</span>
          </h2>
        </div>

        {/* Phase selector tabs - Consistent Royal Blue & White */}
        <div
          style={{
            marginTop: 36,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 12,
          }}
        >
          {PHASES.map((p, i) => {
            const active = stage === i;
            return (
              <button
                key={p.num}
                type="button"
                onClick={() => selectStage(i)}
                style={{
                  font: "inherit",
                  textAlign: "left",
                  padding: "16px 20px",
                  borderRadius: 16,
                  cursor: "pointer",
                  transition: "all .2s ease",
                  border: active
                    ? "1px solid #2563EB"
                    : "1px solid var(--surface-border)",
                  background: active ? "#2563EB" : "var(--surface)",
                  color: active ? "#FFFFFF" : "var(--text-primary)",
                  boxShadow: active
                    ? "0 8px 24px -4px rgba(37,99,235,0.35)"
                    : "none",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-dm-mono), monospace",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: active ? "rgba(255,255,255,0.85)" : "var(--accent-text)",
                    }}
                  >
                    PHASE {p.num}
                  </span>
                  {active && (
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        background: "#FFFFFF",
                      }}
                    />
                  )}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 16,
                    fontWeight: 600,
                    color: active ? "#FFFFFF" : "var(--text-primary)",
                  }}
                >
                  {p.tag}
                </div>
              </button>
            );
          })}
        </div>

        {/* Stage Container */}
        <div
          style={{
            marginTop: 24,
            background: "var(--surface)",
            border: "1px solid var(--surface-border)",
            borderRadius: 24,
            padding: "48px 44px",
            boxShadow: "var(--lift)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: 48,
            alignItems: "center",
          }}
        >
          {/* Narrative left */}
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: 999,
                background: "rgba(37,99,235,0.08)",
                color: "#1D4ED8",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: ".02em",
                textTransform: "uppercase",
              }}
            >
              <span>Phase {cur.num}</span>
              <span>·</span>
              <span>{cur.tag}</span>
            </div>

            <h3
              style={{
                margin: "18px 0 0",
                fontFamily: "var(--font-gabarito), sans-serif",
                fontWeight: 700,
                fontSize: "clamp(30px, 3.4vw, 42px)",
                lineHeight: 1.12,
                letterSpacing: "-.02em",
                color: "var(--text-primary)",
              }}
            >
              {cur.title}
            </h3>

            <p
              style={{
                margin: "16px 0 0",
                fontSize: 17,
                lineHeight: 1.65,
                color: "var(--text-secondary)",
              }}
            >
              {cur.body}
            </p>

            {/* Quote */}
            <div
              style={{
                marginTop: 24,
                padding: "16px 20px",
                borderRadius: 14,
                background: "var(--field-bg)",
                border: "1px solid var(--surface-border)",
                fontSize: 15,
                lineHeight: 1.55,
                color: "var(--text-primary)",
                fontStyle: "italic",
              }}
            >
              {cur.quote}
            </div>

            <div style={{ marginTop: 24 }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#1D4ED8",
                  background: "rgba(37,99,235,0.08)",
                  padding: "8px 16px",
                  borderRadius: 10,
                }}
              >
                {cur.chip}
              </span>
            </div>
          </div>

          {/* Right: Exactly the animated scattered-to-aligned cards */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: 480,
            }}
          >
            <div
              style={{
                position: "relative",
                width: 380,
                height: 480,
              }}
            >
              {/* Blue vertical connector line */}
              <div
                style={{
                  position: "absolute",
                  left: 34,
                  top: 44,
                  width: 2,
                  background: "#2563EB",
                  opacity: stage === 0 ? 0 : 0.35,
                  transition: "height .6s ease, opacity .4s ease",
                  height: lineH,
                }}
              />

              {/* The 5 Cards */}
              {LABELS.map((lab, i) => {
                const s = SCATTER[i];
                const left = stage === 0 ? s.l : 20;
                const top = stage === 0 ? s.t : 28 + i * 84;
                const rot = stage === 0 ? s.r : 0;
                const done = stage === 3 || (stage === 2 && i < 2);
                const current = stage === 2 && i === 2;

                let sub = stage === 0 ? "Not sure" : `Step ${i + 1}`;
                if (done) sub = "Done";
                if (current) sub = "You are here";

                const subColor =
                  current || done ? "var(--accent-text)" : "var(--text-muted)";

                return (
                  <div
                    key={lab}
                    className="fc"
                    style={{
                      left,
                      top,
                      width: 300,
                      height: 64,
                      transform: `rotate(${rot}deg)`,
                      zIndex: i + 1,
                      borderColor: current
                        ? "rgba(37,99,235,0.4)"
                        : "var(--surface-border)",
                      boxShadow:
                        stage === 0
                          ? "0 10px 30px -12px rgba(15,23,42,0.22)"
                          : current
                          ? "0 10px 30px -8px rgba(37,99,235,0.28)"
                          : "var(--lift)",
                      transition: "transform .6s cubic-bezier(.2,.8,.2,1), left .6s cubic-bezier(.2,.8,.2,1), top .6s cubic-bezier(.2,.8,.2,1), border-color .28s ease",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        padding: "0 16px",
                        height: "100%",
                      }}
                    >
                      <span
                        className="dot"
                        style={
                          done
                            ? {
                                background: "#2563EB",
                                border: "2px solid #2563EB",
                              }
                            : current
                            ? {
                                background: "rgba(37,99,235,0.1)",
                                border: "2px solid rgba(37,99,235,0.4)",
                              }
                            : {
                                background: "transparent",
                                border: "2px solid var(--field-border)",
                              }
                        }
                      >
                        {done && (
                          <svg
                            aria-hidden="true"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#fff"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        )}
                      </span>
                      <span style={{ minWidth: 0, flex: 1 }}>
                        <span
                          style={{
                            display: "block",
                            fontSize: 16,
                            fontWeight: 600,
                            letterSpacing: "-.1px",
                            color: "var(--text-primary)",
                          }}
                        >
                          {lab}
                        </span>
                        <span
                          style={{
                            display: "block",
                            fontSize: 13,
                            color: subColor,
                          }}
                        >
                          {sub}
                        </span>
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Status Chip at bottom */}
              <div
                className="fc"
                style={{
                  left: 20,
                  top: 448,
                  height: 40,
                  background:
                    stage === 0 || stage === 1
                      ? "var(--surface)"
                      : "rgba(37,99,235,0.1)",
                  color: stage === 0 ? "var(--text-muted)" : "var(--accent-text)",
                  zIndex: 9,
                  transition: "all .4s ease",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "0 14px",
                    height: "100%",
                    fontSize: 14,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  {cur.chip}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
