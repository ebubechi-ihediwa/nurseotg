"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="no-card p-10 text-center">
        <CheckCircle2 className="w-10 h-10 text-teal-600 mx-auto mb-4" />
        <div className="text-lg font-semibold text-slate-900 mb-2">Message received</div>
        <p className="text-sm text-slate-500">
          We&apos;ll get back to you within one business day. For anything
          urgent, email{" "}
          <a href="mailto:charles@nurseotghealth.com" className="text-teal-600 hover:underline">
            charles@nurseotghealth.com
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      className="no-card p-8 grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-xs text-slate-500 mb-2 block">Full name</label>
          <input
            required
            type="text"
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-400"
            placeholder="Jordan Smith"
          />
        </div>
        <div>
          <label className="text-xs text-slate-500 mb-2 block">Email</label>
          <input
            required
            type="email"
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-400"
            placeholder="jordan@example.com"
          />
        </div>
      </div>

      <div>
        <label className="text-xs text-slate-500 mb-2 block">What are you looking for?</label>
        <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-teal-400">
          <option>Start a free consultation</option>
          <option>Join the beta waitlist</option>
          <option>Partnership / clinic inquiry</option>
          <option>Press / investor inquiry</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-slate-500 mb-2 block">Message</label>
        <textarea
          rows={4}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-400"
          placeholder="How can we help?"
        />
      </div>

      <button type="submit" className="no-btn-primary h-12 px-6 text-sm w-full sm:w-fit">
        Send Message
      </button>
    </form>
  );
}
