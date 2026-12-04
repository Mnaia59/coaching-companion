import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_EMAIL, LegalPage } from "@/components/legal-page";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of service — CoachNotes" },
      { name: "description", content: "The terms for using CoachNotes." },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage title="Terms of service" updated="December 4, 2026">
      <section>
        <p>
          These terms apply when you use CoachNotes (the "service"). By creating an account you agree to them. If you do
          not agree, please do not use the service. Questions: {CONTACT_EMAIL}.
        </p>
      </section>
      <section>
        <h2>Your account</h2>
        <ul>
          <li>You must give a valid email address and keep your password safe.</li>
          <li>You are responsible for what happens under your account.</li>
          <li>Tell us quickly if you think someone else has access to your account.</li>
        </ul>
      </section>
      <section>
        <h2>Plans and payment</h2>
        <ul>
          <li>The Free plan lets you store a limited number of clients. The Pro plan is a paid monthly subscription.</li>
          <li>Payments are processed by Stripe. By subscribing, you authorise recurring charges until you cancel.</li>
          <li>You can cancel at any time; Pro stays active until the end of the paid period unless stated otherwise.</li>
          <li>Except where the law requires otherwise, payments are not refundable.</li>
          <li>We may change prices with reasonable notice before your next billing period.</li>
        </ul>
      </section>
      <section>
        <h2>Your content</h2>
        <p>
          You keep ownership of the clients and notes you add. You give us permission to store and process them only to
          provide the service. You are responsible for having the right to store any information about your clients.
        </p>
      </section>
      <section>
        <h2>Acceptable use</h2>
        <ul>
          <li>Do not break the law or other people's rights using the service.</li>
          <li>Do not try to access other users' data or disrupt the service.</li>
          <li>Do not resell or copy the service without our permission.</li>
        </ul>
        <p className="mt-2">We may suspend or close accounts that break these terms.</p>
      </section>
      <section>
        <h2>Availability and changes</h2>
        <p>
          We work to keep the service available but cannot promise it will always be uninterrupted or error-free. We may
          change or stop features. If we close the service, we will give reasonable notice so you can export your data.
        </p>
      </section>
      <section>
        <h2>Disclaimer and liability</h2>
        <p>
          The service is provided "as is". To the extent the law allows, we are not liable for indirect or consequential
          losses, and our total liability is limited to the amount you paid us in the 12 months before the claim. Nothing in
          these terms limits liability that cannot be limited by law.
        </p>
      </section>
      <section>
        <h2>Ending your account</h2>
        <p>You can stop using the service and ask us to delete your account at any time by emailing {CONTACT_EMAIL}.</p>
      </section>
      <section>
        <h2>Changes to these terms</h2>
        <p>We may update these terms. We will change the date at the top and tell you about important changes. Continuing to use the service means you accept the new terms.</p>
      </section>
    </LegalPage>
  );
}
