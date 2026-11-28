"use client";

import { FormEvent, useState } from "react";
import { Check, Mail, MessageCircle, Send } from "lucide-react";
import { track } from "@/lib/analytics";
import { emailUrl, whatsappUrl } from "@/lib/contact";

type Channel = "whatsapp" | "email";

const field = "min-h-12 w-full rounded-2xl border border-white/15 bg-white/[.055] px-4 text-base text-white outline-none transition placeholder:text-white/30 hover:border-white/25 focus:border-[#ffb200] focus:ring-2 focus:ring-[#ffb200]/20";

function value(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

export function buildContactMessage(form: FormData) {
  const name = value(form, "name");
  const phone = value(form, "phone");
  const email = value(form, "email");
  const enquiry = value(form, "enquiry");
  const location = value(form, "location");
  const message = value(form, "message");

  return `Hello CheetahNet team,

My name is ${name}. I’m contacting you about ${enquiry.toLowerCase()}.

Enquiry: ${enquiry}
Location: ${location || "Not provided"}
Phone: ${phone}
Email: ${email || "Not provided"}

Message:
${message}

Please get back to me with the relevant details and next steps. Thank you.`;
}

export function ContactForm() {
  const [channel, setChannel] = useState<Channel>("whatsapp");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = buildContactMessage(form);
    const enquiry = value(form, "enquiry");
    const destination = channel === "whatsapp"
      ? whatsappUrl(message)
      : emailUrl(`CheetahNet enquiry: ${enquiry}`, message);

    track("contact_form_submitted", { channel, enquiry });
    window.location.href = destination;
  }

  return (
    <form onSubmit={submit} className="card overflow-hidden" aria-label="Contact CheetahNet">
      <div className="border-b border-white/10 p-6 md:p-8">
        <span className="text-xs font-bold uppercase tracking-[.18em] text-[#ffb200]">Choose how to send</span>
        <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Send enquiry by">
          {([
            ["whatsapp", "WhatsApp", "Fastest response", MessageCircle],
            ["email", "Email", "Send from your inbox", Mail],
          ] as const).map(([id, label, note, Icon]) => {
            const selected = channel === id;
            return (
              <label key={id} className={`relative flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${selected ? "border-[#25D366] bg-[#25D366]/10" : "border-white/12 bg-white/[.03] hover:border-white/25"}`}>
                <input className="sr-only" type="radio" name="channel" value={id} checked={selected} onChange={() => setChannel(id)} />
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${id === "whatsapp" ? "bg-[#25D366] text-[#010157]" : "bg-[#ffb200] text-[#010157]"}`}><Icon className="size-5" /></span>
                <span><strong className="block text-base">{label}</strong><span className="text-sm text-white/50">{note}</span></span>
                {selected && <span className="ml-auto grid size-6 place-items-center rounded-full bg-white text-[#010157]"><Check className="size-4" /></span>}
              </label>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 p-6 md:grid-cols-2 md:p-8">
        <label className="grid gap-2 text-sm font-semibold">Full name<input className={field} name="name" autoComplete="name" placeholder="Your full name" required /></label>
        <label className="grid gap-2 text-sm font-semibold">Phone number<input className={field} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+256 7…" required /></label>
        <label className="grid gap-2 text-sm font-semibold">Email address <span className="font-normal text-white/40">(optional)</span><input className={field} name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
        <label className="grid gap-2 text-sm font-semibold">What can we help with?<select className={`${field} appearance-none bg-[#010157]`} name="enquiry" defaultValue="New connection"><option>New connection</option><option>Coverage check</option><option>Package advice</option><option>Technical support</option><option>Billing or renewal</option><option>Business internet</option><option>Other enquiry</option></select></label>
        <label className="grid gap-2 text-sm font-semibold md:col-span-2">Location <span className="font-normal text-white/40">(optional)</span><input className={field} name="location" autoComplete="street-address" placeholder="Area, street or nearest landmark" /></label>
        <label className="grid gap-2 text-sm font-semibold md:col-span-2">How can we help?<textarea className={`${field} min-h-36 py-3`} name="message" placeholder="Tell us what you need, and include any useful details." required /></label>
        <p className="text-sm leading-6 text-white/45 md:col-span-2">We’ll use these details only to respond to your enquiry. By sending, you agree to be contacted by CheetahNet.</p>
        <button type="submit" className={`button-primary min-h-14 md:col-span-2 ${channel === "whatsapp" ? "!border-[#25D366] !bg-[#25D366]" : "!border-[#ffb200] !bg-[#ffb200]"}`}>
          {channel === "whatsapp" ? <MessageCircle className="size-5" /> : <Send className="size-5" />}
          Send
        </button>
      </div>
    </form>
  );
}
