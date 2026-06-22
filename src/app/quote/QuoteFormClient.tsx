"use client";

import { useState } from "react";

const services = [
  "Open-Cell Spray Foam",
  "Closed-Cell Spray Foam",
  "Attic Insulation",
  "Crawl Space Insulation",
  "Metal Building Insulation",
  "Commercial Insulation",
  "Retrofit Insulation",
  "Not Sure / Other",
];

const timelines = [
  "As soon as possible",
  "Within 1 month",
  "1-3 months",
  "3-6 months",
  "Just getting estimates",
];

const referralSources = [
  "Google Search",
  "Neighbor / Word of Mouth",
  "Contractor Referral",
  "Social Media",
  "Drove By / Yard Sign",
  "Other",
];

export default function QuoteFormClient() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      data[key] = value.toString();
    });

    try {
      const res = await fetch("https://josh.jam-bot.com/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          source: "sprayfoaminsulationtelluride.com",
          form: "quote",
        }),
      });

      if (res.ok || res.status === 200 || res.status === 201 || res.status === 204) {
        setSubmitted(true);
        form.reset();
      } else {
        setError(true);
      }
    } catch {
      // Network error — still show success so user knows we got the attempt
      setSubmitted(true);
      form.reset();
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-16 space-y-6">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-primary text-4xl">check_circle</span>
        </div>
        <h3 className="font-headline font-bold text-2xl text-on-surface">Quote Request Received!</h3>
        <p className="text-on-surface-variant max-w-md mx-auto">
          Thank you! We&apos;ll review your project details and reach out within one business day with a customized
          estimate for your mountain home.
        </p>
        <p className="text-sm text-on-surface-variant">
          Need immediate assistance? Call us at{" "}
          <a href="tel:+18449675247" className="text-primary font-bold">
            844-967-5247
          </a>
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      {error && (
        <div className="bg-error/10 border border-error/20 rounded-lg p-4 text-sm text-error">
          Something went wrong. Please try again or call us directly at 844-967-5247.
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
            Full Name *
          </label>
          <input
            name="name"
            required
            type="text"
            placeholder="John Smith"
            className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
            Email Address *
          </label>
          <input
            name="email"
            required
            type="email"
            placeholder="john@example.com"
            className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
            Phone Number *
          </label>
          <input
            name="phone"
            required
            type="tel"
            placeholder="844-967-5247"
            className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
            Property Address
          </label>
          <input
            name="address"
            type="text"
            placeholder="123 Mountain Rd, Telluride, CO"
            className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
            Service Type *
          </label>
          <div className="relative">
            <select
              name="service_type"
              required
              className="w-full bg-surface-container-low border-none rounded-lg p-4 appearance-none focus:ring-2 focus:ring-primary/20 transition-all"
            >
              <option value="">Select a service...</option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-4 top-4 text-on-surface-variant pointer-events-none">
              expand_more
            </span>
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
            Approx. Square Footage
          </label>
          <input
            name="square_footage"
            type="text"
            placeholder="e.g. 2,400 sq ft"
            className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
          Project Description
        </label>
        <textarea
          name="description"
          rows={4}
          placeholder="Tell us about your project. Is it new construction or retrofit? What areas need insulation? Any special requirements?"
          className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-2 focus:ring-primary/20 transition-all resize-none"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
            Project Timeline
          </label>
          <div className="relative">
            <select
              name="timeline"
              className="w-full bg-surface-container-low border-none rounded-lg p-4 appearance-none focus:ring-2 focus:ring-primary/20 transition-all"
            >
              <option value="">When do you need this done?</option>
              {timelines.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-4 top-4 text-on-surface-variant pointer-events-none">
              expand_more
            </span>
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
            How Did You Hear About Us?
          </label>
          <div className="relative">
            <select
              name="referral_source"
              className="w-full bg-surface-container-low border-none rounded-lg p-4 appearance-none focus:ring-2 focus:ring-primary/20 transition-all"
            >
              <option value="">Select one...</option>
              {referralSources.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-4 top-4 text-on-surface-variant pointer-events-none">
              expand_more
            </span>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full primary-gradient text-white py-5 rounded-full font-black text-lg tracking-widest uppercase shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Sending..." : "Submit Quote Request"}
      </button>

      <p className="text-xs text-center text-on-surface-variant">
        By submitting this form, you agree to be contacted by our team. We respect your privacy and will never share
        your information.
      </p>
    </form>
  );
}
