const areas = [
  {
    title: "Employment Litigation",
    description:
      "We represent both individuals and companies in a wide variety of employment matters — including wrongful termination, discrimination, harassment, retaliation, wage and hour disputes, and claims arising under California employment laws. We also represent C-level executives in contract negotiations, conduct and advise on workplace investigations, and help resolve personnel issues.",
    icon: (
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M20 8v6M23 11h-6" />
    ),
  },
  {
    title: "Business Litigation",
    description:
      "We represent small and large companies and individuals in connection with a variety of business disputes and litigation — including breach of contract, partnership and shareholder disputes, business torts, trademark litigation, and other high-stakes commercial litigation matters.",
    icon: (
      <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-7h6v7" />
    ),
  },
  {
    title: "General Counseling",
    description:
      "We provide general counseling to small and large companies and C-level executives on matters of employment law, business matters, and trademark matters — giving you a trusted, on-call advisor when issues arise.",
    icon: (
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z M8 10h.01M12 10h.01M16 10h.01" />
    ),
  },
];

export default function PracticeAreas() {
  return (
    <section
      id="practice"
      className="relative py-20 sm:py-28 bg-[color:var(--cream)]/40"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[color:var(--gold)]">
            <span className="gold-rule" />
            Areas of Practice
          </span>
          <h2 className="mt-5 font-serif text-3xl sm:text-4xl text-[color:var(--navy)]">
            Focused experience where it matters most.
          </h2>
          <p className="mt-4 text-[color:var(--muted)] leading-relaxed">
            Our practice centers on employment litigation, business litigation,
            and general counseling. If your situation isn&apos;t listed below,
            contact us — we&apos;ll let you know how we can help.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {areas.map((area) => (
            <article
              key={area.title}
              className="group relative rounded-xl bg-white p-7 border border-[color:var(--cream)] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <div className="h-12 w-12 rounded-lg bg-[color:var(--navy)] text-[color:var(--gold-light)] flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {area.icon}
                </svg>
              </div>
              <h3 className="mt-5 font-serif text-xl text-[color:var(--navy)]">
                {area.title}
              </h3>
              <p className="mt-3 text-sm text-[color:var(--muted)] leading-relaxed">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
