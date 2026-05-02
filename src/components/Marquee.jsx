import React from "react";

const Marquee = () => {
  const words = [
    "GRYDX",
    "GLOBALDESK",
    "QUANT.AAPL",
    "PITAR",
    "BENGALURU",
    "LSE / IMPERIAL / PRINCETON",
    "FURTHER MATHS",
    "QUANT FINANCE",
  ];
  const sep = "\u2022";
  const line = [...words, ...words];

  return (
    <section className="border-y border-ink bg-ink text-[#f1ede3] overflow-hidden">
      <div
        className="marquee flex items-center whitespace-nowrap py-5 md:py-7"
        style={{ width: "200%" }}
      >
        {line.map((w, i) => (
          <span
            key={i}
            className="display text-[48px] md:text-[80px] leading-none font-medium shrink-0 px-6"
          >
            {w} <span className="text-cobalt instrument italic mx-4">{sep}</span>
          </span>
        ))}
      </div>
    </section>
  );
};

export default Marquee;
