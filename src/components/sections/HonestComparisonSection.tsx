import React from "react";
import { CheckIcon, CrossIcon } from "@/components/icons/Icons";

const GREAT_FOR = [
  ["Joining from one link", "Open the link in your class group, enter the code, and your rep approves you."],
  ["Following your steps", "Pay fees, clearance, course form and the rest, with the deadline beside them."],
  ["Keeping your grades private", "The CGPA checker stays on your phone. Not even your rep can see it."],
  ["Showing reps the count", "Your rep sees how many have finished, never who."],
];

const NOT_BUILT_FOR = [
  ["Handling money", "Zora never touches money. Dues tracking tracks steps; the paying happens elsewhere."],
  ["Replacing your school portal", "Zora is not run by any university. You still register where your school tells you to."],
  ["Showing names to your rep", "Reps see counts only, so nobody gets singled out."],
  ["Letting anyone in", "Your rep approves every request to join the class."],
];

export function HonestComparisonSection() {
  return (
    <section id="honest" style={{ padding: "112px 0 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <p className="kicker">Honest about the rest</p>
        <h2 className="h2" style={{ maxWidth: 720 }}>
          Made for registration week.{" "}
          <span style={{ color: "var(--text-muted)" }}>Clear about what it is not.</span>
        </h2>
        <div className="cmp">
          <div className="cmpc">
            <p className="cmph">Great for</p>
            {GREAT_FOR.map(([title, desc]) => (
              <div key={title} className="cmpr">
                <i style={{ background: "var(--accent-dim)" }}>
                  <CheckIcon />
                </i>
                <div>
                  <b>{title}</b>
                  <span>{desc}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="cmpc">
            <p className="cmph">Not built for</p>
            {NOT_BUILT_FOR.map(([title, desc]) => (
              <div key={title} className="cmpr">
                <i style={{ background: "var(--field-bg)" }}>
                  <CrossIcon stroke="var(--text-muted)" />
                </i>
                <div>
                  <b>{title}</b>
                  <span>{desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
