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
import { SITE, url } from "./site"

/* ================= HOME ================= */
const TICKER = ["IT Operations", "Incident Command", "Disaster Recovery", "AI Agents", "SOC 2 and SOX", "Microsoft Azure", "Workflow Automation", "SQL Server", "Program Management", "Venture Building"]
const STATS = [
    { n: 13, suffix: "", t: "Years in technology, from SQL Server engineering to global operations leadership" },
    { n: 153, suffix: "", t: "Countries in the network my team supports around the clock" },
    { n: 100, suffix: "+", t: "Offshore team members delivering through the managers I lead" },
    { n: 8, suffix: "", t: "Ventures and products I’m building across the United States and Ghana" },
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
                                For 13 years I’ve kept business-critical technology running. I lead 24/7 operations for a 153-country network, take command when major incidents hit, and own disaster recovery and audit readiness. I’m PMP certified, and as founder and CEO of Ramah Solutions I build AI products and automated workflows.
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
                            <i aria-hidden="true" />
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
                        <h2 className="h2">What you’ll find here.</h2>
                    </Reveal>
                    <nav className="index" aria-label="Site sections">
                        {PAGES.map((p, i) => (
                            <Reveal key={p.path} delay={i * 0.05}>
                                <a href={url(p.path)}>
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
const PRINCIPLES = [
    { t: "Start with the real problem.", d: "Find where the work breaks down before choosing a tool." },
    { t: "Prototype before overbuilding.", d: "Get a working version up, then decide what deserves a full build." },
    { t: "Keep humans accountable.", d: "An AI agent can draft the fix. A person approves it." },
    { t: "Build for trust.", d: "Recovery plans get tested, and every control has its evidence." },
    { t: "Give every venture its own focus.", d: "Each one gets its own customer and its own measures of success." },
]
export function About() {
    return (
        <Page current="/about/">
            <PageHero
                title="The operator behind the systems."
                lede="Thirteen years of keeping critical technology running, and the way of working that got me here."
                photo={{ src: url("/ben-about.webp"), alt: "Benjamin Antwi in a navy suit and glasses", w: 1200, h: 1087 }}
            />

            <section className="section sand ab-tight">
                <div className="wrap">
                    <div className="ab-intro">
                        <Reveal>
                            <h2 className="h2">I see the whole operation, then redesign how the work gets done.</h2>
                            <p className="body">Whether I’m restoring a critical system in the middle of the night or designing a new product, I start by looking at all of it: the customer, the workflow, the people responsible, the money, the risks and the points where time is lost.</p>
                            <p className="body">Then I decide what needs a better process, what to automate and where AI can help.</p>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <ul className="ab-rules" aria-label="How I work">
                                {PRINCIPLES.map((p) => (
                                    <li key={p.t}>
                                        <h3>{p.t}</h3>
                                        <p>{p.d}</p>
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
                                <dd>B.B.A. Business Information Technology, Haaga-Helia University of Applied Sciences, Helsinki, Finland</dd>
                            </div>
                            <div>
                                <dt>Along the way</dt>
                                <dd>Ghana, Finland and the United States</dd>
                            </div>
                        </dl>
                    </Reveal>
                </div>
            </section>

            <section className="section dark ab-tight">
                <div className="wrap">
                    <LayerStack>
                        <h2 className="h2">I know what’s happening beneath the dashboards.</h2>
                        <p className="body">I started at the database and worked my way up. Choose a layer to see what I do there.</p>
                    </LayerStack>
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
        lead: "I lead global, 24/7 application and infrastructure operations: service delivery, SLA and KPI reporting, change and release readiness, and the teams behind it.",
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
        tag: "Recovery plans, tests and audit evidence",
        t: "Disaster recovery and audit readiness",
        lead: "I design and test disaster recovery, and keep applications audit-ready under SOC 2, IPCR and SOX, with evidence for every control.",
        proof: ["Rebuilt a failing, person-dependent DR process, proven by a successful DR test", "Six recovery environments retired", "Owns SOC 2 and IPCR audit readiness; SOX-governed production experience"],
        link: { href: "/impact/", label: "Read the case files" },
    },
    {
        id: "ai",
        tag: "AI agents and automated workflows",
        t: "AI products and automation",
        lead: "I build AI prototypes and automated workflows that cut repetitive work and help teams respond faster. People approve the key actions.",
        proof: ["Led the team project that brought AI agents into daily IT operations", "Builds the agents hands-on", "Founder of Ramah AI RISE, AI training for professionals who don’t code"],
        link: { href: "/ai-lab/", label: "Visit the AI Lab" },
    },
    {
        id: "delivery",
        tag: "People, vendors and deadlines",
        t: "Project and program management",
        lead: "As a PMP, I coordinate the people, vendors and timelines on complex projects, so everyone knows who owns what and when it’s due.",
        proof: ["Project Management Professional (PMP), 2025", "Professional Scrum Master I (PSM I), 2018", "Delivered the STGWifi rollout from requirements through user acceptance testing"],
        link: { href: "/experience/", label: "See certifications" },
    },
    {
        id: "ventures",
        tag: "From early idea to launch",
        t: "Venture building",
        lead: "I take new products and services from early idea through validation, positioning, prototype and launch planning.",
        proof: ["Founder and CEO of Ramah Solutions", "Eight ventures and products across the United States and Ghana", "From bid briefings for Texas contractors to exam prep for students in Ghana"],
        link: { href: "/ventures/", label: "Explore the ventures" },
    },
]
export function Expertise() {
    const [open, setOpen] = React.useState(0)
    const track = React.useRef<HTMLDivElement>(null)
    const panel = React.useRef<HTMLDivElement>(null)
    const choose = (i: number) => {
        setOpen(i)
        setTimeout(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 250)
    }
    const x = XP[open]
    return (
        <Page current="/expertise/">
            <PageHero title="What I do." lede="Six areas of work, from running global IT operations to launching new products. Choose one to see examples." />
            <section className="section ivory" aria-label="Areas of work">
                <div className="wrap">
                    <div className="car" ref={track} role="list">
                        {XP.map((d, i) => (
                            <button key={d.id} role="listitem" className={"car-card" + (open === i ? " on" : "")} onClick={() => choose(i)} aria-pressed={open === i} aria-controls="xp-panel">
                                <span className="car-title">{d.t}</span>
                                <span className="car-tag">{d.tag}</span>
                                <span className="car-open">
                                    {open === i ? "Shown below" : "See examples"}
                                </span>
                            </button>
                        ))}
                    </div>
                    <div ref={panel} id="xp-panel" className="xp-panel-wrap" aria-live="polite">
                        <AnimatePresence mode="wait">
                                <motion.div key={x.id} className="xp-panel" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                                    <div className="xp-panel-main">
                                        <h2>{x.t}</h2>
                                        <p>{x.lead}</p>
                                        <a className="ex-link" href={url(x.link.href)}>
                                            {x.link.label} <Arrow />
                                        </a>
                                    </div>
                                    <div className="xp-panel-proof">
                                        <h3>In practice</h3>
                                        <ul>
                                            {x.proof.map((p) => (
                                                <li key={p}>{p}</li>
                                            ))}
                                        </ul>
                                        <div className="xp-panel-nav">
                                            <button onClick={() => choose((open + 5) % 6)}>Previous</button>
                                            <button onClick={() => choose((open + 1) % 6)}>Next</button>
                                        </div>
                                    </div>
                                </motion.div>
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
            <PageHero title="How I use AI in operations." lede="I put AI agents to work on real operational problems. A person still approves every key action." />
            <section className="section dark lab">
                <div className="wrap lab-grid">
                    <Reveal>
                        <h2 className="h2">What happens when an alert fires at 2 a.m.</h2>
                        <p className="body">The agent watches the systems, connects the related signals and drafts a fix. The incident commander reads the draft and decides. In this example, a payment service is back in three minutes.</p>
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
            <PageHero title="Four problems, and what changed." lede="Work from global, 24/7 operations. Each case shows where things stood, what I did and what happened after." />
            <section className="section dark impact-sec">
                <div className="wrap">
                    <Reveal>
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
            <PageHero title="Thirteen years in technology." lede="I started as a SQL Server database engineer in Helsinki. Today I lead global IT operations and run Ramah Solutions." />
            <section className="dark ring-sec" style={{ background: "var(--ink-deep)" }} aria-label="Career timeline">
                <div className="wrap ring-box">
                    <CareerRing />
                </div>
            </section>
            <section className="section sand">
                <div className="wrap">
                    <Reveal className="sec-head">
                        <h2 className="h2">Skills and certifications.</h2>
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
const VENTURES: { status: string; place: string; name: string; d: string; lead?: boolean; href?: string; cta?: string }[] = [
    { status: "Operating", place: "U.S.", name: "Ramah Solutions", d: "IT and AI services for startups, small businesses and home health agencies across the U.S.", lead: true, href: SITE.ramah, cta: "Visit ramahsolutions.com" },
    { status: "In development", place: "Texas", name: "BA Bids", d: "Government bid briefings for Texas contractors, so they can see which jobs are open and decide what to bid on." },
    { status: "In development", place: "U.S.", name: "KepThat", d: "A receipt tracking app that keeps receipts organized for tax time, for freelancers and 1099 contractors." },
    { status: "Property operations", place: "U.S.", name: "BNI CAMs", d: "Common-area maintenance for professionally managed HOA communities." },
    { status: "Training program", place: "U.S.", name: "Ramah AI RISE", d: "Online AI training for working professionals who don’t code, so they can use AI with confidence at work.", href: SITE.rise, cta: "Join the waitlist" },
    { status: "In development", place: "Ghana", name: "GhanaAlert", d: "Emergency alerting for families and communities in Ghana." },
    { status: "In development", place: "Ghana", name: "Ayekoo", d: "A marketplace for verified artisans in Ghana, from plumbers and electricians to phone repairers." },
    { status: "In development", place: "Ghana", name: "PassMate", d: "AI exam prep for Ghana’s BECE: practice questions with step-by-step help, for parents and students." },
]
const SERVICES = ["IT support", "Software and web development", "AI consulting", "Project management", "AI training", "ERP solutions"]
export function Ventures() {
    return (
        <Page current="/ventures/">
            <PageHero title="The ventures I’m building." lede="I’m the founder and CEO of Ramah Solutions. These are the businesses and products I’m building in the United States and Ghana." />
            <section className="section dark ab-tight">
                <div className="wrap">
                    <Reveal className="sec-head">
                        <h2 className="h2">Four in the U.S., three in Ghana.</h2>
                        <p className="body">The U.S. ventures serve contractors, freelancers, HOA communities and working professionals. The Ghana ventures serve families, people hiring an artisan and students preparing for the BECE.</p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <VentureBridge />
                    </Reveal>
                </div>
            </section>
            <section className="section ab-tight" style={{ background: "var(--ink)", color: "var(--ivory)" }}>
                <div className="wrap">
                    <Reveal className="sec-head">
                        <h2 className="h2">What each venture does.</h2>
                    </Reveal>
                    <div className="v-grid">
                        {VENTURES.map((v, i) => (
                            <Reveal key={v.name} delay={(i % 2) * 0.08} className={"v-card" + (v.lead ? " lead" : "")} as="article">
                                <h3>{v.name}</h3>
                                <p>{v.d}</p>
                                {v.lead && (
                                    <ul className="v-services" aria-label="Services">
                                        {SERVICES.map((x) => (
                                            <li key={x}>{x}</li>
                                        ))}
                                    </ul>
                                )}
                                <div className="v-foot">
                                    <span>{v.status}</span>
                                    {v.href ? (
                                        <a className="visit" href={v.href} target="_blank" rel="noopener noreferrer">
                                            {v.cta} <Arrow />
                                        </a>
                                    ) : (
                                        <span>{v.place}</span>
                                    )}
                                </div>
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
export function Ministry() {
    return (
        <Page current="/ministry/">
            <PageHero title="Faith, service and a life of ministry." lede="Long before my work in technology and business, ministry was a central part of my life, and it remains so today." />

            <section className="section sand">
                <div className="wrap min-intro">
                    <Reveal>
                        <h2 className="h2">Ministry in Ghana, Finland and the United States.</h2>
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
                        <h2 className="h2">From youth ministry to the pulpit.</h2>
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
                            <h2 className="h2">Planting churches in rural Ghana.</h2>
                            <p className="body" style={{ marginTop: 20 }}>
                                In 2009, I helped found the <strong style={{ color: "var(--ivory)", fontWeight: 600 }}>Calvary Intercessors Outreach Network</strong>, a ministry devoted to rural Ghana. Together we have planted more than 50 churches in communities that are often overlooked, and we carry practical care alongside the gospel.
                            </p>
                            <div className="cion-two">
                                <div>
                                    <h3>Church planting</h3>
                                    <p>We start local congregations in rural villages, so communities have a place to gather and worship.</p>
                                </div>
                                <div>
                                    <h3>Health drives</h3>
                                    <p>We send doctors, nurses, medicine and clothing to rural communities where care and supplies are hard to come by.</p>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <OutreachField />
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="section" style={{ background: "var(--ink)", color: "var(--ivory)" }}>
                <div className="wrap">
                    <div className="reach">
                        <Reveal>
                            <h2 className="reach-h">Where I’ve preached</h2>
                            <ul className="places">
                                {PREACHED.map((p) => (
                                    <li key={p}>{p}</li>
                                ))}
                                <li className="more">and beyond</li>
                            </ul>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <h2 className="reach-h">Beyond the pulpit</h2>
                            <ul className="checks">
                                {["Webinars", "Podcasts", "Teaching", "Encouragement"].map((c) => (
                                    <li key={c}>{c}</li>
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
                    <h1 className="h-display" style={{ margin: "0 auto" }}>
                        Page not found.
                    </h1>
                    <p className="body lede" style={{ margin: "20px auto 32px" }}>
                        The link may be old or mistyped.
                    </p>
                    <a className="btn btn-light" href={url("/")}>
                        Back to home <Arrow />
                    </a>
                </div>
            </section>
        </Page>
    )
}
