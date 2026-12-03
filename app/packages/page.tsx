import type { Metadata } from "next";
import { PackageCard } from "@/components/package-card";
import { PlanFinder } from "@/components/plan-finder";
import { packages } from "@/lib/packages";

export const metadata: Metadata = { title: "Fibre packages", description: "Compare CheetahNet unlimited symmetric fibre packages from 15 Mbps to 250 Mbps.", alternates: { canonical: "/packages" } };

export default function PackagesPage() { return <main className="mobile-light-page packages-page pt-24"><section className="py-14"><div className="container"><span className="eyebrow">Fibre packages</span><h1 className="section-title mt-7 max-w-4xl">Choose the speed that fits your life.</h1><p className="page-intro mt-7 max-w-2xl text-lg leading-8 text-white/70">Every package is unlimited. Compare speeds or let us help you find the right fit for your home or business.</p></div></section><section className="pb-24"><div className="container grid gap-5 md:grid-cols-2 lg:grid-cols-4">{packages.map((plan, index) => <PackageCard key={plan.id} plan={plan} index={index} featured={plan.id === "elite-pro"} />)}</div></section><section className="plan-finder-section border-t border-white/10 bg-[#11163f]/75 py-24"><div className="container"><h2 className="section-title max-w-3xl">Need help choosing?</h2><p className="page-intro mt-5 max-w-xl text-base leading-7 text-white/60">Answer four quick questions and we’ll recommend a practical starting speed.</p><div className="mt-12"><PlanFinder /></div></div></section></main> }
