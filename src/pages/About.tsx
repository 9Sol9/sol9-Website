import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SEO from "@/components/SEO";
import SiteFooter from "@/components/SiteFooter";
import { seoConfig } from "@/lib/seoData";
import { Nav, IMG } from "./Home";

const INSTAGRAM_POST_URL = "https://www.instagram.com/reel/Da2kq1jTcMf/";

const InstagramEmbed = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const processEmbeds = () => {
      if ((window as any).instgrm?.Embeds) {
        (window as any).instgrm.Embeds.process();
        setLoaded(true);
      }
    };

    if (document.getElementById("instagram-embed-script")) {
      processEmbeds();
      return;
    }

    const script = document.createElement("script");
    script.id = "instagram-embed-script";
    script.async = true;
    script.src = "https://www.instagram.com/embed.js";
    script.onload = processEmbeds;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="w-full flex justify-center">
      <div
        ref={containerRef}
        className={`transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        dangerouslySetInnerHTML={{
          __html: `<blockquote class="instagram-media" data-instgrm-permalink="${INSTAGRAM_POST_URL}" data-instgrm-version="14" style="background:#FFF; border:0; margin:0 auto; max-width:540px; min-width:326px; padding:0; width:99.375%;"></blockquote>`,
        }}
      />
    </div>
  );
};

const SOULS = [
  {
    num: "01",
    title: "The Rhythm of the Day",
    body: "Guests do not experience one venue — they experience many moods within one house. Coffee becomes conversation. Lunch stretches into the afternoon. Golden hour welcomes the first toast. Dinner flows into cocktails. Music carries the evening forward.",
  },
  {
    num: "02",
    title: "The Soul of the Space",
    body: "High ceilings give the house room to breathe. The Garden opens the day up to the sky, where aperitivo finds its home. The Upper House lifts guests above the street — a second mood, closer to the sky. As evening settles, live music becomes the heartbeat of the house.",
  },
  {
    num: "03",
    title: "The Founder's Beginning",
    body: "The 9 marks the moment SOL9 began — a personal beginning carried quietly in the name of the house itself. A reminder that behind every gathering place is someone who once decided: this is where it starts.",
  },
  {
    num: "04",
    title: "Soulfood, From Our Chef's Heart",
    body: "Rooted in Southern Mediterranean flavours, guided by the soul. Dishes to share, memories to stay. Our food is not created from trends — it is created from soul to plate, from heritage, and from home.",
  },
];

const BELIEFS = [
  { num: "01", title: "They unfold naturally", body: "A coffee becomes another conversation. Lunch becomes the afternoon. One drink becomes another. Friends invite more friends." },
  { num: "02", title: "Music changes the atmosphere", body: "The night becomes a memory. Great hospitality is not about serving food — it is about creating the space where moments naturally unfold." },
  { num: "03", title: "The soul makes it home", body: "It is the soul behind the room that makes every one of them feel like home. We do not create moments — we create the setting where moments happen naturally." },
  { num: "04", title: "Every guest leaves feeling better", body: "Welcomed, connected, and wanting to return. Genuine hospitality, soulfood thoughtfully crafted, and a place where everyone feels they belong." },
];

const About = () => (
  <div className="min-h-screen bg-[#1A2433] text-[#EDE8DC] overflow-x-hidden">
    <SEO
      title={seoConfig.about.title}
      description={seoConfig.about.description}
      canonical={seoConfig.about.canonical}
      keywords={seoConfig.about.keywords}
    />
    <Nav />

    {/* HERO */}
    <section className="relative min-h-[75vh] flex items-center bg-[#1A2433] overflow-hidden">
      <div className="absolute inset-0">
        <img src={IMG.wineCandles} alt="Warm candlelit interior of SOL9 in Thong Lor" className="w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A2433]/35 via-[#1A2433]/65 to-[#1A2433]" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-10 pt-24">
        <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-6">
          The Souls of SOL9
        </p>
        <h1 style={{ fontFamily: "var(--font-bodoni-cyrillic)", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: 1.05 }} className="text-[#EDE8DC] font-normal mb-2">
          Every hour has
        </h1>
        <h1 style={{ fontFamily: "var(--font-bodoni-cyrillic)", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: 1.05 }} className="text-[#9B7A40] italic font-normal mb-8">
          its own place.
        </h1>
        <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#C8B99A] text-base lg:text-lg leading-[1.85] max-w-2xl">
          SOL9 is a Social House shaped by four souls. Together, they are why this feels less like a venue, and more like somewhere you belong.
        </p>
      </div>
    </section>

    {/* STORY */}
    <section className="bg-[#EDE8DC] py-20 sm:py-24 lg:py-32 px-5 lg:px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div>
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-5">
            This Is Where It Begins
          </p>
          <h2 style={{ fontSize: "clamp(1.9rem, 4.5vw, 3.8rem)", lineHeight: 1.1 }} className="text-[#1A2433] font-normal">
            A beginning, carried<br /><em className="text-[#9B7A40]">quietly in the name.</em>
          </h2>
        </div>
        <div className="space-y-6">
          <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#2D3B50] text-base lg:text-lg leading-[1.85]">
            SOL comes from the word for Sun — a universal symbol of warmth, light, and the passing of time. The 9 marks the moment SOL9 began. A quiet, personal marker, folded into the name of the house.
          </p>
          <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#6D7354] text-base leading-[1.85]">
            The same sun that rises over the founder's hometown rises over Thong Lor. It is the thread that connects where SOL9 comes from to where it now stands.
          </p>
          <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#6D7354] text-base leading-[1.85]">
            Every great place carries the fingerprint of the person who built it. SOL9 carries its founder's — a reminder that behind every gathering place is someone who once decided: this is where it starts.
          </p>
        </div>
      </div>
    </section>

    {/* INSTAGRAM REEL — THE JOURNEY */}
    <section className="bg-[#1A2433] py-20 sm:py-24 lg:py-32 px-5 lg:px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <InstagramEmbed />
        <div>
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-5">
            Before the First Toast
          </p>
          <h2 style={{ fontSize: "clamp(1.9rem, 4.5vw, 3.6rem)", lineHeight: 1.1 }} className="text-[#EDE8DC] font-normal">
            The journey of<br /><em className="text-[#9B7A40]">bringing SOL9 to life.</em>
          </h2>
          <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#C8B99A] text-base lg:text-lg leading-[1.85] mt-6 max-w-md whitespace-pre-line">
            A glimpse into the moments, people, and quiet decisions that turned an idea into a home for gathering.{"\n\n"}
            Every unforgettable&nbsp;place has soul.{"\n\n"}
            It cannot be designed. It cannot be manufactured. It is built over time,&nbsp; through hospitality, atmosphere, and the people who fill the space.
          </p>
        </div>
      </div>
    </section>


    {/* THE SPACE */}
    <section className="bg-[#EDE8DC] py-20 sm:py-24 lg:py-32 px-5 lg:px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative aspect-[4/5] overflow-hidden">
          <img src={IMG.upperHouse} alt="The Upper House and The Garden at SOL9" className="w-full h-full object-cover" />
        </div>
        <div>
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-5">
            The Upper House &amp; The Garden
          </p>
          <h2 style={{ fontSize: "clamp(1.9rem, 4.5vw, 3.4rem)", lineHeight: 1.1 }} className="text-[#1A2433] font-normal mb-8">
            The rhythm of Bangkok,<br /><em className="text-[#9B7A40]">accompanied by the souls of SOL9.</em>
          </h2>
          <div className="space-y-5">
            <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#2D3B50] text-base lg:text-lg leading-[1.85]">
              The Garden opens the day up to the sky. It is where afternoons soften into golden hour, where aperitivo finds its natural home, and where the city's energy feels closer, yet somehow slower.
            </p>
            <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#6D7354] text-base leading-[1.85]">
              The Upper House lifts guests above the street — a second mood laid over the first, closer to the sky, looking out over the rhythm of Thong Lor itself. Not simply another floor. A second soul.
            </p>
            <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#6D7354] text-base leading-[1.85]">
              As evening settles, live music becomes the heartbeat of the house — the cue that dinner has become a night out, that nobody is checking the clock.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-[#2D3B50]/15">
            {[
              { l: "The Garden", s: "Open to the sky" },
              { l: "Upper House", s: "Closer to the sky" },
              { l: "Live Nights", s: "Music as heartbeat" },
            ].map((x) => (
              <div key={x.l}>
                <p style={{ fontFamily: "var(--font-bodoni-cyrillic)" }} className="text-[#9B7A40] text-xl sm:text-2xl mb-1">{x.l}</p>
                <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#6D7354] text-xs sm:text-sm">{x.s}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* BRAND BELIEF */}
    <section className="bg-[#1A2433] py-20 sm:py-24 lg:py-32 px-5 lg:px-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14 sm:mb-16">
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-5">Brand Belief</p>
          <h2 style={{ fontSize: "clamp(1.9rem, 4.5vw, 3.6rem)", lineHeight: 1.1 }} className="text-[#EDE8DC] font-normal">
            The best moments<br /><em className="text-[#9B7A40]">are never planned.</em>
          </h2>
        </div>
        <div className="space-y-0 border-t border-[#EDE8DC]/10">
          {BELIEFS.map((b) => (
            <div key={b.num} className="flex gap-6 sm:gap-10 py-8 border-b border-[#EDE8DC]/10">
              <span style={{ fontFamily: "var(--font-bodoni-cyrillic)" }} className="text-[#9B7A40] text-2xl sm:text-3xl leading-none shrink-0">{b.num}</span>
              <div>
                <h3 style={{ fontFamily: "var(--font-bodoni-cyrillic)" }} className="text-[#EDE8DC] text-xl sm:text-2xl mb-3">{b.title}</h3>
                <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#C8B99A] text-base leading-[1.85]">{b.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* LOCATION TEASER */}
    <section className="bg-[#EDE8DC] py-20 sm:py-24 lg:py-32 px-5 lg:px-10">
      <div className="max-w-xl mx-auto text-center">
        <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-5">Where Thong Lor Gathers</p>
        <h2 style={{ fontSize: "clamp(1.9rem, 4.5vw, 3.4rem)", lineHeight: 1.1 }} className="text-[#1A2433] font-normal mb-4">
          Thong Lor, <em className="text-[#9B7A40]">Bangkok.</em>
        </h2>
        <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#6D7354] text-base lg:text-lg leading-[1.85] mb-10">
          Somerset Thong Lor. Open weekdays 16:30 – Midnight, weekends 13:30 – Midnight.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <a href="/contact/" style={{ fontFamily: "'Jost', sans-serif" }} className="bg-[#9B7A40] text-[#EDE8DC] text-[9px] tracking-[0.32em] uppercase px-8 py-4 hover:bg-[#B08A4A] transition-colors duration-200 inline-flex items-center justify-center gap-3">
            Find Us <ArrowRight size={11} />
          </a>
          <a href="/" style={{ fontFamily: "'Jost', sans-serif" }} className="border border-[#1A2433]/30 text-[#1A2433] text-[9px] tracking-[0.32em] uppercase px-8 py-4 hover:border-[#1A2433] transition-colors duration-200 text-center">
            Back to Home
          </a>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
);

export default About;
