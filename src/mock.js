// ── Profile ──────────────────────────────────────────────────────────────────
export const profile = {
  name: "Rohan MD",
  email: "rohan@example.com", // replace with your real email
  location: "Bengaluru, IN",
  tagline: "Grade-11 student shipping live fintech products.",
};

// ── Nav links ─────────────────────────────────────────────────────────────────
export const navLinks = [
  { href: "#top",      label: "Cover" },
  { href: "#work",     label: "Work" },
  { href: "#about",    label: "About" },
  { href: "#academics",label: "Academics" },
  { href: "#roadmap",  label: "Roadmap" },
  { href: "#reading",  label: "Reading" },
  { href: "#contact",  label: "Contact" },
];

// ── Hero stats ────────────────────────────────────────────────────────────────
export const heroStats = [
  { label: "Products",      value: "04",    suffix: "" },
  { label: "Markets",       value: "195",   suffix: "+" },
  { label: "Users",         value: "Real",  suffix: "" },
  { label: "Accuracy",      value: "56.5",  suffix: "%" },
  { label: "Deployed",      value: "Live",  suffix: "" },
];

// ── Projects ──────────────────────────────────────────────────────────────────
export const projects = [
  {
    id:       "grydx",
    code:     "A",
    name:     "Grydx",
    status:   "Live",
    category: "FinTech · Spreadsheet Infrastructure",
    market:   "Enterprise Finance",
    tagline:  "SOX-compliant spreadsheet engine built for high finance.",
    problem:  "Spreadsheet errors cost investment banks over $5 billion a year. Legacy tools like Excel have no audit trail, no access controls, and no compliance layer.",
    solution: "Grydx is a ground-up spreadsheet engine with SOX-compliant audit logs, role-based cell-level permissions, and a formula engine optimised for financial modelling.",
    insight:  "The JP Morgan London Whale incident was partly traced to a copy-paste error in a spreadsheet. Infrastructure matters.",
    features: [
      "Cell-level audit trail with immutable logs",
      "Role-based access control down to individual cells",
      "SOX & GDPR compliance layer built-in",
      "Custom financial formula engine",
      "Version history and branching",
      "Real-time collaborative editing",
    ],
    stack:   ["React", "Node.js", "PostgreSQL", "WebSockets"],
    metrics: [
      { k: "Status",    v: "Live" },
      { k: "Sector",    v: "B2B" },
      { k: "Compliance",v: "SOX" },
      { k: "Users",     v: "Active" },
    ],
    pricing: [
      { tier: "Starter", price: "$49",  unit: "/ mo" },
      { tier: "Pro",     price: "$199", unit: "/ mo" },
      { tier: "Enterprise", price: "Custom", unit: "" },
    ],
    url: "#",
  },
  {
    id:       "globaldesk",
    code:     "B",
    name:     "GlobalDesk",
    status:   "Live",
    category: "Macro Intelligence · 3D Globe",
    market:   "Macro Research",
    tagline:  "Live 3D macro intelligence globe spanning 195 countries.",
    problem:  "Macro data sits trapped in PDFs, Bloomberg terminals, and scattered government portals. There is no single visual layer for global intelligence.",
    solution: "GlobalDesk renders a live 3D globe with overlaid macro indicators — GDP, inflation, rates, PMI — for 195 countries, updated in real time.",
    insight:  null,
    features: [
      "Interactive 3D globe with country drill-down",
      "Live macro indicators: GDP, CPI, rates, PMI",
      "195-country coverage",
      "Time-series playback for historical context",
      "Export data to CSV / Excel",
    ],
    stack:   ["Three.js", "React", "Python", "FastAPI"],
    metrics: [
      { k: "Countries", v: "195" },
      { k: "Indicators",v: "12+" },
      { k: "Update",    v: "Live" },
      { k: "Status",    v: "Live" },
    ],
    pricing: [],
    url: "#",
  },
  {
    id:       "quant",
    code:     "C",
    name:     "Quant.AAPL",
    status:   "Open Source",
    category: "Quantitative Finance · ML Trading",
    market:   "Quant Research",
    tagline:  "Open-source ML trading model on AAPL — reported honestly, including the losses.",
    problem:  "Most published trading models cherry-pick results. Real quant research requires honest reporting of drawdowns, losses, and strategy limitations.",
    solution: "A fully documented ML pipeline for AAPL with feature engineering, an XGBoost classifier, and a complete backtest — including the -2.3% strategy return vs +11.4% buy-and-hold.",
    insight:  "A 56.5% predictive edge still produced a -2.3% strategy return vs +11.4% buy-and-hold. Risk management and strategy design dominate raw model accuracy.",
    features: [
      "XGBoost classifier with 56.5% directional accuracy",
      "Full feature engineering pipeline (RSI, MACD, volume)",
      "Honest backtesting with transaction cost modelling",
      "Volatility reduction: -60.1% vs baseline",
      "Max drawdown reduction: -55.0%",
      "Open-source with full whitepaper",
    ],
    stack:   ["Python", "XGBoost", "Pandas", "Matplotlib"],
    metrics: [
      { k: "Accuracy",  v: "56.5%" },
      { k: "Vol Redux", v: "-60.1%" },
      { k: "DD Redux",  v: "-55.0%" },
      { k: "Worst Day", v: "-1.83%" },
    ],
    pricing: [],
    url: "#",
  },
  {
    id:       "pitar",
    code:     "D",
    name:     "PitAR",
    status:   "Piloting",
    category: "AR Trade Execution · CME",
    market:   "Derivatives / CME",
    tagline:  "Webcam-AR trade execution engine piloting at CME Group.",
    problem:  "Open-outcry trading floors still run on hand signals — a legacy system with no digital layer, no latency advantage, and no accessibility for remote traders.",
    solution: "PitAR uses a standard webcam and computer vision to translate hand signals into digital trade orders in real time, creating an AR overlay on the trading pit.",
    insight:  null,
    features: [
      "Real-time hand signal recognition via webcam",
      "AR overlay mapping gestures to order types",
      "Sub-100ms signal-to-order latency",
      "CME-compatible order format output",
      "Works on standard consumer hardware",
    ],
    stack:   ["Python", "MediaPipe", "OpenCV", "React"],
    metrics: [
      { k: "Latency",  v: "<100ms" },
      { k: "Status",   v: "Piloting" },
      { k: "Venue",    v: "CME" },
      { k: "Hardware", v: "Webcam" },
    ],
    pricing: [],
    url: "#",
  },
];

// ── Skills ────────────────────────────────────────────────────────────────────
export const skillGroups = [
  {
    group: "Engineering",
    items: [
      { name: "React / Next.js",   level: 85, tag: "Deployed" },
      { name: "Python",            level: 90, tag: "Deployed" },
      { name: "Node.js",           level: 75, tag: "Deployed" },
      { name: "PostgreSQL",        level: 70, tag: "Production" },
      { name: "Three.js",          level: 65, tag: "Deployed" },
    ],
  },
  {
    group: "Finance & Quant",
    items: [
      { name: "Financial Modelling", level: 80, tag: "Applied" },
      { name: "XGBoost / ML",        level: 75, tag: "Research" },
      { name: "Backtesting",         level: 85, tag: "Published" },
      { name: "Macro Analysis",      level: 70, tag: "Applied" },
      { name: "Options / Derivatives",level: 60, tag: "Studying" },
    ],
  },
];

// ── Academics ─────────────────────────────────────────────────────────────────
export const currentSubjects = [
  {
    name:     "Further Mathematics",
    focus:    "Pure & Stats",
    why:      "The language of quant finance — stochastic calculus, matrices, complex numbers.",
    elite:    true,
    priority: 1,
  },
  {
    name:     "Mathematics",
    focus:    "A-Level",
    why:      "Core analytical foundation for every model I build.",
    elite:    false,
    priority: 1,
  },
  {
    name:     "Economics",
    focus:    "Macro & Micro",
    why:      "Macro frameworks directly inform my GlobalDesk data layer.",
    elite:    false,
    priority: 2,
  },
  {
    name:     "Computer Science",
    focus:    "Algorithms",
    why:      "Formal theory behind the engineering I already practise.",
    elite:    false,
    priority: 2,
  },
];

export const a2Subjects = [
  {
    name:     "Further Mathematics",
    focus:    "Mechanics & Stats",
    why:      "Stochastic processes, differential equations — core quant toolkit.",
    elite:    true,
    priority: 1,
  },
  {
    name:     "Mathematics",
    focus:    "A2 Pure",
    why:      "Completing the A-Level with top predicted grade.",
    elite:    false,
    priority: 1,
  },
  {
    name:     "Economics",
    focus:    "Global Macro",
    why:      "Deep macro theory to sharpen product intuition.",
    elite:    false,
    priority: 2,
  },
  {
    name:     "Computer Science",
    focus:    "Systems & AI",
    why:      "Formal CS to complement self-taught engineering depth.",
    elite:    false,
    priority: 2,
  },
];

export const universities = [
  {
    region: "United Kingdom",
    schools: [
      {
        name:      "LSE",
        programme: "BSc Mathematics & Economics",
        tag:       "TARGET",
        rationale: "Direct feeder into Goldman, Barclays, and top macro funds. Best econ-quant combo in the UK.",
      },
      {
        name:      "Imperial College",
        programme: "MSc Mathematics & Finance",
        tag:       "TARGET",
        rationale: "Engineering rigour meets finance. Strong quant alumni network in the City.",
      },
      {
        name:      "Warwick",
        programme: "BSc Mathematics",
        tag:       "STRONG",
        rationale: "Top-5 UK maths. Excellent placement into IB and quant research roles.",
      },
    ],
  },
  {
    region: "Europe",
    schools: [
      {
        name:      "HEC Paris",
        programme: "Grande École",
        tag:       "REACH",
        rationale: "The French IB feeder. Exceptional network across European investment banks.",
      },
      {
        name:      "ETH Zürich",
        programme: "BSc Mathematics",
        tag:       "REACH",
        rationale: "World-class technical rigour. Strong quant research output.",
      },
    ],
  },
  {
    region: "USA",
    schools: [
      {
        name:      "Princeton ORFE",
        programme: "Operations Research & Financial Eng.",
        tag:       "REACH",
        rationale: "The gold standard for quantitative finance education globally.",
      },
    ],
  },
];

// ── Roadmap ───────────────────────────────────────────────────────────────────
export const roadmap = [
  {
    phase: "Phase I",
    year:  "2024–2025",
    title: "Ship",
    items: [
      "Build and deploy 4 live fintech products",
      "Publish honest quant research (Quant.AAPL whitepaper)",
      "Establish real user base and pilot partnerships",
      "Complete AS-Level exams with strong predicted grades",
    ],
  },
  {
    phase: "Phase II",
    year:  "2025–2026",
    title: "Intern",
    items: [
      "Secure research internship at a Tier-1 bank or quant fund",
      "Complete A2-Level exams (Further Maths focus)",
      "Grow Grydx to first paying enterprise customers",
      "Apply to LSE, Imperial, Warwick, HEC, ETH, Princeton ORFE",
    ],
  },
  {
    phase: "Phase III",
    year:  "2026+",
    title: "Scale",
    items: [
      "Enrol at a Tier-1 university (target: LSE or Imperial)",
      "Scale Grydx to Series A or acqui-hire",
      "Publish further quant research with live performance data",
      "Build toward a PM or quant researcher seat",
    ],
  },
];

// ── Reading ───────────────────────────────────────────────────────────────────
export const reading = [
  { title: "The Intelligent Investor",          author: "Benjamin Graham",           status: "Read" },
  { title: "Advances in Financial ML",          author: "Marcos López de Prado",     status: "Reading" },
  { title: "When Genius Failed",                author: "Roger Lowenstein",          status: "Read" },
  { title: "Flash Boys",                        author: "Michael Lewis",             status: "Read" },
  { title: "Options, Futures & Derivatives",    author: "John C. Hull",              status: "Reading" },
  { title: "The Big Short",                     author: "Michael Lewis",             status: "Read" },
  { title: "Liar's Poker",                      author: "Michael Lewis",             status: "Up Next" },
  { title: "Principles",                        author: "Ray Dalio",                 status: "Read" },
  { title: "The Man Who Solved the Market",     author: "Gregory Zuckerman",         status: "Up Next" },
  { title: "A Random Walk Down Wall Street",    author: "Burton G. Malkiel",         status: "Read" },
  { title: "Quant Finance (Paul Wilmott)",      author: "Paul Wilmott",              status: "Reading" },
  { title: "The Black Swan",                    author: "Nassim Nicholas Taleb",     status: "Read" },
];
