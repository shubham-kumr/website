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
  email: "kumarshubham.connect@gmail.com",
  // Your booking page (e.g. a Calendly or Cal.com URL). When set, "Book a 20-min
  // call" appears under the project sentence.
  call: "",
  // Where the project form is sent: an endpoint that accepts a JSON POST, such as
  // a Formspree form URL. While empty, nothing reaches you by
  // itself: the visitor's message is copied and they are shown your email address.
  form: "",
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

/* The pages in the navbar. */
export const NAV = [
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Thoughts", href: "/thoughts" },
];

/*
 * What the inner pages show. While false, a page is only its title and a line
 * of text; set it to true to bring back the projects or the packages.
 */
export const SHOW = { work: false, pricing: false };

/* The main case study: a real website, shown with screenshots from public/work. */
export const FEATURED = {
  title: "Bark & Bubbles",
  kind: "Pet grooming spa · Gaur City",
  year: "2026",
  summary:
    "A friendly website for a local pet spa: services, cage-free boarding and the pet store on one page, with slot booking and one-tap calling, so visitors become bookings.",
  did: ["Design", "Development", "Booking flow", "Mobile-first"],
  images: {
    hero: "/work/barkandbubbles-hero.jpg",
    mobile: "/work/barkandbubbles-mobile.jpg",
  },
  url: "https://barkandbubbles.vercel.app",
  code: "https://github.com/shubham-kumr/barkandbubbles",
};

/* Open-source projects with a live site: shown as cards under the case study. */
export const OPEN_SOURCE = [
  {
    title: "Route System",
    kind: "Live map app",
    summary: "Type two places and see the route and travel time on an interactive map.",
    tags: ["Leaflet", "Node.js"],
    image: "/work/routesystem.jpg",
    focus: "left top", // keep the route panel in view
    live: "https://routesystem.vercel.app",
    code: "https://github.com/shubham-kumr/routesystem",
  },
  {
    title: "NFTVerse",
    kind: "Web3 app",
    summary: "Connect a MetaMask wallet, mint your own NFTs and send them to any Ethereum address.",
    tags: ["Web3.js", "Solidity", "ERC-721"],
    image: "/work/nftverse.jpg",
    focus: "center top",
    live: "https://nftverse-three.vercel.app",
    code: "https://github.com/shubham-kumr/nftverse",
  },
];

/*
 * What a client can buy. Set `price` (e.g. "From ₹15,000") to show it;
 * when empty the card shows "Get a quote".
 */
export const PACKAGES = [
  {
    name: "Landing page",
    for: "For launching a product, event or offer",
    price: "",
    time: "1–2 weeks",
    items: ["One focused, scrolling page", "Contact or enquiry form", "Mobile-friendly and fast", "Set up on your domain"],
    featured: false,
  },
  {
    name: "Business website",
    for: "For shops, studios, clinics and local services",
    price: "",
    time: "2–4 weeks",
    items: ["Up to 6 pages", "Booking, WhatsApp or call buttons", "Google-friendly basics (SEO)", "Easy to update later"],
    featured: true,
  },
  {
    name: "Custom web app",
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
