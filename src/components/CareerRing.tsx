import * as React from "react"
import { motion, AnimatePresence, useMotionValue, useMotionValueEvent, animate, useInView, useReducedMotion } from "framer-motion"

const R = [
    { years: "Current", short: "Now", title: "Founder & CEO", org: "Ramah Solutions LLC", text: "Founded and leads an IT and AI company for startups, small businesses and home health agencies, including the Ramah AI RISE training program.", skills: ["AI agents", "IT services", "AI training", "Venture building"] },
    { years: "2021 — Present", short: "2021", title: "Senior IT Operations Manager (Global)", org: "Benchmark IT Services (Consultant)", text: "Leads 24/7 application and infrastructure operations for a global professional services firm's 153-country network.", skills: ["Major incidents", "Disaster recovery", "Change & release", "SOC 2 · IPCR audits", "Global teams"] },
    { years: "2020 — 2021", short: "2020", title: "Senior Systems Administrator", org: "SL Green Realty Corp · New York", text: "Owned system, application and Azure SQL operations, including data masking and encryption, pre-release testing and the content management workflow.", skills: ["Azure SQL", "Data masking & encryption", "Pre-release testing", "Systems operations"] },
    { years: "2017 — 2019", short: "2017", title: "Senior SQL Server Database Engineer", org: "UPS IT World Headquarters · Mahwah, NJ", text: "On-call production DBA for 300+ SQL Server databases on premises and in AWS, in a SOX-governed environment.", skills: ["SQL Server", "AWS", "SOX controls", "On-call production"] },
    { years: "2013 — 2015", short: "2013", title: "Database Administrator / Project Analyst", org: "MR-Tiimi Oy · Helsinki", text: "Provided 24/7 SQL Server support and helped deliver the STGWifi rollout, from requirements through user acceptance testing.", skills: ["SQL Server support", "Requirements", "User acceptance testing"] },
]
const mono = "var(--mono)"
const serif = "var(--serif)"

export default function CareerRing() {
    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { amount: 0.3 })
    const reduce = useReducedMotion()
    const [size, setSize] = React.useState({ w: 1100, h: 760 })
    const [sel, setSel] = React.useState(0)
    const [manual, setManual] = React.useState(false)
    const [, force] = React.useState(0)
    const ang = useMotionValue(Math.PI / 2)
    React.useEffect(() => {
        const el = ref.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver((e) => setSize({ w: e[0].contentRect.width, h: e[0].contentRect.height }))
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    const n = R.length
    const rotateTo = (k: number) => {
        const target = Math.PI / 2 - (k / n) * Math.PI * 2
        const cur = ang.get()
        let d = target - cur
        d = (((d + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) - Math.PI
        if (reduce) ang.set(cur + d)
        else animate(ang, cur + d, { type: "spring", stiffness: 50, damping: 15 })
    }
    React.useEffect(() => {
        if (manual || !inView || reduce) return
        const id = setTimeout(() => {
            const k = (sel + 1) % n
            setSel(k)
            rotateTo(k)
        }, 5200)
        return () => clearTimeout(id)
    }, [sel, manual, inView, reduce])
    useMotionValueEvent(ang, "change", () => force((x) => (x + 1) % 1000000))
    const pick = (k: number) => {
        setManual(true)
        setSel(k)
        rotateTo(k)
    }
    const small = size.w < 760
    const cx = size.w / 2
    const cy = small ? size.h * 0.3 : size.h / 2
    const rx = small ? size.w * 0.27 : Math.min(size.w * 0.36, 430)
    const ry = small ? size.h * 0.17 : size.h * 0.41
    const a = ang.get()
    const cur = R[sel]
    const card = (
        <AnimatePresence mode="wait">
            <motion.div key={sel} initial={{ opacity: 0, y: 14, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(4px)" }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} style={{ display: "flex", flexDirection: "column", gap: small ? 8 : 12, alignItems: "center", textAlign: "center" }} aria-live="polite">
                <span style={{ fontFamily: mono, fontSize: 11.5, letterSpacing: "0.12em", color: "#7FD3A6" }}>
                    {cur.years.toUpperCase()} · {String(sel + 1).padStart(2, "0")}/{String(n).padStart(2, "0")}
                </span>
                <h3 style={{ fontFamily: serif, fontWeight: 400, margin: 0, fontSize: small ? 28 : 42, lineHeight: 1.04, letterSpacing: "-0.01em" }}>{cur.title}</h3>
                <span style={{ fontSize: small ? 13.5 : 15, color: "#BFE3CF", fontWeight: 500 }}>{cur.org}</span>
                <p style={{ margin: 0, fontSize: small ? 14 : 15.5, lineHeight: 1.6, color: "rgba(246,243,236,0.75)", maxWidth: 500 }}>{cur.text}</p>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 4 }}>
                    {cur.skills.map((s, k) => (
                        <motion.span key={s} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 + k * 0.06 }} style={{ fontFamily: mono, fontSize: 11.5, padding: "6px 11px", borderRadius: 99, color: "#F6F3EC", background: "rgba(127,211,166,0.12)", border: "1px solid rgba(127,211,166,0.3)" }}>
                            {s}
                        </motion.span>
                    ))}
                </div>
            </motion.div>
        </AnimatePresence>
    )
    if (small)
        return (
            <div ref={ref} className="ring-mobile">
                <div className="ring-chips" role="tablist" aria-label="Career roles">
                    {R.map((r, k) => (
                        <button key={k} role="tab" aria-selected={sel === k} className={sel === k ? "on" : ""} onClick={() => pick(k)}>
                            <span>{r.short}</span>
                            {r.org.split(" (")[0].split(" ·")[0].replace(" IT World Headquarters", "").replace(" Realty Corp", "").replace(" LLC", "")}
                        </button>
                    ))}
                </div>
                <div className="ring-card">{card}</div>
            </div>
        )
    return (
        <div ref={ref} style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", borderRadius: 28, background: "radial-gradient(ellipse at 50% 50%, #0F2E24 0%, #06140F 72%)", color: "#F6F3EC" }}>
            <svg width={size.w} height={size.h} style={{ position: "absolute", inset: 0 }} aria-hidden="true">
                <defs>
                    <radialGradient id="crg" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(127,211,166,0.16)" />
                        <stop offset="100%" stopColor="rgba(127,211,166,0)" />
                    </radialGradient>
                </defs>
                <ellipse cx={cx} cy={cy} rx={rx * 0.7} ry={ry * 0.7} fill="url(#crg)" />
                <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="rgba(191,227,207,0.22)" strokeDasharray="2 8" />
                <ellipse cx={cx} cy={cy} rx={rx * 1.08} ry={ry * 1.08} fill="none" stroke="rgba(191,227,207,0.06)" />
                {(() => {
                    const th = a + (sel / n) * Math.PI * 2
                    return <line x1={cx} y1={cy} x2={cx + Math.cos(th) * rx} y2={cy + Math.sin(th) * ry} stroke="rgba(127,211,166,0.35)" strokeWidth={1} />
                })()}
            </svg>
            {!small && (
                <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: Math.min(560, rx * 1.15), zIndex: 50, pointerEvents: "none", padding: "26px 28px", borderRadius: 24, background: "rgba(6,20,15,0.72)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", border: "1px solid rgba(191,227,207,0.14)", boxShadow: "0 30px 80px -30px rgba(0,0,0,0.7)" }}>{card}</div>
            )}
            {small && <div style={{ position: "absolute", left: 16, right: 16, bottom: 20, zIndex: 50 }}>{card}</div>}
            <div role="tablist" aria-label="Career roles">
                {R.map((r, k) => {
                    const th = a + (k / n) * Math.PI * 2
                    const x = cx + Math.cos(th) * rx
                    const y = cy + Math.sin(th) * ry
                    const depth = (Math.sin(th) + 1) / 2
                    const s = (small ? 0.78 : 0.82) + depth * 0.28
                    const active = sel === k
                    const label = small ? r.org.split(" ")[0] : r.org.split(" (")[0].split(" ·")[0]
                    return (
                        <button key={k} role="tab" aria-selected={active} aria-label={r.title + ", " + r.org} onClick={() => pick(k)} style={{ all: "unset", position: "absolute", left: x, top: y, transform: "translate(-50%,-50%) scale(" + s.toFixed(3) + ")", zIndex: active ? 70 : 55 + Math.round(depth * 10), opacity: active ? 1 : 0.55 + depth * 0.45, cursor: "pointer", borderRadius: 99 }}>
                            <span style={{ display: "flex", alignItems: "center", gap: 10, padding: small ? "8px 12px" : "12px 18px", borderRadius: 99, whiteSpace: "nowrap", background: active ? "#F6F3EC" : "rgba(6,20,15,0.9)", color: active ? "#0E2A22" : "#F6F3EC", border: "1px solid " + (active ? "#F6F3EC" : "rgba(191,227,207,0.24)"), boxShadow: active ? "0 0 46px rgba(127,211,166,0.55)" : "0 10px 30px rgba(0,0,0,0.35)", transition: "background 0.35s, color 0.35s, box-shadow 0.35s" }}>
                                <span style={{ width: 8, height: 8, borderRadius: 8, background: "#7FD3A6", boxShadow: "0 0 10px #7FD3A6" }} />
                                <span style={{ fontFamily: mono, fontSize: 11.5, opacity: 0.7 }}>{r.short}</span>
                                <span style={{ fontSize: small ? 12.5 : 15, fontWeight: 600 }}>{label}</span>
                            </span>
                        </button>
                    )
                })}
            </div>
            {!manual && (
                <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: small ? 12 : 22, textAlign: "center", fontFamily: mono, fontSize: 10.5, letterSpacing: "0.12em", color: "rgba(246,243,236,0.4)", zIndex: 40 }}>
                    TAP ANY ROLE ON THE RING
                </div>
            )}
        </div>
    )
}
