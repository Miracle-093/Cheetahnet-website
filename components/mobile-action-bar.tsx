"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Headphones, Home, LifeBuoy, MapPin, MessageCircle, RefreshCw, Router, Wrench, X } from "lucide-react";
import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/contact";

const destinations = [
  { label: "Home", href: "/", icon: Home },
  { label: "Packages", href: "/packages", icon: Router },
  { label: "Coverage", href: "/coverage", icon: MapPin },
] as const;

export function MobileActionBar() {
  const pathname = usePathname();
  const [selfHelpOpen, setSelfHelpOpen] = useState(false);

  useEffect(() => {
    if (!selfHelpOpen) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setSelfHelpOpen(false);
    const scrollPosition = window.scrollY;
    document.body.classList.add("mobile-self-help-open");
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = "100%";
    document.addEventListener("keydown", close);
    return () => {
      document.body.classList.remove("mobile-self-help-open");
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.removeEventListener("keydown", close);
      const previousScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollPosition);
      window.requestAnimationFrame(() => { document.documentElement.style.scrollBehavior = previousScrollBehavior; });
    };
  }, [selfHelpOpen]);

  return (
    <>
      <AnimatePresence>
        {selfHelpOpen && (
          <>
            <motion.button type="button" aria-label="Close self help" className="mobile-self-help-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelfHelpOpen(false)} />
            <motion.section role="dialog" aria-modal="true" aria-labelledby="mobile-self-help-title" className="mobile-self-help-sheet" initial={{ y: "110%" }} animate={{ y: 0 }} exit={{ y: "110%" }} transition={{ type: "spring", stiffness: 360, damping: 34 }}>
              <div className="mobile-sheet-handle" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div><span className="text-xs font-bold uppercase tracking-[.18em] text-[#ffb200]">Quick help</span><h2 id="mobile-self-help-title" className="mt-2 text-2xl font-semibold tracking-[-.04em]">What do you need help with?</h2></div>
                <button type="button" aria-label="Close self help" onClick={() => setSelfHelpOpen(false)} className="grid size-10 shrink-0 place-items-center rounded-full bg-white/[.08]"><X className="size-5" /></button>
              </div>
              <div className="mt-6 grid gap-2.5">
                <a href="https://portal.cheetahnet.co.ug/" target="_blank" rel="noreferrer" className="mobile-help-item mobile-help-featured" onClick={() => track("renewal_portal_clicked", { source: "mobile_self_help" })}><span className="mobile-help-icon"><RefreshCw className="size-5" /></span><span><strong>Renew your package</strong><small>Pay or extend your current plan</small></span></a>
                <Link href="/installation" className="mobile-help-item" onClick={() => setSelfHelpOpen(false)}><span className="mobile-help-icon"><Wrench className="size-5" /></span><span><strong>Get connected</strong><small>Book a new fibre installation</small></span></Link>
                <Link href="/contact" className="mobile-help-item" onClick={() => setSelfHelpOpen(false)}><span className="mobile-help-icon"><Headphones className="size-5" /></span><span><strong>Get technical support</strong><small>Report or resolve a connection issue</small></span></Link>
                <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mobile-help-item" onClick={() => track("whatsapp_clicked", { source: "mobile_self_help" })}><span className="mobile-help-icon"><MessageCircle className="size-5" /></span><span><strong>Chat with an engineer</strong><small>Talk directly with our network team</small></span></a>
              </div>
            </motion.section>
          </>
        )}
      </AnimatePresence>
      <nav className="mobile-action-bar" aria-label="Mobile navigation">
        {destinations.map(({ label, href, icon: Icon }) => {
          const active = !selfHelpOpen && pathname === href;
          return <Link key={href} href={href} onClick={() => setSelfHelpOpen(false)} aria-current={active ? "page" : undefined} className={`mobile-nav-item ${active ? "is-active" : ""}`}><Icon className="size-5" /><span>{label}</span></Link>;
        })}
        <button type="button" className={`mobile-nav-item ${selfHelpOpen ? "is-active" : ""}`} aria-expanded={selfHelpOpen} aria-controls="mobile-self-help-title" onClick={() => setSelfHelpOpen((value) => !value)}><LifeBuoy className="size-5" /><span>Self help</span></button>
      </nav>
    </>
  );
}
