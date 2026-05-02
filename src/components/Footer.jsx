import React from "react";
import { navLinks } from "../mock";

const Footer = () => {
  return (
    <footer className="border-t border-ink bg-[#fbf8ef]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-10">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <div className="display text-4xl md:text-5xl leading-[0.9]">
              The <span className="instrument italic text-cobalt">Rohan</span> Edition
            </div>
            <p className="serif text-sm mt-3 opacity-60 leading-snug">
              A portfolio newspaper for admissions, internships &amp; pilot partnerships. Grade-11, Bengaluru, IN.
            </p>
          </div>

          <div className="md:col-span-4">
            <div className="mono text-[10px] uppercase tracking-[0.25em] opacity-50 mb-3">Contents</div>
            <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="mono text-[11px] uppercase tracking-[0.18em] hover:text-cobalt transition-colors opacity-70 hover:opacity-100"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="mono text-[10px] uppercase tracking-[0.25em] opacity-50 mb-3">Masthead</div>
            <div className="space-y-1.5 mono text-[11px] uppercase tracking-[0.18em] opacity-70">
              <div>Editor &middot; Rohan MD</div>
              <div>Desk &middot; Quant &amp; Fintech</div>
              <div>Print Run &middot; Vol. XI, No. 04</div>
              <div>Location &middot; Bengaluru, India</div>
              <div className="pt-2 opacity-50">&copy; {new Date().getFullYear()} The Rohan Edition. All rights reserved.</div>
            </div>
          </div>
        </div>

        <div className="border-t border-ink/10 mt-8 pt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="mono text-[10px] uppercase tracking-[0.22em] opacity-40">
            Built with React &middot; Vite &middot; Tailwind CSS &middot; Deployed on Vercel
          </div>
          <a
            href="#top"
            className="mono text-[10px] uppercase tracking-[0.22em] hover:text-cobalt transition-colors opacity-60 hover:opacity-100"
          >
            Back to cover &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
