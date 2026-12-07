import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { resolve } from "path"

const pages = ["index", "about/index", "expertise/index", "ai-lab/index", "impact/index", "experience/index", "ventures/index", "ministry/index", "404"]

export default defineConfig({
    base: process.env.BASE || "/",
    plugins: [react()],
    build: {
        rollupOptions: {
            input: Object.fromEntries(pages.map((p) => [p.replace("/index", "") || "index", resolve(__dirname, p + ".html")])),
        },
    },
})
