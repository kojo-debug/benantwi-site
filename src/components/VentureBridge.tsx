import * as React from "react"
import { motion } from "framer-motion"
import { SITE } from "../site"

type V = { name: string; status: string; line: string }
const US: V[] = [
    { name: "TexBrief", status: "In development", line: "Bid intelligence for contractors" },
    { name: "BNI CAMs", status: "Property operations", line: "HOA common-area maintenance" },
    { name: "Ramah AI RISE", status: "Training program", line: "AI training for non-coders" },
]
const GH: V[] = [
    { name: "GhanaAlert", status: "In development", line: "Emergency alerting for families" },
    { name: "Ayekoo", status: "In development", line: "Verified artisans marketplace" },
    { name: "PassMate", status: "In development", line: "AI exam prep for the BECE" },
]
const mono = "var(--mono)"
const serif = "var(--serif)"
const ease = [0.22, 1, 0.36, 1] as const
const dotGrid = "radial-gradient(rgba(191,227,207,0.13) 1px, transparent 1.4px)"

function Card({ v, d, hot, onHover }: { v: V; d: number; hot: boolean; onHover: (s: string | null) => void }) {
    return (
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, delay: d, ease }} onHoverStart={() => onHover(v.name)} onHoverEnd={() => onHover(null)} style={{ display: "flex", flexDirection: "column", gap: 4, padding: "12px 16px", borderRadius: 14, background: hot ? "rgba(20,60,45,0.95)" : "rgba(6,20,15,0.85)", border: "1px solid " + (hot ? "rgba(127,211,166,0.55)" : "rgba(191,227,207,0.16)"), boxShadow: hot ? "0 0 36px rgba(127,211,166,0.25)" : "none", backdropFilter: "blur(6px)", transition: "background 0.3s, border-color 0.3s, box-shadow 0.3s", width: 250, maxWidth: "100%", boxSizing: "border-box" }}>
            <span style={{ fontSize: 15.5, fontWeight: 600, color: "#F6F3EC" }}>{v.name}</span>
            <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: "0.06em", color: "#BFE3CF" }}>{v.status.toUpperCase()}</span>
            <span style={{ fontSize: 12.5, color: "rgba(246,243,236,0.62)", lineHeight: 1.4 }}>{v.line}</span>
        </motion.div>
    )
}

function Hub({ small }: { small?: boolean }) {
    return (
        <motion.a href={SITE.ramah} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.6, ease }} whileHover={{ scale: 1.04 }} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: small ? "14px 24px" : "16px 30px", borderRadius: 99, background: "#F6F3EC", textDecoration: "none", boxShadow: "0 0 0 8px rgba(191,227,207,0.1), 0 0 60px 10px rgba(127,211,166,0.35)", whiteSpace: "nowrap" }}>
            <span style={{ fontFamily: serif, fontSize: small ? 24 : 28, lineHeight: 1, color: "#0E2A22" }}>Ramah Solutions</span>
            <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: "0.1em", color: "#1E7A52" }}>THE HUB · OPERATING ↗</span>
        </motion.a>
    )
}

export default function VentureBridge() {
    const ref = React.useRef<HTMLDivElement>(null)
    const [s, setS] = React.useState({ w: 1120, h: 660 })
    const [hot, setHot] = React.useState<string | null>(null)
    React.useEffect(() => {
        const el = ref.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver((e) => setS({ w: e[0].contentRect.width, h: e[0].contentRect.height }))
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    const small = s.w < 760

    if (small) {
        const Region = ({ label, sub, list, d }: { label: string; sub: string; list: V[]; d: number }) => (
            <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <motion.span animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ width: 12, height: 12, borderRadius: 12, background: "#7FD3A6", boxShadow: "0 0 18px #7FD3A6" }} />
                    <span style={{ fontFamily: serif, fontSize: 30, color: "#F6F3EC" }}>{label}</span>
                </div>
                <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: "0.12em", color: "rgba(246,243,236,0.5)", marginTop: -6 }}>{sub}</span>
                {list.map((v, k) => (
                    <Card key={v.name} v={v} d={d + k * 0.1} hot={hot === v.name} onHover={setHot} />
                ))}
            </div>
        )
        const Link = () => (
            <div aria-hidden="true" style={{ position: "relative", width: 2, height: 54, background: "rgba(127,211,166,0.2)", overflow: "hidden" }}>
                <motion.div animate={{ y: [-20, 60] }} transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }} style={{ width: 2, height: 20, background: "linear-gradient(180deg, rgba(127,211,166,0), #7FD3A6)" }} />
            </div>
        )
        return (
            <div ref={ref} style={{ width: "100%", borderRadius: 24, background: "#06140F", backgroundImage: dotGrid, backgroundSize: "18px 18px", border: "1px solid rgba(191,227,207,0.12)", padding: "28px 16px", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", overflow: "hidden" }}>
                <Region label="Texas" sub="UNITED STATES" list={US} d={0.1} />
                <Link />
                <Hub small />
                <Link />
                <Region label="Ghana" sub="WEST AFRICA" list={GH} d={0.3} />
            </div>
        )
    }

    const W = s.w
    const H = s.h
    const tx = W * 0.25
    const ty = H * 0.42
    const gx = W * 0.75
    const gy = H * 0.42
    const hx = W * 0.5
    const hy = H * 0.15
    const cyCtrl = 2 * hy - (ty + gy) / 2
    const arcPath = "M " + tx + " " + ty + " Q " + hx + " " + cyCtrl + " " + gx + " " + gy
    const rowsY = [H * 0.5, H * 0.65, H * 0.8]
    const cardW = 250
    const lx = Math.max(24, tx - cardW / 2 - 40)
    const rxp = Math.min(W - 24 - cardW, gx - cardW / 2 + 40)
    return (
        <div ref={ref} style={{ width: "100%", height: 660, position: "relative", borderRadius: 28, overflow: "hidden", background: "#06140F", border: "1px solid rgba(191,227,207,0.12)" }}>
            <div aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "50%", backgroundImage: dotGrid, backgroundSize: "18px 18px", maskImage: "radial-gradient(ellipse at 45% 55%, black 20%, transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 45% 55%, black 20%, transparent 70%)" }} />
            <div aria-hidden="true" style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "50%", backgroundImage: dotGrid, backgroundSize: "18px 18px", maskImage: "radial-gradient(ellipse at 55% 55%, black 20%, transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 55% 55%, black 20%, transparent 70%)" }} />
            <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "8%", bottom: "8%", width: 1, background: "linear-gradient(180deg, rgba(191,227,207,0), rgba(191,227,207,0.14), rgba(191,227,207,0))" }} />
            <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden="true">
                <defs>
                    <linearGradient id="vbg" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="#7FD3A6" stopOpacity="0.8" />
                        <stop offset="0.5" stopColor="#F6F3EC" stopOpacity="0.9" />
                        <stop offset="1" stopColor="#7FD3A6" stopOpacity="0.8" />
                    </linearGradient>
                </defs>
                <path d={arcPath} stroke="rgba(127,211,166,0.12)" strokeWidth={14} fill="none" strokeLinecap="round" />
                <motion.path d={arcPath} stroke="url(#vbg)" strokeWidth={1.6} fill="none" strokeLinecap="round" initial={{ pathLength: 0 } as any} whileInView={{ pathLength: 1 } as any} viewport={{ once: true }} transition={{ duration: 1.8, ease }} />
                {[0, 1, 2].map((k) => (
                    <circle key={"a" + k} r={3.5} fill="#F6F3EC" style={{ filter: "drop-shadow(0 0 6px #7FD3A6)" }}>
                        <animateMotion dur="4.5s" begin={k * 1.5 + "s"} repeatCount="indefinite" path={arcPath} />
                    </circle>
                ))}
                {[0, 1].map((k) => (
                    <circle key={"b" + k} r={3} fill="#7FD3A6">
                        <animateMotion dur="5.5s" begin={k * 2.7 + "s"} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path={arcPath} />
                    </circle>
                ))}
                {US.map((v, k) => {
                    const y = rowsY[k] + 30
                    const x2 = lx + cardW
                    const on = hot === v.name
                    return <path key={v.name} d={"M " + tx + " " + ty + " C " + tx + " " + (ty + 60) + ", " + (x2 + 30) + " " + y + ", " + x2 + " " + y} stroke={on ? "#7FD3A6" : "rgba(127,211,166,0.3)"} strokeWidth={on ? 1.6 : 1} fill="none" strokeDasharray={on ? "0" : "3 5"} />
                })}
                {GH.map((v, k) => {
                    const y = rowsY[k] + 30
                    const on = hot === v.name
                    return <path key={v.name} d={"M " + gx + " " + gy + " C " + gx + " " + (gy + 50) + ", " + (rxp - 30) + " " + y + ", " + rxp + " " + y} stroke={on ? "#7FD3A6" : "rgba(127,211,166,0.3)"} strokeWidth={on ? 1.6 : 1} fill="none" strokeDasharray={on ? "0" : "3 5"} />
                })}
            </svg>
            {[
                { x: tx, y: ty, label: "Texas", sub: "UNITED STATES" },
                { x: gx, y: gy, label: "Ghana", sub: "WEST AFRICA" },
            ].map((p, k) => (
                <div key={p.label} style={{ position: "absolute", left: p.x, top: p.y, transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <motion.div aria-hidden="true" animate={{ scale: [1, 2.4], opacity: [0.5, 0] }} transition={{ duration: 2.2, repeat: Infinity, delay: k * 1.1 }} style={{ position: "absolute", width: 18, height: 18, borderRadius: 18, border: "1px solid #7FD3A6" }} />
                    <div aria-hidden="true" style={{ width: 18, height: 18, borderRadius: 18, background: "#7FD3A6", boxShadow: "0 0 24px 4px rgba(127,211,166,0.6)" }} />
                    <div style={{ position: "absolute", bottom: 26, display: "flex", flexDirection: "column", alignItems: "center", whiteSpace: "nowrap" }}>
                        <span style={{ fontFamily: serif, fontSize: 40, lineHeight: 1, color: "#F6F3EC" }}>{p.label}</span>
                        <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: "0.14em", color: "rgba(246,243,236,0.5)", marginTop: 6 }}>{p.sub}</span>
                    </div>
                </div>
            ))}
            <div style={{ position: "absolute", left: hx, top: hy, transform: "translate(-50%,-50%)" }}>
                <Hub />
            </div>
            {US.map((v, k) => (
                <div key={v.name} style={{ position: "absolute", left: lx, top: rowsY[k] }}>
                    <Card v={v} d={1 + k * 0.15} hot={hot === v.name} onHover={setHot} />
                </div>
            ))}
            {GH.map((v, k) => (
                <div key={v.name} style={{ position: "absolute", left: rxp, top: rowsY[k] }}>
                    <Card v={v} d={1.3 + k * 0.15} hot={hot === v.name} onHover={setHot} />
                </div>
            ))}
        </div>
    )
}
