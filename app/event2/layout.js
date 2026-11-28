import { Anton, Instrument_Serif } from "next/font/google";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton-face", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif-face", display: "swap" });

export const metadata = {
  title: "UDBHAV 2027 — Scene 01 · Emergence | KBN College",
  description:
    "UDBHAV 2027, the national level student fest of KBN College, Vijayawada. 7 & 8 January 2027 · 8 tracks · 25 events. Register now.",
};

export default function Event2Layout({ children }) {
  return <div className={`${anton.variable} ${serif.variable}`}>{children}</div>;
}
