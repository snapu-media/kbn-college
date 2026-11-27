"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useTheme } from "next-themes";
import { useLenis } from "lenis/react";
import { ChevronDown, Menu, X, Sun, Moon, Phone, ArrowUpRight, Sparkles } from "lucide-react";
import { college, nav, announcements, socials } from "@/lib/data";
import { BrandIcon } from "./Icon";

function ThemeToggle({ className = "" }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";

  const toggle = (e) => {
    const next = dark ? "light" : "dark";
    // circular reveal using the View Transitions API when available
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next);
      return;
    }
    const x = e.clientX, y = e.clientY;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = document.startViewTransition(() => setTheme(next));
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle light / dark theme"
      className={`relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-navy-200/60 bg-white/60 text-navy-800 transition hover:border-gold-400 dark:border-white/10 dark:bg-white/5 dark:text-gold-300 ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ y: 20, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -20, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {dark ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function AnnouncementBar() {
  return (
    <div className="relative z-[61] hidden h-9 items-center overflow-hidden bg-navy-950 text-[13px] text-white/85 md:flex">
      <div className="container-x flex items-center justify-between gap-6">
        <span className="flex shrink-0 items-center gap-2 font-semibold text-gold-300">
          <Sparkles className="h-3.5 w-3.5" /> Updates
        </span>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]" style={{ "--duration": "45s" }}>
            {[...announcements, ...announcements].map((a, i) => (
              <span key={i} className="flex items-center gap-3 whitespace-nowrap">
                <span className="h-1 w-1 rounded-full bg-gold-400" /> {a}
              </span>
            ))}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <a href={college.phoneHref} className="flex items-center gap-1.5 hover:text-gold-300">
            <Phone className="h-3.5 w-3.5" /> {college.phone}
          </a>
          <span className="h-3 w-px bg-white/20" />
          {socials.slice(0, 4).map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="hover:text-gold-300">
              <BrandIcon name={s.icon} className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const [mobileSub, setMobileSub] = useState(null);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > prev && y > 400 && !open);
  });

  useEffect(() => {
    if (open) lenis?.stop(); else lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open, lenis]);

  return (
    <>
      <AnnouncementBar />
      <motion.header
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 z-[60] px-3 sm:px-4 ${scrolled ? "top-3" : "top-3 md:top-12"} transition-[top] duration-500`}
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled ? "glass" : "border border-transparent bg-white/0"
          }`}
          onMouseLeave={() => setHover(null)}
        >
          {/* Brand */}
          <a href="/" className="flex min-w-0 items-center gap-3" aria-label="KBN College home">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white p-1 shadow-md ring-1 ring-navy-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={college.logo} alt="" className="h-full w-full object-contain" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className={`block truncate font-display text-lg font-semibold ${scrolled ? "text-navy-900 dark:text-white" : "text-white"}`}>
                KBN College
              </span>
              <span className={`block truncate text-[11px] font-medium uppercase tracking-[0.18em] ${scrolled ? "text-navy-500 dark:text-gold-300/80" : "text-gold-200"}`}>
                Autonomous · Vijayawada
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <li key={item.label} className="relative" onMouseEnter={() => setHover(item.label)}>
                <a
                  href={item.href}
                  className={`relative flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    scrolled ? "text-navy-800 hover:text-navy-950 dark:text-navy-100 dark:hover:text-white" : "text-white/90 hover:text-white"
                  }`}
                >
                  {hover === item.label && (
                    <motion.span
                      layoutId="nav-pill"
                      className={`absolute inset-0 -z-10 rounded-full ${scrolled ? "bg-navy-100/80 dark:bg-white/10" : "bg-white/15"}`}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                  {item.children && <ChevronDown className={`h-3.5 w-3.5 transition-transform ${hover === item.label ? "rotate-180" : ""}`} />}
                </a>
                <AnimatePresence>
                  {item.children && hover === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.22 }}
                      className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3"
                    >
                      <div className="glass overflow-hidden rounded-2xl p-2">
                        {item.children.map((c, i) => (
                          <motion.a
                            key={c.label}
                            href={c.href}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.035 }}
                            className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-navy-800 transition hover:bg-gold-100/70 dark:text-navy-100 dark:hover:bg-white/10"
                          >
                            {c.label}
                            <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                          </motion.a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="/#admissions"
              className="group relative hidden overflow-hidden rounded-full bg-linear-to-r from-gold-400 to-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-lg shadow-gold-500/25 sm:inline-flex"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Apply Now <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
              </span>
              <span className="absolute inset-0 -translate-x-full bg-white/40 skew-x-12 transition duration-700 group-hover:translate-x-full" />
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${
                scrolled ? "bg-navy-900 text-white dark:bg-white dark:text-navy-950" : "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile / tablet full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-navy-950 text-white lg:hidden"
            data-lenis-prevent
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-navy-500/30 blur-3xl" />
            <div className="relative flex items-center justify-between px-5 py-4">
              <span className="font-display text-xl">KBN College</span>
              <div className="flex items-center gap-2">
                <ThemeToggle className="!border-white/15 !bg-white/5 !text-gold-300" />
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full bg-white text-navy-950">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <ul className="relative flex-1 px-5 pb-6 pt-4">
              {nav.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  className="border-b border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <a href={item.href} onClick={() => setOpen(false)} className="flex-1 py-4 font-display text-3xl sm:text-4xl">
                      <span className="mr-3 font-sans text-xs text-gold-400">0{i + 1}</span>
                      {item.label}
                    </a>
                    {item.children && (
                      <button
                        aria-label={`Expand ${item.label}`}
                        onClick={() => setMobileSub(mobileSub === item.label ? null : item.label)}
                        className="grid h-10 w-10 place-items-center rounded-full bg-white/10"
                      >
                        <ChevronDown className={`h-5 w-5 transition ${mobileSub === item.label ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>
                  <AnimatePresence initial={false}>
                    {mobileSub === item.label && (
                      <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                        <div className="grid grid-cols-1 gap-1 pb-4 sm:grid-cols-2">
                          {item.children.map((c) => (
                            <a key={c.label} href={c.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-white/70 hover:bg-white/5 hover:text-gold-300">
                              {c.label}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="relative space-y-4 px-5 pb-8">
              <a href="/#admissions" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-2xl bg-gold-400 py-4 font-semibold text-navy-950">
                Apply for Admission <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="flex items-center justify-between text-sm text-white/60">
                <a href={college.phoneHref}>{college.phone}</a>
                <div className="flex gap-3">
                  {socials.map((s) => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="hover:text-gold-300">
                      <BrandIcon name={s.icon} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
