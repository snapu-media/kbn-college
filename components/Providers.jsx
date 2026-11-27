"use client";
import { ThemeProvider } from "next-themes";
import { ReactLenis } from "lenis/react";

export default function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
      <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, anchors: { offset: -90 } }}>
        {children}
      </ReactLenis>
    </ThemeProvider>
  );
}
