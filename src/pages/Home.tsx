import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, ChevronLeft, ChevronRight, Plus, Minus, Instagram, Facebook } from "lucide-react";
import { trackReservationStart } from "@/lib/analytics";
import { submitNewsletter } from "@/lib/newsletter";
import SEO from "@/components/SEO";
import { seoConfig } from "@/lib/seoData";
import WeeklyCarousel from "@/components/WeeklyCarousel";
import christmasSol from "@/assets/SOL9_Festive_Upstairs_1080x480.png.asset.json";
import liveMusicBand from "@/assets/live-music-band.jpg.asset.json";
import openBar from "@/assets/The_Open_Bar.jpg.asset.json";
import openKitchen from "@/assets/The_Open_Kitchen.jpg.asset.json";
import upperHouse from "@/assets/The_Upper_House.jpg.asset.json";
import theGarden from "@/assets/The_Garden.jpg.asset.json";
import mainDining from "@/assets/The_Main_Dining.jpg.asset.json";
import prawnLinguine from "@/assets/Prawn_Linguine.jpg.asset.json";
import prawnTartare from "@/assets/Prawn_Tartare_Crispy_Polenta.jpg.asset.json";
import crabTortellini from "@/assets/Crab_Tortellini.jpg.asset.json";
import hamachiCeviche from "@/assets/Hamachi_Ceviche.jpg.asset.json";
import beefCheek from "@/assets/Beef_Cheek_with_Creamy_Polenta.jpg.asset.json";
import sol9Flatbread from "@/assets/SOL9_Flatbread.jpg.asset.json";
import nonnaPolpette from "@/assets/Nonna_Ciurlis_Polpette.jpg.asset.json";

// ─── Images ───────────────────────────────────────────────────────────────────
export const IMG = {
  hero:          "/sol9-facade.jpg",
  seating:       "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=900&fit=crop&auto=format",
  bar:           "https://images.unsplash.com/photo-1720694924759-2a2daaa98987?w=1200&h=900&fit=crop&auto=format",
  upperHouse:    "https://images.unsplash.com/photo-1724426057815-a12b34f027c1?w=1200&h=900&fit=crop&auto=format",
  garden:        "https://images.unsplash.com/photo-1781946024474-85cb7b297def?w=1200&h=900&fit=crop&auto=format",
  liveMusic:     "https://images.unsplash.com/photo-1725830071503-d705ef4a0975?w=1200&h=900&fit=crop&auto=format",
  pasta:         "https://images.unsplash.com/photo-1766668413632-da08d0302bf7?w=900&h=700&fit=crop&auto=format",
  sharingPlates: "https://images.unsplash.com/photo-1772494048070-9fd1d7aa3fde?w=1200&h=900&fit=crop&auto=format",
  cocktail:      "https://images.unsplash.com/photo-1702725365144-6e8584ea54e4?w=900&h=700&fit=crop&auto=format",
  wineCandles:   "https://images.unsplash.com/photo-1519756719377-e084f8333a83?w=900&h=700&fit=crop&auto=format",
  chefPortrait:  "/chef-portrait.jpg",
  chefAction:    "/chef-portrait.jpg",
  mixologist:    "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=900&h=1200&fit=crop&auto=format",
  mixologistAction: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=900&h=1200&fit=crop&auto=format",
};

// ─── Sections (single source of truth for in-page anchors) ───────────────────
const SECTIONS = [
  { id: "the-house", label: "The House" },
  { id: "spaces",    label: "Our Spaces" },
  { id: "menu",      label: "The Menu" },
  { id: "team",      label: "The Team" },
  { id: "events",    label: "Events" },
];

// Header/footer navigation — points to dedicated pages
export const NAV_LINKS = [
  { label: "Dinner",    href: "/dinner/" },
  { label: "Drinks",    href: "/drinks/" },
  { label: "Find Us",   href: "/contact/" },
];

// ─── Reusable section eyebrow with sibling quick-nav (mobile-friendly) ───────
function SectionNav({ active, tone = "light" }: { active: string; tone?: "light" | "dark" }) {
  const isDark = tone === "dark";
  const items = [
    { id: "spaces",    label: "Our Spaces", href: "/#venues" },
    { id: "menu",      label: "The Menu",   href: "/dinner/" },
    { id: "team",      label: "The Team",   href: "/contact/" },
    { id: "events",    label: "Events",     href: "/contact/" },
  ];
  return (
    <div
      className={`-mx-5 sm:mx-0 mb-10 flex gap-2 overflow-x-auto px-5 sm:px-0 pb-2 sm:pb-0 sm:flex-wrap
        ${isDark ? "" : ""}`}
      style={{ scrollbarWidth: "none" }}
    >
      {items.map((s) => {
        const isActive = s.id === active;
        const base = "shrink-0 text-[9px] tracking-[0.28em] uppercase px-3 py-1.5 border transition-colors duration-200";
        const activeCls = isDark
          ? "border-[#9B7A40] bg-[#9B7A40] text-[#EDE8DC]"
          : "border-[#9B7A40] bg-[#9B7A40] text-[#EDE8DC]";
        const idleCls = isDark
          ? "border-[#EDE8DC]/20 text-[#C8B99A] hover:border-[#9B7A40] hover:text-[#EDE8DC]"
          : "border-[#111110]/20 text-[#6D7354] hover:border-[#9B7A40] hover:text-[#111110]";
        return (
          <a
            key={s.id}
            href={s.href}
            style={{ fontFamily: "'Jost', sans-serif" }}
            className={`${base} ${isActive ? activeCls : idleCls}`}
          >
            {s.label}
          </a>
        );
      })}
    </div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
export function Nav({ minimal = false }: { minimal?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const [resLoading, setResLoading] = useState(true);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    document.body.style.overflow = resOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [resOpen]);

  useEffect(() => {
    if (resOpen) {
      setResLoading(true);
      trackReservationStart();
    }
  }, [resOpen]);

  useEffect(() => {
    const open = () => setResOpen(true);
    window.addEventListener("sol9:open-reservations", open);
    return () => window.removeEventListener("sol9:open-reservations", open);
  }, []);

  return (
    <>
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-[#111110] shadow-2xl border-b border-off-white/10" : "bg-transparent"}`}>
      <div className={`relative max-w-7xl mx-auto px-5 lg:px-10 flex items-center justify-between gap-4 transition-all duration-500 ${scrolled ? "h-[52px] lg:h-[60px]" : "h-[64px] lg:h-[72px]"}`}>
        {/* Mobile: menu button (left) */}
        {!minimal && (
          <button className="lg:hidden text-[#EDE8DC] shrink-0" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        )}
        {minimal && <div className="lg:hidden w-6 shrink-0" />}

        {/* Mobile: centred clickable logo */}
        <a href="/" aria-label="SOL9 — Home"
          className="lg:hidden absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center">
          <img src="/sol9-white.png" alt="SOL9" className={`w-auto transition-all duration-500 ${scrolled ? "h-8" : "h-10"}`} />
        </a>

        {/* Mobile: Book Now (right) — always visible in minimal mode */}
        <div className="lg:hidden shrink-0 flex justify-end min-w-[86px]">
          <button
            onClick={() => setResOpen(true)}
            style={{ fontFamily: "'Jost', sans-serif" }}
            className={`whitespace-nowrap leading-none px-3 py-2.5 bg-[#9B7A40] text-[#EDE8DC] text-[9px] tracking-[0.18em] uppercase transition-all duration-500 ${minimal || scrolled ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"}`}
          >
            Book Now
          </button>
        </div>

        <a href="/" className="hidden lg:flex items-center shrink-0" aria-label="SOL9 — Home">
          <img src="/sol9-white.png" alt="SOL9" className={`w-auto transition-all duration-500 ${scrolled ? "h-8 lg:h-10" : "h-10 lg:h-12"}`} />
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {!minimal && NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} style={{ fontFamily: "'Jost', sans-serif" }}
              className="text-[#C8B99A] hover:text-[#EDE8DC] text-[10px] tracking-[0.28em] uppercase transition-colors duration-200">
              {l.label}
            </a>
          ))}
          <button
            onClick={() => setResOpen(true)}
            style={{ fontFamily: "'Jost', sans-serif" }}
            className={`px-4 py-2 border border-[#9B7A40] bg-[#9B7A40] text-[#EDE8DC] hover:bg-transparent hover:text-[#EDE8DC] text-[10px] tracking-[0.28em] uppercase transition-all duration-500 ${minimal || scrolled ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"}`}
          >
            Reservations
          </button>
        </div>
      </div>

      {open && !minimal && (
        <div className="lg:hidden bg-[#111110] border-t border-[#EDE8DC]/10 px-5 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} style={{ fontFamily: "'Jost', sans-serif" }}
              className="text-[#C8B99A] text-[10px] tracking-[0.3em] uppercase" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <button
            style={{ fontFamily: "'Jost', sans-serif" }}
            className="mt-2 text-center px-4 py-3 border border-[#9B7A40] bg-[#9B7A40] text-[#EDE8DC] text-[10px] tracking-[0.3em] uppercase"
            onClick={() => { setOpen(false); setResOpen(true); }}
          >
            Reservations
          </button>
        </div>
      )}
    </nav>

    {resOpen && (
      <div className="fixed inset-0 z-[100] bg-[#111110]/95 backdrop-blur-sm flex items-center justify-center p-0 sm:p-6" onClick={() => setResOpen(false)}>
        <div
          className="relative w-full h-full sm:w-[95vw] sm:h-[95vh] sm:max-w-6xl sm:max-h-[95vh] bg-[#EDE8DC] shadow-2xl overflow-hidden scrollbar-hide"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => setResOpen(false)}
            aria-label="Close reservations"
            className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center bg-[#111110] text-[#EDE8DC] hover:bg-[#9B7A40] transition-colors rounded-full shadow-lg"
          >
            <X size={18} />
          </button>

          {resLoading && (
            <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-[#EDE8DC]">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-2 border-[#C8B99A]/30" />
                <div className="absolute inset-0 rounded-full border-2 border-t-[#9B7A40] border-r-transparent border-b-transparent border-l-transparent animate-spin" />
              </div>
              <p style={{ fontFamily: "'Jost', sans-serif" }} className="mt-6 text-[#111110] text-[10px] tracking-[0.28em] uppercase">
                Loading Reservations
              </p>
            </div>
          )}

          <iframe
            src="https://www.sevenrooms.com/explore/solgroupfoodandbeveragecoltd/reservations/create/search/"
            title="SOL9 Reservations"
            className="w-full h-full border-0"
            allow="payment; geolocation"
            onLoad={() => setResLoading(false)}
          />
        </div>
      </div>
    )}
    </>
  );
}

// ─── Venue Showcase ───────────────────────────────────────────────────────────
const VENUES = [
  {
    name: "The Main Dining",
    img: mainDining.url,
    alt: "The Main Dining room at SOL9 with warm leather banquettes",
    tagline: "The Heart of SOL9",
    desc: "Our Main Dining Room, where Chef Kevin's Mediterranean-inspired creations come to life.",
  },
  {
    name: "The Open Kitchen",
    img: openKitchen.url,
    alt: "The Open Kitchen and pizza oven at SOL9",
    tagline: "From Fire to the Plate",
    desc: "Watching the kitchen in action, follow the aromas, discover dishes made to be shared, and let every bite leave a taste and a memory that lingers.",
  },
  {
    name: "The Open Bar",
    img: openBar.url,
    alt: "The Open Bar at SOL9",
    tagline: "The Social Centre",
    desc: "A step back downstairs, find yourself at The Open Bar. Watch cocktails come to life right in front of you as our bartenders turn every pour, shake, and garnish into part of the show. As the day moves on, live music takes over and sets the rhythm for the house.",
  },
  {
    name: "The Upper House",
    img: upperHouse.url,
    alt: "The Upper House private dining room at SOL9",
    tagline: "A More Intimate Side",
    desc: "Walk upstairs and you'll find The Upper House, a more intimate side of SOL9. Settle in for special occasions, private gatherings, a slower evening filled with conversation that deserves a little more time.",
  },
  {
    name: "The Garden",
    img: theGarden.url,
    alt: "The Garden outdoor terrace at SOL9",
    tagline: "Open Air, Open Hour",
    desc: "Then step outside into The Garden, and witness as the day evolves with SOL9. An open-air space to slow down and take in the city. A setting for long lunches, afternoon drinks, shared plates, and evenings that invite you to stay a little longer.",
  },
];

function VenueShowcase() {
  const [active, setActive] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  useEffect(() => {
    if (VENUES.length <= 1) return;
    const id = setInterval(() => setActive((i) => (i + 1) % VENUES.length), 6500);
    return () => clearInterval(id);
  }, []);

  const prev = () => setActive((i) => (i - 1 + VENUES.length) % VENUES.length);
  const next = () => setActive((i) => (i + 1) % VENUES.length);

  const onTouchStart = (e: React.TouchEvent) => setTouchStart(e.changedTouches[0].screenX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart == null) return;
    const diff = touchStart - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
    setTouchStart(null);
  };

  return (
    <section id="venues" className="bg-[#111110] py-14 sm:py-20 lg:py-24 px-5 lg:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.32em] uppercase mb-4">
            The House
          </p>
          <h2 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(1.85rem, 5vw, 3.25rem)", lineHeight: 1.1 }}
            className="text-[#F5F0E8] font-normal">
            Different Spaces, <em className="text-[#9B7A40] italic">Different Moods</em>
          </h2>
          <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="mt-4 text-[#C8B99A]/80 text-sm sm:text-base max-w-2xl mx-auto leading-[1.7]">
            One Social House — from the first pour to the last conversation, experience SOL9 your way, open weekdays from 16:30, weekends from 13:30.
          </p>
        </div>

        <div className="relative" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {/* Slides */}
          <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9] overflow-hidden bg-[#111110]">
            {VENUES.map((v, i) => {
              const isActive = i === active;
              return (
                <div
                  key={v.name}
                  className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? "opacity-100 translate-x-0 z-10" : i < active ? "opacity-0 -translate-x-full z-0" : "opacity-0 translate-x-full z-0"
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 h-full gap-0">
                    {/* Image */}
                    <div className="relative h-64 sm:h-auto overflow-hidden">
                      <img src={v.img} alt={v.alt} loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-90 scale-[1.01] transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111110] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#111110]/90" />
                    </div>

                    {/* Content */}
                    <div className="relative flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-8 sm:py-10 bg-[#111110]">
                      <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[8px] sm:text-[9px] tracking-[0.34em] uppercase mb-3">
                        {v.tagline}
                      </p>
                      <h3 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(2rem, 5vw, 3.25rem)", lineHeight: 1.1 }}
                        className="text-[#EDE8DC] font-normal mb-4 sm:mb-6">
                        {v.name}
                      </h3>
                      <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }}
                        className="text-[#C8B99A]/90 text-[14px] sm:text-[15px] lg:text-base leading-[1.75] max-w-xl">
                        {v.desc}
                      </p>
                      <div className="mt-6 sm:mt-8 flex items-center gap-3 text-[#9B7A40]">
                        <span className="block w-8 h-px bg-[#9B7A40]" />
                        <span style={{ fontFamily: "'Jost', sans-serif" }} className="text-[9px] tracking-[0.28em] uppercase">
                          {String(i + 1).padStart(2, "0")} / {String(VENUES.length).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Arrows */}
          <button onClick={prev} aria-label="Previous space"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#EDE8DC]/20 bg-[#111110]/70 text-[#EDE8DC] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors flex items-center justify-center backdrop-blur-sm">
            <ChevronLeft size={18} />
          </button>
          <button onClick={next} aria-label="Next space"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#EDE8DC]/20 bg-[#111110]/70 text-[#EDE8DC] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors flex items-center justify-center backdrop-blur-sm">
            <ChevronRight size={18} />
          </button>

          {/* Dots */}
          <div className="mt-6 flex justify-center gap-2">
            {VENUES.map((v, i) => (
              <button key={v.name} onClick={() => setActive(i)} aria-label={`Go to ${v.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-8 bg-[#9B7A40]" : "w-1.5 bg-[#EDE8DC]/25 hover:bg-[#EDE8DC]/50"
                }`} />
            ))}
          </div>
        </div>

        <p style={{ fontFamily: "'Cormorant Infant', serif", fontStyle: "italic" }}
          className="text-center mt-10 sm:mt-14 text-[#EDE8DC]/70 text-lg sm:text-xl lg:text-2xl">
          Come hungry. Leave with a Fulfilled Soul.
        </p>
      </div>
    </section>
  );
}

// ─── Section 1 — Hero ─────────────────────────────────────────────────────────
function Hero() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const parallax = Math.min(scrollY, 900) * 0.3;

  return (
    <section className="relative min-h-[88svh] flex items-end justify-center bg-[#111110] overflow-hidden pb-[8vh] sm:pb-[6vh]">
      {/* Parallax background */}
      <div
        className="absolute -inset-[10%] bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${IMG.hero})`, transform: `translateY(${parallax}px)`, filter: "brightness(0.28) saturate(0.85)" }}
      />
      {/* Global dim layer for maximum text contrast */}
      <div className="absolute inset-0 bg-[#111110]/55" />
      {/* Cinematic vignette — dims edges while keeping the center image visible */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(17,17,16,0.25) 0%, rgba(17,17,16,0.45) 38%, rgba(17,17,16,0.8) 72%, rgba(17,17,16,0.95) 92%, #111110 100%)" }} />
      {/* Bottom-to-top fade for text legibility — fades straight into the countdown section */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(17,17,16,0.97) 0%, rgba(17,17,16,0.6) 42%, rgba(17,17,16,0.25) 72%, rgba(17,17,16,0.12) 100%)" }} />
      {/* Gold hairline */}
      <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #9B7A40, transparent)" }} />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto w-full">
        <h1 className="animate-fade-up">
          <span
            style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(4.5rem, 17vw, 13rem)", lineHeight: 0.92, letterSpacing: "-0.03em" }}
            className="block text-[#F5F0E8] font-light"
          >
            SOL<span className="text-[#9B7A40]">9</span>
          </span>
        </h1>

        <p
          style={{ fontFamily: "'Jost', sans-serif" }}
          className="animate-fade-up mt-5 sm:mt-6 text-[#D4C9B0] text-[11px] sm:text-[14px] lg:text-base tracking-[0.18em] uppercase"
        >
          Thong Lor Social House
        </p>

        <p
          style={{ fontFamily: "'Cormorant Infant', serif", fontStyle: "italic", fontWeight: 300 }}
          className="animate-fade-up animation-delay-200 mx-auto mt-5 sm:mt-6 max-w-xl text-[#A9A396] text-[14px] sm:text-[17px] leading-[1.6]"
        >
          Mediterranean-inspired Social House bringing together handcrafted cocktails
          and diverse dining experiences, all under one house
        </p>
      </div>
    </section>
  );
}

// ─── Section 2 — What is a Social House ──────────────────────────────────────
const OFFERS = [
  { num: "", title: "Mediterranean Dining", body: "Sun-drenched flavours rooted in Southern European tradition. Long lunches, shared plates, and soulfood made to linger over and remember long after the last bite.", images: [IMG.sharingPlates, IMG.pasta, IMG.wineCandles], alt: "Mediterranean sharing plates" },
  { num: "", title: "Cocktail Bar", body: "Gather around the Bar for signature cocktails and late-night conversations. From aperitivo hour to the final toast — every pour is made with intention.", images: [IMG.cocktail, IMG.bar, IMG.wineCandles], alt: "Handcrafted cocktails at SOL9 bar" },
  { num: "", title: "The Garden", body: "Enjoy long lunches and evening cocktails in The Garden — our lush outdoor space open to the sky, where golden hour finds its natural home every evening.", images: [IMG.garden, IMG.seating, IMG.cocktail], alt: "The Garden at SOL9" },
  { num: "", title: "The Upper House", body: "An intimate upstairs space designed for private dining, celebrations, and exclusive gatherings. Not simply a second floor — a second soul above Thong Lor.", images: [IMG.upperHouse, IMG.wineCandles, IMG.seating], alt: "The Upper House private dining" },
  { num: "", title: "Live Music", body: "Live music sets the rhythm of every evening — not background noise but the pulse that tells every guest the day has changed tone. The night doesn't ask permission.", images: [IMG.liveMusic, IMG.bar, IMG.cocktail], alt: "Live music at SOL9" },
];

/* Shared editorial tile — image-led, premium hover reveal */
function EditorialTile({
  img, alt, eyebrow, title, body, cta, href, className = "", ratio = "aspect-[4/5] sm:aspect-[4/3]",
}: {
  img: string; alt: string; eyebrow?: string; title: string; body?: string;
  cta: string; href: string; className?: string; ratio?: string;
}) {
  return (
    <a href={href}
      className={`group relative block overflow-hidden bg-[#111110] ${ratio} ${className}`}>
      <img src={img} alt={alt} loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.72] scale-[1.01] transition-[transform,opacity,filter] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] group-hover:opacity-95" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#111110] via-[#111110]/35 to-transparent transition-opacity duration-700 group-hover:opacity-80" />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 lg:p-7">
        {eyebrow && (
          <p style={{ fontFamily: "'Jost', sans-serif" }}
            className="text-[#C9A84C] text-[7.5px] sm:text-[9px] tracking-[0.34em] uppercase mb-1.5 sm:mb-2">
            {eyebrow}
          </p>
        )}
        <h3 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(1.05rem, 2.3vw, 1.85rem)", lineHeight: 1.16 }}
          className="text-[#EDE8DC] font-normal transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
          {title}
        </h3>
        {body && (
          <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }}
            className="hidden sm:block text-[#C8B99A]/85 text-[12.5px] leading-[1.65] mt-2 max-w-[42ch] opacity-0 translate-y-1 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-y-0">
            {body}
          </p>
        )}
        <span style={{ fontFamily: "'Jost', sans-serif" }}
          className="mt-3 sm:mt-4 inline-flex items-center gap-2 text-[#EDE8DC] text-[8px] sm:text-[9px] tracking-[0.32em] uppercase opacity-70 sm:opacity-0 translate-y-1 transition-all duration-700 delay-75 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-y-0">
          <span className="relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#C9A84C] after:transition-transform after:duration-700 group-hover:after:scale-x-100">
            {cta}
          </span>
          <ArrowRight size={11} className="transition-transform duration-500 group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}

function TheHouse() {
  return (
    <section id="the-house" className="bg-[#111110] pt-14 sm:pt-20 lg:pt-24 pb-16 sm:pb-24 lg:pb-32 px-5 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.28em] sm:tracking-[0.4em] uppercase leading-[1.8] mb-6 sm:mb-10 lg:mb-14">
          ONE HOUSE. ONE VISIT. MANY WAYS TO GATHER.
        </p>

        <div className="grid lg:grid-cols-2 gap-5 sm:gap-8 lg:gap-16 mb-10 sm:mb-12 lg:mb-16 items-start">
          <h2 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(1.75rem, 7vw, 3.6rem)", lineHeight: 1.12 }}
            className="text-[#EDE8DC] font-normal text-balance">
            Every corner has its own rhythm<br /><em className="text-[#9B7A40]">Every hour has its own</em>
          </h2>
          <div>
            <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }}
              className="text-[#C8B99A] text-[15px] sm:text-base leading-[1.8] sm:leading-[1.85] max-w-prose whitespace-pre-line">
              {"From The Garden and The Bar to The Upper House and live music at the heart of the house, every space evolves from afternoon to midnight—inviting guests to settle in, stay a little longer, and always find a reason to return"}
            </p>
          </div>
        </div>

        <div className="mb-8 sm:mb-10 lg:mb-12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 border-t border-[#EDE8DC]/12 pt-6 sm:pt-8">
          <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }}
            className="text-[#C8B99A] text-[14px] sm:text-[15px] leading-[1.8] max-w-[62ch]">
            {"\n"}
          </p>
          <a href="/#venues" style={{ fontFamily: "'Jost', sans-serif" }}
            className="shrink-0 inline-flex items-center gap-3 text-[#9B7A40] text-[9px] tracking-[0.32em] uppercase border-b border-[#9B7A40]/35 pb-1 hover:border-[#9B7A40] transition-colors duration-200">
            Discover the House <ArrowRight size={11} />
          </a>
        </div>

        {/* Image-led editorial grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-px bg-[#EDE8DC]/10">
          {OFFERS.map((o, i) => (
            <EditorialTile
              key={o.title}
              img={o.images[0]}
              alt={o.alt}
              eyebrow={i === 0 ? "The Table" : i === 1 ? "The Bar" : i === 2 ? "OUTDOOR" : i === 3 ? "UPSTAIR" : "The Rhythm"}
              title={o.title}
              body={o.body}
              cta="Explore"
              href="/#venues"
              ratio={i < 2 ? "aspect-[4/5] sm:aspect-[16/10]" : "aspect-[4/5] sm:aspect-[4/3]"}
              className={i < 2 ? "lg:col-span-3" : i === 4 ? "col-span-2 lg:col-span-2" : "lg:col-span-2"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Section 3 — Spaces ───────────────────────────────────────────────────────
const SPACES = [
  { label: "The Dining Room", tag: "Main Seating",     hours: "All Day",         desc: "High ceilings, warm light, and tables made for long conversations. Where afternoons stretch and groups gather around shared plates.", img: IMG.seating },
  { label: "The Bar",         tag: "Cocktail Bar",     hours: "From 17:00",      desc: "The social centre of the house. Signature cocktails, curated wines, and late-night conversations that carry into the early hours.", img: IMG.bar },
  { label: "The Upper House", tag: "Private Dining",   hours: "INTIMATE DINING",  desc: "An elevated space above the street — intimate, exclusive, and built for the moments that deserve their own room.", img: IMG.upperHouse },
  { label: "The Garden",      tag: "Outdoor Terrace",  hours: "Every Evening",   desc: "Open to the sky. Bangkok's golden hour, cold glass in hand, the city's energy close but somehow slower. Aperitivo at its best.", img: IMG.garden },
];

export function Spaces({ showSectionNav = true }: { showSectionNav?: boolean }) {
  return (
    <section id="spaces" className="bg-[#111110] py-14 sm:py-16 lg:py-20 px-5 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {showSectionNav && <SectionNav active="spaces" tone="dark" />}

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8 mb-8 lg:mb-10">
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-3">
              FOUR MOODS.ONE HOUSE
            </p>
            <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 3rem)", lineHeight: 1.1 }}
              className="text-[#EDE8DC] font-normal">
              {"\n"}
            </h2>
          </div>
          <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }}
            className="text-[#C8B99A] text-sm leading-[1.7] max-w-sm">
            {"\n"}
          </p>
        </div>

        {/* Compact 2x2 space grid */}
        <div className="grid grid-cols-2 gap-px bg-[#EDE8DC]/10">
          {SPACES.map((sp) => (
            <div key={sp.label} className="bg-[#111110] group relative overflow-hidden cursor-default aspect-[4/5] sm:aspect-[4/3]">
              <img src={sp.img} alt={sp.label}
                className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-75 group-hover:scale-[1.03] transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111110] via-[#111110]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5">
                <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[7px] sm:text-[8px] tracking-[0.3em] uppercase mb-1">{sp.hours}</p>
                <h3 style={{ fontFamily: "'Cormorant Infant', serif" }} className="text-[#EDE8DC] text-base sm:text-xl lg:text-2xl font-normal mb-1 sm:mb-2">{sp.label}</h3>
                <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#C8B99A]/85 text-[11px] sm:text-xs leading-[1.5] hidden sm:block">{sp.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Compact live music strip */}
        <div className="mt-px grid grid-cols-[1fr_auto] gap-px bg-[#EDE8DC]/10 items-stretch">
          <div className="bg-[#111110] px-5 py-5 sm:px-8 sm:py-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] tracking-[0.35em] uppercase mb-1">The Heartbeat</p>
              <h3 style={{ fontFamily: "'Cormorant Infant', serif" }} className="text-[#EDE8DC] text-lg sm:text-2xl italic">Live Music</h3>
            </div>
            <div className="flex gap-4 sm:gap-6">
              {["Thu", "Fri", "Sat"].map((d) => (
                <div key={d}>
                  <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[8px] tracking-[0.32em] uppercase">{d}</p>
                  <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#EDE8DC] text-xs mt-0.5">21:00</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#111110] overflow-hidden w-24 sm:w-40 hidden sm:block">
            <img src={IMG.liveMusic} alt="Live music at SOL9" className="w-full h-full object-cover opacity-70" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Section 4 — The Menu ─────────────────────────────────────────────────────
const SIGNATURE_DISHES = [
  { name: "Prawn Linguine", img: prawnLinguine.url },
  { name: "Prawn Tartare & Crispy Polenta", img: prawnTartare.url },
  { name: "Crab Tortellini", img: crabTortellini.url },
  { name: "Hamachi Ceviche", img: hamachiCeviche.url },
  { name: "Beef Cheek with Creamy Polenta", img: beefCheek.url },
  { name: "SOL9 Flatbread", img: sol9Flatbread.url },
  { name: "Nonna Ciurli's Polpette", img: nonnaPolpette.url },
];

export function TheMenu({ showIntro = true }: { showIntro?: boolean }) {
  const [activeDish, setActiveDish] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const previousDish = () => setActiveDish((i) => (i - 1 + SIGNATURE_DISHES.length) % SIGNATURE_DISHES.length);
  const nextDish = () => setActiveDish((i) => (i + 1) % SIGNATURE_DISHES.length);

  useEffect(() => {
    const id = setInterval(nextDish, 6500);
    return () => clearInterval(id);
  }, []);

  const onTouchStart = (event: React.TouchEvent) => setTouchStart(event.changedTouches[0].screenX);
  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStart == null) return;
    const distance = touchStart - event.changedTouches[0].screenX;
    if (Math.abs(distance) > 50) distance > 0 ? nextDish() : previousDish();
    setTouchStart(null);
  };

  return (
    <section id="menu" className="bg-[#111110] py-14 sm:py-20 lg:py-24 px-5 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Soulfood text block */}
        {showIntro && (
        <div className="text-center mb-10 sm:mb-14 lg:mb-16">
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.4em] uppercase mb-4 sm:mb-5">
            SOULFOOD
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(2.25rem, 7vw, 6rem)", lineHeight: 1.02 }}
            className="text-[#EDE8DC] font-normal mb-5 sm:mb-7"
          >
            Translating the Chef's <em className="text-[#9B7A40]">Soul to Plate</em>
          </h2>
          <p style={{ fontFamily: "'Cormorant Infant', serif" }} className="text-[#9B7A40] text-lg sm:text-2xl lg:text-3xl italic mb-4 sm:mb-5">
            "Made by Heart. Bring you Home."
          </p>
          <p
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }}
            className="text-[#C8B99A] text-sm sm:text-base lg:text-lg leading-[1.85] max-w-2xl mx-auto"
          >
            Inspired by the shores of the Mediterranean and the flavours of Southern European dining, our menu brings together wood-fired creations, fresh seafood, premium grills, and thoughtfully crafted desserts—all made for sharing and savouring
          </p>
        </div>
        )}

        {/* Signature dishes carousel — mirrors the House showcase */}
        <div className="relative" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9] overflow-hidden bg-[#111110]">
            {SIGNATURE_DISHES.map((item, index) => {
              const isActive = index === activeDish;
              return (
                <div
                  key={item.name}
                  className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? "opacity-100 translate-x-0 z-10" : index < activeDish ? "opacity-0 -translate-x-full z-0" : "opacity-0 translate-x-full z-0"
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                    <div className="relative h-64 sm:h-auto overflow-hidden bg-[#1A2433]">
                      <img
                        src={item.img}
                        alt={item.name}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-center opacity-95 transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111110] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#111110]/90" />
                    </div>
                    <div className="relative flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-8 sm:py-10 bg-[#111110]">
                      <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[8px] sm:text-[9px] tracking-[0.34em] uppercase mb-3">
                        Signature Menu
                      </p>
                      <h3 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(2rem, 5vw, 3.25rem)", lineHeight: 1.1 }} className="text-[#EDE8DC] font-normal">
                        {item.name}
                      </h3>
                      <div className="mt-6 sm:mt-8 flex items-center gap-3 text-[#9B7A40]">
                        <span className="block w-8 h-px bg-[#9B7A40]" />
                        <span style={{ fontFamily: "'Jost', sans-serif" }} className="text-[9px] tracking-[0.28em] uppercase">
                          {String(index + 1).padStart(2, "0")} / {String(SIGNATURE_DISHES.length).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button onClick={previousDish} aria-label="Previous signature dish" className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#EDE8DC]/20 bg-[#111110]/70 text-[#EDE8DC] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors flex items-center justify-center backdrop-blur-sm">
            <ChevronLeft size={18} />
          </button>
          <button onClick={nextDish} aria-label="Next signature dish" className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#EDE8DC]/20 bg-[#111110]/70 text-[#EDE8DC] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors flex items-center justify-center backdrop-blur-sm">
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="mt-5 sm:mt-6 flex flex-wrap justify-center gap-2" aria-label="Choose a signature dish">
          {SIGNATURE_DISHES.map((item, index) => (
            <button
              key={item.name}
              onClick={() => setActiveDish(index)}
              aria-label={`Show ${item.name}`}
              className={`h-1.5 transition-all duration-300 ${index === activeDish ? "w-9 bg-[#9B7A40]" : "w-3 bg-[#EDE8DC]/25 hover:bg-[#EDE8DC]/50"}`}
            />
          ))}
        </div>

        <div className="mt-7 sm:mt-9 text-center">
          <a href="/menus/SOL9_DINNER_MENU.pdf" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Jost', sans-serif" }}
            className="inline-flex items-center gap-3 text-[#9B7A40] text-[9px] tracking-[0.32em] uppercase border-b border-[#9B7A40]/35 pb-1 hover:border-[#9B7A40] transition-colors duration-200">
            View Full Menu <ArrowRight size={11} />
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Section 5 — Meet the Team (Chef + Mixologist) ───────────────────────────
const TEAM = [
  {
    role: "\n",
    eyebrow: "SOUL BEHIND THE KITCHEN",
    portrait: IMG.chefPortrait,
    action: IMG.chefAction,
    lead: "\n",
    body: "Shaped by culinary family - his father was an Italian chef and restaurant owner. Kevin discovers his passion for gastronomy at an early age.  \nAt the age of 24, he moved to the Netherlands, where he spent over six years working in some of the country's most prestigious Michelin-starred kitchens, including Ciel Bleu, De Librije and Noble Kitchen.\nDriven by desire for new challenges and international inspiration, his journey led him to Thailand-marking a new chapter filled with creativity, flavour and culture exchange.",
    quote: "\"Made from Soul to Plate\"",
    caption: "Our Chef's Promise",
  },
  {
    role: "The Mixologist",
    eyebrow: "Soul Five — The Bar",
    portrait: IMG.mixologist,
    action: IMG.mixologistAction,
    lead: "Every cocktail begins as a memory, ends as a moment shared across the bar.",
    body: "Our mixologist reads the room like a score — aperitivo hour, dinner service, the late-night curve. Cocktails are built from Mediterranean botanicals and Bangkok's own pantry: yuzu, lemongrass, wild honey, smoked salt.",
    quote: "\"From first pour to final toast.\"",
    caption: "Behind The Bar",
  },
];

export function MeetTheTeam({ showSectionNav = true, portraitAspect = "tall", collapsible = false }: { showSectionNav?: boolean; portraitAspect?: "tall" | "square"; collapsible?: boolean }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(!collapsible);
  const member = TEAM[active];
  const next = () => setActive((i) => (i + 1) % TEAM.length);
  const prev = () => setActive((i) => (i - 1 + TEAM.length) % TEAM.length);

  return (
    <section id="team" className="bg-[#111110] py-12 sm:py-16 lg:py-20 px-5 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {showSectionNav && <SectionNav active="team" tone="dark" />}

        <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 ${open ? "mb-10 sm:mb-14" : ""}`}>
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[10px] tracking-[0.4em] uppercase mb-3">
              SOUL BEHIND THE KITCHEN
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", lineHeight: 1.1 }}
              className="text-[#EDE8DC] font-normal">
              Meet <em className="text-[#9B7A40]">the Team</em>
            </h2>
          </div>

          {collapsible && (
            <button onClick={() => setOpen((v) => !v)} style={{ fontFamily: "'Jost', sans-serif" }}
              className="self-start sm:self-auto inline-flex items-center gap-3 border border-[#9B7A40] text-[#9B7A40] text-[9px] tracking-[0.32em] uppercase px-7 py-3.5 hover:bg-[#9B7A40] hover:text-[#EDE8DC] transition-colors duration-200">
              {open ? "Hide the Team" : "Meet the Team"}
              {open ? <Minus size={12} /> : <Plus size={12} />}
            </button>
          )}

          {open && (
          <div className="flex items-center gap-3">
            <button onClick={prev} aria-label="Previous team member"
              className="h-10 w-10 sm:h-11 sm:w-11 flex items-center justify-center border border-[#EDE8DC]/20 text-[#EDE8DC] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors duration-200">
              <ChevronLeft size={18} />
            </button>
            <button onClick={next} aria-label="Next team member"
              className="h-10 w-10 sm:h-11 sm:w-11 flex items-center justify-center border border-[#EDE8DC]/20 text-[#EDE8DC] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors duration-200">
              <ChevronRight size={18} />
            </button>
          </div>
          )}
        </div>

        {open && (
        <>
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {TEAM.map((m) => (
              <div key={m.role} className="w-full shrink-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#EDE8DC]/10">
                  <div className="relative bg-[#111110] overflow-hidden">
                    <div className={portraitAspect === "square" ? "aspect-square" : "aspect-[4/5] sm:aspect-[3/4]"}>
                      <img src={m.portrait} alt={`${m.role} at SOL9`}
                        className="w-full h-full object-cover object-center opacity-90" />
                    </div>
                  </div>
                  <div className="bg-[#111110] px-6 py-10 sm:px-10 sm:py-14 flex flex-col justify-center">
                    <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] tracking-[0.38em] uppercase mb-4">
                      {m.eyebrow}
                    </p>
                    <h3 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(1.8rem, 4vw, 3rem)", lineHeight: 1.1 }}
                      className="text-[#EDE8DC] font-normal mb-1">
                      Chef Kawin
                    </h3>
                    <h3 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(1.8rem, 4vw, 3rem)", lineHeight: 1.1 }}
                      className="text-[#9B7A40] font-normal italic mb-6 sm:mb-8">
                      {m.role}
                    </h3>
                    {m.lead && m.lead.trim() && (
                      <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }}
                        className="text-[#C8B99A] text-base sm:text-lg leading-[1.85] mb-4">
                        {m.lead}
                      </p>
                    )}
                    <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }}
                      className="text-[#C8B99A]/85 text-sm sm:text-base leading-[1.85]">
                      {m.body}
                    </p>
                    <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-[#EDE8DC]/10">
                      <p style={{ fontFamily: "'Cormorant Infant', serif" }} className="text-[#EDE8DC] text-lg sm:text-2xl italic mb-2">
                        {m.quote}
                      </p>
                      <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[8px] tracking-[0.35em] uppercase">{m.caption}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-8 sm:mt-10">
          {TEAM.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 transition-all duration-300 ${
                active === i
                  ? "w-8 bg-[#9B7A40]"
                  : "w-2 bg-[#EDE8DC]/25 hover:bg-[#EDE8DC]/50"
              }`}
            />
          ))}
        </div>
        </>
        )}
      </div>
    </section>
  );
}

// ─── Section 6 — Weekly Calendar (matches Events page design) ────────────────
const HOME_WEEKLY = [
  { day: "Thursday", title: "Acoustic Sessions", time: "From 21:00", img: IMG.liveMusic },
  { day: "Friday",   title: "Live Band Nights",  time: "From 21:00", img: IMG.bar },
  { day: "Saturday", title: "Weekend Sessions",  time: "From 21:00", img: IMG.cocktail },
  { day: "Sunday",   title: "The Long Lunch",    time: "From 12:00", img: IMG.sharingPlates },
];

function Events() {
  return (
    <div id="events">
      <WeeklyCarousel items={HOME_WEEKLY} eyebrow="What's On" className="py-12 sm:py-16 lg:py-20" />
    </div>
  );
}


const Home = () => {
  return (
    <div className="min-h-screen bg-[#111110] text-[#EDE8DC] overflow-x-hidden">
      <SEO
        title={seoConfig.home.title}
        description={seoConfig.home.description}
        canonical={seoConfig.home.canonical}
        keywords={seoConfig.home.keywords}
      />
      <Nav />
      <Hero />
      <TheMenu />
      <VenueShowcase />
      <GrandOpeningCalendar />
      <ReservationsEmbed />
      <MinimalFooter />
    </div>
  );
};

export default Home;


// ─── Featured Event — Live Music Band ─────────────────────────────────────────
const OPENING_EVENTS: {
  date: string; day: string; time: string; title: string; desc: string; img: string; link: string; fallbackImg?: string;
  schedule?: { time: string; label: string }[]; extra?: string;
}[] = [
  {
    date: "FESTIVE MENU",
    day: "",
    time: "",
    title: "Christmas SOL",
    desc: "From 24 - 26 December, we celebrate the season with five courses rooted in the flavours of Southern European dining. Reservations are now open.",
    img: christmasSol.url,
    fallbackImg: "/images/SOL9_Festive_Upstairs_1080x480.png",
    link: "https://www.sevenrooms.com/experiences/solgroupfoodandbeveragecoltd/christmas-soul-the-festive-menu-5057061453021184",
  },
  {
    date: "LIVE MUSIC",
    day: "Every Saturday",
    time: "6 PM - 9 PM",
    title: "NALA RED9 BAND",
    desc: "Live music every Saturday night at SOL9. NALA RED9 BAND brings soulful sounds to the house from 6 PM to 9 PM.",
    img: liveMusicBand.url,
    link: "#reservations",
  },
];

function GrandOpeningCalendar() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const prev = () => { setActive((a) => (a === 0 ? OPENING_EVENTS.length - 1 : a - 1)); setExpanded(false); };
  const next = () => { setActive((a) => (a === OPENING_EVENTS.length - 1 ? 0 : a + 1)); setExpanded(false); };
  const pick = (i: number) => { setActive(i); setExpanded(false); };
  const ev = OPENING_EVENTS[active];

  return (
    <section id="events" className="bg-[#111110] border-t border-[#EDE8DC]/10 py-10 sm:py-14 lg:py-16 px-5 lg:px-10">
      <div className="max-w-5xl mx-auto">
        {/* Header row */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] tracking-[0.3em] uppercase mb-2">
              What's On
            </p>
            <h2 style={{ fontSize: "clamp(1.75rem, 5vw, 3.25rem)", lineHeight: 1.1 }} className="text-[#F5F0E8] font-normal">
              The Monthly&nbsp;<em className="text-[#9B7A40] italic">Calendar</em>
            </h2>
          </div>
          <div className="flex gap-2">
            <button onClick={prev} aria-label="Previous event"
              className="h-11 w-11 flex items-center justify-center border border-[#EDE8DC]/20 text-[#F5F0E8] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors">
              <ChevronLeft size={18} />
            </button>
            <button onClick={next} aria-label="Next event"
              className="h-11 w-11 flex items-center justify-center border border-[#EDE8DC]/20 text-[#F5F0E8] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Featured card — click to reveal details */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="relative w-full overflow-hidden bg-[#111110] aspect-[4/5] sm:aspect-[16/7] block text-left group"
        >
          {OPENING_EVENTS.map((e, i) => (
            <img key={e.title} src={e.img} alt={e.title} loading="lazy"
              onError={(event) => {
                if (e.fallbackImg && !event.currentTarget.dataset.fallbackApplied) {
                  event.currentTarget.dataset.fallbackApplied = "true";
                  event.currentTarget.src = e.fallbackImg;
                }
              }}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === active ? "opacity-60 group-hover:opacity-70" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(17,17,16,0.94) 0%, rgba(17,17,16,0.35) 50%, transparent 100%)" }} />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
            <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.25em] uppercase mb-3">
              {ev.date}{ev.day && ` · ${ev.day}`}{ev.time && ` · ${ev.time}`}
            </p>
            <div className="flex items-end justify-between gap-4">
              <h3 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(1.75rem, 4.5vw, 3rem)", lineHeight: 1.1 }} className="text-[#F5F0E8] font-light">
                {ev.title}
              </h3>
              <span
                style={{ fontFamily: "'Jost', sans-serif" }}
                className="shrink-0 flex items-center gap-1.5 text-[#9B7A40] text-[8px] sm:text-[9px] tracking-[0.22em] uppercase pb-1.5"
              >
                {expanded ? "Show less" : "Details"}
                <span className={`inline-block transition-transform duration-300 ${expanded ? "rotate-45" : ""}`}>
                  <Plus size={13} />
                </span>
              </span>
            </div>

            {/* Expandable details */}
            <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#A9A396] text-[13px] sm:text-[15px] leading-[1.7] max-w-[520px] mt-4 whitespace-pre-line">
                  {ev.desc}

                </p>
                {ev.schedule && (
                  <ul className="mt-4 sm:mt-5 space-y-2 max-w-[520px]">
                    {ev.schedule.map((s) => (
                      <li key={s.time} className="flex items-baseline gap-3">
                        <span style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] sm:text-[10px] tracking-[0.2em] uppercase whitespace-nowrap pt-px">
                          {s.time}
                        </span>
                        <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#EDE8DC]/85 text-[12px] sm:text-sm leading-[1.6]">
                          {s.label}
                        </span>
                      </li>
                    ))}
                    {ev.extra && (
                      <li style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#C8B99A]/70 italic text-[12px] sm:text-sm pt-1">
                        {ev.extra}
                      </li>
                    )}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </button>

        {/* Dots + CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
          <div className="flex items-center gap-2">
            {OPENING_EVENTS.map((e, i) => (
              <button key={e.title} onClick={() => pick(i)} aria-label={e.title}
                className={`h-1 rounded-full transition-all duration-300 ${i === active ? "w-7 bg-[#9B7A40]" : "w-2 bg-[#EDE8DC]/25 hover:bg-[#EDE8DC]/50"}`} />
            ))}
          </div>
          <a href={OPENING_EVENTS[active].link} target="_blank" rel="noopener noreferrer"
            onClick={() => {
              if (OPENING_EVENTS[active].link.startsWith("https://www.sevenrooms.com/")) trackReservationStart();
            }}
            style={{ fontFamily: "'Jost', sans-serif" }}
            className="px-7 py-3 bg-[#9B7A40] text-[#111110] text-[9px] sm:text-[10px] tracking-[0.2em] uppercase hover:bg-[#B8914D] transition-colors">
            RESERVE NOW
          </a>
        </div>
      </div>
    </section>
  );
}

function ReservationsEmbed() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");

  return (
    <section id="reservations" className="relative overflow-hidden bg-[#111110] py-20 sm:py-28 lg:py-36 px-5 lg:px-10">
      {/* Background */}
      <img
        src={IMG.wineCandles}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.3) saturate(0.8)" }}
      />
      <div className="absolute inset-0 bg-[#111110]/70" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(17,17,16,0.25) 0%, rgba(17,17,16,0.75) 65%, #111110 100%)" }} />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-4 mb-8">
          <span className="block w-9 h-px bg-[#9B7A40]" />
          <span style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] sm:text-[11px] tracking-[0.4em] uppercase">
            Reserve Your Table
          </span>
          <span className="block w-9 h-px bg-[#9B7A40]" />
        </div>

        <h2 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(2.25rem, 7vw, 4.75rem)", lineHeight: 1.05 }}
          className="text-[#F5F0E8] font-light">
          Your table is waiting.
        </h2>

        <p style={{ fontFamily: "'Jost', sans-serif" }}
          className="mx-auto mt-7 max-w-2xl text-[#B9B3A6] text-[13px] sm:text-[15px] leading-[1.75]">
          Let the SOL set the tone.
        </p>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("sol9:open-reservations"))}
          style={{ fontFamily: "'Jost', sans-serif" }}
          className="inline-block mt-10 px-12 sm:px-16 py-5 bg-[#B08A4A] text-[#111110] text-[10px] sm:text-[12px] tracking-[0.28em] uppercase hover:bg-[#C9A559] transition-colors duration-300"
        >
          RESERVE YOUR TABLE
        </button>

        <div className="mt-16 sm:mt-20 pt-12 border-t border-[#EDE8DC]/12">
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#8E8A80] text-[12px] sm:text-[13px] tracking-[0.06em] mb-5">
            Stay informed — receive updates and early access
          </p>

          {sent ? (
            <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#C8B99A] text-[11px] tracking-[0.28em] uppercase">
              Thank you — we'll be in touch.
            </p>
          ) : (
            <form
              name="notify"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={async (e) => {
                e.preventDefault();
                if (sending) return;
                const form = e.currentTarget;
                setSending(true);
                setSubmitError("");
                try {
                  await submitNewsletter(form);
                  setSent(true);
                } catch {
                  setSubmitError("We could not save your sign-up. Please try again.");
                } finally {
                  setSending(false);
                }
              }}
              className="mx-auto flex flex-wrap max-w-xl"
            >
              <input type="hidden" name="form-name" value="notify" />
              <input type="hidden" name="consent-version" value="sol9-newsletter-v1" />
              <p className="hidden" aria-hidden="true">
                <label>Leave this blank: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
              </p>
              <input
                type="email"
                name="email"
                required
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                aria-label="Email address"
                style={{ fontFamily: "'Jost', sans-serif" }}
                className="flex-1 bg-[#EDE8DC]/[0.06] border border-[#EDE8DC]/12 px-5 py-4 text-[#EDE8DC] placeholder:text-[#8E8A80] text-[13px] outline-none focus:border-[#9B7A40] transition-colors"
              />
              <button
                type="submit"
                disabled={sending}
                style={{ fontFamily: "'Jost', sans-serif" }}
                className="px-6 sm:px-8 border border-l-0 border-[#EDE8DC]/12 bg-[#EDE8DC]/[0.03] text-[#B08A4A] text-[10px] sm:text-[11px] tracking-[0.24em] uppercase hover:bg-[#9B7A40]/15 transition-colors"
              >
                {sending ? "Saving…" : "Notify Me"}
              </button>
              <label className="mt-4 flex w-full items-start gap-2 text-left text-xs text-[#B9B3A6]">
                <input type="checkbox" name="consent" value="yes" required className="mt-0.5" />
                Email me SOL9 news and offers. I can unsubscribe at any time.
              </label>
              {submitError && <p role="alert" className="mt-3 w-full text-left text-sm text-[#EDE8DC]">{submitError}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function MinimalFooter() {
  return <FooterInner />;
}

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const LineIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M24 10.3c0-4.8-4.8-8.7-10.7-8.7S2.6 5.5 2.6 10.3c0 4.3 3.8 7.9 9 8.6.35.07.82.23.94.53.11.27.07.68.04.95l-.15.9c-.05.27-.21 1.05.92.57s6.1-3.59 8.32-6.15h-.01C23.19 14.02 24 12.27 24 10.3zM8.1 13.2H6a.56.56 0 0 1-.56-.56V8.4a.56.56 0 1 1 1.12 0v3.68h1.54a.56.56 0 1 1 0 1.12zm2.2-.56a.56.56 0 0 1-1.12 0V8.4a.56.56 0 1 1 1.12 0v4.24zm5.1 0a.56.56 0 0 1-1.01.34l-2.17-2.96v2.62a.56.56 0 1 1-1.12 0V8.4a.56.56 0 0 1 1.01-.34l2.17 2.96V8.4a.56.56 0 1 1 1.12 0v4.24zm3.46-2.68a.56.56 0 1 1 0 1.12h-1.54v.98h1.54a.56.56 0 1 1 0 1.12h-2.1a.56.56 0 0 1-.56-.56V8.4c0-.31.25-.56.56-.56h2.1a.56.56 0 1 1 0 1.12h-1.54v.98h1.54z" />
  </svg>
);

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/sol9bkk/", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61590673659643", icon: Facebook },
  { label: "TikTok", href: "https://www.tiktok.com/@sol9.bkk", icon: TikTokIcon },
  { label: "LINE", href: "https://line.me/R/ti/p/@sol9.bkk", icon: LineIcon },
];

function FooterInner() {
  return (
    <footer className="bg-[#111110] border-t border-[#EDE8DC]/10 py-10 sm:py-12 px-5 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-7">
        <a href="/" aria-label="SOL9 — Home">
          <img src="/sol9-white.png" alt="SOL9" className="h-14 sm:h-16 w-auto opacity-90" />
        </a>

        <div className="flex items-center gap-3">
          {SOCIALS.map((s) => {
            const Icon = s.icon;
            return (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#9B7A40]/40 text-[#C8B99A] hover:border-[#9B7A40] hover:text-[#EDE8DC] hover:bg-[#9B7A40]/10 transition-all duration-200">
                <Icon className="w-[18px] h-[18px]" />
              </a>
            );
          })}
        </div>

        <div className="w-full pt-6 border-t border-[#EDE8DC]/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#C8B99A]/60 text-[9px] tracking-[0.24em] uppercase text-center sm:text-left">
            © {new Date().getFullYear()} SOL9 Thong Lor Social House. All rights reserved.
          </p>
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#C8B99A]/60 text-[9px] tracking-[0.24em] uppercase text-center sm:text-right">
            &nbsp;· THONG LOR, BANGKOK
          </p>
        </div>
      </div>
    </footer>
  );
}
