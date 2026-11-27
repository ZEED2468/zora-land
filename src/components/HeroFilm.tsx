"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";

const HERO_SLIDES = [
  {
    l: "/assets/screen-rep-share-light.png",
    d: "/assets/screen-rep-share-dark.png",
    chip: "Join link shared in WhatsApp",
    pos: { left: -6, top: 90 } as CSSProperties,
    alt: "Rep share screen with the class join link",
  },
  {
    l: "/assets/screen-join-class-light.png",
    d: "/assets/screen-join-class-dark.png",
    chip: "Your rep approves you",
    pos: { right: -6, top: 150 } as CSSProperties,
    alt: "Join your class screen",
  },
  {
    l: "/assets/screen-registration-board-light.png",
    d: "/assets/screen-registration-board-dark.png",
    chip: "Deadline in 6 days",
    pos: { left: -6, top: 200 } as CSSProperties,
    alt: "Course registration board, step 3 of 5",
  },
  {
    l: "/assets/screen-rep-counts-light.png",
    d: "/assets/screen-rep-counts-dark.png",
    chip: "40 of 45 done · names shown: 0",
    pos: { right: -6, top: 120 } as CSSProperties,
    alt: "Rep class view with counts",
  },
];

function subscribeReducedMotion(cb: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HeroFilm() {
  const [hs, setHs] = useState(0);
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const paused = userPaused ?? prefersReduced;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setHs((cur) => (cur + 1) % 4);
    }, 3200);
  }, []);

  useEffect(() => {
    if (!paused) {
      startTimer();
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, startTimer]);

  const handleToggle = () => {
    if (paused) {
      setUserPaused(false);
    } else {
      setUserPaused(true);
    }
  };

  const segStyle = (i: number): CSSProperties => {
    const base: CSSProperties = {
      transform: `rotate(${-80 + i * 90}deg)`,
      transformOrigin: "26px 26px",
    };
    if (i < hs) {
      return { ...base, strokeDasharray: "24.42 200" };
    }
    if (i === hs) {
      return {
        ...base,
        strokeDasharray: "0 200",
        animation: "segfill 3.2s linear forwards",
        animationPlayState: paused ? "paused" : "running",
      };
    }
    return { ...base, strokeDasharray: "0 200" };
  };

  return (
    <div className="hfilm">
      <div className="hctl">
        <button
          type="button"
          className="hplay"
          onClick={handleToggle}
          aria-label={paused ? "Play the demo" : "Pause the demo"}
        >
          <svg
            className="hring"
            width="52"
            height="52"
            viewBox="0 0 52 52"
            aria-hidden="true"
          >
            {[-80, 10, 100, 190].map((deg) => (
              <circle
                key={deg}
                cx="26"
                cy="26"
                r="20"
                fill="none"
                stroke="rgba(255,255,255,.3)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{
                  strokeDasharray: "24.42 200",
                  transform: `rotate(${deg}deg)`,
                  transformOrigin: "26px 26px",
                }}
              />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <circle
                key={i}
                cx="26"
                cy="26"
                r="20"
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                style={segStyle(i)}
              />
            ))}
          </svg>
          <svg
            className="hico"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            aria-hidden="true"
            style={paused ? { display: "none" } : undefined}
          >
            <rect x="6" y="5" width="4" height="14" rx="1.5" fill="#fff" />
            <rect x="14" y="5" width="4" height="14" rx="1.5" fill="#fff" />
          </svg>
          <svg
            className="hico"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            aria-hidden="true"
            style={paused ? undefined : { display: "none" }}
          >
            <path d="M8 5.5v13l11-6.5z" fill="#fff" />
          </svg>
        </button>
      </div>
      <div className="hstage">
        <div className="hphone ph">
          <div className="hscreens">
            {HERO_SLIDES.map((h, i) => (
              <div
                key={h.alt}
                className="hlayer"
                style={{ opacity: i === hs ? 1 : 0 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="lt" src={h.l} alt={h.alt} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="dk" src={h.d} alt={h.alt} />
              </div>
            ))}
          </div>
        </div>
        {HERO_SLIDES.map((c, i) => (
          <div
            key={c.chip}
            className="hchip"
            style={{
              ...c.pos,
              opacity: i === hs ? 1 : 0,
              transform: `translateY(${i === hs ? 0 : 10}px)`,
            }}
          >
            {c.chip}
          </div>
        ))}
      </div>
    </div>
  );
}
