# SEPC Website

**Student Electric Propulsion Consortium** — database of student EP teams and their projects.

🌐 **Live site:** https://student-electric-propulsion-consortium.github.io/sepc-website/

---

## Structure

```
sepc-website/
├── index.html                  ← Home page
├── css/
│   └── main.css                ← All styles (design system)
├── js/
│   └── data.js                 ← ★ ALL CONTENT LIVES HERE ★
├── projects/
│   ├── index.html              ← Projects listing (filter by type)
│   ├── _template.html          ← Template (copy to add a new project page)
│   ├── stargate.html
│   ├── rhepg-git.html
│   └── ioni-het.html
└── organizations/
    ├── index.html              ← Org listing
    ├── _template.html          ← Template (copy to add a new org page)
    ├── uah-epc.html
    ├── rose-hulman-epg.html
    └── uiuc-ioni.html
```

---

## Adding a New Project

1. **Open `js/data.js`** and add an entry to the `projects` array:

```js
{
  id: "my-project-slug",       // must match the .html filename
  name: "Project Display Name",
  orgId: "org-id",             // must match an org in organizations[]
  type: "HET",                 // GIT | HET | PPT | Electrospray | Resistojet | Arcjet | Other
  subtypes: ["low power"],
  activeYears: { start: 2024, end: null }, // null = Present
  description: "Full project description...",
  stats: [
    { label: "Budget", value: "$8,400" },
    { label: "Team Members", value: "10" }
  ],
  papers: [
    { title: "Paper title", venue: "AIAA SciTech", year: 2025, url: "https://..." }
  ],
  news: [
    { title: "Article headline", source: "Publication", year: 2025, url: "https://..." }
  ],
  gallery: [
    { src: "../assets/images/my-project-photo.jpg", caption: "Test firing, Jan 2025" }
  ]
}
```

2. **Copy `_template.html`** to a new file named `<your-id>.html` in `projects/`.

3. **Add gallery images** (if any) to `assets/images/`.

---

## Adding a New Organization

1. **Open `js/data.js`** and add an entry to the `organizations` array:

```js
{
  id: "org-slug",
  name: "Full Team Name",
  shortName: "ABBREV",
  university: "University of Somewhere",
  universityUrl: "https://university.edu",
  universityDomain: "university.edu",
  foundedYear: 2023,
  description: "Team description...",
  logo: "../assets/logos/org-logo.png",   // or null
  website: "https://teamwebsite.com",
  socials: [
    { type: "linkedin", label: "LinkedIn", href: "https://linkedin.com/..." },
    { type: "instagram", label: "@handle", href: "https://instagram.com/..." }
  ],
  contact: "team@university.edu",
  sponsors: ["Sponsor Name", "Another Sponsor"],
  projects: ["project-id-1", "project-id-2"]
}
```

2. **Copy `_template.html`** to a new file named `<org-slug>.html` in `organizations/`.

---

## Thruster Types

| Tag | Meaning |
|-----|---------|
| `GIT` | Gridded Ion Thruster |
| `HET` | Hall Effect Thruster |
| `PPT` | Pulsed Plasma Thruster |
| `Electrospray` | Electrospray / FEEP |
| `Resistojet` | Resistojet |
| `Arcjet` | Arcjet |
| `Other` | Other / TBD |

---

## Local Development

No build step required — it's plain HTML/CSS/JS.

```bash
# Python simple server
python3 -m http.server 8080

# Then open http://localhost:8080
```

---

## Contributing

Submit PRs with new project/org data and any gallery images. All content is in `js/data.js`.
