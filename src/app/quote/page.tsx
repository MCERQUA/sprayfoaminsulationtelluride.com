import type { Metadata } from "next";
import Link from "next/link";
import QuoteFormClient from "./QuoteFormClient";

const BASE_URL = "https://sprayfoaminsulationtelluride.com";

export const metadata: Metadata = {
  title: "Free Quote | Spray Foam Insulation Estimate Telluride",
  description:
    "Request a free spray foam insulation estimate for your Telluride mountain home. We serve Telluride, Mountain Village, Ridgway, Ouray, Montrose, and all of southwest Colorado.",
  keywords: [
    "free spray foam quote Telluride",
    "insulation estimate Telluride CO",
    "spray foam cost mountain home",
    "insulation contractor quote Colorado",
  ],
  openGraph: {
    title: "Get a Free Quote | Telluride Spray Foam Insulation",
    description: "Request your free spray foam insulation estimate for your mountain home in Telluride, CO.",
  },
  alternates: {
    canonical: `${BASE_URL}/quote`,
  },
};

const benefits = [
  {
    icon: "assignment_turned_in",
    title: "Free, No-Obligation Estimate",
    desc: "We&apos;ll assess your project and provide a detailed quote with no pressure.",
  },
  {
    icon: "speed",
    title: "Fast Response",
    desc: "We respond to all quote requests within one business day.",
  },
  {
    icon: "verified_user",
    title: "Licensed & Insured",
    desc: "Fully licensed, bonded, and insured for residential and commercial work.",
  },
  {
    icon: "handshake",
    title: "Local Experts",
    desc: "We live and work in the San Juans — we understand mountain home insulation.",
  },
];

export default function QuotePage() {
  return (
    <main className="pt-16 pb-20">
      {/* Hero */}
      <section className="bg-surface-container-low py-16 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-surface-container-high text-primary font-bold text-xs uppercase tracking-widest">
            Free Estimate
          </span>
          <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter text-on-surface">
            Get Your Free <span className="text-primary">Spray Foam Quote</span>
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto leading-relaxed">
            Tell us about your project and we&apos;ll provide a detailed, no-obligation estimate. We serve Telluride,
            Mountain Village, Ridgway, Ouray, Montrose, Cortez, Durango, and all of southwest Colorado.
          </p>
        </div>
      </section>

      {/* Benefits Bar */}
      <section className="bg-surface py-12 px-6 border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {benefits.map((b) => (
            <div key={b.title} className="flex flex-col items-center text-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl">{b.icon}</span>
              <h3 className="font-bold text-sm">{b.title}</h3>
              <p
                className="text-xs text-on-surface-variant leading-relaxed"
                dangerouslySetInnerHTML={{ __html: b.desc }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-surface-container-lowest rounded-2xl shadow-2xl shadow-on-background/5 p-8 md:p-12">
            <div className="mb-8">
              <h2 className="font-headline text-3xl font-bold text-on-surface mb-2">Project Details</h2>
              <p className="text-on-surface-variant">
                Fill out the form below and we&apos;ll get back to you with a customized quote within one business day.
              </p>
            </div>
            <QuoteFormClient />
          </div>

          {/* Or Call */}
          <div className="mt-10 text-center space-y-3">
            <p className="text-on-surface-variant font-medium">Prefer to talk? Call us directly:</p>
            <Link
              href="tel:+18449675247"
              className="inline-flex items-center gap-3 bg-surface-container-low px-8 py-4 rounded-full font-bold text-on-surface hover:bg-surface-container-high transition-all"
            >
              <span className="material-symbols-outlined text-primary">call</span>
              844-967-5247
            </Link>
          </div>
        </div>
      </section>

      {/* Service Area Reminder */}
      <section className="py-16 px-6 bg-surface-container-low">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-headline text-2xl font-bold text-on-surface">We Serve All of Southwest Colorado</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Telluride",
              "Mountain Village",
              "Norwood",
              "Naturita",
              "Ridgway",
              "Ouray",
              "Montrose",
              "Cortez",
              "Durango",
              "Placerville",
              "Ophir",
              "Rico",
            ].map((city) => (
              <span
                key={city}
                className="px-4 py-2 bg-surface-container-high rounded-full text-sm font-medium text-on-surface"
              >
                {city}, CO
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
