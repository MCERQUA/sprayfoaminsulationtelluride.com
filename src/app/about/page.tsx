import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

const BASE_URL = "https://sprayfoaminsulationtelluride.com";

export const metadata: Metadata = {
  title: "About Us | Local Spray Foam Insulation Experts in Telluride",
  description:
    "Telluride Spray Foam Insulation, serving Telluride, Mountain Village, and southwest Colorado.",
  keywords: [
    "spray foam insulation company Telluride",
    "local insulation contractor Colorado",
    "Telluride insulation experts",
  ],
  openGraph: {
    title: "About Us | Telluride Spray Foam Insulation",
    description:
      "Serving mountain communities across southwest Colorado with expert spray foam insulation.",
  },
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <main className="pt-16 pb-20">
      {/* Hero */}
      <section className="bg-surface-container-low py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-surface-container-high text-primary font-bold text-xs uppercase tracking-widest">
              About Us
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] text-on-surface">
              Telluride&apos;s <span className="text-primary">Mountain</span> Insulation Team
            </h1>
            <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed">
              We&apos;re a spray foam insulation company serving Telluride, Mountain Village, and surrounding
              southwest Colorado communities. Our crew lives here, works here, and understands the extreme demands
              mountain homes place on insulation systems.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/quote"
                className="primary-gradient text-white px-8 py-4 rounded-full font-bold shadow-lg hover:opacity-90 transition-all"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-xl overflow-hidden shadow-2xl relative">
              <Image
                alt="Telluride spray foam insulation team at work on a mountain home"
                src="/images/team.jpg"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline text-4xl font-extrabold mb-8 text-on-surface">Our Story</h2>
          <div className="space-y-6 text-on-surface-variant text-lg leading-relaxed">
            <p>
              We&apos;re a full-service insulation contractor covering all of southwest Colorado: mountain homes, luxury ski
              chalets, commercial lodges, barns, and metal buildings from Telluride to Durango.
            </p>
            <p>
              Our mission: provide the highest-quality spray foam insulation solutions that protect
              mountain homes from extreme cold, moisture, and energy waste. We believe every home in the San Juan
              Mountains deserves a proper thermal envelope — and we have the expertise to deliver it.
            </p>
          </div>
        </div>
      </section>

      {/* Why We Do It */}
      <section className="py-24 px-6 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-headline text-4xl font-extrabold mb-16 text-center">Why Mountain Homes Are Different</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-xl space-y-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-2xl">ac_unit</span>
              </div>
              <h3 className="font-headline font-bold text-xl">Extreme Temperature Swings</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Telluride sits at 8,750 feet. Temperatures can swing 50°F in a single day, putting enormous stress on
                standard insulation materials. Spray foam expands and contracts with the structure, maintaining its seal
                through every season.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-xl space-y-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-2xl">water_drop</span>
              </div>
              <h3 className="font-headline font-bold text-xl">Snow & Moisture Control</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Heavy snowfall and spring melt create relentless moisture pressure. Closed-cell spray foam acts as both
                an insulator and a vapor barrier, preventing moisture intrusion that leads to rot, mold, and structural
                damage.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-xl space-y-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-2xl">bolt</span>
              </div>
              <h3 className="font-headline font-bold text-xl">High Energy Costs</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Heating a mountain home through a Telluride winter is expensive. Proper spray foam insulation can lower
                heating costs and improve comfort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-headline text-4xl font-extrabold text-on-surface">Ready to Work with Us?</h2>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            Contact our team today for a free estimate. We&apos;ll assess your mountain home&apos;s insulation needs and
            recommend the best solution for your budget and performance goals.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <Link
              href="/quote"
              className="primary-gradient text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:opacity-90 transition-all"
            >
              Request a Free Quote
            </Link>
            <Link
              href="/contact"
              className="bg-surface-container-high text-on-surface px-10 py-4 rounded-full font-bold text-lg border border-outline-variant hover:bg-surface-container-highest transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
