import type { Metadata } from "next";
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { COMPANY_LOCATION, CONTACT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_E164, whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact CheetahNet by WhatsApp, email or phone for fibre coverage, installations, billing and technical support.",
  alternates: { canonical: "/contact" },
};

const contactCard = "flex min-h-28 items-center gap-4 rounded-2xl border border-white/10 bg-white/[.025] p-5 transition hover:border-white/25 hover:bg-white/[.045]";

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-28">
      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="pointer-events-none absolute left-1/2 top-10 h-80 w-80 rounded-full bg-[#ffb200]/10 blur-[110px]" aria-hidden="true" />
        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Contact CheetahNet</span>
            <h1 className="section-title mt-7">A faster way to get answers.</h1>
            <p className="mt-7 text-lg leading-8 text-white/65">Tell us what you need once, then send it through WhatsApp or email. Our team can help with new connections, coverage, packages, billing and technical support.</p>
          </div>

          <div className="mx-auto mt-12 max-w-5xl"><ContactForm /></div>

          <div className="mx-auto mt-10 max-w-5xl">
            <h2 className="text-center text-xl font-semibold text-white">Other ways to reach us</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <a href={whatsappUrl()} className={`${contactCard} hover:border-[#25D366]/60`} target="_blank" rel="noreferrer"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#25D366] text-[#010157]"><MessageCircle className="size-5" /></span><span><strong className="block">WhatsApp</strong><span className="text-sm text-white/50">{WHATSAPP_DISPLAY}</span></span></a>
              <a href={`mailto:${CONTACT_EMAIL}`} className={`${contactCard} hover:border-[#ffb200]/60`}><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#ffb200] text-[#010157]"><Mail className="size-5" /></span><span><strong className="block">Email</strong><span className="text-sm text-white/50">{CONTACT_EMAIL}</span></span></a>
              <a href={`tel:${WHATSAPP_E164}`} className={`${contactCard} hover:border-[#ffb200]/60`}><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10 text-[#ffb200]"><Phone className="size-5" /></span><span><strong className="block">Call us</strong><span className="text-sm text-white/50">{WHATSAPP_DISPLAY}</span></span></a>
              <div className={contactCard}><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10 text-[#ffb200]"><MapPin className="size-5" /></span><span><strong className="block">Find us</strong><span className="text-sm text-white/50">{COMPANY_LOCATION}</span></span></div>
            </div>
            <div className="glass-panel mt-4 flex items-center gap-4 rounded-2xl p-5"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#ffb200] text-[#070b2d]"><Clock3 className="size-5" /></span><span><strong className="block text-lg text-white">Real engineers, available 24/7</strong><span className="mt-0.5 block text-sm text-white/60">Direct human help whenever your connection needs it.</span></span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
