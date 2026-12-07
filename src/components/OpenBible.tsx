import * as React from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

// King James Version (public domain)
const VERSES = [
    { ref: "Micah 6:8", text: "He hath shewed thee, O man, what is good; and what doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?" },
    { ref: "Colossians 3:23", text: "And whatsoever ye do, do it heartily, as to the Lord, and not unto men." },
    { ref: "Matthew 5:16", text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven." },
]
const gold = "#C9A45C"

function TextLines({ n, short }: { n: number; short?: boolean }) {
    return (
        <div aria-hidden="true" style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {Array.from({ length: n }).map((_, i) => (
                <span key={i} style={{ height: 3, borderRadius: 2, background: "rgba(14,42,34,0.12)", width: short && i === n - 1 ? "55%" : 100 - ((i * 13) % 18) + "%" }} />
            ))}
        </div>
    )
}

export default function OpenBible() {
    const [i, setI] = React.useState(0)
    const [paused, setPaused] = React.useState(false)
    const reduce = useReducedMotion()
    React.useEffect(() => {
        if (paused || reduce) return
        const id = setTimeout(() => setI((x) => (x + 1) % VERSES.length), 7000)
        return () => clearTimeout(id)
    }, [i, paused, reduce])
    const v = VERSES[i]
    return (
        <figure className="bible" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-label={"Open Bible showing " + v.ref + ", King James Version"}>
            <motion.div className="bible-book" initial={{ opacity: 0, rotateX: 25, y: 30 }} whileInView={{ opacity: 1, rotateX: 12, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} whileHover={reduce ? undefined : { rotateX: 4, y: -4 }}>
                <div className="bible-cover" aria-hidden="true" />
                <div className="bible-stack" aria-hidden="true" />
                <div className="bible-pages">
                    <div className="bible-page left">
                        <span className="bible-cross" aria-hidden="true">
                            <svg width="22" height="28" viewBox="0 0 22 28" fill="none">
                                <path d="M11 1v26M3 9h16" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />
                            </svg>
                        </span>
                        <span className="bible-title">HOLY BIBLE</span>
                        <span className="bible-sub">King James Version</span>
                        <span className="bible-rule" aria-hidden="true" />
                        <TextLines n={6} short />
                    </div>
                    <div className="bible-gutter" aria-hidden="true" />
                    <div className="bible-page right">
                        <AnimatePresence mode="wait">
                            <motion.div key={i} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="bible-verse">
                                <span className="bible-ref">{v.ref.toUpperCase()}</span>
                                <blockquote>{v.text}</blockquote>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
                <motion.span className="bible-ribbon" aria-hidden="true" animate={reduce ? undefined : { rotate: [0, 2.5, 0, -2, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
            </motion.div>
            <figcaption className="bible-nav">
                {VERSES.map((x, k) => (
                    <button key={x.ref} onClick={() => setI(k)} aria-label={"Show " + x.ref} aria-pressed={k === i} className={k === i ? "on" : ""}>
                        {x.ref}
                    </button>
                ))}
            </figcaption>
        </figure>
    )
}
