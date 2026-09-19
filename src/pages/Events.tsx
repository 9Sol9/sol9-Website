import { useState } from "react";
import { ArrowRight, Plus, Minus } from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { seoConfig } from "@/lib/seoData";
import { Nav, IMG } from "./Home";
import WeeklyCarousel from "@/components/WeeklyCarousel";

const OPTIONS = [
  { num: "01", title: "The Long Lunch", cap: "8–14 guests", body: "A section of the house for an unhurried afternoon of shared plates and easy conversation.", items: ["Full menu access", "Dedicated hospitality", "Made to linger"] },
  { num: "02", title: "The Upper House", cap: "Up to 24 guests", body: "The entire Upper House, held for your gathering — a private mood laid over the first, closer to the sky.", items: ["The Upper House", "A bar close by", "Menus shaped by the chef", "Music on request"] },
  { num: "03", title: "The Full House", cap: "Up to 60 guests", body: "The whole of SOL9 — The Garden, The Upper House, and the bar. Yours for the night.", items: ["The whole house", "Menus shaped by the chef", "Live music arranged", "Dedicated team"] },
];

const INCLUDED = [
  { num: "01", cap: "From The Chef", title: "Custom Menus", body: "From our chef — designed around what you love, guided by soul.", items: [] as string[] },
  { num: "02", cap: "From The Bar", title: "Wine & Cocktails", body: "Curated from the bar, or open selections for the evening.", items: [] as string[] },
  { num: "03", cap: "On Request", title: "Live Music", body: "The heartbeat of the house — arranged for your night on request.", items: [] as string[] },
  { num: "04", cap: "Your Own Team", title: "Dedicated Hospitality", body: "Your own team for the evening, from first pour to final toast.", items: [] as string[] },
  { num: "05", cap: "Midday To Midnight", title: "Any Hour", body: "A long lunch, a golden-hour aperitivo, or a late night. Every hour has its place.", items: [] as string[] },
];

const WEEKLY = [
  { day: "Thursday", title: "Acoustic Sessions", time: "From 21:00", img: IMG.liveMusic },
  { day: "Friday", title: "Live Band Nights", time: "From 21:00", img: IMG.bar },
  { day: "Saturday", title: "Weekend Sessions", time: "From 21:00", img: IMG.cocktail },
  { day: "Sunday", title: "The Long Lunch", time: "From 12:00", img: IMG.sharingPlates },
];

const Events = () => (
  <EventsPage />
);

type ExpandItem = { num: string; cap: string; title: string; body: string; items: string[] };

function ExpandGrid({ data, cols = "sm:grid-cols-3" }: { data: ExpandItem[]; cols?: string }) {
  const [open, setOpen] = useState<string | null>(data[0].num);
  return (
    <div className={`grid ${cols} gap-px bg-[#EDE8DC]/10`}>
      {data.map((o) => {
        const isOpen = open === o.num;
        return (
          <div key={o.num} className="bg-[#1A2433] p-5 sm:p-6 flex flex-col">
            <button
              onClick={() => setOpen(isOpen ? null : o.num)}
              aria-expanded={isOpen}
              className="text-left group"
            >
              <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[8px] tracking-[0.32em] uppercase mb-3">{o.cap}</p>
              <div className="flex items-start justify-between gap-3">
                <h3 style={{ fontFamily: "'Cormorant Infant', serif" }} className="text-[#EDE8DC] text-lg sm:text-xl leading-tight group-hover:text-[#C9A84C] transition-colors">{o.title}</h3>
                <span className="mt-1 h-6 w-6 shrink-0 flex items-center justify-center border border-[#9B7A40]/50 text-[#9B7A40] group-hover:bg-[#9B7A40] group-hover:text-[#EDE8DC] transition-colors">
                  {isOpen ? <Minus size={12} /> : <Plus size={12} />}
                </span>
              </div>
            </button>
            <div className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#C8B99A] text-[13px] leading-[1.7] mb-4">{o.body}</p>
                {o.items.length > 0 && (
                <ul className="space-y-1.5">
                  {o.items.map((f) => (
                    <li key={f} style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="flex items-center gap-2.5 text-[#C8B99A]/85 text-[12px]">
                      <span className="w-1 h-1 rounded-full bg-[#9B7A40] shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const EventsPage = () => (
  <div className="min-h-screen bg-[#1A2433] text-[#EDE8DC] overflow-x-hidden">
    <SEO
      title={seoConfig.events.title}
      description={seoConfig.events.description}
      canonical={seoConfig.events.canonical}
      keywords={seoConfig.events.keywords}
    />
    <Nav />

    {/* HERO */}
    <section className="relative min-h-[58vh] sm:min-h-[64vh] flex items-center bg-[#1A2433] overflow-hidden">
      <div className="absolute inset-0">
        <img src={IMG.upperHouse} alt="Private gathering in The Upper House at SOL9 Thong Lor" className="w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A2433]/35 via-[#1A2433]/65 to-[#1A2433]" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-10 pt-24 pb-10 sm:pb-14">
        <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-4">
          Private Gatherings
        </p>
        <h1 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: 1.05 }} className="text-[#EDE8DC] font-normal mb-2">
          Let's plan
        </h1>
        <h1 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: 1.05 }} className="text-[#9B7A40] italic font-normal mb-5">
          your gathering.
        </h1>
        <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#C8B99A] text-base lg:text-lg leading-[1.85] max-w-2xl">
          The Upper House and The Garden. Two moods, one house — shaped around your gathering.
        </p>
      </div>
    </section>

    <WeeklyCarousel items={WEEKLY} eyebrow="This Week" className="pt-8 sm:pt-10 pb-12 sm:pb-16" />

    {/* THE SPACE + WAYS TO GATHER */}
    <section className="bg-[#1A2433] pb-16 sm:pb-20 lg:pb-24 px-5 lg:px-10">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-end mb-8 sm:mb-10">
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] tracking-[0.4em] uppercase mb-3">The Space · Ways To Gather</p>
            <h2 style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.4rem)", lineHeight: 1.1 }} className="text-[#EDE8DC] font-normal">
              Three moods.<br /><em className="text-[#9B7A40]">One house.</em>
            </h2>
          </div>
          <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#C8B99A] text-sm sm:text-[15px] leading-[1.8]">
            The Upper House lifts your group above the street; The Garden opens the day to golden hour. Custom menus, wine that makes sense, live music if the night calls for it — we shape the house around your gathering.
          </p>
        </div>
        <ExpandGrid data={OPTIONS} />
      </div>
    </section>

    {/* WHAT THE HOUSE OFFERS */}
    <section className="bg-[#1A2433] pb-16 sm:pb-20 lg:pb-24 px-5 lg:px-10">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-xl mb-8 sm:mb-10">
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] tracking-[0.4em] uppercase mb-3">What The House Offers</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.4rem)", lineHeight: 1.1 }} className="text-[#EDE8DC] font-normal">
            Everything you need.<br /><em className="text-[#9B7A40]">Nothing you don't.</em>
          </h2>
        </div>
        <ExpandGrid data={INCLUDED} cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" />
      </div>
    </section>

    {/* ENQUIRY CTA */}
    <section className="bg-[#1A2433] py-20 sm:py-24 lg:py-32 px-5 lg:px-10">
      <div className="max-w-3xl mx-auto text-center">
        <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-5">Every Gathering Begins Here</p>
        <h2 style={{ fontSize: "clamp(2rem, 5vw, 4rem)", lineHeight: 1.08 }} className="text-[#EDE8DC] font-normal mb-6">
          Let's plan<br /><em className="text-[#9B7A40]">your gathering.</em>
        </h2>
        <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#C8B99A] text-base lg:text-lg leading-[1.85] mb-10 max-w-xl mx-auto">
          Tell us what you're picturing. We'll come back to you within 24 hours with the house arranged around it.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <a href="mailto:events@sol9.co" style={{ fontFamily: "'Jost', sans-serif" }} className="bg-[#9B7A40] text-[#EDE8DC] text-[9px] tracking-[0.32em] uppercase px-8 py-4 hover:bg-[#B08A4A] transition-colors duration-200 inline-flex items-center justify-center gap-3">
            Email Us <ArrowRight size={11} />
          </a>
          <a href="tel:+66828747990" style={{ fontFamily: "'Jost', sans-serif" }} className="border border-[#EDE8DC]/30 text-[#EDE8DC] text-[9px] tracking-[0.32em] uppercase px-8 py-4 hover:border-[#EDE8DC]/60 transition-colors duration-200 text-center">
            Call +66 82 874 7990
          </a>
        </div>
        <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#6D7354] text-sm mt-8 italic">
          For a table for two or a full gathering, get in touch and we'll arrange it.
        </p>
      </div>
    </section>

    <SiteFooter />
  </div>
);

export default Events;
