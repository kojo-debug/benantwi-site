import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"

const C = [
    { tag: "Cloud", title: "Self-service file access on Azure", stat: "Hundreds", statLabel: "of support tickets removed", before: "Two to three days per file request, and countries missed their deadlines.", move: "Built self-service file access on Azure, refreshed every day.", after: "Countries download their own files, with significant savings in storage costs." },
    { tag: "Resilience", title: "Disaster recovery, rebuilt", stat: "6", statLabel: "recovery environments retired", before: "A person-dependent recovery process that failed most tests.", move: "Designed a documented strategy using parallel environments.", after: "Passed its recovery test, with six fewer environments to run." },
    { tag: "Applied AI", title: "AI agents in IT operations", stat: "In daily use", statLabel: "AI agents in operations work", before: "AI was on the roadmap but not part of daily operations.", move: "Led the team project that brought AI agents into the operating environment, and built the agents.", after: "Agents are now part of everyday operations work." },
    { tag: "Governance", title: "Audit-ready every cycle", stat: "SOC 2, IPCR, SOX", statLabel: "controls evidenced", before: "Each audit cycle brings walkthroughs and evidence requests across many applications.", move: "I own readiness: I lead the auditor walkthroughs and coordinate the control evidence.", after: "Every evidence request is closed, each cycle." },
]
const serif = "var(--serif)"
const paper = "#F3EEE3"
const ink = "#0E2A22"
type Case = (typeof C)[number]

function Cover({ c, small }: { c: Case; small?: boolean }) {
    return (
        <div style={{ height: "100%", boxSizing: "border-box", padding: small ? "26px 24px" : "34px 32px", display: "flex", flexDirection: "column", gap: 14, background: small ? paper : "linear-gradient(90deg, " + paper + " 85%, #E3DCCB 100%)", color: ink }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: "#1E7A52" }}>{c.tag}</span>
            <h3 style={{ fontFamily: serif, fontWeight: 400, margin: 0, fontSize: small ? 34 : 46, lineHeight: 1.02, textWrap: "balance" }}>{c.title}</h3>
            <div style={{ marginTop: "auto", paddingTop: small ? 18 : 0, display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ fontFamily: serif, fontSize: small ? 44 : 58, lineHeight: 1, color: "#1E7A52" }}>{c.stat}</span>
                <span style={{ fontSize: 15, color: "rgba(14,42,34,0.7)" }}>{c.statLabel}</span>
            </div>
        </div>
    )
}
function Detail({ c, small }: { c: Case; small?: boolean }) {
    const rows = [
        ["Before", c.before],
        ["What I did", c.move],
        ["After", c.after],
    ]
    return (
        <div style={{ height: "100%", boxSizing: "border-box", padding: small ? "22px 24px 26px" : "34px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: small ? 14 : 18, background: small ? paper : "linear-gradient(270deg, " + paper + " 85%, #E3DCCB 100%)", color: ink }}>
            {rows.map((r, k) => (
                <div key={k} style={{ display: "flex", flexDirection: "column", gap: 6, flex: small ? "none" : "1 1 0", borderTop: k ? "1px solid rgba(14,42,34,0.14)" : "none", paddingTop: k ? (small ? 14 : 18) : 0 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: k === 2 ? "#1E7A52" : "rgba(14,42,34,0.6)" }}>{r[0]}</span>
                    <span style={{ fontSize: 16, lineHeight: 1.5 }}>{r[1]}</span>
                </div>
            ))}
        </div>
    )
}

export default function Casebook() {
    const ref = React.useRef<HTMLDivElement>(null)
    const [w, setW] = React.useState(1000)
    const [idx, setIdx] = React.useState(0)
    const [flip, setFlip] = React.useState<null | "next" | "prev">(null)
    React.useEffect(() => {
        const el = ref.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver((e) => setW(e[0].contentRect.width))
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    const n = C.length
    const nx = (idx + 1) % n
    const pv = (idx - 1 + n) % n
    const small = w < 760
    const go = (d: "next" | "prev") => {
        if (flip) return
        if (small) {
            setIdx(d === "next" ? nx : pv)
            return
        }
        setFlip(d)
    }
    const done = () => {
        setIdx(flip === "next" ? nx : pv)
        setFlip(null)
    }
    const btn = (label: string, d: "next" | "prev", aria: string) => (
        <button onClick={() => go(d)} aria-label={aria} style={{ cursor: "pointer", fontSize: 15, fontWeight: 500, color: "#F6F3EC", minHeight: 44, padding: "0 20px", borderRadius: 99, border: "1px solid rgba(191,227,207,0.3)", background: "rgba(246,243,236,0.05)" }}>
            {label}
        </button>
    )
    const leftCase = flip === "prev" ? pv : idx
    const rightCase = flip === "next" ? nx : idx
    return (
        <div ref={ref} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: small ? 24 : 42 }} aria-roledescription="carousel" aria-label="Impact case files">
            {small ? (
                <div style={{ width: "100%", borderRadius: 16, overflow: "hidden", boxShadow: "0 30px 70px -20px rgba(0,0,0,0.6)", display: "grid" }}>
                    {/* invisible copies keep the page the height of the longest case, so nothing jumps */}
                    {C.map((c) => (
                        <div key={c.title} aria-hidden="true" style={{ gridArea: "1 / 1", visibility: "hidden" }}>
                            <Cover c={c} small />
                            <Detail c={c} small />
                        </div>
                    ))}
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div key={idx} initial={{ rotateY: -70, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} exit={{ rotateY: 70, opacity: 0 }} transition={{ duration: 0.45 }} style={{ gridArea: "1 / 1", display: "flex", flexDirection: "column", background: paper, transformPerspective: 900 }}>
                            <div>
                                <Cover c={C[idx]} small />
                            </div>
                            <div style={{ flex: 1 }}>
                                <Detail c={C[idx]} small />
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            ) : (
                <div style={{ position: "relative", width: "100%", maxWidth: 1092, height: w < 900 ? 440 : 400, marginTop: 14, perspective: 2200, display: "flex" }}>
                    <div style={{ position: "absolute", inset: "-14px -14px -18px -14px", borderRadius: 14, background: "linear-gradient(180deg, #123A2D, #0B271E)", boxShadow: "0 50px 100px -30px rgba(0,0,0,0.75)" }} />
                    <div style={{ position: "relative", flex: 1, borderRadius: "8px 0 0 8px", overflow: "hidden" }}>
                        <Cover c={C[leftCase]} />
                    </div>
                    <div style={{ position: "relative", width: 2, background: "rgba(14,42,34,0.25)", zIndex: 3 }} />
                    <div style={{ position: "relative", flex: 1, borderRadius: "0 8px 8px 0", overflow: "hidden" }}>
                        <Detail c={C[rightCase]} />
                    </div>
                    {flip && (
                        <motion.div initial={{ rotateY: flip === "next" ? 0 : -180 }} animate={{ rotateY: flip === "next" ? -180 : 0 }} transition={{ duration: 0.9, ease: [0.45, 0, 0.2, 1] }} onAnimationComplete={done} style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: "50%", transformOrigin: "left center", transformStyle: "preserve-3d", zIndex: 10 }}>
                            <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", borderRadius: "0 8px 8px 0", overflow: "hidden", boxShadow: "-10px 0 30px rgba(0,0,0,0.15)" }}>
                                <Detail c={C[flip === "next" ? idx : pv]} />
                            </div>
                            <div style={{ position: "absolute", inset: 0, transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", borderRadius: "8px 0 0 8px", overflow: "hidden", boxShadow: "10px 0 30px rgba(0,0,0,0.15)" }}>
                                <Cover c={C[flip === "next" ? nx : idx]} />
                            </div>
                        </motion.div>
                    )}
                </div>
            )}
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                {btn("Previous", "prev", "Previous case")}
                <span style={{ fontSize: 15, color: "rgba(246,243,236,0.7)", minWidth: 60, textAlign: "center" }} aria-live="polite">
                    {idx + 1} of {n}
                </span>
                {btn("Next", "next", "Next case")}
            </div>
        </div>
    )
}
