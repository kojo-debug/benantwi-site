import * as React from "react"
import { useInView } from "./Layout"

// A symbolic field of 52 lights: one for each church planted (50+). Not a map.
function rand(seed: number) {
    let s = seed
    return () => {
        s = (s * 16807) % 2147483647
        return (s - 1) / 2147483646
    }
}
const r = rand(20090)
const DOTS = Array.from({ length: 52 }).map((_, i) => {
    const a = r() * Math.PI * 2
    const d = Math.pow(r(), 0.65)
    return { x: 300 + Math.cos(a) * d * 255, y: 210 + Math.sin(a) * d * 165, s: 2.5 + r() * 3, delay: i * 45 + Math.round(r() * 200) }
})

export default function OutreachField() {
    const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })
    return (
        <div ref={ref} className={"field" + (inView ? " on" : "")}>
            <svg viewBox="0 0 600 420" role="img" aria-label="Fifty-two points of light, one for each church planted in rural Ghana">
                <defs>
                    <radialGradient id="fg" cx="50%" cy="50%" r="50%">
                        <stop offset="0" stopColor="rgba(127,211,166,0.28)" />
                        <stop offset="1" stopColor="rgba(127,211,166,0)" />
                    </radialGradient>
                </defs>
                <ellipse cx="300" cy="210" rx="290" ry="200" fill="url(#fg)" />
                {[0.35, 0.7, 1].map((k) => (
                    <ellipse key={k} cx="300" cy="210" rx={270 * k} ry={180 * k} fill="none" stroke="rgba(191,227,207,0.1)" strokeDasharray="2 7" />
                ))}
                {DOTS.map((d, i) => (
                    <line key={"l" + i} className="f-line" x1="300" y1="210" x2={d.x} y2={d.y} style={{ transitionDelay: d.delay + "ms" }} />
                ))}
                {DOTS.map((d, i) => (
                    <g key={i} className="f-dot" style={{ transitionDelay: d.delay + "ms" }}>
                        <circle cx={d.x} cy={d.y} r={d.s * 2.6} fill="rgba(127,211,166,0.16)" />
                        <circle cx={d.x} cy={d.y} r={d.s} fill={i % 7 ? "#7FD3A6" : "#F6F3EC"} />
                    </g>
                ))}
                <circle cx="300" cy="210" r="34" fill="#F6F3EC" />
                <text x="300" y="207" textAnchor="middle" className="f-year">
                    2009
                </text>
                <text x="300" y="222" textAnchor="middle" className="f-cap">
                    FOUNDED
                </text>
            </svg>
        </div>
    )
}
