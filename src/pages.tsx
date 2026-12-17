import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Page, PageHero, Reveal, PAGES, Arrow, ArrowRight, LinkedIn, useInView } from "./components/Layout"
import GlowPortrait from "./components/GlowPortrait"
import CareerRing from "./components/CareerRing"
import Casebook from "./components/Casebook"
import VentureBridge from "./components/VentureBridge"
import SkillsMatrix from "./components/SkillsMatrix"
import OpsTerminal from "./components/OpsTerminal"
import OpenBible from "./components/OpenBible"
import OutreachField from "./components/OutreachField"
import LayerStack from "./components/LayerStack"
import Icon, { type IconName } from "./components/Icon"
import { SITE, url } from "./site"

const Sparkle = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
)
const Check = () => (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

/* ================= HOME ================= */
const TICKER = ["IT Operations", "Incident Command", "Disaster Recovery", "AI Agents", "SOC 2 · SOX", "Microsoft Azure", "Workflow Automation", "SQL Server", "Program Management", "Venture Building"]
const STATS = [
    { n: 13, suffix: "", t: "Years in technology, from SQL Server engineering to global operations leadership" },
    { n: 153, suffix: "", t: "Countries in the network my team supports, 24 hours a day" },
    { n: 100, suffix: "+", t: "Offshore team members delivering through the managers I lead" },
    { n: 6, suffix: "", t: "Ventures and products I’m building across the United States and Ghana" },
]

function CountUp({ to, suffix }: { to: number; suffix: string }) {
    const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.5 })
    const [v, setV] = React.useState(to)
    React.useEffect(() => {
        if (!inView) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        let raf = 0
        const t0 = performance.now()
        const tick = (t: number) => {
            const p = Math.max(0, Math.min(1, (t - t0) / 1400)) // the first frame can be stamped before t0
            setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
            if (p < 1) raf = requestAnimationFrame(tick)
        }
        setV(0)
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [inView])
    return (
        <span ref={ref}>
            {v}
            {suffix}
        </span>
    )
}

export function Home() {
    const items = [...TICKER, ...TICKER]
    return (
        <Page>
            <section className="hero home-hero">
                <div className="hero-bg" aria-hidden="true">
                    <span className="b1" />
                    <span className="b2" />
                    <div className="sheen" />
                    <div className="veil" />
                </div>
                <div className="wrap">
                    <div>
                        <Reveal>
                            <span className="pill">
                                <i /> IT Operations · Incident Management · AI · PMP
                            </span>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <h1 className="h-display">
                                Operations leader.
                                <br />
                                Incident commander.
                                <br />
                                AI Manager.
                            </h1>
                        </Reveal>
                        <Reveal delay={0.16}>
                            <p className="body lede">
                                For 13 years I’ve kept business-critical technology running: leading global, 24/7 operations for a 153-country network, taking command when major incidents hit, and owning disaster recovery and audit readiness. I also turn messy business problems into practical AI products and automated workflows, as Founder and CEO of Ramah Solutions.
                            </p>
                        </Reveal>
                        <Reveal delay={0.24} className="ctas">
                            <a className="btn btn-light" href="#contact">
                                Get in touch <Arrow />
                            </a>
                            <a className="btn btn-ghost" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                                <LinkedIn /> LinkedIn
                            </a>
                        </Reveal>
                    </div>
                    <Reveal delay={0.3} className="portrait-box">
                        <GlowPortrait />
                    </Reveal>
                </div>
            </section>
            <div className="ticker" aria-label={"Focus areas: " + TICKER.join(", ")}>
                <div className="ticker-track" aria-hidden="true">
                    {items.map((t, i) => (
                        <span className="ticker-item" key={i}>
                            {i % 2 ? <em>{t}</em> : t}
                            <Sparkle />
                        </span>
                    ))}
                </div>
            </div>
            <section className="stats" aria-label="At a glance">
                <div className="wrap stats-grid">
                    {STATS.map((s, i) => (
                        <Reveal key={i} delay={i * 0.06} className="stat">
                            <div className="stat-n">
                                <CountUp to={s.n} suffix={s.suffix} />
                            </div>
                            <p>{s.t}</p>
                        </Reveal>
                    ))}
                </div>
            </section>
            <section className="explore">
                <div className="wrap">
                    <Reveal>
                        <p className="eyebrow">Explore</p>
                        <h2 className="h2">Seven ways to get to know me.</h2>
                    </Reveal>
                    <nav className="index" aria-label="Site sections">
                        {PAGES.map((p, i) => (
                            <Reveal key={p.path} delay={i * 0.05}>
                                <a href={url(p.path)}>
                                    <span className="n">{p.n}</span>
                                    <span className="t">{p.label}</span>
                                    <span className="b">{p.blurb}</span>
                                    <span className="go">
                                        <Arrow />
                                    </span>
                                </a>
                            </Reveal>
                        ))}
                    </nav>
                </div>
            </section>
        </Page>
    )
}

/* ================= ABOUT ================= */
const LOOK_AT: { icon: IconName; t: string }[] = [
    { icon: "customer", t: "The customer" },
    { icon: "workflow", t: "The workflow" },
    { icon: "people", t: "The people responsible" },
    { icon: "money", t: "The money" },
    { icon: "risk", t: "The risks" },
    { icon: "time", t: "Where time is lost" },
]
const PRINCIPLES = [
    { t: "Start with the real problem.", d: "Find where the work breaks down before choosing a tool." },
    { t: "Prototype before overbuilding.", d: "Validate the idea and get a working version up, then decide what deserves a full build." },
    { t: "Keep humans accountable.", d: "Agents watch, correlate and draft. People decide." },
    { t: "Build for trust.", d: "Recovery plans get tested, and every control has its evidence." },
    { t: "Give every venture its own focus.", d: "Each one gets its own customer and its own measures of success." },
]
export function About() {
    return (
        <Page current="/about/">
            <PageHero
                n="01"
                label="About"
                title="The operator behind the systems."
                lede="Thirteen years of keeping critical technology running, and the way of working that got me here."
                photo={{ src: url("/ben-about.webp"), alt: "Benjamin Antwi in a navy suit and glasses", w: 1200, h: 1087 }}
            />

            <section className="section sand">
                <div className="wrap">
                    <div className="ab-intro">
                        <Reveal>
                            <h2 className="h2">I see the whole operation, then redesign how the work gets done.</h2>
                            <p className="body">Whether I’m restoring a critical system in the middle of the night or designing a new product, I start the same way, by looking at all of it.</p>
                            <p className="body">Then I use the right mix of process, automation and AI to make the work simpler, faster and more trustworthy.</p>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <ul className="ab-look" aria-label="What I look at first">
                                {LOOK_AT.map((l) => (
                                    <li key={l.t}>
                                        <Icon name={l.icon} />
                                        <span>{l.t}</span>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    </div>
                    <Reveal>
                        <dl className="ab-facts">
                            <div>
                                <dt>Now</dt>
                                <dd>Founder and CEO of Ramah Solutions</dd>
                                <dd>Senior IT Operations Manager (Global), consulting with Benchmark IT Services</dd>
                            </div>
                            <div>
                                <dt>Certified</dt>
                                <dd>Project Management Professional (PMP)</dd>
                                <dd>Professional Scrum Master I</dd>
                            </div>
                            <div>
                                <dt>Studied</dt>
                                <dd>Cloud computing, UT&nbsp;Austin McCombs</dd>
                                <dd>M.S. Technology Management, University of Bridgeport</dd>
                                <dd>B.B.A., Haaga-Helia, Helsinki</dd>
                            </div>
                            <div>
                                <dt>Along the way</dt>
                                <dd>Ghana, Finland and the United States</dd>
                            </div>
                        </dl>
                    </Reveal>
                </div>
            </section>

            <section className="section dark">
                <div className="wrap">
                    <Reveal className="sec-head">
                        <h2 className="h2 ab-stack-title">I know what’s happening beneath the dashboards.</h2>
                        <p className="body">I started at the database and worked my way up. Choose a layer to see what I do there.</p>
                    </Reveal>
                    <LayerStack />
                </div>
            </section>

            <section className="section ivory">
                <div className="wrap ab-how">
                    <Reveal className="ab-how-head">
                        <h2 className="h2">How I work</h2>
                        <p className="body">Five rules, whether the job is a system outage or a new company.</p>
                    </Reveal>
                    <ul>
                        {PRINCIPLES.map((p) => (
                            <Reveal as="li" key={p.t}>
                                <h3>{p.t}</h3>
                                <p className="body">{p.d}</p>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="section sand">
                <div className="wrap">
                    <Reveal>
                        <h2 className="h2">Beyond operations</h2>
                    </Reveal>
                    <div className="ab-beyond">
                        <Reveal className="ab-panel-wrap">
                            <a className="ab-panel ink" href={url("/ventures/")}>
                                <svg className="ab-arc" viewBox="0 0 560 178" fill="none" aria-hidden="true">
                                    <path d="M8 140C130 -20 430 -20 552 140" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 8" strokeLinecap="round" />
                                    <circle cx="8" cy="140" r="6" fill="currentColor" />
                                    <circle cx="552" cy="140" r="6" fill="currentColor" />
                                    <text x="2" y="172">United States</text>
                                    <text x="558" y="172" textAnchor="end">
                                        Ghana
                                    </text>
                                </svg>
                                <h3>I build companies.</h3>
                                <p>I lead Ramah Solutions and a portfolio of ventures across the United States and Ghana, spanning business services, contractor intelligence, property operations, education, community safety and local marketplaces.</p>
                                <span className="go">
                                    See the ventures <Arrow />
                                </span>
                            </a>
                        </Reveal>
                        <Reveal className="ab-panel-wrap" delay={0.08}>
                            <a className="ab-panel paper" href={url("/ministry/")}>
                                <svg className="ab-book" viewBox="0 0 200 130" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M100 26C80 12 48 8 14 12v96c34-4 66 0 86 14 20-14 52-18 86-14V12c-34-4-66 0-86 14zM100 26v96" />
                                    <path d="M32 36c16-1 34 1 50 8M32 56c16-1 34 1 50 8M32 76c16-1 34 1 50 8M168 36c-16-1-34 1-50 8M168 56c-16-1-34 1-50 8M168 76c-16-1-34 1-50 8" opacity=".6" />
                                </svg>
                                <h3>I serve in ministry.</h3>
                                <p>I’m an ordained minister. In 2009 I helped found the Calvary Intercessors Outreach Network, which has planted more than 50 churches in rural Ghana.</p>
                                <span className="go">
                                    See my ministry <Arrow />
                                </span>
                            </a>
                        </Reveal>
                    </div>
                </div>
            </section>
        </Page>
    )
}

/* ================= EXPERTISE ================= */
const XP = [
    {
        id: "operations",
        tag: "Running global, 24/7 service delivery",
        t: "IT operations leadership",
        lead: "I lead global, 24/7 application and infrastructure operations: service delivery, SLA and KPI reporting, change and release readiness, and the teams that make it all work.",
        proof: ["24/7 operations for a 153-country network", "100+ offshore team members delivering through the managers I lead", "SLA and KPI reporting to business and IT leadership"],
        link: { href: "/experience/", label: "See the roles behind it" },
    },
    {
        id: "incidents",
        tag: "Taking command when systems fail",
        t: "Major incident and problem management",
        lead: "When critical systems fail, I run the war room, coordinate engineers, vendors and executives, and drive root cause analysis so the same failure doesn’t happen twice.",
        proof: ["Escalation lead for business-critical outages", "War room, root cause analysis and executive updates until service is restored", "Vendor escalation and problem management to stop repeats"],
        link: { href: "/ai-lab/", label: "See an incident workflow" },
    },
    {
        id: "resilience",
        tag: "Recovery that works, controls that hold",
        t: "Disaster recovery and audit readiness",
        lead: "I design and test recovery strategies that actually work, and keep applications audit-ready under SOC 2, IPCR and SOX, with every control evidenced.",
        proof: ["Rebuilt a failing, person-dependent DR process, proven by a successful DR test", "Six recovery environments retired", "Owns SOC 2 and IPCR audit readiness; SOX-governed production experience"],
        link: { href: "/impact/", label: "Read the case files" },
    },
    {
        id: "ai",
        tag: "Practical AI, with people in charge",
        t: "AI products and automation",
        lead: "I build focused AI prototypes and automated workflows that cut repetitive work and help teams respond faster, while keeping people in control of key decisions.",
        proof: ["Led the team project that brought AI agents into daily IT operations", "Builds the agents hands-on, with humans approving key actions", "Founder of Ramah AI RISE, AI training for professionals who don’t code"],
        link: { href: "/ai-lab/", label: "Visit the AI Lab" },
    },
    {
        id: "delivery",
        tag: "Complex work, kept on track",
        t: "Project and program management",
        lead: "As a PMP, I coordinate people, vendors, timelines and moving parts so complex work stays organized and accountable.",
        proof: ["Project Management Professional (PMP), 2025", "Professional Scrum Master I (PSM I), 2018", "Delivered the STGWifi rollout from requirements through user acceptance testing"],
        link: { href: "/experience/", label: "See certifications" },
    },
    {
        id: "ventures",
        tag: "From early idea to launch",
        t: "Venture building",
        lead: "I take new products and services from early idea through validation, positioning, prototype and launch planning.",
        proof: ["Founder and CEO of Ramah Solutions", "Six ventures and products across the United States and Ghana", "From bid intelligence for Texas contractors to exam prep for students in Ghana"],
        link: { href: "/ventures/", label: "Explore the ventures" },
    },
]
export function Expertise() {
    const [open, setOpen] = React.useState<number | null>(null)
    const track = React.useRef<HTMLDivElement>(null)
    const panel = React.useRef<HTMLDivElement>(null)
    const choose = (i: number) => {
        setOpen(i)
        setTimeout(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 250)
    }
    const x = open === null ? null : XP[open]
    return (
        <Page current="/expertise/">
            <PageHero n="02" label="Expertise" title="What I bring to every engagement." lede="Six disciplines, one goal: technology that people and businesses can rely on." />
            <section className="section ivory">
                <div className="wrap">
                    <Reveal className="sec-head">
                        <div>
                            <p className="eyebrow">Six disciplines</p>
                            <h2 className="h2">Choose a discipline to open it.</h2>
                        </div>
                    </Reveal>
                    <div className="car" ref={track} role="list">
                        {XP.map((d, i) => (
                            <button key={d.id} role="listitem" className={"car-card" + (open === i ? " on" : "")} onClick={() => choose(i)} aria-expanded={open === i} aria-controls="xp-panel">
                                <span className="car-n">{String(i + 1).padStart(2, "0")}</span>
                                <span className="car-title">{d.t}</span>
                                <span className="car-tag">{d.tag}</span>
                                <span className="car-open">
                                    {open === i ? "Opened" : "Open"} <Arrow />
                                </span>
                            </button>
                        ))}
                    </div>
                    <div ref={panel} id="xp-panel" className="xp-panel-wrap" aria-live="polite">
                        <AnimatePresence mode="wait">
                            {x ? (
                                <motion.div key={x.id} className="xp-panel" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                                    <div className="xp-panel-main">
                                        <span className="xp-panel-n">{String((open as number) + 1).padStart(2, "0")} / 06</span>
                                        <h3>{x.t}</h3>
                                        <p>{x.lead}</p>
                                        <a className="ex-link" href={url(x.link.href)}>
                                            {x.link.label} <Arrow />
                                        </a>
                                    </div>
                                    <div className="xp-panel-proof">
                                        <span className="ex-proof-label">In practice</span>
                                        <ul>
                                            {x.proof.map((p) => (
                                                <li key={p}>{p}</li>
                                            ))}
                                        </ul>
                                        <div className="xp-panel-nav">
                                            <button onClick={() => choose(((open as number) + 5) % 6)}>← Previous</button>
                                            <button onClick={() => choose(((open as number) + 1) % 6)}>Next →</button>
                                            <button className="close" onClick={() => setOpen(null)} aria-label="Close">Close ✕</button>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.p key="hint" className="xp-hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                    Tap any card above to see what it looks like in practice.
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </section>
        </Page>
    )
}

/* ================= AI LAB ================= */
export function AILab() {
    return (
        <Page current="/ai-lab/">
            <PageHero n="03" label="AI Lab" title="Where operations meet AI." lede="How I put AI agents to work on real operational problems, with people still in charge." />
            <section className="section dark lab">
                <div className="wrap lab-grid">
                    <Reveal>
                        <p className="eyebrow">AI in practice</p>
                        <h2 className="h2">Agents watch. People decide.</h2>
                        <p className="body">I bring AI into the work I know best: keeping critical systems up. Agents watch, correlate and draft; people decide. The result is faster response with clear human accountability.</p>
                        <ul className="checks">
                            {["Agent-assisted triage", "Automated runbooks", "Human in the loop", "Audit-ready by design"].map((c) => (
                                <li key={c}>
                                    <Check /> {c}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                    <Reveal delay={0.12}>
                        <OpsTerminal />
                    </Reveal>
                </div>
            </section>
        </Page>
    )
}

/* ================= IMPACT ================= */
export function Impact() {
    return (
        <Page current="/impact/">
            <PageHero n="04" label="Impact" title="Problems solved. Results that stuck." lede="Selected outcomes from global, 24/7 operations." />
            <section className="section dark impact-sec">
                <div className="wrap">
                    <Reveal className="sec-head">
                        <div>
                            <p className="eyebrow">Case files</p>
                            <h2 className="h2">Four results, one page at a time.</h2>
                        </div>
                        <p className="body">Each case shows where things stood, what I changed and what it led to. Turn the page to read the next one.</p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <Casebook />
                    </Reveal>
                </div>
            </section>
        </Page>
    )
}

/* ================= EXPERIENCE ================= */
export function Experience() {
    return (
        <Page current="/experience/">
            <PageHero n="05" label="Experience" title="Thirteen years, one through-line: reliability." lede="From database engineering to global operations leadership and founding Ramah Solutions." />
            <section className="dark ring-sec" style={{ background: "var(--ink-deep)" }} aria-label="Career timeline">
                <div className="wrap ring-box">
                    <CareerRing />
                </div>
            </section>
            <section className="section sand">
                <div className="wrap">
                    <Reveal className="sec-head">
                        <div>
                            <p className="eyebrow">Expertise</p>
                            <h2 className="h2">Skills & certifications.</h2>
                        </div>
                        <p className="body">Four disciplines, fifteen-plus skills, backed by PMP and a graduate education in cloud and technology management.</p>
                    </Reveal>
                    <Reveal delay={0.08}>
                        <SkillsMatrix />
                    </Reveal>
                </div>
            </section>
        </Page>
    )
}

/* ================= VENTURES ================= */
const VENTURES = [
    { tag: "Operating · U.S.", name: "Ramah Solutions", d: "IT and AI services for startups, small and mid-sized businesses and home health agencies, plus the Ramah AI RISE training program for professionals who don’t code.", lead: true },
    { tag: "In development · Texas", name: "TexBrief", d: "Bid intelligence for Texas contractors, so they spend less time hunting for opportunities and more time winning them." },
    { tag: "Property operations", name: "BNI CAMs", d: "Common-area maintenance for professionally managed HOA communities." },
    { tag: "In development · Ghana", name: "GhanaAlert", d: "Emergency alerting for families and communities in Ghana." },
    { tag: "In development · Ghana", name: "Ayekoo", d: "A trusted marketplace for verified artisans in Ghana, from plumbers and electricians to phone repairers." },
    { tag: "In development · Ghana", name: "PassMate", d: "AI exam prep for Ghana’s BECE: practice questions with step-by-step help, built for parents and students." },
]
export function Ventures() {
    return (
        <Page current="/ventures/">
            <PageHero n="06" label="Ventures" title="Founder & CEO, and a builder of focused ventures." lede="Operating businesses and products in development across the United States and Ghana." />
            <section className="section dark">
                <div className="wrap">
                    <Reveal className="sec-head">
                        <div>
                            <p className="eyebrow">Texas to Ghana</p>
                            <h2 className="h2">Two markets. One playbook.</h2>
                        </div>
                        <p className="body">Ramah Solutions is the bridge. Every venture starts the same way on both sides of the Atlantic: find where real work breaks down, then build something simpler, faster and more trustworthy.</p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <VentureBridge />
                    </Reveal>
                </div>
            </section>
            <section className="section" style={{ background: "var(--ink)", color: "var(--ivory)" }}>
                <div className="wrap">
                    <Reveal className="sec-head">
                        <div>
                            <p className="eyebrow light">The portfolio</p>
                            <h2 className="h2">What each venture does.</h2>
                        </div>
                    </Reveal>
                    <div className="v-grid">
                        {VENTURES.map((v, i) => (
                            <Reveal key={v.name} delay={(i % 3) * 0.08} className={"v-card" + (v.lead ? " lead" : "")} as="article">
                                <span className="tag">
                                    <i /> {v.tag}
                                </span>
                                <h3>{v.name}</h3>
                                <p>{v.d}</p>
                                {v.lead && (
                                    <a className="visit" href={SITE.ramah} target="_blank" rel="noopener noreferrer">
                                        Visit ramahsolutions.com <Arrow />
                                    </a>
                                )}
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </Page>
    )
}

/* ================= MINISTRY ================= */
const JOURNEY = [
    { place: "Ghana", years: "2008 – 2012", t: "Youth President & Assistant Youth Pastor", o: "Power Chapel Worldwide" },
    { place: "Finland", years: "Until 2015", t: "Associate Pastor", o: "Vantaa International Christian Fellowship" },
    { place: "Finland", years: "Until 2015", t: "Head Pastor", o: "Myyrmäki branch, Vantaa International Christian Fellowship" },
    { place: "United States", years: "2016 – 2018", t: "Associate Pastor", o: "King’s House, Connecticut" },
    { place: "United States", years: "2019 – 2021", t: "Head Pastor", o: "Power Chapel Worldwide, New York branch, which I started as a virtual church" },
]
const PREACHED = ["Ghana", "Russia", "Ukraine", "Austria", "Germany", "United States"]
const Church = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2v4M10 4h4M5 21V11l7-5 7 5v10M9 21v-5h6v5M3 21h18" />
    </svg>
)
const Health = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" />
    </svg>
)
export function Ministry() {
    return (
        <Page current="/ministry/">
            <PageHero n="07" label="Ministry" title="Faith, service and a life of ministry." lede="Long before my work in technology and business, ministry was a central part of my life, and it remains so today." />

            <section className="section sand">
                <div className="wrap min-intro">
                    <Reveal>
                        <p className="eyebrow">Ordained minister</p>
                        <h2 className="h2">A calling that has crossed continents.</h2>
                        <div className="about-copy" style={{ marginTop: 28 }}>
                            <p className="body">I am an ordained Reverend minister. My ministry began in youth leadership at Power Chapel Worldwide in Ghana, continued through pastoral roles in Finland and the United States, and has always kept a strong connection to Ghana.</p>
                            <p className="body">Alongside pastoring, much of my ministry has been rural outreach and church planting, and preaching and teaching wherever I am invited, in person and online.</p>
                        </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <OpenBible />
                    </Reveal>
                </div>
            </section>

            <section className="section ivory">
                <div className="wrap">
                    <Reveal className="sec-head">
                        <div>
                            <p className="eyebrow">Pastoral journey</p>
                            <h2 className="h2">From youth ministry to the pulpit.</h2>
                        </div>
                        <p className="body">Past ministry roles, from leading young people at Power Chapel Worldwide in Ghana to pastoring in Finland, Connecticut and New York.</p>
                    </Reveal>
                    <ol className="path">
                        {JOURNEY.map((j, i) => (
                            <Reveal as="li" key={j.o} delay={i * 0.1} className="path-step">
                                <span className="path-dot" aria-hidden="true" />
                                <span className="path-years">{j.years}</span>
                                <span className="path-place">{j.place}</span>
                                <h3>{j.t}</h3>
                                <p>{j.o}</p>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="section dark lab">
                <div className="wrap">
                    <div className="cion">
                        <Reveal>
                            <p className="eyebrow">Rural outreach · Ghana</p>
                            <h2 className="h2">Planting churches where few others reach.</h2>
                            <p className="body" style={{ marginTop: 20 }}>
                                In 2009, I helped found the <strong style={{ color: "var(--ivory)", fontWeight: 600 }}>Calvary Intercessors Outreach Network</strong>, a ministry devoted to rural Ghana. Together we have planted more than 50 churches in communities that are often overlooked, and we carry practical care alongside the gospel.
                            </p>
                            <div className="cion-stats">
                                <div>
                                    <span className="cion-n">2009</span>
                                    <span className="cion-l">Founding member since the start</span>
                                </div>
                                <div>
                                    <span className="cion-n">50+</span>
                                    <span className="cion-l">Churches planted in rural Ghana</span>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <OutreachField />
                        </Reveal>
                    </div>
                    <div className="cion-cards">
                        <Reveal className="cion-card" as="article">
                            <span className="cion-icon">
                                <Church />
                            </span>
                            <h3>Church planting</h3>
                            <p>Establishing local congregations in rural villages, so communities have a place to gather, worship and grow together.</p>
                        </Reveal>
                        <Reveal className="cion-card" as="article" delay={0.1}>
                            <span className="cion-icon">
                                <Health />
                            </span>
                            <h3>Health drives</h3>
                            <p>Sending doctors, nurses, medicine and clothing to rural communities in Ghana where care and supplies are hard to come by.</p>
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="section" style={{ background: "var(--ink)", color: "var(--ivory)" }}>
                <div className="wrap">
                    <div className="reach">
                        <Reveal>
                            <p className="eyebrow light">Where I’ve preached</p>
                            <ul className="places">
                                {PREACHED.map((p) => (
                                    <li key={p}>{p}</li>
                                ))}
                                <li className="more">and beyond</li>
                            </ul>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="eyebrow light">Beyond the pulpit</p>
                            <ul className="checks">
                                {["Webinars", "Podcasts", "Teaching", "Encouragement"].map((c) => (
                                    <li key={c}>
                                        <Check /> {c}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    </div>
                    <Reveal delay={0.1} className="creed">
                        <p className="creed-lead">Today, alongside my work in technology, business and product development, I continue to serve through preaching, teaching and encouragement.</p>
                        <blockquote>My faith shapes how I lead, build and serve others, with integrity, compassion and a sense of responsibility to the people and communities around me.</blockquote>
                    </Reveal>
                </div>
            </section>
        </Page>
    )
}

/* ================= 404 ================= */
export function NotFound() {
    return (
        <Page>
            <section className="hero nf">
                <div className="wrap">
                    <span className="pill">
                        <i /> 404
                    </span>
                    <h1 className="h-display" style={{ margin: "28px auto 0" }}>
                        This page took the night off.
                    </h1>
                    <p className="body lede" style={{ margin: "20px auto 32px" }}>
                        The link may be old or mistyped. Everything else is up and running.
                    </p>
                    <a className="btn btn-light" href={url("/")}>
                        Back to home <Arrow />
                    </a>
                </div>
            </section>
        </Page>
    )
}
