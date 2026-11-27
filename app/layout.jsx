import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://www.kbncollege.ac.in"),
  title: "KBN College (Autonomous), Vijayawada | NAAC A++ | Kakaraparti Bhavanarayana College",
  description:
    "Kakaraparti Bhavanarayana College (Autonomous), Vijayawada — NAAC A++ accredited, affiliated to Krishna University. 20+ UG and PG programmes including BCA, B.Sc AI, Data Science, BBA, MBA, MCA and M.Sc Chemistry.",
  keywords: ["KBN College", "Kakaraparti Bhavanarayana College", "Vijayawada degree college", "NAAC A++", "autonomous college Vijayawada", "MBA", "MCA", "BCA"],
  openGraph: {
    title: "KBN College (Autonomous), Vijayawada",
    description: "A legacy of 117+ years in education. NAAC A++ | UGC Autonomous | Krishna University.",
    images: ["https://www.kbncollege.ac.in/images/logo.png"],
    type: "website",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#070b1f" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  name: "Kakaraparti Bhavanarayana College (Autonomous)",
  alternateName: "KBN College",
  url: "https://www.kbncollege.ac.in",
  logo: "https://www.kbncollege.ac.in/images/logo.png",
  foundingDate: "1965",
  telephone: "+91 91829 07747",
  address: {
    "@type": "PostalAddress",
    streetAddress: "KT Road, Kothapeta",
    addressLocality: "Vijayawada",
    addressRegion: "Andhra Pradesh",
    postalCode: "520001",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.facebook.com/kbncollegeofficial",
    "https://www.instagram.com/kbncollegeofficial/",
    "https://www.youtube.com/c/kbncollegemedia",
    "https://www.linkedin.com/school/k.b.n.-college",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
