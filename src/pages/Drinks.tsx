import { ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { seoConfig } from "@/lib/seoData";
import { Nav } from "./Home";
import openBarImg from "@/assets/The_Open_Bar-2.jpg.asset.json";
import drinkMenu from "@/assets/SOL9_DRINK_MENU.pdf.asset.json";
import wineMenu from "@/assets/SOL9_WINE_MENU.pdf.asset.json";

const DIDOT = { fontFamily: "'Cormorant Infant', serif" } as const;
const JOST = { fontFamily: "'Jost', sans-serif" } as const;
const BODY = { fontFamily: "'Fraunces', serif", fontWeight: 300 } as const;
const drinkMenuUrl = import.meta.env.DEV ? "/menus/SOL9_DRINK_MENU.pdf" : drinkMenu.url;
const wineMenuUrl = import.meta.env.DEV ? "/menus/SOL9_WINE_MENU.pdf" : wineMenu.url;


const Drinks = () => (
  <div className="min-h-screen bg-[#111110] text-[#EDE8DC] overflow-x-hidden">
    <SEO {...seoConfig.drinks} />
    <Nav />

    {/* Hero — Open Bar */}
    <section className="relative min-h-[92vh] sm:min-h-[95vh] flex items-end sm:items-center bg-[#111110] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={openBarImg.url}
          alt="The Open Bar at SOL9"
          className="w-full h-full object-cover opacity-80 scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111110]/80 via-[#111110]/35 to-[#111110]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111110]/40 via-transparent to-[#111110]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pb-28">
        <p
          style={JOST}
          className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.4em] uppercase mb-5 sm:mb-6"
        >
          The Open Bar
        </p>
        <h1
          style={{
            ...DIDOT,
            fontSize: "clamp(2.25rem, 7vw, 6.5rem)",
            lineHeight: 1.02,
          }}
          className="text-[#EDE8DC] font-normal max-w-4xl mb-6 sm:mb-8"
        >
          {"Handcrafed Cocktails\n& Wine Selections"}
        </h1>
        <p
          className="text-[#C8B99A] leading-[1.85] max-w-[36ch] sm:max-w-[54ch]"
          style={{
            ...BODY,
            fontSize: "clamp(0.95rem, 1.15vw, 1.125rem)",
          }}
        >
          The social centre of the house. Watch cocktails come to life right in
          front of you as our bartenders turn every pour, shake, and garnish into
          part of the show. Aperitivo classics, curated wines, and cold beers —
          all poured from afternoon until late.
        </p>

        <div className="mt-10 sm:mt-14 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={drinkMenuUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={JOST}
            className="inline-flex items-center justify-center gap-3 bg-[#9B7A40] text-[#EDE8DC] text-[10px] tracking-[0.32em] uppercase px-10 py-5 hover:bg-[#B08A4A] transition-colors duration-200"
          >
            View Drinks Menu <ArrowRight size={12} />
          </a>
          <a
            href={wineMenuUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={JOST}
            className="inline-flex items-center justify-center gap-3 border border-[#9B7A40] text-[#9B7A40] text-[10px] tracking-[0.32em] uppercase px-10 py-5 hover:bg-[#9B7A40]/10 transition-colors duration-200"
          >
            View Wine Menu <ArrowRight size={12} />
          </a>
        </div>
      </div>
    </section>

    {/* Full menu CTA strip */}
    <section className="relative overflow-hidden bg-[#111110] border-t border-[#EDE8DC]/10 py-16 sm:py-20 px-5 sm:px-8 lg:px-10">
      <div className="max-w-4xl mx-auto text-center">
        <p style={JOST} className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.34em] uppercase mb-4">
          The Open Bar
        </p>
        <h2
          style={{ ...DIDOT, fontSize: "clamp(1.85rem, 4vw, 3.25rem)", lineHeight: 1.1 }}
          className="text-[#EDE8DC] font-normal mb-6"
        >
          Golden Hour in a <em className="text-[#9B7A40]">Glass</em>
        </h2>
        <p
          style={BODY}
          className="text-[#C8B99A]/90 text-sm sm:text-base leading-[1.8] max-w-2xl mx-auto mb-10"
        >
          From the first aperitivo to the last toast, every drink is poured with
          the same intention: to bring people together, slow the evening down,
          and make every hour feel like golden hour.
        </p>
        <a
          href={drinkMenuUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={JOST}
          className="inline-flex items-center gap-3 text-[#9B7A40] text-[9px] tracking-[0.32em] uppercase border-b border-[#9B7A40]/35 pb-1 hover:border-[#9B7A40] transition-colors duration-200"
        >
          View Drinks Menu <ArrowRight size={11} />
        </a>
        <a
          href={wineMenuUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={JOST}
          className="flex w-fit mx-auto mt-4 items-center gap-3 text-[#9B7A40] text-[9px] tracking-[0.32em] uppercase border-b border-[#9B7A40]/35 pb-1 hover:border-[#9B7A40] transition-colors duration-200"
        >
          View Wine Menu <ArrowRight size={11} />
        </a>
      </div>
    </section>

    <SiteFooter />
  </div>
);

export default Drinks;
