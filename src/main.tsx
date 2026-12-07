import * as React from "react"
import { createRoot } from "react-dom/client"
import "./styles.css"
import "./pages.css"
import { HASH_MODE } from "./site"
import { Home, About, Expertise, AILab, Impact, Experience, Ventures, Ministry, NotFound } from "./pages"

const VIEWS: Record<string, React.ComponentType> = {
    home: Home,
    about: About,
    expertise: Expertise,
    "ai-lab": AILab,
    impact: Impact,
    experience: Experience,
    ventures: Ventures,
    ministry: Ministry,
    "404": NotFound,
}

const el = document.getElementById("root")!

function HashApp() {
    const read = () => (location.hash.replace("#", "") || "home")
    const [page, setPage] = React.useState(read() === "contact" ? "home" : read())
    React.useEffect(() => {
        const on = () => {
            const h = read()
            if (h === "contact") {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                return
            }
            setPage(h)
            window.scrollTo(0, 0)
        }
        window.addEventListener("hashchange", on)
        return () => window.removeEventListener("hashchange", on)
    }, [])
    const View = VIEWS[page] || NotFound
    return <View key={page} />
}

const View = VIEWS[el.dataset.page || "home"] || NotFound
createRoot(el).render(<React.StrictMode>{HASH_MODE ? <HashApp /> : <View />}</React.StrictMode>)
