import type { Metadata } from "next";

const BASE_URL = "https://sprayfoaminsulationtelluride.com";

export const metadata: Metadata = {
  title: "Privacy Policy | Telluride Spray Foam Insulation",
  description: "Privacy policy for Telluride Spray Foam Insulation.",
  alternates: {
    canonical: `${BASE_URL}/privacy`,
  },
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="font-headline text-4xl font-black mb-8 text-on-surface">Privacy Policy</h1>
      <p className="text-on-surface-variant mb-6">
        <strong>Effective Date:</strong> June 1, 2026
      </p>

      <div className="prose prose-slate max-w-none space-y-8 text-on-surface-variant leading-relaxed">
        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface">1. Information We Collect</h2>
          <p>
            Telluride Spray Foam Insulation (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects information you provide directly to
            us, such as when you request a quote, contact us through our website, or submit a form. This information
            may include:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Name, email address, phone number, and mailing address</li>
            <li>Project details, square footage, and service requirements</li>
            <li>How you heard about us</li>
            <li>Any other information you choose to provide</li>
          </ul>
          <p>
            We also collect certain information automatically when you visit our website, including your IP address,
            browser type, referring URLs, and pages visited. This is collected through standard web server logs and
            analytics tools.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface">2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Respond to your quote requests and inquiries</li>
            <li>Provide spray foam insulation services and customer support</li>
            <li>Send you information about our services, promotions, and updates (with your consent)</li>
            <li>Improve our website and services</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface">3. Information Sharing</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. We may share your information
            with:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Service providers who assist us in operating our website and conducting our business (e.g., email
              services, analytics)
            </li>
            <li>Law enforcement or government agencies when required by law</li>
            <li>Other parties with your explicit consent</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface">4. Cookies</h2>
          <p>
            Our website may use cookies and similar tracking technologies to enhance your browsing experience and
            analyze website traffic. You can control cookie settings through your browser settings. Disabling cookies
            may affect some functionality of our website.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface">5. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your personal information against
            unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the
            Internet or electronic storage is 100% secure.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface">6. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal information</li>
            <li>Opt out of marketing communications at any time</li>
          </ul>
          <p>
            To exercise these rights, please contact us at{" "}
            <a href="mailto:info@sprayfoaminsulationtelluride.com" className="text-primary underline">
              info@sprayfoaminsulationtelluride.com
            </a>
            .
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface">7. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for the privacy practices of
            those websites and encourage you to review their privacy policies.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface">8. Children&apos;s Privacy</h2>
          <p>
            Our website is not directed at children under the age of 13, and we do not knowingly collect personal
            information from children under 13.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface">9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new
            policy on this page with an updated effective date.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface">10. Contact Us</h2>
          <p>If you have questions about this Privacy Policy, please contact us:</p>
          <address className="not-italic space-y-1">
            <p>
              <strong>Telluride Spray Foam Insulation</strong>
            </p>
            <p>123 Main Street, Telluride, CO 81435</p>
            <p>Phone: 970-800-1234</p>
            <p>
              Email:{" "}
              <a href="mailto:info@sprayfoaminsulationtelluride.com" className="text-primary underline">
                info@sprayfoaminsulationtelluride.com
              </a>
            </p>
          </address>
        </section>
      </div>
    </main>
  );
}
