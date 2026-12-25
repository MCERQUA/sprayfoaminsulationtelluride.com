"use client";

import { useState } from "react";

export default function ContactFormClient() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    await Promise.allSettled([
      fetch('/__forms.html', {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as Record<string, string>).toString(),
      }),
      fetch(
        "https://josh.jam-bot.com/social-api/api/leads/webhook/netlify?tenant=josh&site=sprayfoaminsulationtelluride.com",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      ),
    ]);

    setSubmitted(true);
    form.reset();
  };

  if (submitted) {
    return (
      <div className="space-y-8 relative z-10 text-center py-12">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-primary text-4xl">check_circle</span>
        </div>
        <h3 className="font-headline font-bold text-2xl text-on-surface">Message Sent!</h3>
        <p className="text-on-surface-variant">
          Thank you for reaching out. We&apos;ll be in touch within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-8 relative z-10"
      data-netlify="true"
      name="contact"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value="contact" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
            Full Name
          </label>
          <input
            name="name"
            className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:bg-surface-container-highest focus:ring-0 transition-all border-b-2 border-transparent focus:border-primary"
            placeholder="John Sterling"
            type="text"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
            Phone Number
          </label>
          <input
            name="phone"
            className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:bg-surface-container-highest focus:ring-0 transition-all border-b-2 border-transparent focus:border-primary"
            placeholder="Your phone number"
            type="tel"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
          Service Type
        </label>
        <div className="relative">
          <select
            name="service-type"
            className="w-full bg-surface-container-low border-none rounded-lg p-4 appearance-none focus:bg-surface-container-highest focus:ring-0 transition-all border-b-2 border-transparent focus:border-primary"
          >
            <option>Residential</option>
            <option>Commercial</option>
            <option>Other</option>
          </select>
          <span className="material-symbols-outlined absolute right-4 top-4 text-on-surface-variant pointer-events-none">
            expand_more
          </span>
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
          Message
        </label>
        <textarea
          name="message"
          className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:bg-surface-container-highest focus:ring-0 transition-all border-b-2 border-transparent focus:border-primary"
          placeholder="How can we assist your project?"
          rows={4}
        />
      </div>
      <button
        className="w-full primary-gradient text-white py-5 rounded-full font-black text-lg tracking-widest uppercase shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
        type="submit"
      >
        Submit Consultation Request
      </button>
    </form>
  );
}
