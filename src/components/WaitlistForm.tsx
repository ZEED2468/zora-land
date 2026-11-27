"use client";

import { useState } from "react";

type WlState = "idle" | "busy" | "ok" | "need" | "fail";

const WL_MAP: Record<WlState, [string, string, string]> = {
  idle: ["Join the waitlist", "", "var(--text-secondary)"],
  busy: ["Saving…", "", "var(--text-secondary)"],
  ok: [
    "Join the waitlist",
    "Saved. We will email you when Zora opens at your school.",
    "var(--positive-text)",
  ],
  need: [
    "Join the waitlist",
    "Add your name, a valid email and your university, and tick the box.",
    "var(--warning-text)",
  ],
  fail: [
    "Join the waitlist",
    "We could not save that just now. Please try again later.",
    "var(--warning-text)",
  ],
};

export function WaitlistForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [uni, setUni] = useState("");
  const [ok, setOk] = useState(false);
  const [wl, setWl] = useState<WlState>("idle");

  const handleJoin = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedUni = uni.trim();

    if (
      !trimmedName ||
      !trimmedUni ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trimmedEmail) ||
      !ok
    ) {
      setWl("need");
      return;
    }

    setWl("busy");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          university: trimmedUni,
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setWl("ok");
    } catch {
      setWl("fail");
    }
  };

  const [label, msg, color] = WL_MAP[wl];

  return (
    <div className="wlcard enter">
      <h2
        style={{
          margin: 0,
          fontFamily: "var(--font-gabarito), sans-serif",
          fontSize: 26,
          fontWeight: 600,
          letterSpacing: "-.01em",
        }}
      >
        Get early access
      </h2>
      <p style={{ margin: "8px 0 24px", fontSize: 16, color: "var(--text-secondary)" }}>
        Takes less than a minute.
      </p>
      <label className="wll" htmlFor="wl-name">
        Full name
      </label>
      <input
        className="wli"
        id="wl-name"
        type="text"
        placeholder="Your full name"
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <label className="wll" htmlFor="wl-email">
        Email
      </label>
      <input
        className="wli"
        id="wl-email"
        type="email"
        placeholder="you@email.com"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <label className="wll" htmlFor="wl-uni">
        University
      </label>
      <input
        className="wli"
        id="wl-uni"
        type="text"
        placeholder="e.g. Obafemi Awolowo University"
        value={uni}
        onChange={(e) => setUni(e.target.value)}
      />
      <label
        style={{
          display: "flex",
          gap: 12,
          alignItems: "flex-start",
          margin: "4px 0 22px",
          fontSize: 15,
          lineHeight: 1.5,
          color: "var(--text-secondary)",
          cursor: "pointer",
        }}
      >
        <input
          id="wl-ok"
          type="checkbox"
          checked={ok}
          onChange={(e) => setOk(e.target.checked)}
          style={{
            width: 20,
            height: 20,
            margin: "2px 0 0",
            flex: "0 0 20px",
            accentColor: "#2563EB",
          }}
        />
        <span>I&apos;m a university student and I&apos;d like launch updates from Zora.</span>
      </label>
      <button
        type="button"
        className="navcta"
        onClick={handleJoin}
        style={{
          width: "100%",
          minHeight: 56,
          border: 0,
          cursor: "pointer",
          fontFamily: "inherit",
          fontSize: 16,
        }}
      >
        {label}
      </button>
      <p
        role="status"
        style={{
          margin: "14px 0 0",
          minHeight: 22,
          fontSize: 15,
          lineHeight: 1.5,
          color,
        }}
      >
        {msg}
      </p>
    </div>
  );
}
