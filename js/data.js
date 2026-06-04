// ============================================================
// SEPC DATABASE — Edit this file to add/update all content
// ============================================================

const SEPC_DATA = {

  // ── ORGANIZATIONS ─────────────────────────────────────────
  organizations: [
    {
      id: "uah-epc",
      name: "UAH Electric Propulsion Club",
      shortName: "UAH EPC",
      university: "University of Alabama in Huntsville",
      universityUrl: "https://www.uah.edu",
      universityDomain: "uah.edu",
      foundedYear: 2021,
      description: "The Electric Propulsion Club at UAH is an independent student research organization working in the fields of electric propulsion and plasma physics. Consisting entirely of undergraduates, the team focuses on the development of novel gridded ion thrusters for small satellite applications in low Earth and geostationary orbits. Their STARGATE program has been recognized internationally, including a presentation at the 75th International Astronautical Congress in Milan and first place at the 2025 AIAA Region II Student Conference.",
      logo: null,
      website: null,
      socials: [],
      contact: null,
      sponsors: [],
      projects: ["stargate"]
    },
    {
      id: "rose-hulman-epg",
      name: "Rose-Hulman Electric Propulsion Group",
      shortName: "RHEPG",
      university: "Rose-Hulman Institute of Technology",
      universityUrl: "https://www.rose-hulman.edu",
      universityDomain: "rose-hulman.edu",
      foundedYear: 2022,
      description: "The Rose-Hulman Electric Propulsion Group is a fully undergraduate-led research team that became the nation's first undergraduate team to successfully ignite a gridded ion thruster. Founded by Ishaan Mishra as part of the Noblitt Scholars Program, the group conducts independent research with limited faculty oversight, giving students direct ownership of complex propulsion engineering challenges from concept through testing.",
      logo: null,
      website: null,
      socials: [],
      contact: null,
      sponsors: [],
      projects: ["rhepg-git"]
    },
    {
      id: "uiuc-ioni",
      name: "Electric Propulsion Initiative",
      shortName: "ION-I",
      university: "University of Illinois Urbana-Champaign",
      universityUrl: "https://illinois.edu",
      universityDomain: "illinois.edu",
      foundedYear: 2022,
      description: "The Electric Propulsion Initiative (ION-I) at UIUC provides undergraduate students with early access to a research environment in electric propulsion through hands-on development challenges. The organization focuses on the development of the first student-built electric propulsion thruster at Illinois, inspiring students to engage with deep-space propulsion systems research.",
      logo: null,
      website: "https://one.illinois.edu/electricpropulsioninitiative/home/",
      socials: [],
      contact: null,
      sponsors: [],
      projects: ["ioni-het"]
    }
  ],

  // ── PROJECTS ──────────────────────────────────────────────
  projects: [
    {
      id: "stargate",
      name: "STARGATE",
      orgId: "uah-epc",
      type: "GIT",        // thruster type tag
      subtypes: ["2-grid", "small satellite"],
      activeYears: { start: 2022, end: null }, // null = Present
      description: "STARGATE (Student-Tested Advanced Research Gridded Arcjet and Thruster for Engineering) is a patent-pending gridded ion thruster developed by the UAH Electric Propulsion Club for small satellite propulsion in low Earth and geostationary orbits. The design features an improved philosophy over conventional GITs, with updated discharge chamber geometry and a novel neutralizer configuration. The team has tested the SG-2 prototype at low pressure and is working toward high-vacuum qualification. The project was presented at the 75th International Astronautical Congress in Milan, Italy and took first place at the 2025 AIAA Region II Student Conference.",
      stats: [
        { label: "Conference Awards", value: "2" },
        { label: "Team Members", value: "~15" },
        { label: "IAC Presentation", value: "Milan 2024" },
        { label: "Patent Status", value: "Pending" }
      ],
      papers: [
        { title: "STARGATE: A Student-Developed Gridded Ion Thruster for Small Satellite Propulsion", venue: "75th IAC, Milan", year: 2024, url: null }
      ],
      news: [
        { title: "UAH EPC Wins First Place at 2025 AIAA Region II Conference", source: "UAH News", year: 2025, url: "https://www.uah.edu/news/items/19571-uah-student-group-electric-propulsion-club-wins-first-place-at-2025-aiaa-conference-for-new-satellite-propulsion-system" },
        { title: "UAH Electric Propulsion Club Seeks Patent for Student-Designed Ion Thruster", source: "256 Today", year: 2025, url: "https://256today.com/uah-electric-propulsion-club-seeks-patent-for-student-designed-experimental-ion-thruster/" }
      ],
      gallery: []
    },
    {
      id: "rhepg-git",
      name: "RHEPG Ion Thruster",
      orgId: "rose-hulman-epg",
      type: "GIT",
      subtypes: ["gridded", "undergraduate-first"],
      activeYears: { start: 2022, end: null },
      description: "The Rose-Hulman Electric Propulsion Group's gridded ion thruster project is the first undergraduate-built and successfully ignited GIT in the United States. Founded by Ishaan Mishra and developed entirely by undergraduates, the thruster was recognized by the AIAA Electric Propulsion Technical Committee. The project emphasizes hands-on engineering rigor with minimal faculty oversight, giving students full responsibility over design, fabrication, and testing milestones.",
      stats: [
        { label: "National First", value: "Undergrad GIT ignition" },
        { label: "Team Lead", value: "Ishaan Mishra" },
        { label: "AIAA Recognition", value: "2024" }
      ],
      papers: [],
      news: [
        { title: "Rose-Hulman Electric Propulsion Group Propels Undergraduate Research", source: "Rose-Hulman", year: 2025, url: "https://www.rose-hulman.edu/news/2025/rose-hulman-electric-propulsion-group-propels-undergraduate-research.html" }
      ],
      gallery: []
    },
    {
      id: "ioni-het",
      name: "ION-I Hall Thruster",
      orgId: "uiuc-ioni",
      type: "HET",
      subtypes: ["low power", "research"],
      activeYears: { start: 2022, end: null },
      description: "ION-I's flagship project is the first student-built electric propulsion thruster at the University of Illinois Urbana-Champaign. The project aims to develop a low-power Hall-effect thruster as an educational and research platform, providing undergraduate students with comprehensive experience in EP system design, plasma diagnostics, and vacuum testing methodology.",
      stats: [
        { label: "Institution", value: "UIUC First EP Device" }
      ],
      papers: [],
      news: [],
      gallery: []
    }
  ],

  // ── THRUSTER TYPE TAGS ────────────────────────────────────
  thrusterTypes: [
    { id: "all",          label: "All Types" },
    { id: "GIT",          label: "Gridded Ion (GIT)" },
    { id: "HET",          label: "Hall Effect (HET)" },
    { id: "PPT",          label: "Pulsed Plasma (PPT)" },
    { id: "Electrospray", label: "Electrospray" },
    { id: "Resistojet",   label: "Resistojet" },
    { id: "Arcjet",       label: "Arcjet" },
    { id: "Other",        label: "Other / TBD" }
  ]
};

// Helper utilities used by page scripts
const SEPC = {
  getOrg: id => SEPC_DATA.organizations.find(o => o.id === id),
  getProject: id => SEPC_DATA.projects.find(p => p.id === id),
  getProjectsByOrg: orgId => SEPC_DATA.projects.filter(p => p.orgId === orgId),
  getProjectsByType: type => type === "all"
    ? SEPC_DATA.projects
    : SEPC_DATA.projects.filter(p => p.type === type),
  formatYears: p => p.activeYears.end
    ? `${p.activeYears.start}–${p.activeYears.end}`
    : `${p.activeYears.start}–Present`,
  getOrgForProject: p => SEPC_DATA.organizations.find(o => o.id === p.orgId)
};
