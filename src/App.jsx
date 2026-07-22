import React, { useState, useEffect } from "react";
import {
  Mail, Workflow, Bot, LineChart, Plug, ArrowRight, ArrowLeft, ExternalLink,
  Plus, X, Lock, Target, Compass, Trophy, ChevronRight, Pencil, Trash2
} from "lucide-react";

const BLUE = "#4A55E1";
const INK = "#14161F";
const MUTED = "#5B6072";
const BORDER = "#E7E8F0";
const SOFT = "#F5F6FA";
const ADMIN_CODE = "danial2026"; // Danial: change this to your own passcode

const HEADSHOT = "/headshot.jpg";

function PhotoOrMonogram({ className = "", style = {} }) {
  if (HEADSHOT) return <img src={HEADSHOT} alt="Muhammad Danial Muzaffar" className={className} style={style} />;
  return (
    <div className={className} style={{ ...style, background: `linear-gradient(160deg, ${INK}, #2A2E45)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "4rem", color: BLUE }}>DM</span>
    </div>
  );
}

const TOOLS = ["n8n", "Zapier", "Make", "OpenAI", "Shopify", "Amazon SP-API"];

const SERVICES = [
  { icon: Workflow, title: "Workflow Automation", desc: "End-to-end automations with n8n, Zapier, and Make that connect your tools and eliminate repetitive tasks — saving 10+ hours a week.",
    detail: "I map your current process end to end, find every repetitive hand-off, and rebuild it as a system that runs itself — order tagging, inventory syncs, reporting, follow-ups, the works." },
  { icon: Bot, title: "AI Agents & Chatbots", desc: "Smart customer support and sales agents built on LLMs and NLP, trained on your business.",
    detail: "Agents that actually know your catalogue, policies, and tone — handling order status, returns, and pre-sale questions instantly, and handing off to you only when it matters." },
  { icon: LineChart, title: "Data & ML Solutions", desc: "Machine learning for product research, price tracking, demand forecasting, and sharper decisions.",
    detail: "Models that watch your market so you don't have to — flagging pricing gaps, forecasting demand before a stockout hits, and surfacing the product research that used to take days." },
  { icon: Plug, title: "AI Integration", desc: "Connecting AI directly into Amazon, Shopify, and your other workflows so they run on autopilot.",
    detail: "AI isn't a separate tool bolted on — it's wired directly into the platforms you already run your business on, so the intelligence shows up where the work happens." },
];

const SEED_PROJECTS = [
  { id: "seed-1", title: "Amazon Repricer Agent", tag: "Automation", client: "Multi-brand FBA seller", panel: "dark",
    summary: "An AI agent that watches competitor pricing across 400+ SKUs and adjusts listings automatically.",
    problem: "Manual repricing across hundreds of SKUs meant margins slipped every time a competitor moved first.",
    approach: "Built on n8n with a custom pricing model that pulls competitor data, applies margin floors, and pushes updated prices back to Amazon on a schedule.",
    result: "Pricing now reacts within the hour instead of days, with margin floors that protect profit automatically.",
    tools: ["n8n", "Amazon SP-API", "Custom pricing model"], link: "" },
  { id: "seed-2", title: "Shopify Support Chatbot", tag: "AI Agent", client: "DTC apparel brand", panel: "blue",
    summary: "An LLM-powered support agent that resolves order-status and return questions instantly.",
    problem: "Support tickets piled up outside business hours, and most were routine order-status questions.",
    approach: "Trained an LLM agent on the store's policies and order data, deployed directly on-site with a clean handoff to a human for anything it can't resolve.",
    result: "First-response time dropped from hours to seconds, and the team now only sees the tickets that actually need a person.",
    tools: ["LLM agent", "Shopify API", "NLP"], link: "" },
  { id: "seed-3", title: "Demand Forecast Dashboard", tag: "ML", client: "Multi-brand FBA seller", panel: "light",
    summary: "A forecasting model that predicts restock timing and flags slow movers before cash gets tied up.",
    problem: "Restock decisions were gut-feel, which meant cash sitting in slow inventory while bestsellers went out of stock.",
    approach: "A demand forecasting model trained on sales history and seasonality, surfaced in a simple dashboard the team checks weekly.",
    result: "Restock timing became a data decision instead of a guess, cutting both stockouts and dead stock.",
    tools: ["Machine learning", "Forecasting", "Dashboard"], link: "" },
];

function SectionLabel({ children, dark }) {
  return <p className="font-mono text-xs tracking-[0.2em] uppercase mb-3" style={{ color: dark ? "#9AA0FF" : BLUE }}>{children}</p>;
}

function Nav({ route }) {
  const links = [
    ["#/", "Home"], ["#/about", "About"], ["#/services", "Services"],
    ["#/projects", "Projects"], ["#/contact", "Contact"],
  ];
  return (
    <nav className="sticky top-0 z-40 backdrop-blur-md bg-white/90 border-b" style={{ borderColor: BORDER }}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#/" className="text-xl font-extrabold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: INK }}>
          Danial<span style={{ color: BLUE }}>.</span>
        </a>
        <div className="hidden md:flex items-center gap-7 text-sm font-medium" style={{ color: MUTED }}>
          {links.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-[#14161F] transition"
              style={route === href || (href !== "#/" && route.startsWith(href)) ? { color: INK, fontWeight: 700 } : {}}>
              {label}
            </a>
          ))}
        </div>
        <a href="#/contact" className="text-sm font-semibold rounded-full px-5 py-2.5 text-white" style={{ backgroundColor: BLUE }}>
          Let's talk
        </a>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t py-10" style={{ borderColor: BORDER }}>
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs" style={{ color: MUTED }}>© {new Date().getFullYear()} Muhammad Danial Muzaffar — built to run 24/7.</p>
        <a href="mailto:team.danialmuzaffar@gmail.com" className="flex items-center gap-2 text-sm font-medium" style={{ color: INK }}>
          <Mail size={16} /> team.danialmuzaffar@gmail.com
        </a>
      </div>
    </footer>
  );
}

function Page({ children }) {
  return <div className="fade-in">{children}</div>;
}

function H1({ children, className = "" }) {
  return <h1 className={`font-extrabold leading-[1.05] ${className}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: INK }}>{children}</h1>;
}
function H2({ children, className = "", light }) {
  return <h2 className={`font-extrabold leading-tight ${className}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: light ? "#fff" : INK }}>{children}</h2>;
}

function ServiceCard({ s }) {
  return (
    <div className="rounded-2xl border p-7 text-center" style={{ borderColor: BORDER, backgroundColor: "#fff" }}>
      <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-5" style={{ backgroundColor: SOFT }}>
        <s.icon size={26} color={BLUE} strokeWidth={1.7} />
      </div>
      <h3 className="font-bold text-lg mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: INK }}>{s.title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{s.desc}</p>
    </div>
  );
}

const PANEL_STYLES = {
  dark: { bg: INK, text: "#fff", sub: "#B9BBCB", btnBg: "#fff", btnText: INK },
  blue: { bg: BLUE, text: "#fff", sub: "#DCE0FF", btnBg: "#fff", btnText: BLUE },
  light: { bg: SOFT, text: INK, sub: MUTED, btnBg: INK, btnText: "#fff" },
};

function ProjectPanel({ p }) {
  const s = PANEL_STYLES[p.panel] || PANEL_STYLES.light;
  return (
    <div className="rounded-3xl p-10 sm:p-14" style={{ backgroundColor: s.bg }}>
      <p className="font-mono text-xs tracking-[0.2em] uppercase mb-4" style={{ color: s.sub }}>{p.tag}</p>
      <H2 className="text-3xl sm:text-4xl mb-4" light={p.panel !== "light"}>{p.title}</H2>
      <p className="text-lg leading-relaxed max-w-xl mb-8" style={{ color: s.sub }}>{p.summary}</p>
      <a href={`#/projects/${p.id}`} className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-sm" style={{ backgroundColor: s.btnBg, color: s.btnText }}>
        <ChevronRight size={16} /> VIEW CASE STUDY
      </a>
    </div>
  );
}

function IconBtn({ onClick, children, title }) {
  return (
    <button
      type="button"
      title={title}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick(); }}
      className="w-8 h-8 rounded-full bg-white/95 border flex items-center justify-center shadow-sm"
      style={{ borderColor: BORDER, color: INK }}
    >
      {children}
    </button>
  );
}

function ProjectCard({ p, editMode, onEdit, onDelete }) {
  const s = PANEL_STYLES[p.panel] || PANEL_STYLES.light;
  return (
    <div className="relative rounded-2xl overflow-hidden border" style={{ borderColor: BORDER }}>
      {editMode && (
        <div className="absolute top-3 right-3 z-10 flex gap-2">
          <IconBtn title="Edit project" onClick={() => onEdit(p)}><Pencil size={14} /></IconBtn>
          <IconBtn title="Delete project" onClick={() => onDelete(p.id)}><Trash2 size={14} color="#DC2626" /></IconBtn>
        </div>
      )}
      <a href={`#/projects/${p.id}`} className="block">
        <div className="p-6" style={{ backgroundColor: s.bg }}>
          <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: s.sub }}>{p.tag}</p>
          <h3 className="font-bold text-lg pr-16" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: s.text }}>{p.title}</h3>
        </div>
        <div className="p-6 bg-white">
          <p className="text-sm leading-relaxed mb-4" style={{ color: MUTED }}>{p.summary}</p>
          <span className="text-sm font-semibold flex items-center gap-1.5" style={{ color: BLUE }}>View case study <ArrowRight size={14} /></span>
        </div>
      </a>
    </div>
  );
}

function HomePage({ projects }) {
  return (
    <Page>
      <header className="relative h-[92vh] sm:h-[78vh] min-h-[560px] overflow-hidden">
        <PhotoOrMonogram className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "70% 8%" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(20,22,31,0.55) 0%, rgba(20,22,31,0.7) 40%, rgba(20,22,31,0.96) 100%)" }} />
        <div className="relative h-full max-w-6xl mx-auto px-6 flex flex-col justify-end pb-14">
          <p className="font-mono text-xs tracking-[0.2em] uppercase mb-4" style={{ color: "#B9C0FF" }}>E-commerce &amp; AI Automation Specialist</p>
          <H2 light className="text-3xl sm:text-6xl mb-5 max-w-3xl">
            I replace manual e-commerce work with systems that run day and night.
          </H2>
          <p className="text-lg max-w-xl mb-8" style={{ color: "#DADCE8" }}>
            Muhammad Danial Muzaffar — 3 years scaling brands on Amazon &amp; eBay, now building AI agents and automation pipelines.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#/contact" className="rounded-full px-7 py-3.5 font-semibold text-white flex items-center gap-2" style={{ backgroundColor: BLUE }}>
              Start automating <ArrowRight size={18} />
            </a>
            <a href="#/projects" className="rounded-full px-7 py-3.5 font-semibold text-white border border-white/40">
              See the work
            </a>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-14 border-b" style={{ borderColor: BORDER }}>
        <p className="text-center text-xs font-mono tracking-[0.2em] uppercase mb-8" style={{ color: MUTED }}>Built with</p>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
          {TOOLS.map((t) => (
            <span key={t} className="text-xl font-extrabold opacity-40" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: INK }}>{t}</span>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[auto_1fr] gap-10 items-center">
        <div className="w-40 h-40 rounded-full overflow-hidden border shrink-0 mx-auto md:mx-0" style={{ borderColor: BORDER }}>
          <PhotoOrMonogram className="w-full h-full object-cover" style={{ objectPosition: "50% 15%" }} />
        </div>
        <div>
          <H2 className="text-2xl sm:text-3xl mb-4">Muhammad Danial Muzaffar</H2>
          <p className="text-lg leading-relaxed" style={{ color: MUTED }}>
            Started in Amazon FBA and eBay, managing accounts and sourcing products for sellers across countries. As the market shifted, manual work stopped being the answer — so for the past 2+ years he's been building AI agents and automation systems that help e-commerce brands scale faster, cut costs, and decide better.
          </p>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: SOFT }}>
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>What I do</SectionLabel>
          <H2 className="text-3xl mb-10">Four ways I take work off your plate</H2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => <ServiceCard key={i} s={s} />)}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div><SectionLabel>Selected work</SectionLabel><H2 className="text-3xl">Systems I've built</H2></div>
          <a href="#/projects" className="text-sm font-semibold flex items-center gap-1.5" style={{ color: BLUE }}>All projects <ArrowRight size={14} /></a>
        </div>
        <div className="space-y-6">
          {projects.slice(0, 3).map((p) => <ProjectPanel key={p.id} p={p} />)}
        </div>
      </section>

      <section className="py-24" style={{ backgroundColor: INK }}>
        <div className="max-w-2xl mx-auto px-6 text-center">
          <SectionLabel dark>Get in touch</SectionLabel>
          <H2 light className="text-3xl sm:text-4xl mb-6">Ready to stop doing, and start automating?</H2>
          <p className="mb-8" style={{ color: "#B9BBCB" }}>Tell me where the manual work is piling up — I'll show you what it looks like running on autopilot.</p>
          <a href="mailto:team.danialmuzaffar@gmail.com" className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold" style={{ backgroundColor: BLUE, color: "#fff" }}>
            <Mail size={18} /> team.danialmuzaffar@gmail.com
          </a>
        </div>
      </section>
    </Page>
  );
}

function AboutPage() {
  return (
    <Page>
      <header className="max-w-4xl mx-auto px-6 pt-16 pb-10">
        <SectionLabel>About</SectionLabel>
        <H1 className="text-4xl">From sourcing products to building the systems that run them.</H1>
      </header>
      <section className="max-w-4xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border p-7" style={{ borderColor: BORDER }}>
          <div className="flex items-center gap-2 mb-3"><Compass size={18} color={BLUE} /><p className="font-mono text-xs" style={{ color: MUTED }}>PHASE ONE</p></div>
          <h3 className="font-bold text-xl mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>E-commerce Operations</h3>
          <p className="leading-relaxed" style={{ color: MUTED }}>Started in Amazon FBA — Private Label, Wholesale, and Online Arbitrage — plus eBay. Worked with clients across countries: managing accounts, sourcing products, and optimizing operations to drive growth.</p>
        </div>
        <div className="rounded-2xl p-7" style={{ backgroundColor: BLUE }}>
          <div className="flex items-center gap-2 mb-3"><Target size={18} color="#fff" /><p className="font-mono text-xs text-white/80">PHASE TWO — NOW</p></div>
          <h3 className="font-bold text-xl mb-3 text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>AI &amp; Automation</h3>
          <p className="leading-relaxed text-white/90">Realized manual work wasn't the future and pivoted. For 2+ years, building and deploying intelligent automation systems for e-commerce businesses — helping brands scale faster, cut costs, and decide better.</p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="rounded-2xl p-9 flex items-start gap-4" style={{ backgroundColor: INK }}>
          <Trophy size={22} color={BLUE} className="shrink-0 mt-1" />
          <p className="leading-relaxed text-xl text-white font-medium" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            "My goal is simple: take the manual work off your plate and replace it with smart systems that work 24/7."
          </p>
        </div>
      </section>
    </Page>
  );
}

function ServicesPage() {
  return (
    <Page>
      <header className="max-w-5xl mx-auto px-6 pt-16 pb-10">
        <SectionLabel>Services</SectionLabel>
        <H1 className="text-4xl">Where I plug in.</H1>
      </header>
      <section className="max-w-5xl mx-auto px-6 pb-20 space-y-5">
        {SERVICES.map((s, i) => (
          <div key={i} className="rounded-2xl border p-8 grid sm:grid-cols-[auto_1fr] gap-6 items-start" style={{ borderColor: BORDER }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: SOFT }}>
              <s.icon size={22} color={BLUE} strokeWidth={1.7} />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: INK }}>{s.title}</h3>
              <p className="leading-relaxed" style={{ color: MUTED }}>{s.detail}</p>
            </div>
          </div>
        ))}
      </section>
    </Page>
  );
}

function ProjectsPage({ projects, editMode, onAddClick, onEdit, onDelete }) {
  return (
    <Page>
      <header className="max-w-6xl mx-auto px-6 pt-16 pb-10 flex items-end justify-between flex-wrap gap-4">
        <div><SectionLabel>Projects</SectionLabel><H1 className="text-4xl">Systems I've built.</H1></div>
        {editMode && (
          <button onClick={onAddClick} className="rounded-full px-5 py-2.5 font-semibold text-sm text-white flex items-center gap-2" style={{ backgroundColor: BLUE }}>
            <Plus size={16} /> Add project
          </button>
        )}
      </header>
      <section className="max-w-6xl mx-auto px-6 pb-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p) => <ProjectCard key={p.id} p={p} editMode={editMode} onEdit={onEdit} onDelete={onDelete} />)}
      </section>
    </Page>
  );
}

function ProjectDetailPage({ project, editMode, onEdit, onDelete }) {
  if (!project) {
    return (
      <Page>
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <p style={{ color: MUTED }} className="mb-6">This project doesn't exist (or was removed).</p>
          <a href="#/projects" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: BLUE }}><ArrowLeft size={14} /> Back to projects</a>
        </div>
      </Page>
    );
  }
  const p = project;
  const s = PANEL_STYLES[p.panel] || PANEL_STYLES.light;
  return (
    <Page>
      <div className="rounded-b-3xl px-6 pt-12 pb-16" style={{ backgroundColor: s.bg }}>
        <div className="max-w-3xl mx-auto">
          <a href="#/projects" className="inline-flex items-center gap-2 text-sm mb-8" style={{ color: s.sub }}><ArrowLeft size={14} /> All projects</a>
          <p className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: s.sub }}>{p.tag}</p>
          <H2 className="text-4xl mb-3" light={p.panel !== "light"}>{p.title}</H2>
          {p.client && <p className="text-sm" style={{ color: s.sub }}>Client: {p.client}</p>}
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-6 py-14 space-y-8">
        {p.problem && <div><h3 className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: BLUE }}>The problem</h3><p className="text-lg leading-relaxed" style={{ color: INK }}>{p.problem}</p></div>}
        {p.approach && <div><h3 className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: BLUE }}>What I built</h3><p className="text-lg leading-relaxed" style={{ color: INK }}>{p.approach}</p></div>}
        {p.result && <div><h3 className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: BLUE }}>The result</h3><p className="text-lg leading-relaxed" style={{ color: INK }}>{p.result}</p></div>}
        {!p.problem && !p.approach && !p.result && <p className="text-lg leading-relaxed" style={{ color: INK }}>{p.summary}</p>}
        {p.tools && p.tools.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {p.tools.map((t, i) => <span key={i} className="text-xs rounded-full px-3 py-1.5 border" style={{ borderColor: BORDER, color: MUTED }}>{t}</span>)}
          </div>
        )}
        {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-4 font-semibold" style={{ color: BLUE }}>Visit project <ExternalLink size={14} /></a>}
        {editMode && (
          <div className="flex gap-4 pt-6 border-t" style={{ borderColor: BORDER }}>
            <button onClick={() => onEdit(p)} className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: BLUE }}><Pencil size={14} /> Edit project</button>
            <button onClick={() => onDelete(p.id)} className="flex items-center gap-1.5 text-sm font-semibold text-red-600"><Trash2 size={14} /> Delete project</button>
          </div>
        )}
      </div>
    </Page>
  );
}

function ContactPage() {
  return (
    <Page>
      <section className="max-w-2xl mx-auto px-6 py-24 text-center">
        <SectionLabel>Get in touch</SectionLabel>
        <H1 className="text-4xl mb-6">Ready to stop doing, and start automating?</H1>
        <p className="mb-8 leading-relaxed" style={{ color: MUTED }}>Tell me where the manual work is piling up — I'll show you what it looks like running on autopilot.</p>
        <a href="mailto:team.danialmuzaffar@gmail.com" className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white" style={{ backgroundColor: BLUE }}>
          <Mail size={18} /> team.danialmuzaffar@gmail.com
        </a>
      </section>
    </Page>
  );
}

function ProjectForm({ initial, onSave, onClose }) {
  const isEdit = !!initial;
  const [form, setForm] = useState(() => initial ? {
    title: initial.title || "", tag: initial.tag || "", client: initial.client || "",
    problem: initial.problem || "", approach: initial.approach || "", result: initial.result || "",
    tools: (initial.tools || []).join(", "), link: initial.link || "", panel: initial.panel || "light",
  } : { title: "", tag: "", client: "", problem: "", approach: "", result: "", tools: "", link: "", panel: "light" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const field = (label, key, placeholder, area) => (
    <div>
      <label className="text-xs font-medium" style={{ color: MUTED }}>{label}</label>
      {area ? (
        <textarea value={form[key]} onChange={set(key)} rows={3} placeholder={placeholder}
          className="mt-1 w-full rounded-lg border px-3 py-2.5 text-base outline-none focus:border-[#4A55E1]" style={{ borderColor: BORDER }} />
      ) : (
        <input value={form[key]} onChange={set(key)} placeholder={placeholder}
          className="mt-1 w-full rounded-lg border px-3 py-2.5 text-base outline-none focus:border-[#4A55E1]" style={{ borderColor: BORDER }} />
      )}
    </div>
  );
  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-black/50 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto">
      <div className="w-full max-w-lg rounded-2xl bg-white flex flex-col my-4 sm:my-8 max-h-[92vh]">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b shrink-0" style={{ borderColor: BORDER }}>
          <h3 className="text-lg font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{isEdit ? "Edit project" : "Add a project"}</h3>
          <button onClick={onClose} style={{ color: MUTED }} aria-label="Close"><X size={20} /></button>
        </div>
        <div className="px-6 py-5 space-y-4 overflow-y-auto">
          {field("Project title", "title", "e.g. Amazon Repricer Agent")}
          {field("Category tag", "tag", "e.g. Automation, AI Agent, ML")}
          {field("Client (optional)", "client", "e.g. DTC apparel brand")}
          {field("The problem", "problem", "What was manual or broken?", true)}
          {field("What you built", "approach", "How did you solve it?", true)}
          {field("The result", "result", "What changed for the client?", true)}
          {field("Tools used (comma separated)", "tools", "n8n, OpenAI, Shopify API")}
          {field("Link (optional)", "link", "https://...")}
          <div>
            <label className="text-xs font-medium" style={{ color: MUTED }}>Panel style</label>
            <select value={form.panel} onChange={set("panel")} className="mt-1 w-full rounded-lg border px-3 py-2.5 text-base" style={{ borderColor: BORDER }}>
              <option value="light">Light</option><option value="blue">Blue</option><option value="dark">Dark</option>
            </select>
          </div>
        </div>
        <div className="px-6 pb-6 pt-2 shrink-0">
          <button
            disabled={!form.title || !form.problem}
            onClick={() => onSave({ ...form, tools: form.tools.split(",").map((t) => t.trim()).filter(Boolean) }, initial ? initial.id : null)}
            className="w-full rounded-lg text-white font-semibold py-3 flex items-center justify-center gap-2 disabled:opacity-40" style={{ backgroundColor: BLUE }}>
            {isEdit ? "Save changes" : "Publish project"} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ConfirmDelete({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6">
        <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Delete this project?</h3>
        <p className="text-sm mb-6" style={{ color: MUTED }}>This can't be undone.</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 rounded-lg py-2.5 font-semibold border" style={{ borderColor: BORDER, color: INK }}>Cancel</button>
          <button onClick={onConfirm} className="flex-1 rounded-lg py-2.5 font-semibold text-white bg-red-600">Delete</button>
        </div>
      </div>
    </div>
  );
}

function GateModal({ onClose, onUnlock }) {
  const [code, setCode] = useState("");
  const [err, setErr] = useState(false);
  const attempt = () => (code === ADMIN_CODE ? onUnlock() : setErr(true));
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Owner sign-in</h3>
          <button onClick={onClose} style={{ color: MUTED }} aria-label="Close"><X size={20} /></button>
        </div>
        <input type="password" value={code} onChange={(e) => { setCode(e.target.value); setErr(false); }}
          placeholder="Passcode" onKeyDown={(e) => e.key === "Enter" && attempt()}
          className="w-full rounded-lg border px-3 py-2.5 text-base outline-none focus:border-[#4A55E1]" style={{ borderColor: BORDER }} />
        {err && <p className="text-red-500 text-xs mt-2">That's not it — try again.</p>}
        <button onClick={attempt} className="w-full mt-4 rounded-lg py-2.5 font-semibold text-white" style={{ backgroundColor: BLUE }}>Unlock</button>
      </div>
    </div>
  );
}

function useHashRoute() {
  const [route, setRoute] = useState(window.location.hash || "#/");
  useEffect(() => {
    const f = () => { setRoute(window.location.hash || "#/"); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return route;
}

export default function Portfolio() {
  const route = useHashRoute();
  const [projects, setProjects] = useState(SEED_PROJECTS);
  const [editMode, setEditMode] = useState(false);
  const [showGate, setShowGate] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("projects_v3", true);
        if (res && res.value) setProjects(JSON.parse(res.value));
      } catch (e) { /* seed data stays */ }
    })();
  }, []);

  const persist = async (next) => {
    setProjects(next);
    try { await window.storage.set("projects_v3", JSON.stringify(next), true); } catch (e) { console.error(e); }
  };

  const openAdd = () => { setEditingProject(null); setShowForm(true); };
  const openEdit = (p) => { setEditingProject(p); setShowForm(true); };

  const saveProject = (form, existingId) => {
    if (existingId) {
      persist(projects.map((p) => (p.id === existingId ? { ...p, ...form, summary: form.problem } : p)));
      setShowForm(false);
      setEditingProject(null);
      window.location.hash = `#/projects/${existingId}`;
    } else {
      const id = `p-${Date.now()}`;
      persist([{ id, ...form, summary: form.problem }, ...projects]);
      setShowForm(false);
      window.location.hash = `#/projects/${id}`;
    }
  };

  const requestDelete = (id) => setDeleteTarget(id);
  const confirmDelete = () => {
    persist(projects.filter((p) => p.id !== deleteTarget));
    setDeleteTarget(null);
    if (route.startsWith("#/projects/")) window.location.hash = "#/projects";
  };

  let body;
  if (route === "#/" || route === "") body = <HomePage projects={projects} />;
  else if (route === "#/about") body = <AboutPage />;
  else if (route === "#/services") body = <ServicesPage />;
  else if (route === "#/projects") body = <ProjectsPage projects={projects} editMode={editMode} onAddClick={openAdd} onEdit={openEdit} onDelete={requestDelete} />;
  else if (route.startsWith("#/projects/")) {
    const id = route.replace("#/projects/", "");
    body = <ProjectDetailPage project={projects.find((p) => p.id === id)} editMode={editMode} onEdit={openEdit} onDelete={requestDelete} />;
  } else if (route === "#/contact") body = <ContactPage />;
  else body = <HomePage projects={projects} />;

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .fade-in { animation: fadeIn 0.4s ease both; }
        @keyframes fadeIn { from { opacity:0; } to {opacity:1;} }
      `}</style>
      <Nav route={route} />
      {body}
      <Footer />
      {!editMode && (
        <button onClick={() => setShowGate(true)} className="fixed bottom-5 right-5 z-30 text-[10px] flex items-center gap-1 bg-white border rounded-full px-3 py-1.5 shadow-sm" style={{ borderColor: BORDER, color: MUTED }}>
          <Lock size={11} /> owner
        </button>
      )}
      {editMode && (
        <div className="fixed bottom-5 right-5 z-30 text-[10px] flex items-center gap-1 bg-[#14161F] text-white rounded-full px-3 py-1.5 shadow-sm">
          owner mode on
        </div>
      )}
      {showGate && <GateModal onClose={() => setShowGate(false)} onUnlock={() => { setEditMode(true); setShowGate(false); }} />}
      {showForm && <ProjectForm initial={editingProject} onSave={saveProject} onClose={() => { setShowForm(false); setEditingProject(null); }} />}
      {deleteTarget && <ConfirmDelete onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)} />}
    </div>
  );
}