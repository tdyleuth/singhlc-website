import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[color:var(--navy)] text-white/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-md bg-white p-1.5 flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="Singh Legal Counsel, APC"
                width={64}
                height={64}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <p className="font-serif text-lg text-white">Singh Legal Counsel, APC</p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[color:var(--gold-light)]">
                Advising · Advocating · Achieving Justice
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed max-w-sm">
            A Southern California law firm serving individuals and businesses
            with strategic counsel and principled advocacy.
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--gold-light)]">Office</p>
          <p className="mt-3 text-sm">
            11175 Azusa Court, Suite 110
            <br />
            Rancho Cucamonga, CA 91730
          </p>
          <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[color:var(--gold-light)]">Direct</p>
          <p className="mt-2 text-sm">
            <a href="tel:+12133405801" className="hover:text-white">(213) 340-5801</a>
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--gold-light)]">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#home" className="hover:text-white">Home</a></li>
            <li><a href="#practice" className="hover:text-white">Areas of Practice</a></li>
            <li><a href="#attorneys" className="hover:text-white">Attorneys</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-white/60">
          <p>© {year} Singh Legal Counsel, APC. All rights reserved.</p>
          <p>
            Information on this website is for general purposes only and does
            not constitute legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
