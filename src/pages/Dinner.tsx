import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { seoConfig } from "@/lib/seoData";
import { trackReservationStart } from "@/lib/analytics";
import { Nav, TheMenu } from "./Home";
import christmasSol from "@/assets/SOL9_Festive_Upstairs_1080x480.png.asset.json";
import sharingTable from "@/assets/sol9-sharing-table.jpg.asset.json";

const CHRISTMAS_SOL_URL = "https://www.sevenrooms.com/experiences/solgroupfoodandbeveragecoltd/christmas-soul-the-festive-menu-5057061453021184";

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

    <section className="bg-[#111110] border-y border-[#EDE8DC]/10 px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="max-w-7xl mx-auto grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[16/9] overflow-hidden">
          <img
            src={christmasSol.url}
            alt="Festive dining table at SOL9 with candlelight and a Christmas tree"
            className="h-full w-full object-cover"
            onError={(event) => {
              if (!event.currentTarget.dataset.fallbackApplied) {
                event.currentTarget.dataset.fallbackApplied = "true";
                event.currentTarget.src = "/images/SOL9_Festive_Upstairs_1080x480.png";
              }
            }}
          />
        </div>
        <div className="text-center lg:text-left">
          <p style={JOST} className="mb-3 text-[9px] uppercase tracking-[0.4em] text-[#9B7A40] sm:text-[10px]">
            A festive experience
          </p>
          <h2 style={{ ...DIDOT, fontSize: "clamp(2rem, 4vw, 3.75rem)", lineHeight: 1.08 }} className="mb-5 text-[#EDE8DC]">
            Christmas SOL: <em className="text-[#9B7A40]">The Festive Menu</em>
          </h2>
          <p style={BODY} className="mx-auto mb-7 max-w-xl text-sm leading-[1.85] text-[#C8B99A] sm:text-base lg:mx-0">
            From 24 - 26 December, we celebrate the season with five courses rooted in the flavours of Southern European dining. Reservations are now open.
          </p>
          <a
            href={CHRISTMAS_SOL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackReservationStart}
            style={JOST}
            className="inline-flex min-h-12 items-center justify-center bg-[#9B7A40] px-7 py-3 text-[9px] uppercase tracking-[0.2em] text-[#111110] transition-colors hover:bg-[#B8914D] sm:text-[10px]"
          >
            Reserve the festive menu
          </a>
        </div>
      </div>
    </section>

    <TheMenu showIntro={false} />

    <SiteFooter />
  </div>
);

export default Dinner;
