import * as React from "react"
import { motion } from "framer-motion"
import { useInView } from "./Layout"

const STEPS = [
    { t: "02:14", tag: "ALERT", color: "#F2C48D", text: "Payment API latency above 2s threshold" },
    { t: "02:14", tag: "AGENT", color: "#7FD3A6", text: "Correlated 3 signals → database connection pool exhausted" },
    { t: "02:15", tag: "AGENT", color: "#7FD3A6", text: "Drafted runbook: recycle pool, scale to 3 nodes, notify owners" },
    { t: "02:15", tag: "HUMAN", color: "#F6F3EC", text: "Incident commander approved → executing" },
    { t: "02:17", tag: "RESOLVED", color: "#BFE3CF", text: "Service restored · RCA draft attached · audit trail saved" },
]

export default function OpsTerminal() {
    const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 })
    const [step, setStep] = React.useState(0)
    const [chars, setChars] = React.useState(0)
    React.useEffect(() => {
        if (!inView) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setStep(STEPS.length - 1)
            setChars(999)
            return
        }
        const cur = STEPS[step]
        let id: number
        if (chars < cur.text.length) id = window.setTimeout(() => setChars((c) => Math.min(cur.text.length, c + 2)), 24)
        else if (step < STEPS.length - 1)
            id = window.setTimeout(() => {
                setStep((s) => s + 1)
                setChars(0)
            }, 650)
        else
            id = window.setTimeout(() => {
                setStep(0)
                setChars(0)
            }, 5000)
        return () => clearTimeout(id)
    }, [inView, step, chars])
    return (
        <div ref={ref} className="terminal" role="img" aria-label="Illustrative example: an AI agent triages a payment API latency alert, drafts a runbook, an incident commander approves it, and service is restored in three minutes.">
            <div className="term-bar">
                <span className="dot" style={{ background: "#C98B6B" }} />
                <span className="dot" style={{ background: "#C9B46B" }} />
                <span className="dot" style={{ background: "#6BC99A" }} />
                <span className="term-title">ops-agent · incident workflow</span>
                <span className="term-live">
                    <i /> LIVE
                </span>
            </div>
            <div className="term-body" aria-hidden="true">
                {STEPS.slice(0, step + 1).map((s, i) => (
                    <motion.div key={i} className="term-row" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                        <span className="term-time">{s.t}</span>
                        <span className="term-tag" style={{ color: s.color }}>
                            {s.tag}
                        </span>
                        <span className="term-text" style={{ color: i === step ? "#F6F3EC" : "rgba(246,243,236,0.7)" }}>
                            {i < step ? s.text : s.text.slice(0, chars)}
                            {i === step && <span className="caret" />}
                        </span>
                    </motion.div>
                ))}
            </div>
            <div className="term-foot">Illustrative example of an agent-assisted incident workflow</div>
        </div>
    )
}
