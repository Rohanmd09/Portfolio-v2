import React from "react";
import { skillGroups } from "../mock";

const About = () => {
  return (
    <section id="about" className="relative py-16 md:py-24 border-t border-ink">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mono text-[10px] uppercase tracking-[0.3em] text-wine mb-4">
          Page 03 &mdash; § Profile &amp; Craft
        </div>
        <div className="grid md:grid-cols-12 gap-8">
          <h2 className="md:col-span-8 display text-5xl md:text-7xl lg:text-8xl leading-[0.92] font-medium">
            A founder&rsquo;s <span className="instrument italic">mindset</span>, shaped inside a Grade-11 classroom.
          </h2>
          <div className="md:col-span-4 flex md:items-end">
            <div className="border border-ink p-5 bg-[#fbf8ef] w-full">
              <div className="mono text-[10px] uppercase tracking-[0.25em] text-wine">Disclosure</div>
              <p className="serif italic text-base mt-2 leading-snug">
                Age 16&ndash;17 &middot; Cambridge A-Level &middot; academic year 2025&ndash;2026. All products shipped solo.
              </p>
            </div>
          </div>
        </div>

        <div className="rule mt-8" />

        <div className="pt-8 grid md:grid-cols-3 gap-8 serif text-[17px] leading-[1.65]">
          <p className="first-letter:float-left first-letter:text-[64px] first-letter:leading-[0.8] first-letter:pr-2 first-letter:pt-1.5 first-letter:font-bold">
            I&apos;m drawn to the places where code meets capital. Spreadsheet errors bleed investment banks{" "}
            <span className="highlight">over $5 billion a year</span>. Macro data sits trapped in PDFs. Open-outcry floors still run on hand signals. These are not academic problems &mdash; they are real infrastructure gaps.
          </p>
          <p>
            Over the past year I&rsquo;ve shipped four of them.{" "}
            <span className="instrument italic text-cobalt">Grydx</span> is an SOX-compliant spreadsheet engine for high finance.{" "}
            <span className="instrument italic text-cobalt">GlobalDesk</span> is a live 3D macro intelligence globe spanning 195 countries.{" "}
            <span className="instrument italic text-cobalt">PitAR</span> is a webcam-AR trade execution engine piloting at CME.
          </p>
          <p>
            And a fully open-source{" "}
            <span className="instrument italic text-cobalt">quant trading model</span> on AAPL &mdash; reported honestly, including its losses. The goal is simple: an analyst seat at a tier-1 bank, or a research role at a top quant fund. My shortlist includes LSE, Imperial, Warwick, HEC Paris, ETH Zürich, and Princeton ORFE.
          </p>
        </div>

        <div className="rule mt-12" />

        <div className="pt-10 grid md:grid-cols-2 gap-8">
          {skillGroups.map((g, gi) => (
            <div key={g.group}>
              <div className="flex items-baseline justify-between mb-4">
                <div className="mono text-[10px] uppercase tracking-[0.25em]">
                  Ledger {String(gi + 1).padStart(2, "0")} &middot; {g.group}
                </div>
                <span className="mono text-[10px] uppercase tracking-[0.22em] opacity-60">as of 2026</span>
              </div>
              <div className="border-t border-ink">
                {g.items.map((it) => (
                  <div key={it.name} className="flex items-center justify-between border-b border-ink/20 py-3">
                    <span className="serif text-lg">{it.name}</span>
                    <div className="flex items-center gap-4">
                      <div className="hidden sm:block w-40 h-[3px] bg-ink/10 relative">
                        <div className="absolute top-0 left-0 h-full bg-cobalt" style={{ width: `${it.level}%` }} />
                      </div>
                      <span className="mono text-[10px] uppercase tracking-[0.2em] w-24 text-right">{it.tag}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
