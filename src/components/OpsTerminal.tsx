import * as React from "react"
import { useInView } from "./Layout"

const STEPS = [
    { t: "02:14", tag: "Alert", color: "#F2C48D", text: "Payment API is taking more than 2 seconds to respond" },
    { t: "02:14", tag: "Agent", color: "#7FD3A6", text: "Connected 3 signals: the database connection pool is full" },
    { t: "02:15", tag: "Agent", color: "#7FD3A6", text: "Drafted a runbook: recycle the pool, scale to 3 nodes, notify the owners" },
    { t: "02:15", tag: "Person", color: "#F6F3EC", text: "Incident commander approved the runbook" },
    { t: "02:17", tag: "Resolved", color: "#BFE3CF", text: "Service restored. Root cause draft attached, audit trail saved" },
]

export default function OpsTerminal() {
    const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 })
    const [step, setStep] = React.useState(0)
    React.useEffect(() => {
        if (!inView) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setStep(STEPS.length - 1)
            return
        }
        const last = step === STEPS.length - 1
        const id = window.setTimeout(() => setStep(last ? 0 : step + 1), last ? 6000 : 1500)
        return () => clearTimeout(id)
    }, [inView, step])
    return (
        <div ref={ref} className="terminal" role="img" aria-label="Illustrative example: an AI agent triages a payment API latency alert, drafts a runbook, an incident commander approves it, and service is restored in three minutes.">
            <p className="term-bar">Illustrative example, 2:14 to 2:17 a.m.</p>
            {/* every step is always there, so the box is never empty; the current one lights up */}
            <div className="term-body" aria-hidden="true">
                {STEPS.map((s, i) => (
                    <div key={i} className={"term-row" + (i <= step ? " on" : "") + (i === step ? " now" : "")}>
                        <span className="term-time">{s.t}</span>
                        <span className="term-tag" style={{ color: s.color }}>
                            {s.tag}
                        </span>
                        <span className="term-text">{s.text}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
