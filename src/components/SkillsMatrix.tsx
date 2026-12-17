import * as React from "react"

const G = [
    { n: "01", title: "Operations leadership", line: "Running global, 24/7 service delivery", items: ["IT Operations Leadership", "Global Team Leadership", "ITSM & SLA Governance", "Change & Release Management", "Vendor Escalation"] },
    { n: "02", title: "Incident & resilience", line: "Keeping critical systems up, and bringing them back fast", items: ["Major Incident Management", "Problem Management", "Disaster Recovery", "Business Continuity"] },
    { n: "03", title: "AI & automation", line: "Practical AI that removes repetitive work", items: ["AI Agent Development", "AI in IT Operations", "PowerShell Automation", "AI Training (Ramah AI RISE)"] },
    { n: "04", title: "Platforms & governance", line: "The foundations everything runs on", items: ["Microsoft Azure", "SQL Server 2005–2019", "SOC 2 & IPCR Audit Readiness", "SOX Controls"] },
]
const CERT = [
    { y: "2025", t: "Project Management Professional (PMP)", o: "Project Management Institute" },
    { y: "2018", t: "Professional Scrum Master I (PSM I)", o: "Scrum.org" },
]
const EDU = [
    { y: "2021", t: "Post Graduate Program in Cloud Computing", o: "The University of Texas at Austin, McCombs School of Business" },
    { y: "2017", t: "M.S. Technology Management, IT & Big Data", o: "University of Bridgeport" },
    { y: "2014", t: "B.B.A. Business Information Technology", o: "Haaga-Helia University of Applied Sciences, Helsinki, Finland" },
]

function List({ label, rows }: { label: string; rows: { y: string; t: string; o: string }[] }) {
    return (
        <div className="cred-list">
            <h3 className="cred-label">{label}</h3>
            {rows.map((r) => (
                <div key={r.t} className="cred-row">
                    <span className="cred-year">{r.y}</span>
                    <div>
                        <div className="cred-title">{r.t}</div>
                        <div className="cred-org">{r.o}</div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default function SkillsMatrix() {
    return (
        <div className="skills">
            <div className="skills-grid">
                {G.map((g) => (
                    <article key={g.n} className="skill-card">
                        <div className="skill-head">
                            <h3 className="h3">{g.title}</h3>
                            <span className="skill-n">{g.n}</span>
                        </div>
                        <p className="skill-line">{g.line}</p>
                        <ul className="chips">
                            {g.items.map((s) => (
                                <li key={s}>{s}</li>
                            ))}
                        </ul>
                        <span className="skill-bar" aria-hidden="true" />
                    </article>
                ))}
            </div>
            <div className="creds">
                <List label="Certifications" rows={CERT} />
                <List label="Education" rows={EDU} />
            </div>
        </div>
    )
}
