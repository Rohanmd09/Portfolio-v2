import React, { useState } from "react";
import { projects } from "../mock";
import { ArrowUpRight, Circle } from "lucide-react";

const tileColor = {
  grydx:      "tile-dark",
  globaldesk: "tile-blush",
  quant:      "tile-sage",
  pitar:      "tile-cobalt",
};

const ProjectTile = ({ p, onOpen, className }) => {
  const isDark = p.id === "grydx" || p.id === "pitar";
  return (
    <button
      onClick={onOpen}
      className={`tile ${tileColor[p.id]} text-left p-6 md:p-8 flex flex-col w-full ${className}`}
    >
      <div className="flex items-start justify-between">
        <span className="mono text-[10px] uppercase tracking-[0.25em] opacity-80">
          Exhibit {p.code}
        </span>
        <span className="mono text-[10px] uppercase tracking-[0.22em] flex items-center gap-1">
          <Circle className="w-1.5 h-1.5 fill-current pulse-dot" />
          {p.status}
        </span>
      </div>
      <h3 className="display text-4xl md:text-6xl lg:text-7xl leading-[0.92] font-medium mt-4">
        {p.name}
      </h3>
      <div className={`mono text-[11px] uppercase tracking-[0.22em] mt-2 ${isDark ? "opacity-70" : "opacity-75"}`}>
        {p.category}
      </div>
      <p className="serif italic text-lg md:text-xl leading-snug mt-5 flex-1">
        &ldquo;{p.tagline}&rdquo;
      </p>
      <div className="mt-6 flex items-end justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {p.stack.slice(0, 3).map((s) => (
            <span
              key={s}
              className={`mono text-[10px] uppercase tracking-[0.15em] px-2 py-1 border ${
                isDark ? "border-white/30" : "border-ink/40"
              }`}
            >
              {s}
            </span>
          ))}
        </div>
        <ArrowUpRight className="w-6 h-6 shrink-0" />
      </div>
    </button>
  );
};

const ProjectReader = ({ p, onClose }) => {
  if (!p) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-ink/70 backdrop-blur-sm flex items-start md:items-center justify-center p-4 md:p-10 overflow-y-auto">
      <div className="bg-paper max-w-4xl w-full border border-ink p-6 md:p-10 relative fade-up">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 mono text-[11px] uppercase tracking-[0.22em] underline underline-offset-4 hover:text-cobalt"
        >
          Close ×
        </button>
        <div className="mono text-[10px] uppercase tracking-[0.25em] text-wine">
          Exhibit {p.code} &mdash; {p.market}
        </div>
        <h3 className="display text-5xl md:text-7xl leading-[0.9] mt-2">{p.name}</h3>
        <p className="serif italic text-xl mt-3">&ldquo;{p.tagline}&rdquo;</p>
        <div className="rule-soft my-6" />
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="mono text-[10px] uppercase tracking-[0.25em] text-wine mb-2">The Problem</div>
            <p className="serif leading-relaxed text-[15px]">{p.problem}</p>
            <div className="mono text-[10px] uppercase tracking-[0.25em] text-cobalt mt-6 mb-2">The Solution</div>
            <p className="serif leading-relaxed text-[15px]">{p.solution}</p>
            {p.insight && (
              <div className="mt-6 border-l-2 border-cobalt pl-4">
                <div className="mono text-[10px] uppercase tracking-[0.25em] text-cobalt">Research Insight</div>
                <p className="serif italic text-lg mt-2 leading-snug">{p.insight}</p>
              </div>
            )}
          </div>
          <div>
            <div className="mono text-[10px] uppercase tracking-[0.25em] opacity-70 mb-3">Features</div>
            <ul className="space-y-2.5">
              {p.features.map((f, i) => (
                <li key={i} className="flex gap-3 text-[14px] serif leading-snug">
                  <span className="mono text-[10px] text-cobalt pt-1 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            {p.pricing.length > 0 && (
              <div className="mt-6">
                <div className="mono text-[10px] uppercase tracking-[0.25em] opacity-70 mb-3">Pricing</div>
                <div className="grid grid-cols-3 gap-2">
                  {p.pricing.map((pr) => (
                    <div key={pr.tier} className="border border-ink p-3">
                      <div className="mono text-[9px] uppercase tracking-[0.2em] opacity-70">{pr.tier}</div>
                      <div className="display text-xl mt-1">{pr.price}</div>
                      <div className="mono text-[9px] opacity-60">{pr.unit}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="rule-soft my-6" />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3 mono text-[11px] uppercase tracking-[0.18em]">
            {p.metrics.slice(0, 4).map((m) => (
              <div key={m.k}>
                <div className="display text-2xl normal-case tracking-tight text-ink">{m.v}</div>
                <div className="opacity-60 text-[10px]">{m.k}</div>
              </div>
            ))}
          </div>
          <a
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-ink text-[#f1ede3] px-5 py-3 text-sm hover:bg-cobalt transition-colors"
          >
            Visit live
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [open, setOpen] = useState(null);
  const p = (id) => projects.find((x) => x.id === id);

  return (
    <section id="work" className="relative py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-6 items-end mb-10 md:mb-16">
          <div className="md:col-span-8">
            <div className="mono text-[10px] uppercase tracking-[0.3em] text-wine mb-3">
              Page 02 &mdash; § Featured Works
            </div>
            <h2 className="display text-5xl md:text-7xl lg:text-8xl leading-[0.92] font-medium">
              Four <span className="instrument italic text-cobalt">exhibits</span>, live in the wild.
            </h2>
          </div>
          <p className="md:col-span-4 serif text-lg leading-snug">
            Each tile opens a brief with the problem, solution, stack &amp; metrics &mdash; complete with pricing where it applies.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-12 gap-3 md:gap-4 auto-rows-[minmax(220px,auto)]">
          <ProjectTile p={p("grydx")}      onOpen={() => setOpen("grydx")}      className="col-span-12 md:col-span-7 md:row-span-2" />
          <ProjectTile p={p("globaldesk")} onOpen={() => setOpen("globaldesk")} className="col-span-12 md:col-span-5" />
          <ProjectTile p={p("quant")}      onOpen={() => setOpen("quant")}      className="col-span-12 md:col-span-5" />
          <ProjectTile p={p("pitar")}      onOpen={() => setOpen("pitar")}      className="col-span-12 md:col-span-12" />
        </div>
      </div>

      {open && <ProjectReader p={p(open)} onClose={() => setOpen(null)} />}
    </section>
  );
};

export default Projects;
