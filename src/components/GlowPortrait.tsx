import * as React from "react"
import { url } from "../site"
import { motion, useMotionValue, useSpring, useTransform, useInView, useReducedMotion } from "framer-motion"

export default function GlowPortrait({ src = url("/portrait.jpg") }: { src?: string }) {
    const ref = React.useRef<HTMLDivElement>(null)
    const [hover, setHover] = React.useState(false)
    const inView = useInView(ref)
    const reduce = useReducedMotion()
    const mx = useMotionValue(0.5)
    const my = useMotionValue(0.35)
    const sx = useSpring(mx, { stiffness: 110, damping: 18 })
    const sy = useSpring(my, { stiffness: 110, damping: 18 })
    const rotY = useTransform(sx, [0, 1], [-10, 10])
    const rotX = useTransform(sy, [0, 1], [9, -9])
    const glow = useTransform([sx, sy], (v: number[]) => "radial-gradient(380px circle at " + (v[0] * 100).toFixed(1) + "% " + (v[1] * 100).toFixed(1) + "%, rgba(127,211,166,0.55), rgba(127,211,166,0.12) 45%, rgba(127,211,166,0) 70%)")
    const sheen = useTransform([sx, sy], (v: number[]) => "radial-gradient(260px circle at " + (v[0] * 100).toFixed(1) + "% " + (v[1] * 100).toFixed(1) + "%, rgba(246,243,236,0.22), rgba(246,243,236,0) 60%)")
    const rim = useTransform([sx, sy], (v: number[]) => "conic-gradient(from " + Math.round(Math.atan2(v[1] - 0.5, v[0] - 0.5) * 57.3 + 90) + "deg, rgba(127,211,166,0.9), rgba(127,211,166,0.05) 30%, rgba(127,211,166,0.05) 70%, rgba(127,211,166,0.9))")
    React.useEffect(() => {
        if (hover || !inView || reduce) return
        let t = 0
        const id = setInterval(() => {
            t += 0.03
            mx.set(0.5 + Math.cos(t) * 0.22)
            my.set(0.38 + Math.sin(t * 1.3) * 0.16)
        }, 40)
        return () => clearInterval(id)
    }, [hover, inView, reduce])
    const onMove = (e: React.PointerEvent) => {
        if (e.pointerType !== "mouse") return
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
    }
    return (
        <div ref={ref} onPointerMove={onMove} onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)} onPointerLeave={() => setHover(false)} style={{ width: "100%", height: "100%", perspective: 1100, position: "relative" }}>
            <motion.div aria-hidden="true" style={{ position: "absolute", inset: -40, background: glow, filter: "blur(30px)", opacity: 0.9, borderRadius: 60 }} />
            <motion.div style={{ position: "absolute", inset: 0, rotateX: reduce ? 0 : rotX, rotateY: reduce ? 0 : rotY, transformStyle: "preserve-3d", borderRadius: 28, padding: 1.5, background: rim }}>
                <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 27, overflow: "hidden", background: "#0B1F18" }}>
                    <img src={src} alt="Portrait of Benjamin Antwi" width={960} height={960} draggable={false} fetchPriority="high" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block", userSelect: "none" }} />
                    <motion.div aria-hidden="true" style={{ position: "absolute", inset: 0, background: sheen, mixBlendMode: "soft-light" }} />
                    <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(6,20,15,0) 55%, rgba(6,20,15,0.75) 100%)" }} />
                    <div style={{ position: "absolute", left: 20, right: 20, bottom: 20, display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", borderRadius: 14, background: "rgba(6,20,15,0.55)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", border: "1px solid rgba(191,227,207,0.18)", transform: "translateZ(40px)" }}>
                        <motion.span animate={{ scale: [1, 1.5, 1], opacity: [1, 0.6, 1] }} transition={{ duration: 1.8, repeat: Infinity }} style={{ width: 8, height: 8, borderRadius: 8, background: "#7FD3A6", boxShadow: "0 0 12px #7FD3A6", flexShrink: 0 }} />
                        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                            <span style={{ fontFamily: "var(--serif)", fontSize: 22, color: "#F6F3EC", lineHeight: 1 }}>Benjamin Antwi</span>
                            <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.08em", color: "#BFE3CF", lineHeight: 1.3 }}>AI · OPERATIONS · INCIDENT MANAGEMENT</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
