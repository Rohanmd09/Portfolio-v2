import React from "react";
import { reading } from "../mock";

const statusStyle = {
  Reading:  "bg-cobalt text-white",
  Read:     "bg-ink text-[#f1ede3]",
  "Up Next":"bg-ochre text-ink",
};

const tiltFor = (i) => {
  const tilts = ["-rotate-1", "rotate-1", "-rotate-2", "rotate-2", "-rotate-1", "rotate-1"];
  return tilts[i % tilts.length];
};

const Reading = () => {
  return (
    <section id="reading" className="relative py-16 md:py-24 border-t border-ink">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mono text-[10px] uppercase tracking-[0.3em] text-wine mb-4">
          Page 06 &mdash; § Reading Shelf
        </div>

        <div className="grid md:grid-cols-12 gap-6 items-end mb-10">
          <h2 className="md:col-span-8 display text-5xl md:text-7xl lg:text-8xl leading-[0.92]">
            Self-directed <span className="instrument italic">learning</span>.
          </h2>
          <p className="md:col-span-4 serif text-lg leading-snug">
            From Graham&rsquo;s value philosophy to López de Prado&rsquo;s machine-learning frameworks &mdash; with a Michael Lewis narrative or two along the way.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
          {reading.map((b, i) => (
            <div
              key={b.title}
              className={`relative group ${tiltFor(i)} transition-transform hover:rotate-0 hover:-translate-y-1`}
            >
              <div className="aspect-[2/3] border border-ink bg-[#fbf8ef] p-4 flex flex-col justify-between overflow-hidden relative">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-cobalt" />
                <div className="relative">
                  <div className="mono text-[9px] uppercase tracking-[0.22em] opacity-70 mb-3">
                    N°{String(i + 1).padStart(2, "0")}
                  </div>
                  <h4 className="serif text-lg leading-tight">{b.title}</h4>
                </div>
                <div className="relative">
                  <div className="mono text-[10px] uppercase tracking-[0.18em] opacity-70">{b.author}</div>
                  <span className={`inline-block mt-3 mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 ${statusStyle[b.status]}`}>
                    {b.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reading;
