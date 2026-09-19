import SEO from "@/components/SEO";
import { seoConfig } from "@/lib/seoData";
import SiteFooter from "@/components/SiteFooter";
import { Spaces as SpacesSection, IMG, Nav } from "./Home";

const SpacesPage = () => (
  <div className="min-h-screen bg-[#1A2433] text-[#EDE8DC] overflow-x-hidden">
    <SEO {...seoConfig.spaces} />
    <Nav />

    {/* HERO */}
    <section className="relative min-h-[75vh] flex items-center bg-[#1A2433] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={IMG.upperHouse}
          alt="The Upper House at SOL9 Thong Lor"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A2433]/35 via-[#1A2433]/65 to-[#1A2433]" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-10 pt-24">
        <p
          style={{ fontFamily: "'Jost', sans-serif" }}
          className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-6"
        >
          Four Moods, One House
        </p>
        <h1
          style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: 1.05 }}
          className="text-[#EDE8DC] font-normal mb-2"
        >
          Where every hour
        </h1>
        <h1
          style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: 1.05 }}
          className="text-[#9B7A40] italic font-normal mb-8"
        >
          has its place
        </h1>
        <p
          style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }}
          className="text-[#C8B99A] text-base lg:text-lg leading-[1.85] max-w-2xl"
        >
          The Dining Room, The Bar, The Upper House, and The Garden — each with its own atmosphere, its own moment, and its own reason to return
        </p>
      </div>
    </section>

    <SpacesSection showSectionNav={false} />
    <SiteFooter />
  </div>
);

export default SpacesPage;
