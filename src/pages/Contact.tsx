import { ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { seoConfig } from "@/lib/seoData";
import { Nav } from "./Home";
import entranceAsset from "@/assets/SOL9-entrance.jpg.asset.json";

const DIDOT = { fontFamily: "'Cormorant Infant', serif" } as const;
const JOST = { fontFamily: "'Jost', sans-serif" } as const;
const BODY = { fontFamily: "'Fraunces', serif", fontWeight: 300 } as const;

const CONTACT_LINES = [
  { l: "Phone", v: "062 461 6547", href: "tel:+66624616547" },
  { l: "Email", v: "marketing@solgroup.co.th", href: "mailto:marketing@solgroup.co.th" },
  { l: "LINE", v: "@sol9.bkk", href: "https://line.me/R/ti/p/@sol9.bkk" },
  { l: "Instagram", v: "@sol9bkk", href: "https://www.instagram.com/sol9bkk/" },
  { l: "Facebook", v: "SOL9 Bangkok", href: "https://www.facebook.com/profile.php?id=61590673659643" },
  { l: "TikTok", v: "@sol9.bkk", href: "https://www.tiktok.com/@sol9.bkk" },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#111110] text-[#EDE8DC] overflow-x-hidden">
      <SEO
        title={seoConfig.contact.title}
        description={seoConfig.contact.description}
        canonical={seoConfig.contact.canonical}
        keywords={seoConfig.contact.keywords}
      />
      <Nav />

      {/* HERO */}
      <section className="relative min-h-[72vh] flex items-center bg-[#111110] overflow-hidden">
        <div className="absolute inset-0">
          <img src={entranceAsset.url} alt="SOL9 entrance — illuminated doorway at Somerset Thong Lor" className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#111110]/45 via-[#111110]/70 to-[#111110]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-10 pt-28 pb-16">
          <p style={JOST} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-6">
            Where Thong Lor Gathers
          </p>
          <div aria-hidden="true" className="mb-2" />
          <h1 style={{ ...DIDOT, fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: 1.05 }} className="text-[#9B7A40] italic font-normal mb-8">
             Find the house.
          </h1>
          <p style={BODY} className="text-[#C8B99A] text-base lg:text-lg leading-[1.85] max-w-2xl">
             Located infront of Somerset Thong Lor Hotel
          </p>
        </div>
      </section>

      {/* MAP & INFO */}
      <section className="bg-[#111110] py-20 sm:py-24 lg:py-32 px-5 lg:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="aspect-square lg:aspect-auto lg:min-h-[520px] bg-[#1A2433] overflow-hidden border border-[#EDE8DC]/10">
            <iframe
              src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=13.7291564%2C100.5806694&t=&z=17&ie=UTF8&iwloc=&output=embed"
              width="100%" height="100%" style={{ border: 0, minHeight: 420 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="SOL9 Location" className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div className="flex flex-col justify-center space-y-10">
            <div>
              <p style={JOST} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-4">Address</p>
              <p style={BODY} className="text-[#EDE8DC] text-base lg:text-lg leading-[1.85]">
                SOL9<br />
                Somerset Thong Lor<br />
                Sukhumvit Soi 55 (Thong Lor)<br />
                Bangkok 10110, Thailand
              </p>
              <p style={BODY} className="text-[#6D7354] text-sm italic mt-2">ทองหล่อ, กรุงเทพฯ 10110</p>
              <a href="https://maps.app.goo.gl/abaeCDcUgHPmfEqC7" target="_blank" rel="noreferrer" style={JOST} className="inline-flex items-center gap-2 mt-4 text-[#9B7A40] text-[9px] tracking-[0.32em] uppercase border-b border-[#9B7A40]/40 pb-1 hover:border-[#9B7A40]">
                Get Directions <ArrowRight size={11} />
              </a>
            </div>

            <div className="pt-8 border-t border-[#EDE8DC]/10">
              <p style={JOST} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-4">Hours</p>
              <div className="flex justify-between border-b border-[#EDE8DC]/10 py-3">
                <span style={BODY} className="text-[#EDE8DC]">Open Daily</span>
                <span style={BODY} className="text-[#C8B99A]">Midnight close</span>
              </div>
              <div className="flex justify-between border-b border-[#EDE8DC]/10 py-3">
                <span style={BODY} className="text-[#EDE8DC]">weekdays</span>
                <span style={BODY} className="text-[#EDE8DC]">16:30 – Midnight</span>
              </div>
              <div className="flex justify-between border-b border-[#EDE8DC]/10 py-3">
                <span style={BODY} className="text-[#EDE8DC]">weekends</span>
                <span style={BODY} className="text-[#EDE8DC]">13:30 – Midnight</span>
              </div>
            </div>

            <div className="pt-8 border-t border-[#EDE8DC]/10">
              <p style={JOST} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-4">Contact</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CONTACT_LINES.map((c) => (
                  <div key={c.l}>
                    <p style={JOST} className="text-[#6D7354] text-[8px] tracking-[0.32em] uppercase mb-1">{c.l}</p>
                    <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                      style={BODY}
                      className="text-[#EDE8DC] hover:text-[#9B7A40] transition-colors">
                      {c.v}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Contact;
