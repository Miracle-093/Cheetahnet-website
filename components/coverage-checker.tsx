"use client";

import { FormEvent, useState } from "react";
import { MapPin, MessageCircle } from "lucide-react";
import { track } from "@/lib/analytics";
import { packageById, packages } from "@/lib/packages";
import { whatsappUrl } from "@/lib/contact";

export function buildCoverageMessage({ area, street, landmark, packageId }: { area: string; street: string; landmark: string; packageId: string }) {
  const plan = packageById(packageId);

  return `Hello CheetahNet team,

I would like to ask whether fibre service is available at my location.

Area: ${area.trim()}
Street or road: ${street.trim()}
Nearest landmark: ${landmark.trim()}
Package of interest: ${plan ? `${plan.name} — ${plan.speedMbps} Mbps` : "Please recommend a suitable package"}

Please confirm coverage, availability, and the next steps. Thank you.`;
}

export function CoverageChecker({ initialPackage = "", initialArea = "", initialStreet = "" }: { initialPackage?: string; initialArea?: string; initialStreet?: string }) {
  const [area, setArea] = useState(initialArea);
  const [street, setStreet] = useState(initialStreet);
  const [landmark, setLandmark] = useState("");
  const [pkg, setPkg] = useState(initialPackage);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    track("coverage_check_started");
    track("coverage_check_completed", { result: "whatsapp_handoff" });
    track("whatsapp_clicked", { source: "coverage_page" });
    window.location.href = whatsappUrl(buildCoverageMessage({ area, street, landmark, packageId: pkg }));
  };

  const field = "rounded-xl border border-white/20 bg-[#070b2d]/75 px-4 py-3.5 text-white placeholder:text-white/40 focus:border-[#ffb200] focus:outline-none";

  return (
    <div className="card grid overflow-hidden md:grid-cols-[1.2fr_.8fr]">
      <form onSubmit={submit} className="p-7 md:p-10">
        <div className="grid gap-5">
          <label className="grid gap-2 text-sm">Neighbourhood or area<input required name="area" value={area} onChange={(event) => setArea(event.target.value)} className={field} placeholder="e.g. Kololo, Ntinda, Bugolobi" /></label>
          <label className="grid gap-2 text-sm">Street or road<input required name="street" value={street} onChange={(event) => setStreet(event.target.value)} className={field} placeholder="Street or road name" /></label>
          <label className="grid gap-2 text-sm">Nearest landmark<input required name="landmark" value={landmark} onChange={(event) => setLandmark(event.target.value)} className={field} placeholder="A nearby landmark" /></label>
          <label className="grid gap-2 text-sm">Package of interest<select name="package" value={pkg} onChange={(event) => setPkg(event.target.value)} className={`${field} bg-[#010157]`}><option value="">Help me choose</option>{packages.map((item) => <option key={item.id} value={item.id}>{item.name} — {item.speedMbps} Mbps</option>)}</select></label>
          <button className="button-primary mt-2 !border-[#25D366] !bg-[#25D366]"><MessageCircle className="size-5" />Ask for availability</button>
          <p className="text-center text-xs leading-5 text-white/45">Your location details will open in WhatsApp, ready for you to send to our team.</p>
        </div>
      </form>
      <aside className="border-t border-white/10 bg-white/[.025] p-7 md:border-l md:border-t-0 md:p-10">
        <MapPin className="size-7 text-[#ffb200]" />
        <h2 className="mt-8 text-2xl font-semibold">Fast engineer verification.</h2>
        <p className="mt-5 text-sm leading-6 text-white/55">Share your exact location and preferred package. A CheetahNet engineer will confirm fibre proximity and guide you through the next steps on WhatsApp.</p>
      </aside>
    </div>
  );
}
