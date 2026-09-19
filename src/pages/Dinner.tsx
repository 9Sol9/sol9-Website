import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { seoConfig } from "@/lib/seoData";
import { Nav, TheMenu } from "./Home";
import sharingTable from "@/assets/sol9-sharing-table.jpg.asset.json";

const DIDOT = { fontFamily: "'Cormorant Infant', serif" } as const;
const JOST = { fontFamily: "'Jost', sans-serif" } as const;
const BODY = { fontFamily: "'Fraunces', serif", fontWeight: 300 } as const;

const Dinner = () => (
  <div className="min-h-screen bg-[#111110] text-[#EDE8DC] overflow-x-hidden">
    <SEO {...seoConfig.dinner} />
    <Nav />

    <section className="relative min-h-[82vh] sm:min-h-[92vh] flex items-end bg-[#111110] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={sharingTable.url}
          alt="A table at SOL9 filled with sharing dishes"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111110]/55 via-[#111110]/55 to-[#111110]" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pb-24 text-center">
        <p style={JOST} className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.4em] uppercase mb-4 sm:mb-5">
          SOULFOOD
        </p>
        <h1
          style={{ ...DIDOT, fontSize: "clamp(2.25rem, 7vw, 6rem)", lineHeight: 1.02 }}
          className="text-[#EDE8DC] font-normal mb-5 sm:mb-7"
        >
          Translating the Chef's <em className="text-[#9B7A40]">Soul to Plate</em>
        </h1>
        <p style={DIDOT} className="text-[#9B7A40] text-lg sm:text-2xl lg:text-3xl italic mb-4 sm:mb-5">
          "Made by Heart. Bring you Home."
        </p>
        <p
          style={BODY}
          className="text-[#C8B99A] text-sm sm:text-base lg:text-lg leading-[1.85] max-w-2xl mx-auto"
        >
          Inspired by the shores of the Mediterranean and the flavours of Southern European dining, our menu brings together wood-fired creations, fresh seafood, premium grills, and thoughtfully crafted desserts—all made for sharing and savouring
        </p>
      </div>
    </section>

    <TheMenu showIntro={false} />

    <SiteFooter />
  </div>
);

export default Dinner;
