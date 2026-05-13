"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const nav = [
  { href: "#home", label: "Home" },
  { href: "#practice", label: "Areas of Practice" },
  { href: "#attorneys", label: "Attorneys" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur shadow-[0_1px_0_rgba(15,33,71,0.08)]"
          : "bg-white/85 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <Link
          href="#home"
          className="flex items-center gap-3 shrink-0 group"
          aria-label="Singh Legal Counsel, APC — Home"
        >
          <svg
            viewBox="0 0 64 64"
            width="44"
            height="44"
            className="sm:w-12 sm:h-12 flex-shrink-0"
            aria-hidden
          >
            <rect width="64" height="64" rx="10" fill="#0f2147" />
            <text x="16" y="42" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight={700} fontSize={30} letterSpacing="-1.2" fill="#ffffff">S</text>
            <text x="32" y="42" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight={700} fontSize={30} letterSpacing="-1.2" fill="#b8954b">L</text>
            <text x="48" y="42" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight={700} fontSize={30} letterSpacing="-1.2" fill="#ffffff">C</text>
            <rect x="6" y="55" width="52" height="2" fill="#b8954b" />
          </svg>
          <span className="font-serif text-base sm:text-xl text-[color:var(--navy)] tracking-tight whitespace-nowrap">
            Singh Legal Counsel,{" "}
            <span className="italic text-[color:var(--gold)]">APC</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-[color:var(--navy)] hover:text-[color:var(--gold)] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+12133405801"
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--navy)] text-white px-4 py-2 text-sm font-medium hover:bg-[color:var(--navy-deep)] transition-colors whitespace-nowrap"
            aria-label="Call (213) 340-5801"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92V21a1 1 0 0 1-1.09 1A19.86 19.86 0 0 1 2 4.09 1 1 0 0 1 3 3h4.09a1 1 0 0 1 1 .75l1 4a1 1 0 0 1-.27 1L7 10.5a16 16 0 0 0 6.5 6.5l1.75-1.81a1 1 0 0 1 1-.27l4 1a1 1 0 0 1 .75 1z" />
            </svg>
            (213) 340-5801
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded text-[color:var(--navy)] hover:bg-[color:var(--cream)]"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[color:var(--cream)] bg-white">
          <div className="px-5 py-4 flex flex-col gap-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-base text-[color:var(--navy)] hover:text-[color:var(--gold)]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+12133405801"
              className="mt-2 inline-flex justify-center items-center gap-2 rounded-full bg-[color:var(--navy)] text-white px-5 py-2.5 text-sm font-medium"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92V21a1 1 0 0 1-1.09 1A19.86 19.86 0 0 1 2 4.09 1 1 0 0 1 3 3h4.09a1 1 0 0 1 1 .75l1 4a1 1 0 0 1-.27 1L7 10.5a16 16 0 0 0 6.5 6.5l1.75-1.81a1 1 0 0 1 1-.27l4 1a1 1 0 0 1 .75 1z" />
              </svg>
              Call (213) 340-5801
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
