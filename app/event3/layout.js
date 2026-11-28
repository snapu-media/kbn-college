import { Bricolage_Grotesque } from "next/font/google";

const brico = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-brico-face", display: "swap" });

export const metadata = {
  title: "UDBHAV 2027 — Festival Night | KBN College, Vijayawada",
  description:
    "UDBHAV 2027, the national level student fest of KBN College, Vijayawada. 7 & 8 January 2027 · 8 tracks · 25 events. Spin the wheel, see the lineup and grab your pass.",
};

export default function Event3Layout({ children }) {
  return (
    <div className={brico.variable} style={{ fontFamily: "var(--font-brico-face), ui-sans-serif, system-ui, sans-serif" }}>
      {children}
    </div>
  );
}
