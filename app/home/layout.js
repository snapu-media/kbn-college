import { Anton, Instrument_Serif } from "next/font/google";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton-face", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif-face", display: "swap" });

export const metadata = {
  title: "KBN College (Autonomous), Vijayawada | NAAC A++ | Since 1965",
  description:
    "Kakaraparti Bhavanarayana College (Autonomous), Vijayawada — NAAC A++, affiliated to Krishna University. 20+ UG and PG programmes, 511+ placements in 2025 and over 117 years of educational legacy.",
};

const css = `@keyframes hm-drip{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`;

export default function HomeLayout({ children }) {
  return (
    <div className={`${anton.variable} ${serif.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {children}
    </div>
  );
}
