import React, { useEffect, useState } from "react";
import { navLinks, profile } from "../mock";

const Masthead = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const date = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const time = now.toLocaleTimeString("en-GB");

  return (
    <header className="relative z-40 border-b border-ink">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between gap-6 pt-5 pb-3">
          <div className="mono text-[10px] tracking-[0.2em] uppercase">
            Vol. XI &mdash; No. 04
            <br />
            <span className="opacity-60">Est. 2025 &middot; Bengaluru</span>
          </div>
          <div className="hidden md:block mono text-[10px] tracking-[0.2em] uppercase text-center">
            {date}
            <br />
            <span className="opacity-60">{time} IST</span>
          </div>
          <div className="mono text-[10px] tracking-[0.2em] uppercase text-right">
            Rupees &middot; ₹ INR
            <br />
            <span className="opacity-60">4 Products Live</span>
          </div>
        </div>

        <div className="rule" />

        <div className="py-4 md:py-6 text-center">
          <h1 className="display text-[44px] md:text-[84px] leading-[0.9] font-medium">
            The{" "}
            <span className="instrument italic text-cobalt">Rohan</span>{" "}
            Edition
          </h1>
          <p className="mono text-[10px] md:text-[11px] tracking-[0.4em] uppercase opacity-70 mt-2">
            A portfolio for admissions, internships &amp; pilot partnerships
          </p>
        </div>

        <div className="rule" />

        <nav className="flex flex-wrap items-center justify-between py-3 gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                className="mono text-[11px] uppercase tracking-[0.2em] hover:text-cobalt transition-colors"
              >
                {String(i + 1).padStart(2, "0")}&nbsp;/&nbsp;{l.label}
              </a>
            ))}
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="mono text-[11px] uppercase tracking-[0.2em] underline decoration-dotted underline-offset-4 hover:text-cobalt"
          >
            Subscribe &mdash; {profile.email}
          </a>
        </nav>
      </div>
      <div className="rule" />
    </header>
  );
};

export default Masthead;
