import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type WeeklyItem = { day: string; title: string; time: string; img: string };

export default function WeeklyCarousel({
  items,
  eyebrow = "This Week",
  className = "py-14 sm:py-16 lg:py-20",
}: {
  items: WeeklyItem[];
  eyebrow?: string;
  className?: string;
}) {
  const [i, setI] = useState(0);
  const item = items[i];
  return (
    <section className={`bg-[#1A2433] px-5 lg:px-10 ${className}`}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#9B7A40] text-[9px] tracking-[0.4em] uppercase mb-2">{eyebrow}</p>
            <h2 style={{ fontFamily: "'Cormorant Infant', serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", lineHeight: 1.1 }} className="text-[#EDE8DC] font-normal">
              The Weekly <em className="text-[#9B7A40]">Calendar</em>
            </h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setI((v) => (v - 1 + items.length) % items.length)} aria-label="Previous"
              className="h-9 w-9 flex items-center justify-center border border-[#EDE8DC]/20 text-[#EDE8DC] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors">
              <ChevronLeft size={16} />
            </button>
            <button onClick={() => setI((v) => (v + 1) % items.length)} aria-label="Next"
              className="h-9 w-9 flex items-center justify-center border border-[#EDE8DC]/20 text-[#EDE8DC] hover:border-[#9B7A40] hover:text-[#9B7A40] transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden border border-[#9B7A40]/25 aspect-[16/9] sm:aspect-[21/9] bg-[#1A2433]">
          {items.map((w, idx) => (
            <img key={w.day + w.title} src={w.img} alt={`${w.title} at SOL9`} loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${idx === i ? "opacity-70" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A2433] via-[#1A2433]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
            <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#C9A84C] text-[8px] sm:text-[9px] tracking-[0.35em] uppercase mb-1.5">{item.day} · {item.time}</p>
            <h3 style={{ fontFamily: "'Cormorant Infant', serif" }} className="text-[#EDE8DC] text-lg sm:text-2xl font-normal">{item.title}</h3>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-5">
          {items.map((w, idx) => (
            <button key={w.day + w.title} onClick={() => setI(idx)} aria-label={w.day}
              className={`h-1.5 transition-all duration-300 ${idx === i ? "w-7 bg-[#9B7A40]" : "w-1.5 bg-[#EDE8DC]/25 hover:bg-[#EDE8DC]/50"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
