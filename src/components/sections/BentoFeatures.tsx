"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckIcon } from "@/components/icons/Icons";

const BULLET_POINTS = [
  "One shareable link replaces 200 group messages",
  "Verified clearance steps in logical sequence",
  "Reps see counts, never personal student names",
  "100% free and private for every student",
];

const ROUTE_STEPS = [
  { title: "Remita School Fees", sub: "0x210408... verified", doneBadge: "Paid", activeBadge: "Verifying..." },
  { title: "Faculty Clearance", sub: "3m98... signed", doneBadge: "Approved", activeBadge: "In review" },
  { title: "Course Form Submission", sub: "18 Units selected", doneBadge: "Submitted", activeBadge: "5 days left" },
];

const CLASSMATES = [
  { name: "Tunde (CSC)", matric: "210408..." },
  { name: "Chioma (CSC)", matric: "210444..." },
];

const CGPA_TARGETS = [
  { label: "1st Class", gpa: "4.62", breakdown: "4 A's, 2 B's", units: "18 Units Selected" },
  { label: "2.1 Upper", gpa: "4.28", breakdown: "3 A's, 3 B's", units: "18 Units Selected" },
];

export function BentoFeatures() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  // Card 2: cycles through step 0 -> 1 -> 2 -> all done (3)
  const routePhase = tick % 4;

  // Card 3: cycles between selecting student 0/1 and approving
  const approvalPhase = tick % 4;
  const activeStudent = approvalPhase < 2 ? 0 : 1;
  const isJustApproved = approvalPhase === 1 || approvalPhase === 3;

  // Card 4: cycles between 1st Class and 2.1 Upper target calculation
  const targetIndex = Math.floor(tick / 2) % 2;
  const currentTarget = CGPA_TARGETS[targetIndex];

  return (
    <section id="inside" style={{ padding: "96px 0 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "48px 48px",
            alignItems: "flex-start",
          }}
        >
          {/* TEXT ON THE LEFT */}
          <div
            style={{
              flex: "1 1 320px",
              maxWidth: 420,
              position: "sticky",
              top: 100,
            }}
          >
            <p className="kicker">Made for campus life</p>
            <h2 className="h2" style={{ maxWidth: 400 }}>
              Built for the people{" "}
              <span style={{ color: "var(--text-muted)" }}>in the class group.</span>
            </h2>
            <p
              style={{
                margin: "18px 0 0",
                fontSize: 17,
                lineHeight: 1.6,
                color: "var(--text-secondary)",
              }}
            >
              See what changes when your class moves from a busy group chat to one clear route.
            </p>

            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 12 }}>
              {BULLET_POINTS.map((item) => (
                <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: "var(--text-primary)" }}>
                  <i style={{ background: "rgba(37,99,235,0.1)", color: "#2563EB", width: 20, height: 20, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                    <CheckIcon stroke="#2563EB" />
                  </i>
                  <span style={{ lineHeight: 1.45 }}>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 32 }}>
              <Link
                href="/waitlist"
                className="btn btn-primary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 24px",
                  borderRadius: 12,
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                <span>Get started for your class</span>
              </Link>
            </div>
          </div>

          {/* GRID ON THE RIGHT: Staggered Bento (Top: Wide/Narrow, Bottom: Narrow/Wide) */}
          <div style={{ flex: "2 1 640px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
            {/* ROW 1: Wide Left / Narrow Right */}
            <div className="bento-row-top">
              {/* Card 1: Wide — Animated Route Fan-out */}
              <div className="sg-card" style={{ padding: "28px 24px" }}>
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-gabarito), sans-serif",
                      fontSize: 22,
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      letterSpacing: "-.01em",
                    }}
                  >
                    Class-First Route
                  </h3>
                  <p
                    style={{
                      margin: "8px 0 20px",
                      fontSize: 14,
                      lineHeight: 1.5,
                      color: "var(--text-secondary)",
                    }}
                  >
                    One verified link fans out to your entire class with zero group-chat noise.
                  </p>
                </div>

                <div style={{ position: "relative", height: 160, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--field-bg)", borderRadius: 14, overflow: "hidden" }}>
                  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 340 160" fill="none">
                    {/* Left traces (animated flow from center to nodes) */}
                    <path d="M 125 65 L 110 65 L 90 40 L 30 40" stroke="#93C5FD" strokeWidth="1.5" />
                    <path d="M 125 65 L 110 65 L 90 40 L 30 40" className="bento-trace" stroke="#2563EB" strokeWidth="2" />
                    <circle cx="30" cy="40" r="3.5" fill="#2563EB" />

                    <path d="M 125 80 L 20 80" stroke="#93C5FD" strokeWidth="1.5" />
                    <path d="M 125 80 L 20 80" className="bento-trace" stroke="#2563EB" strokeWidth="2" />
                    <circle cx="20" cy="80" r="3.5" fill="#2563EB" />

                    <path d="M 125 95 L 110 95 L 90 120 L 30 120" stroke="#93C5FD" strokeWidth="1.5" />
                    <path d="M 125 95 L 110 95 L 90 120 L 30 120" className="bento-trace" stroke="#2563EB" strokeWidth="2" />
                    <circle cx="30" cy="120" r="3.5" fill="#2563EB" />

                    {/* Right traces */}
                    <path d="M 215 65 L 230 65 L 250 40 L 310 40" stroke="#93C5FD" strokeWidth="1.5" />
                    <path d="M 215 65 L 230 65 L 250 40 L 310 40" className="bento-trace" stroke="#2563EB" strokeWidth="2" />
                    <circle cx="310" cy="40" r="3.5" fill="#2563EB" />

                    <path d="M 215 80 L 320 80" stroke="#93C5FD" strokeWidth="1.5" />
                    <path d="M 215 80 L 320 80" className="bento-trace" stroke="#2563EB" strokeWidth="2" />
                    <circle cx="320" cy="80" r="3.5" fill="#2563EB" />

                    <path d="M 215 95 L 230 95 L 250 120 L 310 120" stroke="#93C5FD" strokeWidth="1.5" />
                    <path d="M 215 95 L 230 95 L 250 120 L 310 120" className="bento-trace" stroke="#2563EB" strokeWidth="2" />
                    <circle cx="310" cy="120" r="3.5" fill="#2563EB" />

                    {/* Top & Bottom traces */}
                    <path d="M 170 45 L 170 15" stroke="#93C5FD" strokeWidth="1.5" />
                    <path d="M 170 45 L 170 15" className="bento-trace" stroke="#2563EB" strokeWidth="2" />
                    <circle cx="170" cy="15" r="3.5" fill="#2563EB" />

                    <path d="M 170 115 L 170 145" stroke="#93C5FD" strokeWidth="1.5" />
                    <path d="M 170 115 L 170 145" className="bento-trace" stroke="#2563EB" strokeWidth="2" />
                    <circle cx="170" cy="145" r="3.5" fill="#2563EB" />
                  </svg>

                  {/* Central pulsing hub */}
                  <div
                    className="bento-hub"
                    style={{
                      position: "relative",
                      zIndex: 2,
                      width: 66,
                      height: 66,
                      borderRadius: 16,
                      background: "#FFFFFF",
                      border: "1.5px solid rgba(37,99,235,0.35)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/icon.png"
                      alt="Zora"
                      width={46}
                      height={46}
                      style={{ borderRadius: 12, display: "block" }}
                    />
                  </div>
                </div>
              </div>

              {/* Card 2: Narrow — Animated Real-Time Step Progression */}
              <div className="sg-card" style={{ padding: "28px 24px" }}>
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-gabarito), sans-serif",
                      fontSize: 22,
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      letterSpacing: "-.01em",
                    }}
                  >
                    Real-Time Route
                  </h3>
                  <p
                    style={{
                      margin: "8px 0 20px",
                      fontSize: 14,
                      lineHeight: 1.5,
                      color: "var(--text-secondary)",
                    }}
                  >
                    Follow every clearance step in order—never miss a faculty deadline.
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {ROUTE_STEPS.map((step, idx) => {
                    const isDone = idx < routePhase;
                    const isActive = idx === routePhase;
                    return (
                      <div
                        key={step.title}
                        style={{
                          background: "var(--surface)",
                          border: isActive ? "1.5px solid #2563EB" : "1px solid var(--surface-border)",
                          borderRadius: 12,
                          padding: "9px 12px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 8,
                          boxShadow: isActive ? "0 4px 14px -3px rgba(37,99,235,0.2)" : "0 1px 3px rgba(0,0,0,0.04)",
                          opacity: !isDone && !isActive ? 0.55 : 1,
                          transition: "all 0.35s ease",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                          {isDone ? (
                            <span style={{ width: 24, height: 24, borderRadius: "50%", background: "#2563EB", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700, flexShrink: 0, transition: "all 0.3s ease" }}>
                              ✓
                            </span>
                          ) : isActive ? (
                            <span style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(37,99,235,0.12)", border: "2px solid #2563EB", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.3s ease" }}>
                              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#2563EB" }} />
                            </span>
                          ) : (
                            <span style={{ width: 24, height: 24, borderRadius: "50%", background: "var(--field-bg)", border: "1.5px solid var(--field-border)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} />
                          )}
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: 12.5, fontWeight: isActive ? 700 : 600, color: isActive ? "#1D4ED8" : "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                              {step.title}
                            </div>
                            <div style={{ fontSize: 10.5, color: "var(--text-muted)" }}>{step.sub}</div>
                          </div>
                        </div>
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: isActive ? 700 : 600,
                            color: isDone || isActive ? "#1D4ED8" : "var(--text-muted)",
                            background: isDone ? "rgba(37,99,235,0.08)" : isActive ? "rgba(37,99,235,0.12)" : "var(--field-bg)",
                            opacity: isActive ? 0.85 : 1,
                            padding: "3px 9px",
                            borderRadius: 999,
                            whiteSpace: "nowrap",
                            flexShrink: 0,
                            transition: "all 0.3s ease",
                          }}
                        >
                          {isDone ? step.doneBadge : isActive ? step.activeBadge : "Next"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ROW 2: Narrow Left / Wide Right */}
            <div className="bento-row-bottom">
              {/* Card 3: Narrow — Animated Classmate Verification Cycle */}
              <div className="sg-card" style={{ padding: "28px 24px" }}>
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-gabarito), sans-serif",
                      fontSize: 22,
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      letterSpacing: "-.01em",
                    }}
                  >
                    Seamless Approval
                  </h3>
                  <p
                    style={{
                      margin: "8px 0 20px",
                      fontSize: 14,
                      lineHeight: 1.5,
                      color: "var(--text-secondary)",
                    }}
                  >
                    Reps verify classmates by matric number in one tap—no spreadsheets needed.
                  </p>
                </div>

                <div style={{ position: "relative", height: 160, display: "flex", alignItems: "center" }}>
                  {/* Background queue wireframe */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 5,
                      width: "80%",
                      height: 145,
                      background: "var(--field-bg)",
                      border: "1px solid var(--field-border)",
                      borderRadius: 14,
                      padding: "10px 12px",
                      boxSizing: "border-box",
                      opacity: 0.85,
                    }}
                  >
                    <div style={{ display: "flex", gap: 5, marginBottom: 10 }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#CBD5E1" }} />
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#CBD5E1" }} />
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#CBD5E1" }} />
                    </div>
                    <div style={{ width: "55%", height: 8, background: "#E2E8F0", borderRadius: 4, marginBottom: 6 }} />
                    <div style={{ width: "35%", height: 6, background: "#E2E8F0", borderRadius: 3, marginBottom: 12 }} />
                    <div style={{ width: "30%", height: 36, background: "#E2E8F0", borderRadius: 6 }} />
                  </div>

                  {/* Foreground Floating Approval Card */}
                  <div
                    style={{
                      position: "relative",
                      zIndex: 2,
                      marginLeft: "auto",
                      width: "82%",
                      background: "var(--surface)",
                      border: "1px solid rgba(37,99,235,0.3)",
                      borderRadius: 14,
                      padding: "10px 12px",
                      boxShadow: "0 10px 24px -6px rgba(15,23,42,0.18)",
                    }}
                  >
                    {CLASSMATES.map((student, idx) => {
                      const selected = idx === activeStudent;
                      return (
                        <div
                          key={student.name}
                          style={{
                            background: selected ? "rgba(37,99,235,0.06)" : "var(--surface)",
                            border: selected ? "1px solid #2563EB" : "1px solid var(--field-border)",
                            borderRadius: 8,
                            padding: "5px 8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            marginBottom: idx === 0 ? 5 : 8,
                            transition: "all 0.3s ease",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                            <span
                              style={{
                                width: 11,
                                height: 11,
                                borderRadius: "50%",
                                border: selected ? "3px solid #2563EB" : "1.5px solid var(--field-border)",
                                background: "#fff",
                                transition: "all 0.25s ease",
                              }}
                            />
                            <span style={{ fontSize: 11.5, fontWeight: selected ? 600 : 500, color: selected ? "var(--text-primary)" : "var(--text-secondary)" }}>
                              {student.name}
                            </span>
                          </div>
                          <span style={{ fontFamily: "var(--font-dm-mono), monospace", fontSize: 10, color: "var(--text-muted)" }}>
                            {student.matric}
                          </span>
                        </div>
                      );
                    })}

                    <div
                      style={{
                        background: isJustApproved ? "#1D4ED8" : "#2563EB",
                        color: "#fff",
                        borderRadius: 8,
                        padding: "6px 0",
                        fontSize: 11.5,
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                        transition: "background 0.28s ease",
                      }}
                    >
                      <span>{isJustApproved ? "✓ Classmate Approved" : "Approve Classmate"}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 4: Wide — Animated Private CGPA Target Switcher */}
              <div className="sg-card" style={{ padding: "28px 24px" }}>
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-gabarito), sans-serif",
                      fontSize: 22,
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      letterSpacing: "-.01em",
                    }}
                  >
                    Private CGPA Target
                  </h3>
                  <p
                    style={{
                      margin: "8px 0 20px",
                      fontSize: 14,
                      lineHeight: 1.5,
                      color: "var(--text-secondary)",
                    }}
                  >
                    Plan semester target grades privately on your phone—never shared with reps.
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {/* Animated Tab pills */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 5 }}>
                    {CGPA_TARGETS.map((t, idx) => {
                      const active = idx === targetIndex;
                      return (
                        <span
                          key={t.label}
                          style={{
                            background: active ? "#2563EB" : "var(--field-bg)",
                            color: active ? "#fff" : "var(--text-secondary)",
                            fontSize: 10.5,
                            fontWeight: active ? 600 : 500,
                            padding: "3px 9px",
                            borderRadius: 999,
                            transition: "all 0.3s ease",
                          }}
                        >
                          {t.label}
                        </span>
                      );
                    })}
                    <span style={{ background: "rgba(37,99,235,0.08)", color: "#1D4ED8", fontSize: 10.5, fontWeight: 600, padding: "3px 9px", borderRadius: 999, display: "inline-flex", alignItems: "center", gap: 4 }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                      Private
                    </span>
                  </div>

                  {/* Node on left connected to animated target card on right */}
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        background: "#FFFFFF",
                        border: "1.5px solid rgba(37,99,235,0.25)",
                        boxShadow: "0 6px 18px -4px rgba(37,99,235,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/icon.png"
                        alt="Zora"
                        width={30}
                        height={30}
                        style={{ borderRadius: 8, display: "block" }}
                      />
                    </div>

                    <div
                      style={{
                        flex: 1,
                        background: "var(--surface)",
                        border: "1px solid var(--surface-border)",
                        borderRadius: 12,
                        padding: "12px 14px",
                        boxShadow: "0 3px 10px -2px rgba(15,23,42,0.08)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 10.5, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: ".04em" }}>
                          CGPA Target Account
                        </span>
                        <span style={{ width: 16, height: 16, borderRadius: "50%", background: "#2563EB", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 9, fontWeight: 700 }}>
                          ✓
                        </span>
                      </div>
                      <div style={{ marginTop: 2, fontSize: 24, fontWeight: 700, fontFamily: "var(--font-gabarito), sans-serif", color: "#2563EB", lineHeight: 1.1, transition: "all 0.3s ease" }}>
                        {currentTarget.gpa} <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text-muted)" }}>/ 5.00</span>
                      </div>
                      <div style={{ marginTop: 6, paddingTop: 6, borderTop: "1px solid var(--divider)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 10.5, color: "var(--text-secondary)" }}>
                        <span>{currentTarget.units}</span>
                        <span style={{ fontFamily: "var(--font-dm-mono), monospace", fontWeight: 600, color: "#1D4ED8" }}>{currentTarget.breakdown}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
