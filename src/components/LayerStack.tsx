import * as React from "react"
import { useInView, Arrow } from "./Layout"
import { url } from "../site"

// An exploded view of a working system, top layer first. Choosing a layer lifts everything above it.
const LAYERS = [
    {
        id: "service",
        name: "Service",
        text: "I lead 24/7 application and infrastructure operations for a 153-country network, with SLA and KPI reporting to business and IT leadership.",
        link: { href: "/expertise/", label: "See what I bring" },
    },
    {
        id: "incidents",
        name: "Incidents",
        text: "When a business-critical system goes down, I’m the escalation lead. I run the war room, the root cause analysis and the executive updates until service is restored.",
        link: { href: "/expertise/", label: "See incident management" },
    },
    {
        id: "agents",
        name: "AI agents",
        text: "I build AI agents hands-on to make operations faster and calmer. People still approve the key actions.",
        link: { href: "/ai-lab/", label: "Visit the AI Lab" },
    },
    {
        id: "systems",
        name: "Systems",
        text: "I ran systems, applications and Azure SQL at SL Green. Today I own disaster recovery strategy, change and release readiness, and SOC 2 and IPCR audit readiness.",
        link: { href: "/impact/", label: "Read the case files" },
    },
    {
        id: "data",
        name: "Data",
        text: "This is where I started: a SQL Server database engineer, first in Helsinki, then on call at UPS for more than 300 databases.",
        link: { href: "/experience/", label: "See the full career" },
    },
]

const S = 250 // plate size before projection
const T = 14 // plate thickness
const CLOSED = 46
const OPEN = 158
const BASE = 3 * CLOSED + OPEN + 16
const ISO = "matrix(0.866 0.5 -0.866 0.5 0 0)"

function Mark({ id }: { id: string }) {
    const p = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
    if (id === "service")
        return (
            <g {...p}>
                <rect x="28" y="28" width="56" height="40" rx="8" />
                <rect x="97" y="28" width="56" height="40" rx="8" />
                <rect x="166" y="28" width="56" height="40" rx="8" />
                <path d="M28 168l38-34 34 18 40-48 34 22 48-40" />
                <path d="M28 190h194" opacity=".5" />
            </g>
        )
    if (id === "incidents")
        return (
            <g {...p}>
                <circle cx="125" cy="108" r="10" fill="currentColor" />
                <circle cx="125" cy="108" r="32" />
                <circle cx="125" cy="108" r="56" opacity=".7" />
                <circle cx="125" cy="108" r="80" opacity=".4" />
            </g>
        )
    if (id === "agents")
        return (
            <g {...p}>
                <path d="M125 108L52 52M125 108l78-58M125 108L44 148M125 108l84 34M125 108v76" />
                {[
                    [52, 52],
                    [203, 50],
                    [44, 148],
                    [209, 142],
                    [125, 184],
                ].map(([x, y]) => (
                    <circle key={x + "-" + y} cx={x} cy={y} r="11" fill="currentColor" stroke="none" />
                ))}
                <circle cx="125" cy="108" r="22" fill="currentColor" stroke="none" />
            </g>
        )
    if (id === "systems")
        return (
            <g {...p}>
                {[0, 1, 2].map((r) => (
                    <g key={r} transform={"translate(28 " + (30 + r * 56) + ")"}>
                        <rect width="194" height="42" rx="9" />
                        <path d="M18 21h70" />
                        <circle cx="154" cy="21" r="5" fill="currentColor" stroke="none" />
                        <circle cx="174" cy="21" r="5" fill="currentColor" stroke="none" />
                    </g>
                ))}
            </g>
        )
    return (
        <g {...p}>
            <rect x="28" y="28" width="194" height="162" rx="10" />
            <rect x="28" y="28" width="194" height="32" rx="10" fill="currentColor" stroke="none" opacity=".5" />
            <path d="M28 60h194M28 92h194M28 125h194M28 158h194M92 60v130M157 60v130" />
        </g>
    )
}

export default function LayerStack({ children }: { children: React.ReactNode }) {
    const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 })
    const [active, setActive] = React.useState(LAYERS.length - 1)
    const uid = React.useId()
    const last = LAYERS.length - 1
    const yOf = (i: number) => {
        // with the top layer open nothing is lifted, so centre the closed stack
        let y = inView && active > 0 ? BASE : BASE - (OPEN - CLOSED) / 2
        for (let k = last; k > i; k--) y -= inView && k === active ? OPEN : CLOSED
        return y
    }
    return (
        <div className="stack" ref={ref}>
            <div className="stack-head">{children}</div>
            <svg className="stack-art" viewBox={"0 0 480 " + (BASE + S + T + 8)} aria-hidden="true">
                {LAYERS.map((l, i) => ({ l, i }))
                    .reverse()
                    .map(({ l, i }) => {
                        const on = inView && i === active
                        return (
                            <g key={l.id} className={"plate" + (on ? " on" : "")} style={{ transform: "translate(240px, " + yOf(i) + "px)" }} onClick={() => setActive(i)}>
                                <g transform={"translate(0 " + T + ")"}>
                                    <rect className="side" width={S} height={S} rx="24" transform={ISO} />
                                </g>
                                <rect className="side-fill" x="-204" y={S / 2} width="408" height={T} />
                                <g transform={ISO}>
                                    <rect className="face" width={S} height={S} rx="24" />
                                    <g className="mark">
                                        <Mark id={l.id} />
                                    </g>
                                    <text className="name" x="26" y="232">
                                        {l.name}
                                    </text>
                                </g>
                                <g className={"rods" + (i > 0 ? " show" : "")}>
                                    <path d={"M-203 " + S / 2 + "v" + -(OPEN - T) + "M203 " + S / 2 + "v" + -(OPEN - T)} />
                                </g>
                            </g>
                        )
                    })}
            </svg>
            <ul className="stack-list">
                {LAYERS.map((l, i) => {
                    const on = i === active
                    return (
                        <li key={l.id} className={on ? "on" : ""}>
                            <h3>
                                <button type="button" aria-expanded={on} aria-controls={uid + l.id} onClick={() => setActive(i)}>
                                    {l.name}
                                    <i aria-hidden="true" />
                                </button>
                            </h3>
                            <div className="stack-panel" id={uid + l.id}>
                                <div>
                                    <p className="body">{l.text}</p>
                                    <a className="text-link" href={url(l.link.href)}>
                                        {l.link.label} <Arrow />
                                    </a>
                                </div>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}
