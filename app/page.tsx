import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Headphones, MessageCircle, Router, Smartphone } from "lucide-react";
import { Hero } from "@/components/hero";
import { ConnectedLife } from "@/components/connected-life";
import { PackageCard } from "@/components/package-card";
import { HomeCoverageChecker } from "@/components/home-coverage-checker";
import { FAQ } from "@/components/faq";
import { CountUp, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { faqs } from "@/lib/faqs";
import { packages } from "@/lib/packages";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/contact";

const ticker = ["Unlimited fibre", "Same-day installation", "Cheetah-Core router included", "Mobile Money accepted", "99.9% network uptime", "24/7 real engineer support"];
const pillars = [
  { icon: Clock, title: "Same-day connection", detail: "White-glove setup in under 60 minutes" },
  { icon: Router, title: "Router included", detail: "Next-gen Cheetah-Core Wi-Fi on every plan" },
  { icon: Smartphone, title: "Mobile Money ready", detail: "Instant payment & self-service renewal" },
  { icon: Headphones, title: "24/7 real engineers", detail: "Direct human support — no bots or scripts" },
] as const;
export default function HomePage() {
  const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(item=>({"@type":"Question",name:item.q,acceptedAnswer:{"@type":"Answer",text:item.a}}))};
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
    <Hero/>

    <div className="marquee bg-[#ffb200] py-4 text-[#010157]" aria-label="CheetahNet highlights">
      <div className="marquee-track" aria-hidden="true">{[0,1].map(copy=><div key={copy} className="flex shrink-0 items-center">{ticker.map(item=><span key={item} className="flex items-center whitespace-nowrap px-6 text-sm font-semibold uppercase tracking-[.14em]">{item}<Image src="/brand/cheetah-mark.png" alt="" width={171} height={109} className="ml-12 h-4 w-auto brightness-0"/></span>)}</div>)}</div>
      <p className="sr-only">{ticker.join(". ")}</p>
    </div>

    <section className="benefit-ribbon bg-white text-[#010157]">
      <Stagger className="container grid divide-y divide-black/10 py-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <StaggerItem className="py-4 sm:px-6"><strong className="block text-3xl font-semibold tracking-[-.04em]">From UGX 75,000</strong><span className="mt-1 block text-xs uppercase tracking-[.16em] text-black/55">per month · unlimited usage</span></StaggerItem>
        <StaggerItem className="py-4 sm:px-8"><strong className="block text-3xl font-semibold tracking-[-.04em]">15–<CountUp from={15} to={250}/> Mbps</strong><span className="mt-1 block text-xs uppercase tracking-[.16em] text-black/55">symmetric upload &amp; download</span></StaggerItem>
        <StaggerItem className="py-4 sm:px-8"><strong className="block text-3xl font-semibold tracking-[-.04em]"><CountUp from={1} to={42}/>+ metro areas</strong><span className="mt-1 block text-xs uppercase tracking-[.16em] text-black/55">99.9% uptime · 0.8 ms core latency</span></StaggerItem>
      </Stagger>
      <div className="border-t border-black/10">
        <Stagger className="container grid gap-6 py-7 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, detail }) => (
            <StaggerItem key={title} className={`flex items-start gap-3.5 ${title === "24/7 real engineers" ? "rounded-2xl bg-[#070b2d] p-4 text-white shadow-[0_16px_38px_rgba(1,1,40,.24)] sm:-my-4" : ""}`}>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#010157] text-[#ffb200]"><Icon className="size-5"/></span>
              <div><strong className="block text-sm font-bold tracking-[-.01em]">{title}</strong><span className={`mt-0.5 block text-xs leading-5 ${title === "24/7 real engineers" ? "text-white/70" : "text-black/60"}`}>{detail}</span></div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>

    <ConnectedLife/>

    <section className="border-y border-white/10 bg-[#0b1240] py-16 md:py-20" aria-labelledby="regulatory-trust-title">
      <div className="container grid gap-9 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <Reveal>
          <span className="eyebrow">Regulated &amp; responsible</span>
          <h2 id="regulatory-trust-title" className="mt-6 text-4xl font-semibold leading-[.98] tracking-[-.045em] md:text-5xl">Connectivity you can trust.</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/65">CheetahNet operates under Uganda’s communications regulatory framework and is registered to handle personal data responsibly under applicable data protection requirements.</p>
        </Reveal>
        <Stagger className="grid gap-4 sm:grid-cols-2">
          <StaggerItem className="flex min-h-44 flex-col justify-between rounded-3xl border border-white/10 bg-white p-6 text-[#010157] shadow-[0_20px_60px_rgba(0,0,0,.18)]">
            <Image src="/regulators/ucc.jpg" alt="Uganda Communications Commission" width={200} height={112} className="h-20 w-auto self-start object-contain object-left" />
            <div className="mt-6"><span className="text-xs font-bold uppercase tracking-[.18em] text-[#010157]/50">Licensed by</span><p className="mt-1 text-lg font-bold">Uganda Communications Commission</p></div>
          </StaggerItem>
          <StaggerItem className="flex min-h-44 flex-col justify-between rounded-3xl border border-white/10 bg-white p-6 text-[#010157] shadow-[0_20px_60px_rgba(0,0,0,.18)]">
            <div className="relative h-28 w-52 max-w-full overflow-hidden"><Image src="/regulators/pdpo.jpg" alt="Personal Data Protection Office" width={400} height={400} className="absolute -top-10 left-0 h-48 w-48 max-w-none" /></div>
            <div className="mt-6"><span className="text-xs font-bold uppercase tracking-[.18em] text-[#010157]/50">Registered with</span><p className="mt-1 text-lg font-bold">Personal Data Protection Office</p></div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>

    <section id="coverage-check" className="scroll-mt-16 bg-white py-20 text-[#010157] md:py-24"><div className="container"><Reveal className="grid gap-6 lg:grid-cols-[1fr_.7fr]"><div><span className="eyebrow !text-[#010157]">Coverage checker</span><h2 className="section-title mt-6">Is fibre ready for your location?</h2></div><p className="max-w-xl self-end text-lg leading-8 text-[#010157]/65">Share your area and nearest landmark. Our engineers verify fibre proximity and help schedule installation.</p></Reveal><Reveal delay={.1} className="mt-10"><HomeCoverageChecker/></Reveal></div></section>

    <section id="packages" className="relative overflow-hidden border-y border-white/10 bg-[#090f35] py-20 md:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[#ffb200]/[.07] blur-[120px]" aria-hidden="true"/>
      <div className="container relative"><Reveal className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><div><span className="eyebrow">Internet packages</span><h2 className="section-title mt-7">Choose your pace.</h2></div><Link href="/packages" className="button-secondary">Compare all packages<ArrowRight className="size-4"/></Link></Reveal><div className="package-rail mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{packages.map((plan,index)=><PackageCard key={plan.id} plan={plan} index={index} featured={plan.id==="elite-pro"}/>)}</div></div>
    </section>

    <section className="border-t border-white/10 bg-[#11163f] py-20 md:py-24"><div className="container grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><Reveal><span className="eyebrow">Questions, answered</span><h2 className="section-title mt-6">Before you connect.</h2></Reveal><Reveal delay={.1}><FAQ/></Reveal></div></section>

    <section className="relative overflow-hidden bg-[#ffb200] py-20 text-black md:py-28">
      <Image src="/brand/cheetah-mark.png" alt="" aria-hidden="true" width={171} height={109} className="cheetah-run pointer-events-none absolute bottom-6 h-auto w-[300px] max-w-none brightness-0 md:w-[420px]"/>
      <div className="container relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"><Reveal><span className="text-xs font-bold uppercase tracking-[.18em]">Ready to start?</span><h2 className="mt-6 max-w-4xl text-5xl font-semibold leading-[.95] tracking-[-.055em] md:text-7xl">Check your location. Choose your speed.</h2><p className="mt-5 text-base font-medium text-black/75">Need help right now? Chat with an engineer on WhatsApp at <strong>{WHATSAPP_DISPLAY}</strong>.</p></Reveal><Reveal delay={.15} className="flex flex-col gap-3 sm:flex-row lg:flex-col"><Link href="#coverage-check" className="final-coverage-button">Check coverage <span aria-hidden="true">→</span></Link><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="final-renewal-button"><MessageCircle className="size-4"/>WhatsApp us</a></Reveal></div>
    </section>
  </main>;
}
