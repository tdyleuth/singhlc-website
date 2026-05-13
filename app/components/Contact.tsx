"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const subject = (data.get("subject") || "Website Inquiry").toString();
    const message = (data.get("message") || "").toString();

    const body = encodeURIComponent(
      `${message}\n\n— ${name}\n${email}`
    );
    window.location.href = `mailto:csingh@singhlc.com?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-[color:var(--navy-deep)] text-white overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 90% 10%, rgba(184,149,75,0.55), transparent 40%), radial-gradient(circle at 0% 90%, rgba(184,149,75,0.35), transparent 45%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[color:var(--gold-light)]">
            <span className="gold-rule" />
            Contact
          </span>
          <h2 className="mt-5 font-serif text-3xl sm:text-4xl leading-tight">
            Let&apos;s discuss your matter.
          </h2>
          <p className="mt-4 text-white/80 leading-relaxed max-w-md">
            Reach out to schedule a confidential consultation. We respond to
            inquiries promptly, typically within one business day.
          </p>

          <ul className="mt-10 space-y-6">
            <li className="flex items-start gap-4">
              <span className="mt-1 h-10 w-10 flex-shrink-0 rounded-lg bg-white/10 text-[color:var(--gold-light)] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">Office</p>
                <a
                  href="https://maps.google.com/?q=11175+Azusa+Court+Suite+110+Rancho+Cucamonga+CA+91730"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block text-base font-medium hover:text-[color:var(--gold-light)]"
                >
                  11175 Azusa Court, Suite 110
                  <br />
                  Rancho Cucamonga, CA 91730
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-1 h-10 w-10 flex-shrink-0 rounded-lg bg-white/10 text-[color:var(--gold-light)] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92V21a1 1 0 0 1-1.09 1A19.86 19.86 0 0 1 2 4.09 1 1 0 0 1 3 3h4.09a1 1 0 0 1 1 .75l1 4a1 1 0 0 1-.27 1L7 10.5a16 16 0 0 0 6.5 6.5l1.75-1.81a1 1 0 0 1 1-.27l4 1a1 1 0 0 1 .75 1z" /></svg>
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">Direct</p>
                <a href="tel:+12133405801" className="mt-1 block text-base font-medium hover:text-[color:var(--gold-light)]">
                  (213) 340-5801
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-1 h-10 w-10 flex-shrink-0 rounded-lg bg-white/10 text-[color:var(--gold-light)] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">Email</p>
                <a href="mailto:csingh@singhlc.com" className="mt-1 block text-base font-medium hover:text-[color:var(--gold-light)]">
                  csingh@singhlc.com
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-1 h-10 w-10 flex-shrink-0 rounded-lg bg-white/10 text-[color:var(--gold-light)] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/60">Hours</p>
                <p className="mt-1 text-base font-medium">Mon – Fri · 9:00 AM – 5:30 PM PT</p>
              </div>
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white/[0.04] ring-1 ring-white/10 backdrop-blur p-6 sm:p-8"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field name="name" label="Full Name" required />
            <Field name="email" label="Email" type="email" required />
            <Field name="phone" label="Phone" type="tel" />
            <Field name="subject" label="Subject" />
          </div>
          <div className="mt-4">
            <label className="block text-[11px] uppercase tracking-[0.22em] text-white/60 mb-2">
              How can we help?
            </label>
            <textarea
              name="message"
              required
              rows={5}
              className="w-full rounded-lg bg-white/5 ring-1 ring-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-[color:var(--gold)]"
              placeholder="Briefly describe your matter. Please do not include confidential information."
            />
          </div>
          <button
            type="submit"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--gold)] text-[color:var(--navy-deep)] px-6 py-3 text-sm font-semibold hover:bg-[color:var(--gold-light)] transition-colors"
          >
            Send Message
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
          </button>
          <p className="mt-4 text-[11px] leading-relaxed text-white/50">
            Submitting this form does not create an attorney–client relationship.
            Please do not share confidential information until such a
            relationship has been established in writing.
          </p>
          {submitted && (
            <p className="mt-3 text-xs text-[color:var(--gold-light)]">
              Your email client should now be open. If not, email us at csingh@singhlc.com.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.22em] text-white/60 mb-2">
        {label}{required && <span className="text-[color:var(--gold-light)]"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg bg-white/5 ring-1 ring-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-[color:var(--gold)]"
      />
    </label>
  );
}
