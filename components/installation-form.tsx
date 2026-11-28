"use client";

import { FormEvent, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { packageById, packages } from "@/lib/packages";
import { track } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/contact";

type InstallationDetails = Record<string, FormDataEntryValue>;

function detail(details: InstallationDetails, key: string) {
  return String(details[key] ?? "").trim();
}

export function buildInstallationMessage(details: InstallationDetails) {
  const plan = packageById(detail(details, "packageId"));
  const customerType = detail(details, "customerType");

  return `Hello CheetahNet team,

I would like to request a fibre installation. Here are my details:

Name: ${detail(details, "fullName")}
Phone: ${detail(details, "phone")}
Email: ${detail(details, "email") || "Not provided"}
Customer type: ${customerType === "business" ? "Business" : "Home"}
Location: ${detail(details, "location")}
Nearest landmark: ${detail(details, "landmark")}
Preferred package: ${plan ? `${plan.name} — ${plan.speedMbps} Mbps` : "Not selected"}
Additional notes: ${detail(details, "notes") || "None"}

Please confirm coverage, availability, and the next steps for installation. Thank you.`;
}

export function InstallationForm({ initialPackage = "elite-pro" }: { initialPackage?: string }) {
  const [state, setState] = useState<{ kind: "idle" | "loading" | "error"; message?: string }>({ kind: "idle" });
  const started = useRef(false);
  const markStarted = () => {
    if (!started.current) {
      started.current = true;
      track("installation_form_started");
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state.kind === "loading") return;
    setState({ kind: "loading" });
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch("/api/installations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      track("installation_request_submitted", { channel: "whatsapp" });
      window.location.href = whatsappUrl(buildInstallationMessage(payload));
    } catch (error) {
      setState({ kind: "error", message: error instanceof Error ? error.message : "Something went wrong." });
    }
  };

  const field = "rounded-xl border border-white/20 bg-[#070b2d]/75 px-4 py-3.5 text-white placeholder:text-white/40 focus:border-[#ffb200] focus:outline-none";

  return (
    <form onSubmit={submit} onFocus={markStarted} className="card grid gap-5 p-7 md:grid-cols-2 md:p-10">
      <div className="rounded-2xl border border-[#25D366]/25 bg-[#25D366]/10 p-4 text-sm leading-6 text-white/75 md:col-span-2">
        Complete the form and we’ll open WhatsApp with your installation request ready to send to CheetahNet.
      </div>
      <label className="grid gap-2 text-sm">Full name<input required name="fullName" autoComplete="name" className={field} /></label>
      <label className="grid gap-2 text-sm">Phone number<input required name="phone" inputMode="tel" autoComplete="tel" placeholder="+256 7…" className={field} /></label>
      <label className="grid gap-2 text-sm">Email (optional)<input name="email" type="email" autoComplete="email" className={field} /></label>
      <label className="grid gap-2 text-sm">Customer type<select name="customerType" className={`${field} bg-[#010157]`}><option value="home">Home</option><option value="business">Business</option></select></label>
      <label className="grid gap-2 text-sm md:col-span-2">Exact location<input required name="location" autoComplete="street-address" placeholder="Neighbourhood, street or building" className={field} /></label>
      <label className="grid gap-2 text-sm">Nearest landmark<input required name="landmark" className={field} /></label>
      <label className="grid gap-2 text-sm">Selected package<select name="packageId" defaultValue={initialPackage} className={`${field} bg-[#010157]`}>{packages.map((plan) => <option key={plan.id} value={plan.id}>{plan.name} — {plan.speedMbps} Mbps</option>)}</select></label>
      <label className="grid gap-2 text-sm md:col-span-2">Additional notes<textarea name="notes" rows={4} placeholder="Access instructions, preferred installation time, or anything else we should know" className={field} /></label>
      <label className="hidden" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="flex gap-3 text-sm leading-6 text-white/65 md:col-span-2"><input required type="checkbox" name="consent" className="mt-1 accent-[#25D366]" />I consent to being contacted by CheetahNet about coverage and installation.</label>
      {state.kind === "error" && <p className="text-sm text-red-300 md:col-span-2" role="alert">{state.message}</p>}
      <button disabled={state.kind === "loading"} className="button-primary min-h-14 !border-[#25D366] !bg-[#25D366] md:col-span-2">
        <MessageCircle className="size-5" />
        {state.kind === "loading" ? "Preparing WhatsApp…" : "Send installation request"}
      </button>
      <p className="text-center text-xs leading-5 text-white/45 md:col-span-2">WhatsApp will ask you to tap Send once, so the message is always sent with your permission.</p>
    </form>
  );
}
