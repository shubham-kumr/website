/*
 * Everything you would edit lives here: name, contact links and the lists
 * that fill each section. Components only read from this file.
 */

export const SITE = {
  name: "Shubham Kumar",
  first: "Shubham",
  last: "Kumar",
  role: "Designer & Developer",
  location: "Noida, India",
  email: "kumarshubham.connect@gmail.com",
  // TODO: replace with your profile URLs
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "Twitter / X", href: "https://x.com" },
  ],
  cv: "/resume.pdf",
  year: 2026,
};

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const SKILLS = ["UX Research", "Interface Design", "Prototyping", "Design Systems", "Front-end", "Motion", "Creative Code"];

export type Cover = "pulse" | "ledger" | "atlas" | "echo";

/*
 * Concept projects: placeholders until real case studies are ready. Swap the
 * title, summary and tags; the cover art is generated in components/Covers.tsx.
 */
export const PROJECTS: { title: string; kind: string; year: string; tags: string[]; summary: string; cover: Cover; accent: string }[] = [
  {
    title: "Pulse",
    kind: "Health app",
    year: "2026",
    tags: ["UX Research", "Mobile", "Prototype"],
    summary: "A calmer way to read your body's signals: daily health data turned into one glanceable rhythm.",
    cover: "pulse",
    accent: "#ff4d1f",
  },
  {
    title: "Ledger",
    kind: "Fintech dashboard",
    year: "2025",
    tags: ["Product Design", "Data Viz", "Front-end"],
    summary: "Making money dashboards legible: fewer numbers, clearer stories, faster decisions.",
    cover: "ledger",
    accent: "#b9a6ff",
  },
  {
    title: "Atlas",
    kind: "Design system",
    year: "2025",
    tags: ["Tokens", "Components", "Docs"],
    summary: "One source of truth for type, colour and components, shared between design and code.",
    cover: "atlas",
    accent: "#e9e3d6",
  },
  {
    title: "Echo",
    kind: "Interactive music site",
    year: "2024",
    tags: ["WebGL", "Audio", "Motion"],
    summary: "A website you listen to: sound-reactive visuals that respond to every scroll and click.",
    cover: "echo",
    accent: "#3ee0c5",
  },
];

export const SERVICES = [
  { title: "Product & UX Design", text: "Research, flows and prototypes that find the simplest path through a problem.", tags: ["Research", "User flows", "Testing"] },
  { title: "Interface Design", text: "Clean, characterful screens with a clear hierarchy and details that reward a second look.", tags: ["UI", "Visual design", "Responsive"] },
  { title: "Design Systems", text: "Tokens, components and documentation that keep teams fast and products consistent.", tags: ["Tokens", "Components", "Docs"] },
  { title: "Front-end Development", text: "I build what I design: accessible, fast, production-ready React and Next.js.", tags: ["React", "Next.js", "TypeScript"] },
  { title: "Motion & Interaction", text: "Animation with a purpose: transitions, micro-interactions and creative WebGL moments.", tags: ["GSAP", "WebGL", "Micro-interactions"] },
];

export const PROCESS = [
  { step: "Discover", text: "Listen first. Talk to users, read the data, map the problem before touching pixels.", color: "#ff4d1f", ink: "#0b0b0c" },
  { step: "Define", text: "Turn findings into a sharp brief: who it's for, what success looks like, what we won't do.", color: "#b9a6ff", ink: "#0b0b0c" },
  { step: "Design", text: "Sketch wide, then narrow. Prototype early and test with real people until it feels obvious.", color: "#e9e3d6", ink: "#0b0b0c" },
  { step: "Develop", text: "Ship it myself, pixel to production, with the same care for code as for craft.", color: "#3ee0c5", ink: "#0b0b0c" },
];

export const MANIFESTO =
  "I'm Shubham, a developer by training and a designer by obsession. I turn messy problems into interfaces that feel obvious, then build them myself, pixel to production.";
