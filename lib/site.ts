/*
 * Everything you would edit lives here: name, contact links, projects,
 * packages and process. Components only read from this file.
 */

export const SITE = {
  name: "Shubham Kumar",
  first: "Shubham",
  last: "Kumar",
  role: "Web Designer & Developer",
  location: "Noida, India",
  email: "coshubhamkumar@gmail.com",
  // Your booking page (e.g. a Calendly or Cal.com URL). When set, "Book a 20-min
  // call" appears under the project sentence.
  call: "",
  // Where the project form is sent: an endpoint that accepts a JSON POST, such as
  // a Formspree form URL. While empty, nothing reaches you by
  // itself: the visitor's message is copied and they are shown your email address.
  form: "",
  // Where newsletter sign-ups are sent, the same kind of link. While empty they go
  // to `form`; with both empty, visitors are told sign-up isn't open yet.
  newsletter: "",
  // TODO: replace with your profile URLs. The phone menu only lists the ones that
  // point to a real profile, not to a bare site such as https://x.com.
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "GitHub", href: "https://github.com/shubham-kumr" },
    { label: "Twitter / X", href: "https://x.com" },
  ],
  year: 2026,
  // Shown in the footer corner; bump it when you update the site
  version: "1.3",
};

/* The links in the navbar: pages, or a section of the home page as /#id. */
export const NAV = [
  { label: "Work", href: "/#work" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Thoughts", href: "/thoughts" },
];

/*
 * The work section of the home page. For now it shows little-known open-source sites by
 * other people, which `about` says. To show your own: replace `projects`
 * and rewrite `lead`, `tail` and `about`, which make up
 * "<lead> <title>, <kind> <tail>". `icon` is a sticker from lib/stickers.ts.
 */
type Project = { title: string; icon: string; kind: string; summary: string; image: string; live: string; code: string };
export const WORK: { lead: string; tail: string; about: string; projects: Project[] } = {
  lead: "I like",
  tail: "done well.",
  about: "Small open-source sites by other people that I think look great. My own work will be here soon.",
  projects: [
    {
      title: "Quiet Bar",
      icon: "signpost",
      kind: "a bar website",
      summary: "A dark, vintage website for a bar, with its hours, menu, gallery and location.",
      image: "/work/oss-quietbar.jpg",
      live: "https://quiet-bar-theme.larryxue.dev",
      code: "https://github.com/itsyujay/quiet-bar",
    },
    {
      title: "Positivus",
      icon: "chat",
      kind: "an agency site",
      summary: "A bold, friendly landing page for a digital marketing agency.",
      image: "/work/oss-positivus.jpg",
      live: "https://positivus-blond-six.vercel.app",
      code: "https://github.com/JohnMwendwa/positivus-landing-page",
    },
    {
      title: "Lumen",
      icon: "rocket",
      kind: "a tech site",
      summary: "A cinematic landing page with a glowing 3D scene that follows your scroll.",
      image: "/work/oss-lumen.jpg",
      live: "https://middlesugar7000.github.io/lumen-saas-landing-page-template/",
      code: "https://github.com/MiddleSugar7000/lumen-saas-landing-page-template",
    },
    {
      title: "Vetra",
      icon: "palette",
      kind: "a product page",
      summary: "A dark, glassy landing page for a design tool.",
      image: "/work/oss-vetra.jpg",
      live: "https://vetra-ten.vercel.app",
      code: "https://github.com/Shreyas-29/vetra",
    },
  ],
};

/*
 * What a client can buy. Set `price` (e.g. "From ₹15,000") to show it;
 * when empty the card shows "Get a quote". `icon` is a sticker from lib/stickers.ts.
 */
export const PACKAGES = [
  {
    name: "Landing page",
    icon: "rocket",
    for: "For launching a product, event or offer",
    price: "",
    time: "1–2 weeks",
    items: ["One focused, scrolling page", "Contact or enquiry form", "Mobile-friendly and fast", "Set up on your domain"],
    featured: false,
  },
  {
    name: "Business website",
    icon: "signpost",
    for: "For shops, studios, clinics and local services",
    price: "",
    time: "2–4 weeks",
    items: ["Up to 6 pages", "Booking, WhatsApp or call buttons", "Google-friendly basics (SEO)", "Easy to update later"],
    featured: true,
  },
  {
    name: "Custom web app",
    icon: "chip",
    for: "For startups that need more than pages",
    price: "",
    time: "4+ weeks",
    items: ["Logins and dashboards", "Payments and integrations", "Designed and built end to end", "Ongoing support available"],
    featured: false,
  },
];

/* Posts listed on the Thoughts page, newest first, e.g. { title: "…", date: "Jan 2027", href: "https://…" } */
export const THOUGHTS: { title: string; date: string; href: string }[] = [];

export const PROCESS = [
  { step: "Free call", text: "Tell me about your business and what the site should do. You get a clear plan and price, no obligation." },
  { step: "Design & build", text: "I design it, you give feedback, then I build it. You see progress every week, not just at the end." },
  { step: "Launch", text: "Your site goes live on your domain, tested on phones and desktops, ready for customers." },
];
