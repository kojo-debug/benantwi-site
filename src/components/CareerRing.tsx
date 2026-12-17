import * as React from "react"
import { motion, AnimatePresence, useMotionValue, useMotionValueEvent, animate, useInView, useReducedMotion } from "framer-motion"

const R = [
    { years: "Current", short: "Now", title: "Founder & CEO", org: "Ramah Solutions LLC", text: "Founded and leads an IT and AI company for startups, small businesses and home health agencies, including the Ramah AI RISE training program.", skills: ["AI agents", "IT services", "AI training", "Venture building"] },
    { years: "2021 to present", short: "2021", title: "Senior IT Operations Manager (Global)", org: "Benchmark IT Services", place: "Consultant", text: "Leads 24/7 application and infrastructure operations for a global professional services firm’s 153-country network.", skills: ["Major incidents", "Disaster recovery", "Change & release", "SOC 2 and IPCR audits", "Global teams"] },
    { years: "2020 to 2021", short: "2020", title: "Senior Systems Administrator", org: "SL Green Realty Corp", place: "New York", text: "Owned system, application and Azure SQL operations, including data masking and encryption, pre-release testing and the content management workflow.", skills: ["Azure SQL", "Data masking & encryption", "Pre-release testing", "Systems operations"] },
    { years: "2017 to 2019", short: "2017", title: "Senior SQL Server Database Engineer", org: "UPS IT World Headquarters", place: "Mahwah, NJ", text: "On-call production DBA for 300+ SQL Server databases on premises and in AWS, in a SOX-governed environment.", skills: ["SQL Server", "AWS", "SOX controls", "On-call production"] },
    { years: "2013 to 2015", short: "2013", title: "Database Administrator / Project Analyst", org: "MR-Tiimi Oy", place: "Helsinki", text: "Provided 24/7 SQL Server support and helped deliver the STGWifi rollout, from requirements through user acceptance testing.", skills: ["SQL Server support", "Requirements", "User acceptance testing"] },
]
type Role = (typeof R)[number]
const N = R.length
const TAU = Math.PI * 2
const FRONT = Math.PI / 2 // the chosen role always comes to the bottom of the ring
const READ_MS = 9000

const Chevron = ({ back }: { back?: boolean }) => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d={back ? "M11 4L6 9l5 5" : "M7 4l5 5-5 5"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

function Detail({ r, showOrg }: { r: Role; showOrg: boolean }) {
    return (
        <>
            <p className="cr-years">{r.years}</p>
            <h3>{r.title}</h3>
            {showOrg && <p className="cr-org">{r.org + (r.place ? ", " + r.place : "")}</p>}
            <p className="cr-text">{r.text}</p>
            <ul>
                {r.skills.map((s) => (
                    <li key={s}>{s}</li>
                ))}
            </ul>
        </>
    )
}

export default function CareerRing() {
    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { amount: 0.3 })
    const reduce = useReducedMotion()
    const uid = React.useId()
    const [size, setSize] = React.useState({ w: typeof window === "undefined" ? 1120 : Math.min(1120, window.innerWidth - 40), h: 760 })
    const [sel, setSel] = React.useState(0)
    const [auto, setAuto] = React.useState(true)
    const [hold, setHold] = React.useState(false)
    const [, redraw] = React.useReducer((x: number) => x + 1, 0)
    const ang = useMotionValue(FRONT - (reduce ? 0 : 1.9))
    useMotionValueEvent(ang, "change", redraw)

    React.useLayoutEffect(() => {
        const el = ref.current
        if (!el) return
        const box = el.getBoundingClientRect()
        setSize({ w: box.width, h: box.height })
        if (typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver((e) => setSize({ w: e[0].contentRect.width, h: e[0].contentRect.height }))
        ro.observe(el)
        return () => ro.disconnect()
    }, [])

    const rotateTo = (k: number) => {
        const cur = ang.get()
        const d = (((FRONT + (k / N) * TAU - cur + Math.PI) % TAU) + TAU) % TAU - Math.PI
        if (reduce) ang.set(cur + d)
        else animate(ang, cur + d, { type: "spring", stiffness: 46, damping: 14 })
    }
    const go = (k: number) => {
        const t = (k + N) % N
        setSel(t)
        rotateTo(t)
    }
    const pick = (k: number) => {
        setAuto(false)
        go(k)
    }

    // turns into place the first time it is seen
    const landed = React.useRef(false)
    React.useEffect(() => {
        if (inView && !landed.current) {
            landed.current = true
            rotateTo(sel)
        }
    }, [inView])

    const small = size.w < 1000
    const playing = auto && !hold && inView && !reduce && !small
    React.useEffect(() => {
        if (!playing) return
        const id = setTimeout(() => go(sel + 1), READ_MS)
        return () => clearTimeout(id)
    }, [playing, sel])

    // drag or swipe to turn the ring
    const drag = React.useRef<{ x: number; a: number; on: boolean } | null>(null)
    const swallow = React.useRef(false)
    const onDown = (e: React.PointerEvent) => {
        if (e.button !== 0) return
        swallow.current = false
        drag.current = { x: e.clientX, a: ang.get(), on: false }
    }
    const onMove = (e: React.PointerEvent) => {
        const d = drag.current
        if (!d) return
        const dx = e.clientX - d.x
        if (!d.on && Math.abs(dx) > 8) {
            d.on = true
            swallow.current = true
            ang.stop()
            e.currentTarget.setPointerCapture(e.pointerId)
        }
        if (d.on) ang.set(d.a - dx * (small ? 0.009 : 0.0045))
    }
    const onUp = () => {
        if (drag.current?.on) pick(Math.round((ang.get() - FRONT) / (TAU / N)) + N * 100)
        drag.current = null
    }
    const onKey = (e: React.KeyboardEvent) => {
        const k = { ArrowRight: sel + 1, ArrowDown: sel + 1, ArrowLeft: sel - 1, ArrowUp: sel - 1, Home: 0, End: N - 1 }[e.key]
        if (k === undefined) return
        e.preventDefault()
        pick(k)
        ref.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[(k + N) % N]?.focus()
    }

    const w = size.w
    const dialH = small ? Math.min(330, Math.max(250, w * 0.62)) : size.h
    const cx = w / 2
    const cy = small ? dialH * 0.46 : dialH * 0.455
    const rx = small ? Math.min(w * 0.37, 290) : Math.min(w * 0.37, 430)
    const ry = small ? dialH * 0.34 : dialH * 0.365
    const a = ang.get()
    const at = (th: number, k = 1) => [cx + Math.cos(th) * rx * k, cy + Math.sin(th) * ry * k]
    const f = (v: number) => v.toFixed(1)
    let ticks = ""
    let marks = ""
    for (let i = 0; i < 120; i++) {
        const th = a + (i / 120) * TAU
        const major = i % 12 === 0
        const [x1, y1] = at(th, small ? 1.1 : 1.07)
        const [x2, y2] = at(th, (small ? 1.1 : 1.07) + (major ? 0.045 : 0.02))
        const seg = "M" + f(x1) + " " + f(y1) + "L" + f(x2) + " " + f(y2)
        if (major) marks += seg
        else ticks += seg
    }
    const arc = (half: number) => {
        const [x1, y1] = at(FRONT + half)
        const [x2, y2] = at(FRONT - half)
        return "M" + f(x1) + " " + f(y1) + "A" + f(rx) + " " + f(ry) + " 0 0 0 " + f(x2) + " " + f(y2)
    }
    const orbit = "M" + f(cx - rx) + " " + f(cy) + "a" + f(rx) + " " + f(ry) + " 0 1 1 " + f(rx * 2) + " 0a" + f(rx) + " " + f(ry) + " 0 1 1 " + f(-rx * 2) + " 0"
    const cur = R[sel]

    return (
        <div
            ref={ref}
            className={"cr" + (small ? " small" : "")}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onClickCapture={(e) => {
                if (!swallow.current) return
                swallow.current = false
                e.stopPropagation()
                e.preventDefault()
            }}
            onMouseEnter={() => setHold(true)}
            onMouseLeave={() => setHold(false)}
            onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
            onBlur={() => setHold(false)}
        >
            <div className="cr-dial" style={{ height: small ? dialH : "100%" }}>
                <svg width={w} height={dialH} aria-hidden="true">
                    <defs>
                        <linearGradient id={uid + "fade"} x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0" stopColor="#fff" stopOpacity=".28" />
                            <stop offset="1" stopColor="#fff" />
                        </linearGradient>
                        <mask id={uid + "m"}>
                            <rect width={w} height={dialH} fill={"url(#" + uid + "fade)"} />
                        </mask>
                        <linearGradient id={uid + "arc"} x1="0" x2="1" y1="0" y2="0">
                            <stop offset="0" stopColor="#7FD3A6" stopOpacity="0" />
                            <stop offset=".5" stopColor="#7FD3A6" />
                            <stop offset="1" stopColor="#7FD3A6" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <g mask={"url(#" + uid + "m)"} fill="none" strokeLinecap="round">
                        <path d={orbit} stroke="rgba(191,227,207,.3)" />
                        <path d={ticks} stroke="rgba(191,227,207,.32)" />
                        <path d={marks} stroke="#7FD3A6" strokeWidth="1.5" />
                    </g>
                    <path d={arc(0.95)} fill="none" stroke={"url(#" + uid + "arc)"} strokeWidth="2.5" />
                    {!reduce && (
                        // keyed by the path: browsers keep the old route when a running animateMotion is edited
                        <g key={orbit}>
                            <circle r="3" fill="#BFE3CF">
                                <animateMotion dur="24s" repeatCount="indefinite" path={orbit} />
                            </circle>
                            <circle r="2" fill="#7FD3A6" opacity=".7">
                                <animateMotion dur="24s" begin="-11s" repeatCount="indefinite" path={orbit} />
                            </circle>
                        </g>
                    )}
                </svg>

                <div role="tablist" aria-label="Career roles" onKeyDown={onKey}>
                    {R.map((r, k) => {
                        const th = a - (k / N) * TAU // the next role sits to the right
                        const [x, y] = at(th)
                        const depth = (Math.sin(th) + 1) / 2
                        const on = sel === k
                        return (
                            <button
                                key={k}
                                type="button"
                                role="tab"
                                id={uid + "t" + k}
                                aria-selected={on}
                                aria-controls={uid + "panel"}
                                aria-label={r.title + ", " + r.org}
                                tabIndex={on ? 0 : -1}
                                className={on ? "on" : ""}
                                onClick={() => pick(k)}
                                style={{ transform: "translate(" + f(x) + "px," + f(y) + "px) translate(-50%,-50%) scale(" + (small ? 0.94 + depth * 0.1 : 0.88 + depth * 0.16).toFixed(3) + ")", zIndex: on ? 70 : 55 + Math.round(depth * 10), opacity: on ? 1 : 0.8 + depth * 0.2 }}
                            >
                                <b>{r.short}</b>
                                {!small && <span>{r.org}</span>}
                            </button>
                        )
                    })}
                </div>

                {small && (
                    <div className="cr-centre" style={{ left: cx, top: cy, width: rx * 1.15 }}>
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.p key={sel} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                                {cur.org}
                                {cur.place && <span>{cur.place}</span>}
                            </motion.p>
                        </AnimatePresence>
                    </div>
                )}
                <div className="cr-ctl">
                    <button type="button" aria-label="Previous role" onClick={() => pick(sel - 1)}>
                        <Chevron back />
                    </button>
                    {!small && !reduce && (
                        <button type="button" aria-label={auto ? "Pause the ring" : "Play the ring"} onClick={() => setAuto(!auto)}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                                {auto ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3l8 5-8 5z" />}
                            </svg>
                            {playing && (
                                <svg key={sel} className="cr-timer" viewBox="0 0 46 46" aria-hidden="true">
                                    <circle cx="23" cy="23" r="22" pathLength="1" style={{ animationDuration: READ_MS + "ms" }} />
                                </svg>
                            )}
                        </button>
                    )}
                    <button type="button" aria-label="Next role" onClick={() => pick(sel + 1)}>
                        <Chevron />
                    </button>
                </div>
            </div>

            <div className="cr-card" style={small ? undefined : { top: cy, width: Math.min(520, rx * 1.12) }}>
                {/* every role is laid out invisibly so the card never changes height */}
                {R.map((r, k) => (
                    <div key={k} className="cr-detail sizer" aria-hidden="true">
                        <Detail r={r} showOrg={!small} />
                    </div>
                ))}
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={sel} className="cr-detail" role="tabpanel" id={uid + "panel"} aria-labelledby={uid + "t" + sel} aria-live={auto ? "off" : "polite"} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
                        <Detail r={cur} showOrg={!small} />
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    )
}
