// All content sourced from https://www.kbncollege.ac.in
export const IMG = "https://www.kbncollege.ac.in/images/";

export const college = {
  short: "KBN College",
  name: "Kakaraparti Bhavanarayana College",
  tag: "Autonomous",
  city: "Vijayawada",
  motto: "Tejaswinavadhitamastu",
  mottoMeaning: "May our study be enlightening",
  established: 1965,
  society: "S.K.P.V.V. Hindu High Schools Society",
  affiliation: "Krishna University",
  address: "KT Road, Kothapeta, Vijayawada, Andhra Pradesh – 520001",
  phone: "+91 91829 07747",
  phoneHref: "tel:+919182907747",
  whatsapp: "https://wa.me/919182907747",
  logo: IMG + "KBN%20ENGLISH%20LOGO.png",
  mapEmbed:
    "https://www.google.com/maps?q=KBN+College+Kothapeta+Vijayawada&output=embed",
};

export const socials = [
  { name: "Facebook", href: "https://www.facebook.com/kbncollegeofficial", icon: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com/kbncollegeofficial/", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com/c/kbncollegemedia/videos", icon: "youtube" },
  { name: "LinkedIn", href: "https://www.linkedin.com/school/k.b.n.-college", icon: "linkedin" },
  { name: "WhatsApp", href: "https://wa.me/919182907747", icon: "whatsapp" },
];

const S = "https://www.kbncollege.ac.in/";
export const nav = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "History", href: "/about#story" },
      { label: "Vision & Mission", href: S },
      { label: "Campus At Glance", href: "/#campus" },
      { label: "Faculty Achievements", href: "/#achievements" },
      { label: "MoUs & Annual Reports", href: S },
      { label: "Principal's Desk", href: S },
    ],
  },
  {
    label: "Academics",
    href: "/#programs",
    children: [
      { label: "UG Programmes", href: "/#programs" },
      { label: "PG Programmes", href: "/#programs" },
      { label: "Syllabus & Outcomes", href: S },
      { label: "KBNLMS & E-Resources", href: S },
      { label: "Examination Cell", href: "https://kbnvjaexams.org/" },
      { label: "Internships", href: S },
    ],
  },
  {
    label: "Student Life",
    href: "/#life",
    children: [
      { label: "NCC & NSS", href: "/#life" },
      { label: "Clubs & Associations", href: "/#life" },
      { label: "Statutory Cells", href: "/#life" },
      { label: "Counselling Centre", href: "/#life" },
      { label: "Student Handbook", href: S },
    ],
  },
  { label: "Placements", href: "/#placements" },
  { label: "Gallery", href: "/#gallery" },
  {
    label: "Quality",
    href: "/#",
    children: [
      { label: "IQAC", href: S },
      { label: "NAAC", href: S },
      { label: "NIRF", href: S },
      { label: "R & D Cell", href: S },
      { label: "RTI Act", href: S },
    ],
  },
  { label: "Contact", href: "/#contact" },
];

export const announcements = [
  "Admissions Open — apply online for UG & PG programmes",
  "UDBHAV-2027 Students Fest — coming soon",
  "College Brochure 2026 now available",
  "Placement Statistics 2026 released",
  "Student Handbook 2025 published",
  "Online certificate verification is live",
];

export const accreditations = [
  "NAAC A++ Accredited",
  "UGC Autonomous",
  "Affiliated to Krishna University",
  "NIRF Participant",
  "ARIIA 2021-22",
  "Institution's Innovation Council",
  "NISP",
  "Academic Bank of Credits",
];

export const stats = [
  { value: 117, suffix: "+", label: "Years of Legacy" },
  { value: 3000, suffix: "+", label: "Students on Campus" },
  { value: 20, suffix: "+", label: "UG Programmes" },
  { value: 98, suffix: "+", label: "Smart Classrooms & Labs" },
  { value: 511, suffix: "+", label: "Placements in 2025" },
  { value: 5, suffix: "", label: "PG Programmes" },
];

export const programs = {
  ug: [
    { title: "BCA", desc: "Bachelor of Computer Applications with modern software and app development.", icon: "Laptop", tag: "Computer Science" },
    { title: "B.Sc Artificial Intelligence", desc: "Machine learning, intelligent systems and applied AI foundations.", icon: "Cpu", tag: "New-age" },
    { title: "B.Sc Data Science", desc: "Statistics, programming and analytics for a data-driven world.", icon: "ChartNoAxesCombined", tag: "New-age" },
    { title: "BBA (Analytics)", desc: "Business administration blended with business analytics.", icon: "Briefcase", tag: "Management" },
    { title: "B.Com (Computer Applications)", desc: "Commerce, accounting and computer applications combined.", icon: "Calculator", tag: "Commerce" },
    { title: "B.Sc Sciences", desc: "Physics & Electronics, Chemistry, Biotechnology, Maths & Statistics.", icon: "FlaskConical", tag: "Science" },
    { title: "B.A Humanities", desc: "Political Science with Telugu, English and Hindi language streams.", icon: "Languages", tag: "Arts" },
    { title: "Physical Education", desc: "Sports science and physical education with indoor & outdoor grounds.", icon: "Dumbbell", tag: "Sports" },
  ],
  pg: [
    { title: "MBA", desc: "Master of Business Administration for future-ready managers and leaders.", icon: "Briefcase", tag: "Management" },
    { title: "MCA", desc: "Master of Computer Applications with advanced computing and development.", icon: "Laptop", tag: "Computer Science" },
    { title: "M.Sc Chemistry", desc: "Advanced chemistry with strong laboratory and research training.", icon: "FlaskConical", tag: "Science" },
  ],
  other: [
    { title: "Diploma Programmes", desc: "Skill-focused diploma courses that complement degree studies.", icon: "Award", tag: "Diploma" },
    { title: "UGC Career Oriented Courses", desc: "Add-on courses designed to boost employability.", icon: "Rocket", tag: "Add-on" },
    { title: "Yoga Course", desc: "Certified yoga programme run by the Yoga & Meditation Centre.", icon: "Flower2", tag: "Wellness" },
  ],
};

export const departments = [
  "Telugu", "English", "Hindi", "Biotechnology", "Chemistry", "Political Science",
  "Mathematics & Statistics", "Physics & Electronics", "Computer Science & Applications",
  "Commerce & Management", "Library Science", "Physical Education",
];

export const journey = [
  { year: "1907", title: "A legacy begins", text: "The S.K.P.V.V. Hindu High Schools Society starts serving education in Vijayawada." },
  { year: "1965", title: "KBN College founded", text: "Kakaraparti Bhavanarayana College opens its doors on KT Road, Kothapeta." },
  { year: "2010", title: "Autonomous status", text: "UGC grants autonomy — the college designs its own curriculum and examinations." },
  { year: "A++", title: "NAAC A++ grade", text: "Accredited with the highest NAAC grade for academic quality and excellence." },
  { year: "2025", title: "511+ placements", text: "Students placed with recruiters like Deloitte, Accenture, Wipro, Infosys and Capgemini." },
  { year: "2027", title: "UDBHAV-2027", text: "The next edition of the students' fest is coming soon." },
];

export const facilities = [
  { title: "Central & Digital Library", text: "Print collection, KBNLMS and e-resources.", img: IMG + "kbn-college-academic-event.webp", icon: "Library", span: "md:col-span-2 md:row-span-2" },
  { title: "Laboratories", text: "Well-equipped science & computer labs.", img: IMG + "kbn-college-laboratory.webp", icon: "Microscope", span: "" },
  { title: "Zoology Museum", text: "Museums for hands-on learning.", img: IMG + "zoology_lab.webp", icon: "Landmark", span: "" },
  { title: "Sports Grounds", text: "Indoor and outdoor sports facilities.", img: IMG + "kbn-college-sports-activities.webp", icon: "Trophy", span: "md:col-span-2" },
  { title: "Kalanikethan", text: "A home for arts & culture.", img: IMG + "kbn-college-cultural-event.webp", icon: "Palette", span: "" },
  { title: "Girls' Hostel", text: "Safe on-campus residence.", img: IMG + "kbn-college-campus.webp", icon: "House", span: "" },
];

export const amenities = [
  "ICT Facilities", "Language Lab", "Yoga & Meditation Centre", "Homeo Clinic",
  "Canteen", "Utility Store", "Free Book Store", "Divyangjan Facilities",
];

export const recruiters = [
  { name: "Deloitte", logo: IMG + "delloit.webp" },
  { name: "Accenture", logo: IMG + "accenture.webp" },
  { name: "Wipro", logo: IMG + "wipro.webp" },
  { name: "Infosys", logo: IMG + "infoysy.webp" },
  { name: "Capgemini", logo: IMG + "capegemini.webp" },
];

export const gallery = [
  { src: IMG + "kbn_college_entrance.webp", alt: "College entrance" },
  { src: IMG + "kbn-college-student-event.webp", alt: "Student event" },
  { src: IMG + "kbn-college-campus.webp", alt: "Campus" },
  { src: IMG + "kbn-college-cultural-event.webp", alt: "Cultural event" },
  { src: IMG + "kbn-college-practical-learning.webp", alt: "Practical learning" },
  { src: IMG + "kbn-college-laboratory.webp", alt: "Laboratory" },
  { src: IMG + "gallery_item9_1.webp", alt: "Campus life" },
  { src: IMG + "kbn-college-academic-event.webp", alt: "Academic event" },
  { src: IMG + "gallery_item10_1.webp", alt: "College event" },
  { src: IMG + "kbn-college-sports-activities.webp", alt: "Sports activities" },
  { src: IMG + "zoology_lab.webp", alt: "Zoology lab" },
  { src: IMG + "new_gallery_image33.jpg", alt: "Celebrations" },
];

export const clubs = [
  { name: "NCC", icon: "Shield" },
  { name: "NSS", icon: "HeartHandshake" },
  { name: "EAGLE Club", icon: "Bird" },
  { name: "Red Ribbon Club", icon: "Ribbon" },
  { name: "Eco Club", icon: "Leaf" },
  { name: "Consumer Club", icon: "ShoppingBag" },
  { name: "Dramatic Association", icon: "Drama" },
  { name: "PRAGNA Debating & Quiz", icon: "MessagesSquare" },
  { name: "Community Engagement", icon: "Users" },
  { name: "EISC Cell", icon: "Lightbulb" },
];

export const cells = [
  "Grievance Redressal", "Anti-Ragging", "Internal Complaints Committee", "SC/ST Cell",
  "OBC Cell", "Minority Cell", "Equal Opportunity Cell", "UGC Women's Studies Centre",
  "Ward Counselling System", "Counselling & Psychological Wellbeing", "ABC Cell",
];

export const awards = [
  { title: "Best Teacher Awards", text: "S. Sundaram, K.R. Satyanarayana, C. Chennakesavulu, S. Sasikala, P. Krishna Murthy, V. Narayana Rao and V. Subhashini.", meta: "1982 – 2016", icon: "Award" },
  { title: "Uthama Acharya Puraskar", text: "National award conferred on P.L. Ramesh and Sambasivarao.", meta: "National", icon: "Medal" },
  { title: "Book Reading Promotion Award", text: "Presented by the AP Library Association to Y. Srinivasa Raju.", meta: "State", icon: "BookOpen" },
  { title: "Pratibha Awards", text: "Conferred on meritorious KBN students across the 2012–2017 batches.", meta: "Students", icon: "Star" },
  { title: "State Level Excellence Award", text: "For community service, with a ₹1 lakh cash prize, to A. Jyoti Mallika.", meta: "June 2023", icon: "Trophy" },
];

export const notices = [
  { date: "Live", title: "Admissions Open — Online Admission Procedure", href: S, tag: "Admissions" },
  { date: "2026", title: "College Brochure 2026", href: S, tag: "Download" },
  { date: "2026", title: "Placement Statistics 2026", href: S, tag: "Placements" },
  { date: "2026", title: "RTI Act Document (Updated)", href: S, tag: "Notice" },
  { date: "2025", title: "Student Handbook 2025", href: S, tag: "Students" },
  { date: "Live", title: "Results & Examinations Portal", href: "https://kbnvjaexams.org/", tag: "Exams" },
];

export const quickLinks = [
  { label: "Exams & Results", href: "https://kbnvjaexams.org/", icon: "FileCheck2" },
  { label: "Online Verification", href: "https://kbncollege.directverify.in/", icon: "BadgeCheck" },
  { label: "Alumni Portal", href: "https://alumni.kbncollege.ac.in/", icon: "GraduationCap" },
  { label: "College Blog", href: "https://blogs.kbncollege.ac.in/", icon: "Newspaper" },
  { label: "Grievance Form", href: "https://forms.gle/FP9Tj6qK1Eautf5U6", icon: "MessageSquareWarning" },
];

export const faqs = [
  { q: "When was KBN College established?", a: "Kakaraparti Bhavanarayana College was established in 1965 and is run by the S.K.P.V.V. Hindu High Schools Society, which has served education in Vijayawada since 1907." },
  { q: "Is KBN College autonomous?", a: "Yes. KBN College has been an autonomous institution since 2010 and is affiliated to Krishna University." },
  { q: "What is the NAAC grade of KBN College?", a: "KBN College is accredited by NAAC with an A++ grade." },
  { q: "Which programmes are offered?", a: "20+ UG programmes including BCA, B.Sc AI, B.Sc Data Science, BBA (Analytics) and B.Com (CA), PG programmes MBA, MCA and M.Sc Chemistry, plus diploma, UGC career-oriented and yoga courses." },
  { q: "How are placements at KBN College?", a: "The placement cell recorded 511+ placements in 2025, with recruiters including Deloitte, Accenture, Wipro, Infosys and Capgemini." },
  { q: "Does the college provide hostel facilities?", a: "Yes, KBN College has a girls' hostel on campus." },
  { q: "How do I apply for admission?", a: "Admissions follow an online procedure. Visit the admissions section of the official website or call/WhatsApp +91 91829 07747." },
];
