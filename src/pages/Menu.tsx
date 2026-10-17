import { useState } from "react";
import { ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { seoConfig } from "@/lib/seoData";
import { Nav, IMG } from "./Home";

const DIDOT = { fontFamily: "'Cormorant Infant', serif" } as const;
const JOST = { fontFamily: "'Jost', sans-serif" } as const;
const BODY = { fontFamily: "'Fraunces', serif", fontWeight: 300 } as const;

const U = (id: string, w = 1400, h = 1000) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&auto=format`;

const SHOWCASE = [
  {
    eyebrow: "Mediterranean",
    title: "Sun & Sea Plates",
    desc: "Vibrant herbs, olive oil, citrus and slow warmth — plates that carry the Southern European table to Thonglor.",
    img: IMG.sharingPlates,
  },
  {
    eyebrow: "Wood-Fired Oven",
    title: "From the Flame",
    desc: "Blistered crusts, San Marzano and fior di latte, pulled from the oven in ninety seconds.",
    img: IMG.pasta,
  },
  {
    eyebrow: "From the Sea",
    title: "Fresh Catch",
    desc: "Whole fish on charcoal, raw plates dressed simply, shellfish at their honest best.",
    img: U("photo-1519708227418-c8fd9a32b7a2"),
  },
  {
    eyebrow: "Grill & Fire",
    title: "Premium Cuts",
    desc: "Aged steaks and open-flame grills, finished with sea salt and nothing that gets in the way.",
    img: U("photo-1600891964092-4316c288032e"),
  },
  {
    eyebrow: "Sweet Finish",
    title: "Desserts",
    desc: "Slow, classic, quietly indulgent — the reason the table lingers a little longer.",
    img: U("photo-1551024506-0bccd828d307"),
  },
  {
    eyebrow: "The Bar",
    title: "Drinks & Wine",
    desc: "Aperitivo classics, house pours, and a wine list that leans Southern European by the glass.",
    img: IMG.cocktail,
  },
];

const SIGNATURES = [
  {
    label: "Signature Dish",
    name: "Whole Grilled Seabass",
    desc: "Charred over open flame, dressed in lemon, oregano and green olive oil. Brought whole to the table and shared the way it should be.",
    img: U("photo-1467003909585-2f8a72700288", 1200, 1500),
  },
  {
    label: "Signature Pizza",
    name: "Burrata & Basil",
    desc: "Forty-eight hour dough, San Marzano, and a whole burrata torn over the centre as it leaves the oven.",
    img: U("photo-1513104890138-7c749659a591", 1200, 1500),
  },
  {
    label: "Signature Pour",
    name: "SOL9 Spritz",
    desc: "Select Aperitivo, cava, grapefruit and rosemary. Golden hour in a glass, poured from four until late.",
    img: IMG.cocktail,
  },
];

function Signatures() {
  const [i, setI] = useState(0);
  const s = SIGNATURES[i];
  return (
    <section className="bg-[#1A2433] py-16 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-10">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 sm:mb-10">
          <p style={JOST} className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.4em] uppercase mb-4">
            SOL9 Signatures
          </p>
          <h2 style={{ ...DIDOT, fontSize: "clamp(1.5rem, 3.4vw, 2.6rem)", lineHeight: 1.14 }}
            className="text-[#EDE8DC] font-normal">
            The few we are <em className="text-[#9B7A40]">known for</em>
          </h2>
        </div>

        {/* Tab bar */}
        <div className="flex gap-px bg-[#EDE8DC]/10 mb-px overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {SIGNATURES.map((sig, idx) => (
            <button key={sig.name} onClick={() => setI(idx)} style={JOST}
              className={`flex-1 min-w-[42%] sm:min-w-0 px-4 py-3.5 text-[8.5px] sm:text-[9px] tracking-[0.3em] uppercase transition-colors duration-200 ${
                idx === i ? "bg-[#9B7A40] text-[#EDE8DC]" : "bg-[#1A2433] text-[#C8B99A] hover:text-[#EDE8DC]"
              }`}>
              {sig.label}
            </button>
          ))}
        </div>

        {/* Image with description overlay */}
        <div className="relative overflow-hidden bg-[#1A2433] aspect-[4/5] sm:aspect-[16/9]">
          {SIGNATURES.map((sig, idx) => (
            <img key={sig.name} src={sig.img} alt={sig.name} loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${idx === i ? "opacity-75" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A2433] via-[#1A2433]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">
            <h3 style={{ ...DIDOT, fontSize: "clamp(1.3rem, 3vw, 2.2rem)", lineHeight: 1.16 }}
              className="text-[#EDE8DC] font-normal mb-3">{s.name}</h3>
            <p style={BODY} className="text-[#C8B99A] text-[13.5px] sm:text-[15px] leading-[1.8] max-w-[52ch]">{s.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const Menu = () => (
  <div className="min-h-screen bg-[#1A2433] text-[#EDE8DC] overflow-x-hidden">
    <SEO
      title={seoConfig.menu.title}
      description={seoConfig.menu.description}
      canonical={seoConfig.menu.canonical}
      keywords={seoConfig.menu.keywords}
    />
    <Nav />

    {/* HERO */}
    <section className="relative min-h-[72vh] sm:min-h-[80vh] flex items-center bg-[#1A2433] overflow-hidden">
      <div className="absolute inset-0">
        <img src={IMG.pasta} alt="Mediterranean dining at SOL9" className="w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A2433]/35 via-[#1A2433]/65 to-[#1A2433]" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 pt-28 pb-16 sm:pt-32 sm:pb-24">
        <p style={JOST} className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.4em] uppercase mb-6 sm:mb-8">
          From Soul to Plate
        </p>
        <h1 style={{ ...DIDOT, fontSize: "clamp(2.05rem, 6.2vw, 5.25rem)", lineHeight: 1.08 }}
          className="text-[#EDE8DC] font-normal max-w-4xl">
          Rooted in Southern European,
          <span className="block italic text-[#9B7A40] mt-1 sm:mt-2">Guided by Soul</span>
        </h1>
        <p className="text-[#C8B99A] leading-[1.85] max-w-[34ch] sm:max-w-[52ch] mt-7 sm:mt-9 lg:mt-10" style={{ ...BODY, fontSize: "clamp(0.95rem, 1.15vw, 1.125rem)" }}>
          Inspired by the shores of the Mediterranean and the warmth of Southern European dining, our kitchen works with
          fresh ingredients, generous flavours and open fire — wood-fired creations, fresh seafood, premium grills and
          thoughtfully crafted desserts, all made for sharing and savouring.
        </p>
      </div>
    </section>

    {/* SHOWCASE — compact grid */}
    <section className="bg-[#EDE8DC] py-16 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <p style={JOST} className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.4em] uppercase mb-5">
            The Menu
          </p>
          <h2 style={{ ...DIDOT, fontSize: "clamp(1.5rem, 3.4vw, 2.6rem)", lineHeight: 1.14 }}
            className="text-[#1A2433] font-normal">
            A table set for <em className="text-[#9B7A40]">the long way round</em>
          </h2>
          <p style={BODY} className="text-[#2D3B50] text-[14px] sm:text-[15px] leading-[1.85] mt-4 max-w-[52ch]">
            Six chapters of the house — from the flame to the sea, the grill to the glass.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-[#2D3B50]/15">
          {SHOWCASE.map((s) => (
            <article key={s.title} className="group relative overflow-hidden bg-[#1A2433] aspect-[4/5] sm:aspect-[4/3]">
                <img src={s.img} alt={s.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-[0.72] transition-[transform,opacity] duration-[900ms] ease-out group-hover:scale-[1.05] group-hover:opacity-95" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A2433] via-[#1A2433]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <p style={JOST} className="text-[#C9A84C] text-[7.5px] sm:text-[9px] tracking-[0.35em] uppercase mb-1.5">{s.eyebrow}</p>
                <h3 style={{ ...DIDOT, fontSize: "clamp(1.05rem, 2.2vw, 1.7rem)", lineHeight: 1.18 }}
                  className="text-[#EDE8DC] font-normal">{s.title}</h3>
                <p style={BODY} className="hidden sm:block text-[#C8B99A]/85 text-[12.5px] leading-[1.65] mt-2 max-w-[38ch] opacity-0 translate-y-1 transition-all duration-700 group-hover:opacity-100 group-hover:translate-y-0">
                  {s.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <Signatures />

    {/* BOOKING CTA */}
    <section className="relative bg-[#1A2433] overflow-hidden">
      <div className="absolute inset-0">
        <img src={IMG.wineCandles} alt="" aria-hidden className="w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A2433] via-[#1A2433]/70 to-[#1A2433]" />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto text-center px-5 sm:px-8 py-24 sm:py-32 lg:py-40">
        <p style={JOST} className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.4em] uppercase mb-6">
          Reservations
        </p>
        <h2 style={{ ...DIDOT, fontSize: "clamp(1.8rem, 4.6vw, 3.8rem)", lineHeight: 1.12 }}
          className="text-[#EDE8DC] font-normal mb-7">
          Your seat at <em className="text-[#9B7A40]">the house</em>
        </h2>
        <p style={BODY} className="text-[#C8B99A] text-[15px] sm:text-base lg:text-lg leading-[1.9] mb-10 sm:mb-12 max-w-[44ch] mx-auto">
          For larger gatherings, private dining, or to reserve ahead, get in touch with the house
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <a href="/contact/" style={JOST}
            className="bg-[#9B7A40] text-[#EDE8DC] text-[9px] tracking-[0.32em] uppercase px-9 py-4 hover:bg-[#B08A4A] transition-colors duration-200 inline-flex items-center justify-center gap-3">
            Book a Table <ArrowRight size={11} />
          </a>
          <a href="tel:+66624616547" style={JOST}
            className="border border-[#EDE8DC]/30 text-[#EDE8DC] text-[9px] tracking-[0.32em] uppercase px-9 py-4 hover:border-[#EDE8DC]/60 transition-colors duration-200 text-center">
            Call Us
          </a>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
);

export default Menu;
