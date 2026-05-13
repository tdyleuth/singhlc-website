import Image from "next/image";

const HERO_PHOTO =
  "https://images.unsplash.com/photo-1609970105047-d0cbe314122d?auto=format&fit=crop&w=2400&q=80";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[color:var(--navy-deep)] text-white min-h-[680px] lg:min-h-[760px]"
    >
      {/* Background photo — golden-hour LA skyline */}
      <Image
        src={HERO_PHOTO}
        alt="Los Angeles skyline under a clear blue sky"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center -z-10 select-none"
      />

      {/* Color & contrast overlays */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(9,22,50,0.85) 0%, rgba(9,22,50,0.62) 38%, rgba(9,22,50,0.78) 78%, rgba(9,22,50,0.95) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(100deg, rgba(9,22,50,0.92) 0%, rgba(9,22,50,0.55) 45%, rgba(9,22,50,0.15) 70%, rgba(9,22,50,0.0) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 8%, rgba(184,149,75,0.55), transparent 42%), radial-gradient(circle at 82% 78%, rgba(184,149,75,0.30), transparent 48%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-36 pb-28 sm:pt-40 sm:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[color:var(--gold-light)]">
              <span className="gold-rule" />
              Singh Legal Counsel, APC
            </span>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
              Advising. Advocating.
              <br />
              <span className="text-[color:var(--gold-light)] italic">
                Achieving Justice.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-white/85 leading-relaxed">
              We specialize in employment law and general business litigation —
              representing people in employment and labor cases, and companies
              in business disputes. Our attorneys advise, advocate, and achieve
              justice on behalf of every client, working side by side with you
              to reach the best result.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--gold)] text-[color:var(--navy-deep)] px-6 py-3 text-sm font-semibold hover:bg-[color:var(--gold-light)] transition-colors"
              >
                Schedule a Consultation
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </a>
              <a
                href="#practice"
                className="inline-flex items-center rounded-full border border-white/30 bg-white/5 backdrop-blur-sm px-6 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
              >
                Our Practice Areas
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-3 max-w-lg gap-6 border-t border-white/20 pt-8">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-white/60">Based In</dt>
                <dd className="mt-1 text-sm font-medium">Rancho Cucamonga, CA</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-white/60">Direct</dt>
                <dd className="mt-1 text-sm font-medium">(213) 340-5801</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-white/60">Serving</dt>
                <dd className="mt-1 text-sm font-medium">All of California</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[color:var(--gold)]/40 to-transparent blur-2xl" />
              <div className="relative rounded-[1.5rem] bg-white p-6 shadow-2xl ring-1 ring-white/10">
                <Image
                  src="/logo.png"
                  alt="Singh Legal Counsel, APC"
                  width={520}
                  height={520}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Photographer credit */}
      <a
        href="https://unsplash.com/@weekendtripcreator?utm_source=singhlc&utm_medium=referral"
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-3 right-4 text-[10px] uppercase tracking-[0.22em] text-white/40 hover:text-white/80 transition-colors"
      >
        Photo · Lisha Riabinina / Unsplash
      </a>
    </section>
  );
}
