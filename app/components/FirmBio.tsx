const pillars = [
  {
    label: "Advise",
    body: "Practical, strategic counsel tailored to each client’s goals — whether navigating workplace issues or steering a business through high-stakes disputes.",
  },
  {
    label: "Advocate",
    body: "From negotiation through trial, we represent our clients with preparation, professionalism, and tenacity in state and federal courts throughout California.",
  },
  {
    label: "Achieve Justice",
    body: "We measure success by the outcomes we deliver — fighting to vindicate employee rights and to protect the businesses we serve.",
  },
];

export default function FirmBio() {
  return (
    <section
      id="firm"
      className="bg-white py-16 sm:py-20 border-b border-[color:var(--cream)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-3 gap-6 text-[color:var(--navy)]">
          {pillars.map((p, i) => (
            <div
              key={p.label}
              className="relative rounded-xl border border-[color:var(--cream)] bg-[color:var(--cream)]/40 p-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-2xl text-[color:var(--gold)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-xl text-[color:var(--navy)]">
                  {p.label}
                </h3>
              </div>
              <p className="mt-3 text-sm text-[color:var(--muted)] leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
