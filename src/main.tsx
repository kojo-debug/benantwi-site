import * as React from "react"
import { createRoot } from "react-dom/client"
import "./styles.css"
import "./pages.css"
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
const View = VIEWS[el.dataset.page || "home"] || NotFound
createRoot(el).render(
    <React.StrictMode>
        <View />
    </React.StrictMode>
)
