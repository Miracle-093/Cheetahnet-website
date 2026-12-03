"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Headphones, Menu, RefreshCw, Wrench, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

const links = [
  ["Home", "/"], ["Packages", "/packages"], ["Coverage", "/coverage"], ["About", "/about"], ["Contact", "/contact"],
];

export function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return <Image src="/brand/cheetahnet-logo.png" alt="CheetahNet" width={375} height={141} priority className={className} />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [selfHelpOpen, setSelfHelpOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const selfHelpRef = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 24));
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!selfHelpRef.current?.contains(event.target as Node)) setSelfHelpOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  useEffect(() => {
    setOpen(false);
    setSelfHelpOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    document.body.classList.add("mobile-menu-open");
    return () => document.body.classList.remove("mobile-menu-open");
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500 ${scrolled || open ? "border-white/10 bg-[#070b2d]/78 shadow-[0_12px_40px_rgba(0,0,0,.3)] backdrop-blur-2xl" : "border-white/[.06] bg-[#070b2d]/20 backdrop-blur-md"}`}>
      <div className={`container flex items-center justify-between transition-[height] duration-500 ${scrolled || open ? "h-[64px]" : "h-[80px]"}`}>
        <Link href="/" className="logo-link group relative flex items-center" aria-label="CheetahNet home">
          <Logo className={`w-auto transition-[height] duration-500 ${scrolled ? "h-8" : "h-10"}`} />
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => {
            const active = pathname === href;
            return <Link key={href} href={href} className={`relative rounded-full px-4 py-2 text-sm transition-colors ${active ? "text-white" : "text-white/65 hover:text-white"}`}>
              {active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[.08] ring-1 ring-white/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="nav-underline relative">{label}</span>
            </Link>;
          })}
        </nav>
        <details ref={selfHelpRef} open={selfHelpOpen} onToggle={(event) => setSelfHelpOpen(event.currentTarget.open)} className="group relative hidden md:block">
          <summary onClick={(event) => { event.preventDefault(); setSelfHelpOpen((value) => !value); }} className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-full border border-[#ffb200]/45 bg-[#ffb200] px-5 text-sm font-bold text-[#010157] shadow-[0_8px_28px_-10px_rgba(255,178,0,.8)] transition hover:brightness-110 [&::-webkit-details-marker]:hidden">
            Self help <ChevronDown className="size-4 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <div className="self-help-menu absolute right-0 top-[calc(100%+.75rem)] w-72 overflow-hidden rounded-3xl p-2 shadow-[0_24px_70px_rgba(0,0,0,.55)]">
            <Link href="/installation" onClick={() => setSelfHelpOpen(false)} className="self-help-item flex items-center gap-3 rounded-2xl p-3.5"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#ffb200] text-[#010157]"><Wrench className="size-4" /></span><span><strong className="block text-sm text-white">Request installation</strong><span className="mt-0.5 block text-xs text-white/70">Book a new fibre connection</span></span></Link>
            <a href="https://portal.cheetahnet.co.ug/" target="_blank" rel="noreferrer" onClick={() => { track("renewal_portal_clicked"); setSelfHelpOpen(false); }} className="self-help-item flex items-center gap-3 rounded-2xl p-3.5"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15 text-[#ffb200]"><RefreshCw className="size-4" /></span><span><strong className="block text-sm text-white">Renew subscription</strong><span className="mt-0.5 block text-xs text-white/70">Open the customer portal</span></span></a>
            <Link href="/contact" onClick={() => setSelfHelpOpen(false)} className="self-help-item flex items-center gap-3 rounded-2xl p-3.5"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15 text-[#ffb200]"><Headphones className="size-4" /></span><span><strong className="block text-sm text-white">Contact support</strong><span className="mt-0.5 block text-xs text-white/70">Get help from our team</span></span></Link>
          </div>
        </details>
        <button className="grid size-10 place-items-center rounded-full md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={open ? "x" : "menu"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: .2 }}>{open ? <X /> : <Menu />}</motion.span>
          </AnimatePresence>
        </button>
      </div>
      <AnimatePresence>
        {open && <motion.nav initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .28, ease: [.22, 1, .36, 1] }} className="mobile-nav-sheet md:hidden" aria-label="Mobile navigation">
          <motion.div className="container flex min-h-full flex-col py-7" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: .055, delayChildren: .06 } } }}>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-white/40">Explore CheetahNet</p>
            <div className="grid gap-1">
              {links.map(([label, href], index) => <motion.div key={href} variants={{ hidden: { opacity: 0, x: -18 }, show: { opacity: 1, x: 0 } }}><Link className={`flex items-center justify-between border-b border-white/10 py-3 text-[1.65rem] font-semibold tracking-[-.04em] ${pathname === href ? "text-[#ffb200]" : "text-white"}`} href={href} onClick={() => setOpen(false)}><span>{label}</span><span className="text-xs font-bold text-white/25">0{index + 1}</span></Link></motion.div>)}
            </div>
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className="mt-auto grid gap-2 pt-7">
              <span className="mb-1 text-xs font-bold uppercase tracking-[.18em] text-[#ffb200]">Self help</span>
              <Link href="/installation" className="flex items-center gap-3 rounded-2xl bg-white/[.05] p-3.5" onClick={() => setOpen(false)}><Wrench className="size-5 text-[#ffb200]" /><span className="font-semibold">Request installation</span></Link>
              <a href="https://portal.cheetahnet.co.ug/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl bg-white/[.05] p-3.5" onClick={() => { track("renewal_portal_clicked"); setOpen(false); }}><RefreshCw className="size-5 text-[#ffb200]" /><span className="font-semibold">Renew subscription</span></a>
              <Link href="/contact" className="flex items-center gap-3 rounded-2xl bg-white/[.05] p-3.5" onClick={() => setOpen(false)}><Headphones className="size-5 text-[#ffb200]" /><span className="font-semibold">Contact support</span></Link>
            </motion.div>
            <p className="mt-5 text-xs leading-5 text-white/40">Direct support from real network engineers, 24/7.</p>
          </motion.div>
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}
