import { Geist, Geist_Mono } from "next/font/google";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-face", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-gmono-face", display: "swap" });

export const metadata = {
  title: "Department of Computer Science & Applications | KBN College (Autonomous), Vijayawada",
  description:
    "Computer Science at KBN College, Vijayawada — since 1992. B.Sc (MPCS), BCA, MCA (AICTE, intake 60) and M.Sc Data Science. Labs with a 1:1 student-to-computer ratio, hackathons, AI & cyber security workshops.",
};

export default function CSLayout({ children }) {
  return (
    <div className={`${sans.variable} ${mono.variable}`} style={{ fontFamily: "var(--font-geist-face), ui-sans-serif, system-ui, sans-serif" }}>
      <style>{`
        .cs-mono { font-family: var(--font-gmono-face), ui-monospace, SFMono-Regular, Menlo, monospace; }
        @keyframes cs-blink { 50% { opacity: 0 } }
        .cs-caret { animation: cs-blink 1s steps(1) infinite; }
        @keyframes cs-pulse { from { stroke-dashoffset: 100 } to { stroke-dashoffset: 0 } }
        .cs-pulse { animation: cs-pulse 2.6s linear infinite; transition: opacity .6s; }
        @keyframes cs-shine { 0%, 55% { transform: translateX(-60%) } 100% { transform: translateX(60%) } }
        .cs-die-shine { animation: cs-shine 4s ease-in-out infinite; }
        @keyframes cs-wheel { 0% { transform: translate(-50%,0); opacity: 1 } 100% { transform: translate(-50%,10px); opacity: 0 } }
        .cs-wheel { animation: cs-wheel 1.4s ease-in infinite; }
        @keyframes cs-spin { to { transform: rotate(360deg) } }
        @media (prefers-reduced-motion: reduce) { .cs-pulse, .cs-die-shine, .cs-wheel { animation: none } }
      `}</style>
      {children}
    </div>
  );
}
