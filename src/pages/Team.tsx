import { seoConfig } from "@/lib/seoData";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { IMG, Nav } from "./Home";

const MEMBERS = [
  {
    eyebrow: "Soul Four — Kitchen",
    role: "The Chef",
    img: IMG.chefPortrait,
    body: "At SOL9, the kitchen is the fourth soul of the house — from carefully sourcing every ingredient to the final touch before it reaches your table, everything is done with intention, precision, and genuine care. We don't believe extraordinary food needs to be complicated — just honest, thoughtful, and made with heart.",
    quote: "Made from Soul to Plate",
    quoteLabel: "Our Chef's Promise",
  },
  {
    eyebrow: "Soul Five — The Bar",
    role: "The Mixologist",
    img: IMG.mixologistAction,
    body: "Every cocktail begins as a memory and ends as a moment shared across the bar. Our mixologist reads the room like a score — aperitivo hour, dinner service, the late-night curve. Cocktails are built from Mediterranean botanicals and Bangkok's own pantry: yuzu, lemongrass, wild honey, smoked salt.",
    quote: "From first pour to final toast.",
    quoteLabel: "Behind The Bar",
  },
];

function TeamCarousel() {
  const [i, setI] = useState(0);
  const m = MEMBERS[i];
  return (
    <section className="bg-[#2D3B50] py-14 sm:py-16 lg:py-20 px-5 lg:px-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] tracking-[0.4em] uppercase mb-2">The Souls Behind SOL9</p>
            <h2 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", lineHeight: 1.1 }} className="text-[#EDE8DC] font-normal">
              Meet <em className="text-[#9B7A40]">the Team</em>
            </h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setI((v) => (v - 1 + MEMBERS.length) % MEMBERS.length)} aria-label="Previous"
              className="h-9 w-9 flex items-center justify-center border border-[#EDE8DC]/20 text-[#EDE8DC] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors">
              <ChevronLeft size={16} />
            </button>
            <button onClick={() => setI((v) => (v + 1) % MEMBERS.length)} aria-label="Next"
              className="h-9 w-9 flex items-center justify-center border border-[#EDE8DC]/20 text-[#EDE8DC] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="group relative overflow-hidden border border-[#9B7A40]/25 aspect-[4/5] sm:aspect-[16/9] bg-[#1A2433]">
          {MEMBERS.map((mem, idx) => (
            <img key={mem.role} src={mem.img} alt={`${mem.role} at SOL9`} loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover scale-[1.01] transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] ${idx === i ? "opacity-[0.72] group-hover:opacity-95" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A2433] via-[#1A2433]/45 to-transparent transition-opacity duration-700 group-hover:opacity-90" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#C9A84C] text-[8px] sm:text-[9px] tracking-[0.35em] uppercase mb-1.5">{m.eyebrow}</p>
            <h3 style={{ fontFamily: "'Cormorant Infant', serif" }}
              className="text-[#EDE8DC] text-xl sm:text-3xl font-normal mb-3 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
              {m.role}
            </h3>
            <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }}
              className="text-[#C8B99A] text-[13px] sm:text-[15px] leading-[1.75] max-w-2xl opacity-0 translate-y-1 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-y-0">
              {m.body}
            </p>
            <div className="h-px bg-[#9B7A40]/40 my-4 max-w-xs origin-left scale-x-0 transition-transform duration-700 delay-75 group-hover:scale-x-100" />
            <p style={{ fontFamily: "'Cormorant Infant', serif" }}
              className="text-[#EDE8DC] italic text-base sm:text-lg opacity-0 translate-y-1 transition-all duration-700 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-y-0">
              "{m.quote}"
            </p>
            <p style={{ fontFamily: "'Jost', sans-serif" }}
              className="text-[#9B7A40] text-[8px] sm:text-[9px] tracking-[0.4em] uppercase mt-1 opacity-0 transition-opacity duration-700 delay-150 group-hover:opacity-100">
              {m.quoteLabel}
            </p>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-5">
          {MEMBERS.map((mem, idx) => (
            <button key={mem.role} onClick={() => setI(idx)} aria-label={mem.role}
              className={`h-1.5 transition-all duration-300 ${idx === i ? "w-7 bg-[#9B7A40]" : "w-1.5 bg-[#EDE8DC]/25 hover:bg-[#EDE8DC]/50"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

const TeamPage = () => (
  <div className="min-h-screen bg-[#1A2433] text-[#EDE8DC] overflow-x-hidden">
    <SEO {...seoConfig.team} />
    <Nav />

    {/* HERO */}
    <section className="relative min-h-[75vh] flex items-center bg-[#1A2433] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={IMG.mixologistAction}
          alt="The bar team crafting cocktails at SOL9 Thong Lor"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A2433]/35 via-[#1A2433]/65 to-[#1A2433]" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-10 pt-24">
        <p
          style={{ fontFamily: "'Jost', sans-serif" }}
          className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-6"
        >
          The Souls Behind SOL9
        </p>
        <h1
          style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: 1.05 }}
          className="text-[#EDE8DC] font-normal mb-2"
        >
          Meet the souls
        </h1>
        <h1
          style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: 1.05 }}
          className="text-[#9B7A40] italic font-normal mb-8"
        >
          behind the house.
        </h1>
        <p
          style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }}
          className="text-[#C8B99A] text-base lg:text-lg leading-[1.85] max-w-2xl"
        >
          The chef and the mixologist — two hands shaping every plate and pour, bringing the fourth and fifth souls of SOL9 to life.
        </p>
      </div>
    </section>

    <TeamCarousel />

    <SiteFooter />
  </div>
);

export default TeamPage;
