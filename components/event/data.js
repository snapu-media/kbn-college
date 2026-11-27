// Content sourced from https://www.kbncollege.ac.in/udbhav
const A = "https://www.kbncollege.ac.in/attachments/udbhav_img/";

export const fest = {
  name: "UDBHAV",
  year: "2027",
  meaning: "Emergence",
  scene: "Scene 01 · Emergence",
  level: "National Level Student Fest",
  dates: "7 & 8 January 2027",
  venue: "KBN College, Vijayawada",
  // Fest opening — assumed 9:00 AM IST on 7 Jan 2027 (exact time not published)
  start: "2027-01-07T09:00:00+05:30",
  register: "https://forms.gle/FRtR15uw3GDFC2N57",
  eventsPage: "https://www.kbncollege.ac.in/udbhav_events.php",
  instagram: "https://www.instagram.com/kbncollegeofficial",
  youtube: "https://youtube.com/@kbncollegemedia",
  sponsor: "Karur Vysya Bank",
  phones: ["8328292287", "9866696277"],
  logo: A + "udbhav_logo.png",
  kbnLogo: A + "kbn.png",
  skpvvLogo: A + "SKPVV%20LOGO.png",
  qr: A + "qr.jpeg",
};

export const coordinators = [
  { name: "Sri. P. L. Ramesh", role: "Vice Principal" },
  { name: "Dr. M. Venkateswara Rao", role: "Vice Principal" },
  { name: "Dr. K. Rama Krishna", role: "Vice Principal" },
];

export const tracks = [
  {
    code: "CodeSpark",
    title: "UDBHAV Hackathon",
    dept: "UG Computer Science",
    events: ["CodeSpark-2027 Hackathon"],
    from: "#22d3ee", to: "#2563eb", glyph: "</>",
  },
  {
    code: "Prabandh",
    title: "UDBHAV Prabandh",
    dept: "Commerce & Management",
    events: ["Business Quiz", "Stock Game", "Idea Generation", "Market Makers", "Young Manager"],
    from: "#fbbf24", to: "#ea580c", glyph: "₹",
  },
  {
    code: "Rasayan",
    title: "UDBHAV Rasayan",
    dept: "Bio-Technology & Chemistry",
    events: ["Molecule Master", "Machine Periodic Table", "Cell Creation Challenge", "Microworld Explorer"],
    from: "#4ade80", to: "#0d9488", glyph: "⌬",
  },
  {
    code: "Syntron",
    title: "UDBHAV Syntron",
    dept: "Electronics",
    events: ["AI Humanoid Robotics Championship", "Circuit Making"],
    from: "#a78bfa", to: "#6d28d9", glyph: "⚡",
  },
  {
    code: "Synapse",
    title: "UDBHAV Synapse",
    dept: "Bio-Tech, Chemistry & Electronics",
    events: ["Science Expo"],
    from: "#38bdf8", to: "#0e7490", glyph: "✺",
  },
  {
    code: "Pragna",
    title: "UDBHAV Pragna",
    dept: "Debating & Quiz Club",
    events: ["Creative Expressions", "Mind Masters", "Story Sparks"],
    from: "#f472b6", to: "#be185d", glyph: "?",
  },
  {
    code: "Kala",
    title: "UDBHAV Kala",
    dept: "Dramatic Association",
    events: ["Movie & Sports Quiz", "Treasure Hunt", "Spot Photography", "Solo & Group Dance", "Solo & Group Singing", "Ramp Walk"],
    from: "#fb7185", to: "#e11d48", glyph: "★",
  },
  {
    code: "Yukthi",
    title: "UDBHAV Yukthi",
    dept: "PG Computer Science",
    events: ["Creative Expressions", "Mind Masters", "Story Sparks"],
    from: "#818cf8", to: "#4338ca", glyph: "∑",
  },
];

export const totalEvents = tracks.reduce((n, t) => n + t.events.length, 0);
