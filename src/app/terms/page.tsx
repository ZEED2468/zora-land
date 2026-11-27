import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of use | Zora",
};

export default function TermsPage() {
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
      <main className="doc" style={{ maxWidth: 760, margin: "0 auto", padding: "48px 24px 40px" }}>
        <h1>Terms of use</h1>
        <p style={{ margin: "14px 0 0", fontSize: 15, color: "var(--text-muted)" }}>
          Last updated: [DATE]
        </p>
        <p className="lead" style={{ marginTop: 28 }}>
          These terms are the rules for using Zora, the class companion app and this website. By creating an account or joining a class you agree to them. Zora is run by [COMPANY NAME] (&quot;Zora&quot;, &quot;we&quot;, &quot;us&quot;).
        </p>
        <div className="note">
          Draft for review. Items in [square brackets] are details only you can fill in. Have a lawyer check this text before you launch.
        </div>

        <h2>1. Who can use Zora</h2>
        <p>
          Zora is for students of Nigerian universities, the class reps who run their classes, and department contacts verified by Zora. You join a class with the link or code your class rep shares, and your rep approves your request.
        </p>

        <h2>2. Your account</h2>
        <p>
          You sign in with your matric number and a PIN. Give us accurate details, keep your PIN to yourself, and tell us if you think someone else has used your account.
        </p>

        <h2>3. Class reps and boards</h2>
        <p>
          Class reps create boards for their class, such as registration steps, deadlines and timetables. Reps are responsible for keeping the steps, dates and notes on their boards accurate.
        </p>

        <h2>4. Zora is a companion, not the school portal</h2>
        <p>
          Zora helps you keep track of your steps. It does not replace your university portal, and it is not run by any university. Deadlines on a board are set by your rep and may differ from official dates, so confirm important dates with your department.
        </p>

        <h2>5. No payments</h2>
        <p>
          Zora does not collect, hold or send money. If a board tracks dues, it only tracks whether a step is done. Any payment happens outside Zora.
        </p>

        <h2>6. Estimates</h2>
        <p>
          The CGPA goal checker gives estimates to help you plan. It is not an official result.
        </p>

        <h2>7. Using Zora properly</h2>
        <p>
          Do not pretend to be another student, misuse invite links or codes, try to find out other students&apos; progress, or use Zora for anything unlawful or harmful. We may remove accounts or access that break these rules.
        </p>

        <h2>8. Availability and changes</h2>
        <p>
          We work to keep Zora running but cannot promise it will always be available. We may change or stop features, and we may update these terms. We will change the date at the top when we do.
        </p>

        <h2>9. Liability</h2>
        <p>[LAWYER: add the limits on our liability and the disclaimers that apply in Nigeria.]</p>

        <h2>10. Governing law</h2>
        <p>
          These terms are governed by the laws of the Federal Republic of Nigeria [CONFIRM WITH YOUR LAWYER].
        </p>

        <h2>11. Contact</h2>
        <p>Questions about these terms: [CONTACT EMAIL], [COMPANY NAME], [ADDRESS].</p>
      </main>
      <div style={{ padding: "56px 24px 24px" }}>
        <Footer />
      </div>
    </div>
  );
}
