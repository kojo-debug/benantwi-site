import * as React from "react"
import { motion } from "framer-motion"
import { SITE } from "../site"
import { Arrow } from "./Layout"

type V = { name: string; status: string; line: string }
const US: V[] = [
    { name: "BA Bids", status: "In development", line: "Bid intelligence for contractors" },
    { name: "KepThat", status: "In development", line: "Receipt tracking for tax time" },
    { name: "BNI CAMs", status: "Property operations", line: "HOA common-area maintenance" },
]
const GH: V[] = [
    { name: "GhanaAlert", status: "In development", line: "Emergency alerting for families" },
    { name: "Ayekoo", status: "In development", line: "Verified artisans marketplace" },
    { name: "PassMate", status: "In development", line: "AI exam prep for the BECE" },
]
const ease = [0.22, 1, 0.36, 1] as const

function Hub() {
    return (
        <motion.a className="vb-hub" href={SITE.ramah} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4, ease }}>
            <b>Ramah Solutions</b>
            <span>IT and AI services</span>
        </motion.a>
    )
}

function Rise() {
    return (
        <motion.a className="vb-rise" href={SITE.rise} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.75, ease }}>
            <b>Ramah AI RISE</b>
            <span>AI training for people who don’t code</span>
            <em>
                Join the waitlist <Arrow size={13} />
            </em>
        </motion.a>
    )
}

function Column({ list, label, sub, stacked, delay }: { list: V[]; label: string; sub: string; stacked: boolean; delay: number }) {
    return (
        <div className="vb-col">
            {stacked && (
                <div className="vb-region">
                    <i aria-hidden="true" />
                    <b>{label}</b>
                    <span>{sub}</span>
                </div>
            )}
            <ul aria-label={label + " ventures"}>
                {list.map((v, k) => (
                    <motion.li key={v.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: delay + k * 0.1, ease }}>
                        <div className="vb-card">
                            <h3>{v.name}</h3>
                            <p className="vb-status">{v.status}</p>
                            <p className="vb-line">{v.line}</p>
                        </div>
                    </motion.li>
                ))}
            </ul>
        </div>
    )
}

export default function VentureBridge() {
    const ref = React.useRef<HTMLDivElement>(null)
    const [w, setW] = React.useState(1120)
    React.useLayoutEffect(() => {
        const el = ref.current
        if (!el) return
        setW(el.getBoundingClientRect().width)
        if (typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver((e) => setW(e[0].target.getBoundingClientRect().width))
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    const stacked = w < 760

    if (stacked)
        return (
            <div ref={ref} className="vb stacked">
                <Column list={US} label="Texas" sub="United States" stacked delay={0} />
                <span className="vb-link" aria-hidden="true" />
                <Hub />
                <span className="vb-link short" aria-hidden="true" />
                <Rise />
                <span className="vb-link" aria-hidden="true" />
                <Column list={GH} label="Ghana" sub="West Africa" stacked delay={0} />
            </div>
        )

    const narrow = w < 960
    const H = narrow ? 266 : 240
    const tx = w * 0.26
    const gx = w * 0.74
    const y = 178
    const hy = 62
    const ry = 130 // top of the AI RISE card, hung from the hub
    const arc = "M" + tx + " " + y + "Q" + w / 2 + " " + (2 * hy - y) + " " + gx + " " + y
    return (
        <div ref={ref} className="vb">
            <div className="vb-stage" style={{ height: H }}>
                <svg width={w} height={H} aria-hidden="true">
                    <defs>
                        <linearGradient id="vbg" x1="0" x2="1" y1="0" y2="0">
                            <stop offset="0" stopColor="#7FD3A6" stopOpacity=".8" />
                            <stop offset=".5" stopColor="#F6F3EC" stopOpacity=".9" />
                            <stop offset="1" stopColor="#7FD3A6" stopOpacity=".8" />
                        </linearGradient>
                    </defs>
                    <path d={arc} stroke="rgba(127,211,166,.12)" strokeWidth="14" fill="none" strokeLinecap="round" />
                    <motion.path d={arc} stroke="url(#vbg)" strokeWidth="1.8" fill="none" strokeLinecap="round" initial={{ pathLength: 0 } as any} whileInView={{ pathLength: 1 } as any} viewport={{ once: true }} transition={{ duration: 1.8, ease }} />
                    {/* keyed by the path so the moving dots follow it when the window changes size */}
                    <g key={arc} className="vb-dots">
                        {[0, 1, 2].map((k) => (
                            <circle key={"a" + k} r="4" fill="#F6F3EC">
                                <animateMotion dur="4.5s" begin={-k * 1.5 + "s"} repeatCount="indefinite" path={arc} />
                            </circle>
                        ))}
                        {[0, 1].map((k) => (
                            <circle key={"b" + k} r="3.5" fill="#7FD3A6">
                                <animateMotion dur="5.5s" begin={-k * 2.7 + "s"} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path={arc} />
                            </circle>
                        ))}
                    </g>
                    <path d={"M" + w / 2 + " " + hy + "V" + ry} stroke="rgba(127,211,166,.75)" strokeWidth="1.8" />
                    <path d={"M" + tx + " " + y + "V" + H + "M" + gx + " " + y + "V" + H} stroke="rgba(127,211,166,.5)" strokeDasharray="3 6" strokeWidth="1.5" />
                    {[tx, gx].map((x) => (
                        <g key={x}>
                            <circle cx={x} cy={y} r="15" fill="rgba(127,211,166,.16)" />
                            <circle cx={x} cy={y} r="7.5" fill="#7FD3A6" />
                        </g>
                    ))}
                </svg>
                <p className="vb-place left" style={{ right: w - tx + 26, top: y }}>
                    <b>Texas</b>
                    <span>United States</span>
                </p>
                <p className="vb-place" style={{ left: gx + 26, top: y }}>
                    <b>Ghana</b>
                    <span>West Africa</span>
                </p>
                <div className="vb-hub-pos" style={{ top: hy }}>
                    <Hub />
                </div>
                <div className={"vb-rise-pos" + (narrow ? " narrow" : "")} style={{ top: ry }}>
                    <Rise />
                </div>
            </div>
            <div className="vb-cols">
                <Column list={US} label="Texas" sub="" stacked={false} delay={0.2} />
                <Column list={GH} label="Ghana" sub="" stacked={false} delay={0.35} />
            </div>
        </div>
    )
}
