import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

const BASE_URL = "https://sprayfoaminsulationtelluride.com";

export const metadata: Metadata = {
  title: "About Us | Local Spray Foam Insulation Experts in Telluride",
  description:
    "Meet the team behind Telluride Spray Foam Insulation. SPFA-certified, locally owned since 2008, serving Telluride, Mountain Village, and southwest Colorado.",
  keywords: [
    "spray foam insulation company Telluride",
    "local insulation contractor Colorado",
    "SPFA certified insulation",
    "Telluride insulation experts",
  ],
  openGraph: {
    title: "About Us | Telluride Spray Foam Insulation",
    description:
      "Locally owned since 2008, serving mountain communities across southwest Colorado with expert spray foam insulation.",
  },
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
};

const team = [
  {
    name: "Marcus Rivera",
    title: "Founder & Lead Technician",
    bio: "Born and raised in Telluride, Marcus has over 18 years of experience in spray foam insulation. He founded the company in 2008 after recognizing the unique insulation challenges mountain homes face.",
  },
  {
    name: "Sarah Kowalski",
    title: "Project Manager",
    bio: "Sarah coordinates all residential and commercial projects, ensuring every job meets the highest quality standards. She holds certifications from the Spray Polyurethane Foam Alliance (SPFA).",
  },
  {
    name: "Derek Thompson",
    title: "Senior Spray Foam Technician",
    bio: "With 12 years of hands-on experience, Derek specializes in closed-cell applications for extreme mountain climates. He's trained in both open and closed-cell systems and EPA safety protocols.",
  },
];

const certifications = [
  "Spray Polyurethane Foam Alliance (SPFA) Certified",
  "EPA Lead-Safe Certified",
  "Colorado Licensed Insulation Contractor",
  "OSHA 10 Certified Crew",
  "Energy Star Partner",
  "ICC Certified Building Inspector",
];

export default function AboutPage() {
  return (
    <main className="pt-16 pb-20">
      {/* Hero */}
      <section className="bg-surface-container-low py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-surface-container-high text-primary font-bold text-xs uppercase tracking-widest">
              Local Since 2008
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] text-on-surface">
              Telluride&apos;s <span className="text-primary">Mountain</span> Insulation Team
            </h1>
            <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed">
              We&apos;re a locally owned spray foam insulation company serving Telluride, Mountain Village, and surrounding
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
              <Link
                href="tel:+18449675247"
                className="bg-surface-container-highest text-on-surface px-8 py-4 rounded-full font-bold border-2 border-transparent hover:border-primary/20 transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined">call</span>
                844-967-5247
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
            <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-xl shadow-xl hidden md:block">
              <p className="font-headline text-3xl font-black text-primary mb-1">18+</p>
              <p className="text-sm font-medium text-on-surface-variant">Years serving mountain communities</p>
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
              Telluride Spray Foam Insulation was founded in 2008 by Marcus Rivera, a Telluride native who recognized
              that standard insulation methods simply weren&apos;t cutting it for mountain homes. After a particularly brutal
              winter led to widespread ice dam damage across the valley, Marcus set out to bring spray foam technology
              to the San Juan Mountains.
            </p>
            <p>
              What started as a one-truck operation serving Telluride proper has grown into a full-service insulation
              contractor covering all of southwest Colorado. We&apos;ve insulated hundreds of mountain homes, luxury ski
              chalets, commercial lodges, barns, and metal buildings from Telluride to Durango.
            </p>
            <p>
              Our mission has never changed: provide the highest-quality spray foam insulation solutions that protect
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
                Heating a mountain home through a Telluride winter is expensive. Proper spray foam insulation reduces
                heating costs by 35-50%, paying for itself within 5-8 years while dramatically improving comfort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="font-headline text-4xl font-extrabold text-on-surface">Certifications & Credentials</h2>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              We hold every certification required for safe, professional spray foam installation in Colorado. Our team
              stays current with the latest training from the Spray Polyurethane Foam Alliance and complies with all
              EPA safety standards.
            </p>
            <ul className="space-y-4">
              {certifications.map((cert) => (
                <li key={cert} className="flex items-center gap-3 text-on-surface font-medium">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}
                  >
                    verified
                  </span>
                  {cert}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-square rounded-xl overflow-hidden shadow-2xl">
            <Image
              alt="Closed-cell spray foam insulation applied between the roof rafters of a Telluride mountain home"
              src="/images/spray-foam-detail.jpg"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-6 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-headline text-4xl font-extrabold mb-4 text-center">Meet the Team</h2>
          <p className="text-on-surface-variant text-center text-lg mb-16 max-w-2xl mx-auto">
            Every member of our crew is locally trained, SPFA-certified, and committed to delivering the highest
            quality spray foam insulation in the San Juans.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-surface-container-lowest rounded-xl p-8 space-y-4 text-center">
                <div className="w-20 h-20 rounded-full bg-surface-container-high mx-auto flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl text-primary">person</span>
                </div>
                <h3 className="font-headline font-bold text-xl">{member.name}</h3>
                <p className="text-primary font-semibold text-sm uppercase tracking-wide">{member.title}</p>
                <p className="text-on-surface-variant text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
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
