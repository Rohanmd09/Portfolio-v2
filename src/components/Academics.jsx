import React, { useState } from "react";
import { currentSubjects, a2Subjects, universities } from "../mock";

const tagStyle = {
  TARGET: "bg-cobalt text-white",
  STRONG:  "bg-blush text-ink",
  REACH:   "bg-ochre text-ink",
};

const Academics = () => {
  const [tab, setTab] = useState("as");
  const subjects = tab === "as" ? currentSubjects : a2Subjects;

  return (
    <section id="academics" className="relative py-16 md:py-24 border-t border-ink">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mono text-[10px] uppercase tracking-[0.3em] text-wine mb-4">
          Page 04 &mdash; § Academic Dossier
        </div>

        <div className="grid md:grid-cols-12 gap-6 items-end mb-10">
          <h2 className="md:col-span-9 display text-5xl md:text-7xl lg:text-8xl leading-[0.92]">
            Rigorous path. <span className="instrument italic">Further</span> Mathematics. Tier-1 universities.
          </h2>
          <div className="md:col-span-3 flex md:justify-end">
            <div className="inline-flex border border-ink">
              {[{ k: "as", l: "AS — 2025" }, { k: "a2", l: "A2 — 2026" }].map((t) => (
                <button
                  key={t.k}
                  onClick={() => setTab(t.k)}
                  className={`mono text-[11px] uppercase tracking-[0.22em] px-4 py-2 transition ${
                    tab === t.k ? "bg-ink text-[#f1ede3]" : "hover:bg-ink/5"
                  }`}
                >
                  {t.l}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Subjects table */}
        <div className="border border-ink">
          <div className="grid grid-cols-12 bg-ink text-[#f1ede3] mono text-[10px] uppercase tracking-[0.22em]">
            <div className="col-span-1 py-3 px-4">N°</div>
            <div className="col-span-4 py-3 px-4">Subject</div>
            <div className="col-span-3 py-3 px-4 hidden md:block">Focus</div>
            <div className="col-span-4 md:col-span-3 py-3 px-4">Why it matters</div>
            <div className="col-span-3 md:col-span-1 py-3 px-4 text-right">Sig.</div>
          </div>
          {subjects.map((s, i) => (
            <div
              key={s.name}
              className={`grid grid-cols-12 items-center border-t border-ink/20 ${s.elite ? "bg-blush" : ""}`}
            >
              <div className="col-span-1 py-4 px-4 mono text-[11px]">{String(i + 1).padStart(2, "0")}</div>
              <div className="col-span-4 py-4 px-4 serif text-lg">
                {s.name}
                {s.elite && (
                  <span className="ml-2 mono text-[9px] px-1.5 py-0.5 bg-ink text-[#f1ede3] uppercase tracking-widest align-middle">Elite</span>
                )}
              </div>
              <div className="col-span-3 py-4 px-4 mono text-[11px] uppercase tracking-[0.18em] hidden md:block">{s.focus || "—"}</div>
              <div className="col-span-4 md:col-span-3 py-4 px-4 text-[13px] serif leading-snug">{s.why}</div>
              <div className="col-span-3 md:col-span-1 py-4 px-4 text-right mono text-[11px]">
                {s.priority !== undefined ? `P${s.priority}` : "★"}
              </div>
            </div>
          ))}
        </div>

        {/* Universities */}
        <div className="mt-16">
          <div className="grid md:grid-cols-12 gap-6 items-end mb-6">
            <h3 className="md:col-span-8 display text-4xl md:text-5xl">
              Target <span className="instrument italic">universities</span>.
            </h3>
            <p className="md:col-span-4 serif text-lg leading-snug">
              Programs picked for direct feeder pipelines into top-tier investment banking &amp; quant research.
            </p>
          </div>

          {universities.map((region) => (
            <div key={region.region} className="mt-10">
              <div className="border-b border-ink/20 pb-2 mb-3 mono text-[11px] uppercase tracking-[0.25em] flex items-baseline justify-between">
                <span>{region.region}</span>
                <span className="opacity-60">{region.schools.length} programmes</span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                {region.schools.map((s) => (
                  <div key={s.name} className="border border-ink p-5 bg-[#fbf8ef]">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="display text-2xl leading-tight">{s.name}</div>
                        <div className="mono text-[10px] uppercase tracking-[0.18em] opacity-70 mt-1">{s.programme}</div>
                      </div>
                      <span className={`mono text-[10px] px-2 py-0.5 tracking-widest shrink-0 ${tagStyle[s.tag]}`}>{s.tag}</span>
                    </div>
                    <div className="border-t border-ink/20 mt-4 pt-3 text-[13px] serif leading-snug">{s.rationale}</div>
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

export default Academics;
