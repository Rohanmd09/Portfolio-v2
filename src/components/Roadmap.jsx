import React from "react";
import { roadmap } from "../mock";

const Roadmap = () => {
  return (
    <section id="roadmap" className="relative py-16 md:py-24 border-t border-ink bg-[#f5f1e8]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mono text-[10px] uppercase tracking-[0.3em] text-wine mb-4">
          Page 05 &mdash; § Forward Plan
        </div>

        <div className="grid md:grid-cols-12 gap-6 items-end mb-12">
          <h2 className="md:col-span-8 display text-5xl md:text-7xl lg:text-8xl leading-[0.92]">
            Three <span className="instrument italic text-cobalt">phases</span>. One trajectory.
          </h2>
          <p className="md:col-span-4 serif text-lg leading-snug">
            Ship → Intern → Scale. Published on this page for accountability.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative grid md:grid-cols-3 gap-0 border border-ink bg-[#fbf8ef]">
          {roadmap.map((r, i) => (
            <div
              key={r.phase}
              className={`p-6 md:p-8 ${
                i < roadmap.length - 1 ? "border-b md:border-b-0 md:border-r border-ink" : ""
              } ${i === 0 ? "bg-blush" : ""}`}
            >
              <div className="flex items-baseline justify-between">
                <span className="mono text-[10px] uppercase tracking-[0.25em]">{r.phase}</span>
                <span className="mono text-[10px] uppercase tracking-[0.22em] opacity-60">{r.year}</span>
              </div>
              <h3 className="display text-3xl md:text-4xl mt-4 leading-tight">
                <span className="instrument italic">{r.title}</span>
              </h3>
              <ul className="mt-5 space-y-3">
                {r.items.map((item, j) => (
                  <li key={j} className="serif text-[15px] leading-snug flex gap-2">
                    <span className="mono text-[10px] text-cobalt pt-1">§{String(j + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Research insight */}
        <div className="mt-12 grid md:grid-cols-12 gap-6 border border-ink p-6 md:p-10 bg-[#fbf8ef]">
          <div className="md:col-span-2 mono text-[10px] uppercase tracking-[0.3em] text-wine hidden md:block">
            Research Insight § Selected
          </div>
          <blockquote className="md:col-span-7 serif text-2xl md:text-3xl leading-snug">
            <span className="instrument italic text-5xl text-cobalt leading-none align-[-0.2em] mr-1">&ldquo;</span>
            A 56.5% predictive edge still produced a <span className="highlight">-2.3% strategy return</span> vs. +11.4% buy-and-hold. Risk management and strategy design dominate raw model accuracy.&rdquo;
            <footer className="mono text-[10px] uppercase tracking-[0.25em] mt-4 opacity-70">
              — From the Quant Model whitepaper
            </footer>
          </blockquote>
          <div className="md:col-span-3 grid grid-cols-2 gap-2">
            {[
              { k: "Accuracy", v: "56.5%" },
              { k: "Vol Redux", v: "-60.1%" },
              { k: "DD Redux",  v: "-55.0%" },
              { k: "Worst Day", v: "-1.83%" },
            ].map((m) => (
              <div key={m.k} className="border border-ink p-3">
                <div className="display text-2xl">{m.v}</div>
                <div className="mono text-[10px] uppercase tracking-[0.2em] opacity-60 mt-1">{m.k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
