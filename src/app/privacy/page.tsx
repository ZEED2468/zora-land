import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy policy | Zora",
};

export default function PrivacyPage() {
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
        <h1>Privacy policy</h1>
        <p style={{ margin: "14px 0 0", fontSize: 15, color: "var(--text-muted)" }}>
          Last updated: [DATE]
        </p>
        <p className="lead" style={{ marginTop: 28 }}>
          This policy explains what personal information Zora collects, who can see it, and the choices you have. Zora is a class companion for Nigerian university students. [COMPANY NAME] (&quot;Zora&quot;, &quot;we&quot;, &quot;us&quot;) runs the Zora app and this website.
        </p>
        <div className="note">
          Draft for review. Items in [square brackets] are details only you can fill in. Have a lawyer check this text before you launch.
        </div>

        <h2>1. What we collect</h2>
        <p>
          When you join a class we collect your name, your matric number, the class and level set by the invite link, and the PIN you choose to sign in.
        </p>
        <p>
          As you use the app we record which steps you have ticked on your class boards, so you can see your own progress.
        </p>
        <p>
          If you join the waitlist on this website we collect your name, email address and university, and whether you agreed to launch updates.
        </p>
        <p>
          If you use the CGPA goal checker, the results you load are read on your phone and kept on your phone. They are not sent to us.
        </p>

        <h2>2. Who can see what</h2>
        <p>
          You see your own steps. Your classmates do not see your progress, and you do not see theirs.
        </p>
        <p>
          Your class rep sees counts for each step, such as how many students still have steps left. The rep does not see names attached to progress.
        </p>
        <p>
          Your class rep does see the name and matric number on a join request, so they can approve it and keep the class accurate.
        </p>
        <p>
          Your grades and CGPA goal are private to your phone. Your rep cannot see them.
        </p>

        <h2>3. What we do not do</h2>
        <p>Zora does not take, hold or send money. Dues boards track steps only.</p>
        <p>Zora is not run by any university and does not speak for one.</p>
        <p>[CONFIRM: We do not sell your personal information or share it with advertisers.]</p>

        <h2>4. How we use your information</h2>
        <p>
          We use it to let you join a class, show you your steps and deadlines, give your rep class counts, sign you in with your matric number and PIN, and send waitlist and launch updates if you asked for them.
        </p>

        <h2>5. Keeping and protecting data</h2>
        <p>
          [DESCRIBE: where data is stored, who provides the hosting, how long you keep it, and how it is protected.]
        </p>
        <p>
          Signing out of the app deletes the grade results stored on your phone. The app tells you before it does this.
        </p>

        <h2>6. Your choices</h2>
        <p>
          You can ask us to see, correct or delete the information we hold about you, and to stop sending launch updates, by writing to [CONTACT EMAIL]. We handle personal data in line with the Nigeria Data Protection Act 2023 [CONFIRM WITH YOUR LAWYER].
        </p>

        <h2>7. Changes to this policy</h2>
        <p>
          If we change this policy we will update the date at the top and, for important changes, tell you in the app or by email.
        </p>

        <h2>8. Contact</h2>
        <p>Questions about this policy: [CONTACT EMAIL], [COMPANY NAME], [ADDRESS].</p>
      </main>
      <div style={{ padding: "56px 24px 24px" }}>
        <Footer />
      </div>
    </div>
  );
}
