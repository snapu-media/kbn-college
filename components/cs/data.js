// Content sourced from KBN College (Autonomous), Vijayawada:
//   https://www.kbncollege.ac.in/department_of_computer_science_applications.php  (UG)
//   https://www.kbncollege.ac.in/department_of_mca.php                            (PG)
const IMG = "https://www.kbncollege.ac.in/images/";

export const dept = {
  name: "Department of Computer Science & Applications",
  short: "Computer Science",
  college: "KBN College (Autonomous), Vijayawada",
  est: 1992,
  motto: "To equip the learners to become Software Professionals.",
  address: "KT Road, Kothapeta, Vijayawada, Andhra Pradesh – 520001",
  phone: "+91 91829 07747",
  admissions: "https://www.kbncollege.ac.in/admissions.php",
  placements: "https://www.kbncollege.ac.in/obj&ser.php",
  ugPage: "https://www.kbncollege.ac.in/department_of_computer_science_applications.php",
  pgPage: "https://www.kbncollege.ac.in/department_of_mca.php",
  hackathonVideo: "https://www.youtube.com/watch?v=CCxKDRPlqf4",
  hackathonId: "CCxKDRPlqf4",
  labs: [IMG + "com_lab-1.jpeg", IMG + "com_lab-2.jpeg", IMG + "gifimages/mcalab.gif"],
};

export const hods = [
  { name: "P. Ravindra", role: "Head of the Department · UG", phone: "7981064500", email: "ravindra@kbncollege.ac.in", photo: IMG + "ravindra.jpg", profile: "https://vidwan.inflibnet.ac.in/profile/75175" },
  { name: "Dr. M. V. T. Ram Pavan Kumar", role: "Head of the Department · PG (MCA)", phone: "9985103102", email: "Mrpphd2018@gmail.com", photo: IMG + "pavan_new.JPG" },
];

export const vision = {
  ug: "Promote the overall development of students and a scientific mindset — to equip the learners to become Software Professionals.",
  pg: "Be pioneers who understand educational challenges and market demands, and create high-quality, sustainable programmes and curricula.",
};
export const mission = [
  "Design a market-oriented curriculum and teach theory and practice with modern technology.",
  "Help students secure placements in top IT firms.",
  "Offer high-quality computing education that develops knowledgeable, articulate, principled, innovative and critical-thinking graduates.",
  "Conduct outreach that fosters cooperation between the college and the community.",
];
export const objectives = [
  "Produce competent technocrats",
  "Prepare learners as competent professionals",
  "Expose learners to diverse vocational platforms",
  "Promote value-based professional ethics",
  "Encourage creativity, self-confidence and employability",
  "Make optimum use of technology in teaching and learning",
  "Promote the concept “Earn while You Learn”",
];

// History as a git log (oldest first)
export const history = [
  { year: "1992", hash: "a1c9f02", branch: "main", msg: "The department is born", detail: "Starts with B.Sc. (MPCS) — Maths, Physics, Computer Science.", tag: "B.Sc (MPCS)" },
  { year: "1998", hash: "b7e21d4", branch: "bca", msg: "BCA joins the family", detail: "Bachelor of Computer Applications, approved by Acharya Nagarjuna University.", tag: "BCA" },
  { year: "2007", hash: "c03ab6e", branch: "pg", msg: "Postgraduate wing opens with MCA", detail: "AICTE-approved Master of Computer Applications with an intake of 60.", tag: "MCA · 60 seats" },
  { year: "2010", hash: "d4f8810", branch: "pg", msg: "MCA moves to Krishna University", detail: "Affiliation moves from Acharya Nagarjuna University to Krishna University.", tag: "Krishna Univ." },
  { year: "2023", hash: "e92c5b7", branch: "pg", msg: "M.Sc Data Science launches", detail: "New postgraduate programme in Data Science with an intake of 30.", tag: "M.Sc DS · 30 seats" },
  { year: "2026", hash: "f1d0a3c", branch: "main", msg: "Today — AI, cyber security & hackathons", detail: "Workshops on LLMs, Cyber Security tools, IBM SkillsBuild AI and the CodeSpark national hackathon.", tag: "HEAD" },
];

export const programmes = [
  { code: "bsc-mpcs", name: "B.Sc. (MPCS)", level: "UG", since: "1992", note: "Mathematics · Physics · Computer Science", color: "#4fd1ff" },
  { code: "bca", name: "BCA", level: "UG", since: "1998–99", note: "Approved by Acharya Nagarjuna University", color: "#39ff88" },
  { code: "mca", name: "MCA", level: "PG", since: "2007–08", note: "AICTE approved · Krishna University · Intake 60", color: "#c792ea" },
  { code: "msc-ds", name: "M.Sc. (Data Science)", level: "PG", since: "2023–24", note: "Intake 30", color: "#ffb86c" },
];

export const addons = [
  { year: "2025-26", course: "Ethical Hacking", period: "20-01-2026 → 25-02-2026", by: "Sri S. Vasu", cls: "II BCA & II B.Sc" },
  { year: "2025-26", course: "Power BI", period: "02-09-2025 → 13-10-2025", by: "Smt P. Gowthami Devi", cls: "III BCA & III MPCS" },
  { year: "2024-25", course: "Tableau", period: "12-08-2024 → 26-09-2024", by: "Smt P. Gowthami Devi", cls: "III BCA & III MPCS" },
  { year: "2024-25", course: "Embedded Systems & IoT", period: "02-12-2024 → 17-01-2025", by: "Smt SK. Asiya Begum", cls: "II BCA & II MPCS" },
  { year: "2023-24", course: "Generative AI", period: "03-10-2023 → 10-11-2023", by: "Sri P. Ravindra", cls: "III BCA & III MPCS" },
  { year: "2023-24", course: "Blockchain Technology", period: "04-09-2023 → 13-10-2023", by: "Smt SK. Asiya Begum", cls: "II BCA & II MPCS" },
  { year: "2023-24", course: ".NET", period: "04-09-2023 → 13-10-2023", by: "Smt K. Bangaru Lakshmi", cls: "I BCA & I B.Sc (MPCS)" },
];
// MCA add-on topics 2012–2022
export const stack = [
  "MongoDB", "Tableau", "Digital Marketing", "AngularJS", "Data Science", "Scripting Languages", "WordPress", "Python", "Struts",
  "Internet of Things", "PHP", "R Programming", "Hadoop", "Machine Learning", "Android", "Visual Basic", "Data Mining", "C#",
  "Ethical Hacking", "Power BI", "Generative AI", "Blockchain", ".NET", "Embedded Systems", "DTP", "Tally",
];

export const events = {
  "2026-27": [
    ["2026-11-12", "Workshop", "Cyber Security & Its Tools (one day)"],
    ["2026-09-25", "Talk", "Managing Software Projects in the Real World"],
    ["2026-09-22", "Talk", "Large Language Models: Exploring the Next Generation of AI"],
    ["2026-06-18", "Workshop", "IBM SkillsBuild — AI Fundamentals (3 days)"],
  ],
  "2025-26": [
    ["2026-03-03", "Lecture", "Generative AI & Agentic AI (PG)"],
    ["2026-01-25", "Training", "Real-time industry projects with Full Stack Java (PG)"],
    ["2026-01-24", "Hackathon", "HackWave & IdeaFest"],
    ["2025-11-26", "Lecture", "Guest lecture on AI"],
    ["2025-11-22", "FDP", "AI Tools for Academic Excellence"],
    ["2025-09-13", "Workshop", "IBM SkillsBuild (2 days) · FDP on Teaching Pedagogy"],
    ["2025-08-22", "Hackathon", "CodeSpark 2025 — 24-hour national hackathon"],
    ["2025-07-12", "Workshop", "Prime Minister Internship Scheme"],
    ["2025-06-21", "Workshop", "Industry Interaction & Career Pathway Guidance"],
  ],
  "2024-25": [
    ["2025-05-24", "FDP", "Cyber Security"],
    ["2025-04-30", "Workshop", "Machine Learning & its Applications (PG)"],
    ["2025-04-03", "Workshop", "Pega enterprise software (PG, 2 days)"],
    ["2025-01-24", "Workshop", "Fact Checking in the Digital Age (2 days)"],
    ["2024-12-06", "Forum", "Technology Forum"],
    ["2024-10-21", "Hackathon", "MongoDB GenAI Hackathon (PG)"],
    ["2024-06-13", "Workshop", "PEGA Application Development (3 days)"],
    ["2024-06-05", "Lecture", "Design of Efficient Algorithms"],
  ],
  "2023-24": [
    ["2024-05-17", "Lecture", "AWS & Azure Cloud Applications"],
    ["2024-05-10", "Lecture", "Java & Spring Boot"],
    ["2024-04-20", "Workshop", "Jira & DBeaver"],
    ["2024-04-03", "Workshop", "Foundations of AI & Generative AI (2 days)"],
    ["2024-03-18", "Lecture", "Machine Learning"],
    ["2024-03-16", "Career", "Career guidance on Salesforce"],
    ["2023-11-16", "Workshop", "Cyber Security (3 days)"],
    ["2023-09-29", "Conference", "National conference: Emerging Trends in Computational Science & Technology"],
    ["2023-08-28", "Workshop", "AI Expedition: Advanced ML & Chatbot Development (6 days)"],
  ],
};

export const facultyUG = [
  ["P. Ravindra", "Head of the Department"],
  ["P L Ramesh", "M.B.A., PGDCA, M.Phil"], ["S. Vasu", "M.C.A"], ["V. Suresh", "M.C.A"],
  ["Dr. M V T Ram Pavan Kumar", "MCA, M.Tech, APSET, TSSET, Ph.D, UGC-NET"], ["Dr. V N R Sai Krishna Kari", "M.Sc, M.Tech, M.Phil, Ph.D"],
  ["V. Bangaru Lakshmi", "M.Sc, M.Tech"], ["P. Gowthami Devi", "MCA, M.Tech"], ["G. Madhuri", "M.C.A"], ["M. Santhi Babu", "M.C.A, M.Tech"],
  ["J. Balaji", "M.C.A"], ["R. Sundara Rao", "M.C.A, M.Tech"], ["S. Sesha Talpa Sai", "M.Com, M.Sc"], ["K. Sri Lakshmi", "M.C.A"],
  ["S. Yasodha", "M.Sc"], ["N. S. Sai Karun", "M.Sc, M.Tech, APSET"], ["Dr. B. Subbaiah", "M.Sc, Ph.D"], ["B. Sree Sailaja", "MCA"],
  ["M. Suresh Babu", "MCA"], ["G. Sravanya", "MCA"], ["V.B.V. Ravi Kiran", "MCA"], ["B. Sravani", "M.Sc, M.Tech, UGC-NET"],
  ["Phasheel Sukhanth Bhushan", "MCA"], ["K. Sindhu Devi", "MCA"], ["D. Likitha", "MCA"], ["CH. Lakshmi Narayana", "MCA, M.Tech"],
  ["Dr. K. Rajini", "MCA, M.Tech, Ph.D"], ["M. Lakshmi Kanth", "M.Sc"], ["P. Rahitya", "MCA"], ["P. Swathi", "M.Sc"],
  ["G. Naga Sai Lakshmi", "M.Sc"], ["N. Sarath Chandra", "M.Sc"],
];
export const facultyPG = [
  ["Dr. M. V. T. Ram Pavan Kumar", "Head of the Department"],
  ["Shamim", "MCA, M.Tech, APSET"], ["S. Savithri", "MCA"], ["K Z Teja", "MCA"], ["L. Sravani", "MCA"], ["G. Madhuri", "MCA"],
  ["M. Shanthi Babu", "MCA, M.Tech"], ["J. Balaji", "MCA"], ["B. Bhuvana Harshita", "MCA"], ["SK. Rizwana", "MCA"], ["Gowhar Jahan", "MCA, M.Tech"],
];

export const wins = [
  { t: "Pratibha Award", d: "B. Vasavi (MCA 2014–17) received the Pratibha Award from the Government of Andhra Pradesh.", k: "award" },
  { t: "TechnoBanquet", d: "Annual state-level technical meet — “A Perennial Quest for Technology”.", k: "event" },
  { t: "CodeSpark 2025", d: "24-hour national level hackathon hosted by the department (22 & 23 Aug 2025).", k: "code" },
  { t: "E-Waste Management", d: "Department innovation in responsible disposal and reuse of electronic waste.", k: "leaf" },
  { t: "Hardware & Networking", d: "Best practice run for five years, plus Computer Literacy outreach.", k: "cpu" },
  { t: "Free ICET coaching", d: "Best practice: free coaching for the ICET entrance examination.", k: "book" },
];
