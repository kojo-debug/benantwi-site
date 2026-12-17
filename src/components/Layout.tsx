import * as React from "react"
import { SITE, url } from "../site"

export const PAGES = [
    { n: "01", path: "/about/", label: "About", blurb: "The operator behind the systems" },
    { n: "02", path: "/expertise/", label: "Expertise", blurb: "Six disciplines, one goal" },
    { n: "03", path: "/ai-lab/", label: "AI Lab", blurb: "Where operations meet AI" },
    { n: "04", path: "/impact/", label: "Impact", blurb: "Results that stuck" },
    { n: "05", path: "/experience/", label: "Experience", blurb: "Thirteen years of reliability" },
    { n: "06", path: "/ventures/", label: "Ventures", blurb: "Ramah Solutions and beyond" },
    { n: "07", path: "/ministry/", label: "Ministry", blurb: "Faith, service and preaching" },
]

export const Arrow = ({ size = 15 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)
export const ArrowRight = ({ size = 22 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)
export const Mail = () => (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2" y="3.5" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M2.5 4.5l5.5 4 5.5-4" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
)
export const LinkedIn = () => (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M5 7v4M5 5.1v.1M7.5 11V8.6c0-.9.6-1.6 1.5-1.6s1.5.7 1.5 1.6V11M7.5 7v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
)

export function Nav({ current }: { current?: string }) {
    const [open, setOpen] = React.useState(false)
    React.useEffect(() => {
        document.body.style.overflow = open ? "hidden" : ""
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
        window.addEventListener("keydown", onKey)
        const onHash = () => setOpen(false)
        window.addEventListener("hashchange", onHash)
        return () => {
            window.removeEventListener("keydown", onKey)
            window.removeEventListener("hashchange", onHash)
        }
    }, [open])
    return (
        <header className={"nav" + (open ? " open" : "")}>
            <div className="nav-shell">
                <nav className="nav-inner" aria-label="Main">
                    <a className="brand" href={url("/")}>
                        Benjamin Antwi
                    </a>
                    <div className="nav-links">
                        {PAGES.map((p) => (
                            <a key={p.path} href={url(p.path)} aria-current={current === p.path ? "page" : undefined}>
                                {p.label}
                            </a>
                        ))}
                    </div>
                    <a className="btn btn-light nav-cta" href="#contact">
                        Get in touch
                    </a>
                    <button className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
                        <span />
                        <span />
                    </button>
                </nav>
            </div>
            <div id="mobile-menu" className="mobile-menu" hidden={!open}>
                <ol>
                    <li>
                        <a href={url("/")} onClick={() => setOpen(false)} aria-current={!current ? "page" : undefined}>
                            <span>00</span>Home
                        </a>
                    </li>
                    {PAGES.map((p) => (
                        <li key={p.path}>
                            <a href={url(p.path)} onClick={() => setOpen(false)} aria-current={current === p.path ? "page" : undefined}>
                                <span>{p.n}</span>
                                {p.label}
                            </a>
                        </li>
                    ))}
                </ol>
                <a className="btn btn-light" href="#contact" onClick={() => setOpen(false)}>
                    Get in touch <Arrow />
                </a>
            </div>
        </header>
    )
}

export function useInView<T extends Element>(opts: { once?: boolean; threshold?: number } = {}) {
    const ref = React.useRef<T>(null)
    const [inView, setInView] = React.useState(false)
    React.useEffect(() => {
        const el = ref.current
        if (!el) return
        if (typeof IntersectionObserver === "undefined") {
            setInView(true)
            return
        }
        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) {
                    setInView(true)
                    if (opts.once !== false) io.disconnect()
                } else if (opts.once === false) setInView(false)
            },
            { threshold: opts.threshold ?? 0.2 }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])
    return [ref, inView] as const
}

export function Reveal({ children, delay = 0, as = "div", className = "", style }: { children: React.ReactNode; delay?: number; as?: any; className?: string; style?: React.CSSProperties }) {
    const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15 })
    const Tag = as
    return (
        <Tag ref={ref} className={"reveal " + (inView ? "in " : "") + className} style={{ transitionDelay: delay + "s", ...style }}>
            {children}
        </Tag>
    )
}

export function PageHero({ n, label, title, lede, photo }: { n: string; label: string; title: string; lede: string; photo?: { src: string; alt: string; w: number; h: number } }) {
    return (
        <section className={"hero" + (photo ? " photo-hero" : "")}>
            <div className="hero-bg" aria-hidden="true">
                <span className="b1" />
                <span className="b2" />
                <div className="sheen" />
                <div className="veil" />
            </div>
            <div className="wrap">
                {!photo && (
                    <div className="hero-numeral" aria-hidden="true">
                        {n}
                    </div>
                )}
                <div className="hero-copy">
                    <Reveal>
                        <span className="pill">
                            <i />
                            {n} · {label}
                        </span>
                    </Reveal>
                    <Reveal delay={0.08}>
                        <h1 className="h-display balance">{title}</h1>
                    </Reveal>
                    <Reveal delay={0.16}>
                        <p className="body lede">{lede}</p>
                    </Reveal>
                </div>
                {photo && <img className="hero-photo" src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} fetchPriority="high" />}
            </div>
        </section>
    )
}

export function NextPage({ current }: { current: string }) {
    const i = PAGES.findIndex((p) => p.path === current)
    const next = i >= 0 && i < PAGES.length - 1 ? PAGES[i + 1] : null
    const href = url(next ? next.path : "/")
    return (
        <section className="next">
            <a className="next-inner" href={href}>
                <div>
                    <p className="eyebrow">{next ? "Next · " + next.n : "That’s the tour"}</p>
                    <span className="next-title">{next ? next.label : "Back to home"}</span>
                </div>
                <span className="round">
                    <ArrowRight />
                </span>
            </a>
        </section>
    )
}

export function Contact() {
    return (
        <footer className="contact" id="contact">
            <div className="wrap">
                <div className="contact-row">
                    <Reveal>
                        <h2 className="h2">Let’s work together.</h2>
                        <p className="body" style={{ color: "var(--muted-light)", marginTop: 14, maxWidth: 520 }}>
                            Open to conversations about IT operations leadership, incident management and practical AI.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1} className="actions">
                        <a className="btn btn-light" href={"mailto:" + SITE.email}>
                            {SITE.email} <Mail />
                        </a>
                        <a className="btn btn-ghost" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                            <LinkedIn /> LinkedIn
                        </a>
                    </Reveal>
                </div>
                <div className="legal">© {new Date().getFullYear()} Benjamin Antwi</div>
            </div>
        </footer>
    )
}

export function Page({ current, children }: { current?: string; children: React.ReactNode }) {
    return (
        <>
            <a className="skip" href="#main">
                Skip to content
            </a>
            <Nav current={current} />
            <main id="main">{children}</main>
            {current && <NextPage current={current} />}
            <Contact />
        </>
    )
}
