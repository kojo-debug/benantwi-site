// Edit these in one place when contact details or the domain change.
export const SITE = {
    email: "info@benantwi.com",
    linkedin: "https://www.linkedin.com/in/ben-antwi/",
    ramah: "https://www.ramahsolutions.com",
    rise: "https://www.ramahsolutions.com/#ai-training", // AI training page with the waitlist form
}

// Builds an internal link that works whether the site lives at the domain root or in a sub-folder preview.
export const HASH_MODE = import.meta.env.VITE_HASH === "1"
export const url = (p: string) => {
    if (HASH_MODE) {
        if (/\.[a-z]+$/.test(p)) return "./" + p.replace(/^\//, "")
        const k = p.replace(/\//g, "")
        return "#" + (k || "home")
    }
    return import.meta.env.BASE_URL + p.replace(/^\//, "")
}
