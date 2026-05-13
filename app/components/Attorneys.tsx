import Image from "next/image";

export default function Attorneys() {
  return (
    <section id="attorneys" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[color:var(--gold)]">
            <span className="gold-rule" />
            Attorneys
          </span>
          <h2 className="mt-5 font-serif text-3xl sm:text-4xl text-[color:var(--navy)]">
            Meet the attorneys behind your representation.
          </h2>
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-[color:var(--gold)]/30 to-[color:var(--navy)]/20 blur-xl"
              />
              <div className="relative overflow-hidden rounded-2xl ring-1 ring-[color:var(--cream)] shadow-xl">
                <Image
                  src="/cj-singh.jpeg"
                  alt="Charanjit “CJ” Singh — Founding Partner, Singh Legal Counsel, APC"
                  width={900}
                  height={1200}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-5 left-6 right-6 sm:-bottom-6 sm:left-10 sm:right-10 rounded-xl bg-[color:var(--navy)] text-white px-5 py-4 shadow-lg">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-serif text-lg leading-tight">Charanjit &ldquo;CJ&rdquo; Singh</p>
                    <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--gold-light)] mt-1">Founding Partner</p>
                  </div>
                  <a
                    href="tel:+12133405801"
                    className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-[color:var(--gold-light)] hover:text-white"
                  >
                    (213) 340-5801
                  </a>
                </div>
              </div>
            </div>

            {/* Recognitions */}
            <div className="mt-12 rounded-xl bg-[color:var(--cream)]/50 border border-[color:var(--cream)] p-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--gold)]">Recognitions</p>
              <ul className="mt-3 space-y-2 text-sm text-[color:var(--navy)]">
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-[color:var(--gold)]">★</span>
                  Super Lawyers — Rising Star, 2025
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-[color:var(--gold)]">★</span>
                  Super Lawyers — Rising Star, 2024
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-4">
            <h3 className="font-serif text-3xl text-[color:var(--navy)]">
              Charanjit &ldquo;CJ&rdquo; Singh
            </h3>
            <p className="mt-1 text-sm uppercase tracking-[0.22em] text-[color:var(--gold)]">
              Founding Partner · Singh Legal Counsel, APC
            </p>
            <div className="mt-6 space-y-4 text-[color:var(--muted)] leading-relaxed">
              <p>
                Charanjit Singh is the founding partner of Singh Legal Counsel,
                APC, with a focus on employment and business litigation.
                Charanjit represents clients in matters involving wrongful
                termination, discrimination, harassment, retaliation, wage and
                hour disputes, and claims arising under California employment
                laws. In addition, he represents businesses in commercial
                disputes involving breach of contract, partnership and
                shareholder disputes, business torts, and other high-stakes
                litigation matters.
              </p>
              <p>
                With trial experience and a pragmatic approach, Charanjit has
                successfully handled matters through trial and has substantial
                experience managing all phases of litigation. He serves as
                general counsel to clients on both corporate and litigation
                matters.
              </p>
              <p>
                Before establishing this firm, Charanjit gained litigation
                experience at premier boutique litigation firms in Los Angeles
                representing clients in diverse industries — including real
                estate, trademark, restaurant, construction, and entertainment —
                across a wide range of practice areas. Charanjit is committed
                to providing responsive and effective advocacy and practical
                counsel tailored specifically to each client&apos;s needs.
              </p>
              <p>
                Charanjit is admitted to practice in the State of California and
                before the United States District Courts for the Central and
                Northern Districts of California.
              </p>
              <p>
                In his free time, Charanjit enjoys spending time with his
                family, reading fiction, running, following geopolitics, and
                cheering on the Los Angeles Lakers and Los Angeles Rams.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              <Block label="Education">
                <Item title="University of California, Berkeley" sub="B.A., History" />
                <Item title="Loyola Law School Los Angeles" sub="J.D." />
              </Block>

              <Block label="Bar Admissions">
                <Item title="State of California" />
              </Block>

              <Block label="Court Admissions">
                <Item title="California State Courts" />
                <Item title="U.S. District Court — Central District of California" />
                <Item title="U.S. District Court — Northern District of California" />
              </Block>

              <Block label="Memberships">
                <Item title="Los Angeles County Bar Association" />
                <Item title="Consumer Attorneys Association of Los Angeles" />
              </Block>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--navy)] text-white px-6 py-3 text-sm font-semibold hover:bg-[color:var(--navy-deep)] transition-colors"
              >
                Contact Charanjit
              </a>
              <a
                href="tel:+12133405801"
                className="inline-flex items-center gap-2 rounded-full border border-[color:var(--navy)]/15 px-6 py-3 text-sm font-semibold text-[color:var(--navy)] hover:bg-[color:var(--cream)] transition-colors"
              >
                (213) 340-5801
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[color:var(--cream)] p-5">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--gold)]">{label}</p>
      <ul className="mt-3 space-y-2">{children}</ul>
    </div>
  );
}

function Item({ title, sub }: { title: string; sub?: string }) {
  return (
    <li className="text-sm text-[color:var(--navy)]">
      <span className="font-medium">{title}</span>
      {sub && <span className="block text-[color:var(--muted)] mt-0.5">{sub}</span>}
    </li>
  );
}
