import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_EMAIL, LegalPage } from "@/components/legal-page";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy — CoachNotes" },
      { name: "description", content: "How CoachNotes collects, uses and protects your data." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated="December 4, 2026">
      <section>
        <p>
          This policy explains what personal data CoachNotes ("we", "us") collects when you use the app, why we collect it,
          and the choices you have. If you have questions, contact us at {CONTACT_EMAIL}.
        </p>
      </section>
      <section>
        <h2>What we collect</h2>
        <ul>
          <li><strong>Account data:</strong> your email address and a securely hashed password.</li>
          <li><strong>Content you add:</strong> client names, contact details, goals and session notes you enter in the app.</li>
          <li><strong>Billing data:</strong> if you upgrade, your subscription status. Card details are handled by Stripe and never reach our servers.</li>
          <li><strong>Technical data:</strong> basic logs (such as IP address and browser type) kept by our hosting providers for security and troubleshooting.</li>
        </ul>
      </section>
      <section>
        <h2>How we use it</h2>
        <ul>
          <li>To provide the service: log you in, store and show your clients and notes.</li>
          <li>To process payments and manage your plan.</li>
          <li>To send essential emails, such as account confirmation and password reset.</li>
          <li>To keep the service secure and fix problems.</li>
        </ul>
        <p className="mt-2">We do not sell your data and we do not use your notes for advertising.</p>
      </section>
      <section>
        <h2>Where your data is stored</h2>
        <p>
          Your account and the content you add are stored with Supabase, our database and authentication provider.
          Payments are processed by Stripe. Both act as our service providers and process data only on our instructions.
          Data may be processed outside your country; where required, these providers use appropriate safeguards.
        </p>
      </section>
      <section>
        <h2>Client information you enter</h2>
        <p>
          When you store information about your own clients, you are responsible for having a lawful basis to do so and
          for informing your clients as required by the law that applies to you.
        </p>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep your data while your account is active. If you ask us to delete your account, we delete your account and
          content within a reasonable time, except where we must keep some records (for example, billing records) by law.
        </p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>
          Depending on where you live, you may have the right to access, correct, export or delete your personal data, and
          to object to or restrict some processing. To make a request, email {CONTACT_EMAIL}. You may also complain to your
          local data protection authority.
        </p>
      </section>
      <section>
        <h2>Security</h2>
        <p>
          We use access controls so each account can only see its own data, and connections are encrypted. No system is
          perfectly secure, but we work to protect your data.
        </p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>We may update this policy. We will change the date at the top and, for important changes, let you know by email or in the app.</p>
      </section>
    </LegalPage>
  );
}
