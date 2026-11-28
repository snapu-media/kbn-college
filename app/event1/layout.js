import { Anton, JetBrains_Mono } from "next/font/google";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton-face", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jb", display: "swap" });

export const metadata = {
  title: "UDBHAV 2027 · Lights Up | National Level Student Fest | KBN College, Vijayawada",
  description:
    "UDBHAV 2027 — 'Emergence'. KBN College's national level student fest on 7 & 8 January 2027: hackathon, business, science, robotics, quiz, dance, music and more. Register now.",
  openGraph: {
    title: "UDBHAV 2027 · KBN College",
    description: "National Level Student Fest · 7 & 8 January 2027 · KBN College, Vijayawada",
    images: ["https://www.kbncollege.ac.in/attachments/udbhav_img/udbhav_logo.png"],
  },
};

export default function Event1Layout({ children }) {
  return <div className={`${anton.variable} ${mono.variable} bg-[#07040d]`}>{children}</div>;
}
