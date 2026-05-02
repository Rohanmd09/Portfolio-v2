import React, { useState } from "react";
import { profile } from "../mock";
import { ArrowUpRight } from "lucide-react";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-16 md:py-24 border-t border-ink bg-ink text-[#f1ede3]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mono text-[10px] uppercase tracking-[0.3em] text-cobalt mb-4">
          Page 07 &mdash; § Commission a Brief
        </div>

        <div className="grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <h2 className="display text-5xl md:text-7xl lg:text-8xl leading-[0.92] font-medium text-[#f1ede3]">
              Internships. <br />
              Pilots. <span className="instrument italic text-cobalt">Admissions.</span>
            </h2>
            <p className="serif text-xl mt-6 leading-snug opacity-80 max-w-2xl">
              Open for summer internship placements at Tier-1 investment banks and quant funds, pilot partnerships for Grydx and PitAR, and university admissions conversations.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <button
              onClick={copy}
              className="w-full flex items-center justify-between border border-[#f1ede3]/30 p-5 hover:border-cobalt hover:bg-cobalt/10 transition-all group"
            >
              <div>
                <div className="mono text-[10px] uppercase tracking-[0.25em] opacity-60 mb-1">Email</div>
                <div className="serif text-lg">{profile.email}</div>
              </div>
              <span className="mono text-[11px] uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">
                {copied ? "Copied!" : "Copy"}
              </span>
            </button>

            <a
              href={`mailto:${profile.email}?subject=Opportunity — [Your Name / Firm]`}
              className="w-full flex items-center justify-between bg-cobalt p-5 hover:bg-cobalt/90 transition-colors group"
            >
              <div>
                <div className="mono text-[10px] uppercase tracking-[0.25em] text-white/70 mb-1">Send a brief</div>
                <div className="serif text-lg text-white">Open in Mail</div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <div className="border border-[#f1ede3]/10 p-4 mono text-[10px] uppercase tracking-[0.2em] opacity-50 leading-relaxed">
              Response time &lt; 24h &middot; IST (UTC+5:30) &middot; Bengaluru, IN
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-[#f1ede3]/10 pt-8 grid md:grid-cols-3 gap-6">
          {[
            { label: "For Recruiters", body: "Seeking summer analyst internships in investment banking, sales & trading, or quant research. Available Jun–Aug 2026." },
            { label: "For Founders / PMs", body: "Open to pilot partnerships for Grydx (enterprise finance teams) and PitAR (trading floor operators)." },
            { label: "For Admissions", body: "Happy to speak with admissions teams at LSE, Imperial, Warwick, HEC Paris, ETH Zürich, and Princeton ORFE." },
          ].map((c) => (
            <div key={c.label}>
              <div className="mono text-[10px] uppercase tracking-[0.25em] text-cobalt mb-2">{c.label}</div>
              <p className="serif text-[15px] leading-snug opacity-70">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
