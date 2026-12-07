// Edit these in one place when contact details or the domain change.
export const SITE = {
    email: "b.antwi@outlook.com",
    linkedin: "https://www.linkedin.com/in/ben-antwi/",
    ramah: "https://www.ramahsolutions.com",
}

// Builds an internal link that works whether the site lives at the domain root or in a sub-folder preview.
export const url = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, "")
