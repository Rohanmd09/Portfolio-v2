import React, { useEffect, useState } from "react";
import { profile, heroStats } from "../mock";
import { ArrowUpRight } from "lucide-react";

const Hero = () => {
  const words = ["Finance.", "Fintech.", "Research.", "Markets."];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [words.length]);

  return (
    <section id="top" className="relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-10 md:pt-16 pb-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">

          {/* Left column */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <div className="mono text-[10px] tracking-[0.3em] uppercase text-wine mb-3">
              § Cover Story &nbsp;—&nbsp; Issue N°04
            </div>
            <p className="serif text-lg leading-snug">
              <span className="highlight">Grade-11 student</span> shipping live
              fintech products for investment banks, macro desks, and trading
              floors. Four deployed. Honest research. Real users.
            </p>
            <div className="mt-6 rule-soft pt-4 space-y-1 mono text-[11px] uppercase tracking-[0.18em]">
              <div>Author &middot; <span className="opacity-60">Rohan MD</span></div>
              <div>Desk &middot; <span className="opacity-60">Quant &amp; Fintech</span></div>
              <div>Location &middot; <span className="opacity-60">Bengaluru, IN</span></div>
              <div>Status &middot; <span className="text-cobalt">Open for Tier-1</span></div>
            </div>
          </div>

          {/* Center - headline */}
          <div className="lg:col-span-6 order-1 lg:order-2 text-center lg:text-left">
            <h2 className="display text-[68px] md:text-[120px] lg:text-[150px] leading-[0.86] font-medium">
              Building <br />
              the <span className="instrument italic">infra&shy;structure</span>
              <br />
              of{" "}
              <span
                key={idx}
                className="instrument italic text-cobalt fade-up inline-block"
              >
                {words[idx]}
              </span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 bg-ink text-[#f1ede3] px-5 py-3 text-sm hover:bg-cobalt transition-colors"
              >
                Read the Work
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-ink px-5 py-3 text-sm hover:bg-ink hover:text-[#f1ede3] transition-colors"
              >
                Commission a brief
              </a>
            </div>
          </div>

          {/* Right column - stat box */}
          <div className="lg:col-span-3 order-3">
            <div className="border border-ink p-5 bg-[#fbf8ef]">
              <div className="flex items-start justify-between">
                <span className="mono text-[10px] uppercase tracking-[0.22em] text-wine">
                  Fig. 01
                </span>
                <span className="mono text-[10px] uppercase tracking-[0.22em] flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 bg-cobalt rounded-full pulse-dot" />
                  Live
                </span>
              </div>
              <div className="display text-[120px] leading-none font-medium mt-2">
                <span className="num-outline">04</span>
              </div>
              <div className="serif italic text-xl mt-2">shipped products.</div>
              <div className="rule-soft mt-4 pt-4 grid grid-cols-2 gap-y-3 mono text-[11px] uppercase tracking-[0.15em]">
                {heroStats.slice(1).map((s) => (
                  <div key={s.label}>
                    <div className="display text-2xl text-ink normal-case tracking-tight">
                      {s.value}
                      <span className="text-cobalt">{s.suffix}</span>
                    </div>
                    <div className="opacity-60 text-[10px] mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <p className="mono text-[11px] uppercase tracking-[0.18em] mt-3 text-center lg:text-left">
              See Page 02 &mdash; Featured Works
            </p>
          </div>
        </div>

        {/* Editorial quote strip */}
        <div className="mt-10 md:mt-16 rule pt-6 grid md:grid-cols-12 gap-6">
          <div className="md:col-span-2 mono text-[10px] uppercase tracking-[0.25em] text-wine">
            From the Desk
          </div>
          <p className="md:col-span-8 serif text-2xl md:text-3xl leading-snug">
            &ldquo;Most applicants tell a story about{" "}
            <span className="instrument italic">wanting</span> to work in
            finance. I&rsquo;m{" "}
            <span className="highlight">already building it.</span>&rdquo;
          </p>
          <div className="md:col-span-2 mono text-[10px] uppercase tracking-[0.25em] text-right">
            — {profile.name}
            <br />
            <span className="opacity-60">Grade 11, A-Level</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
