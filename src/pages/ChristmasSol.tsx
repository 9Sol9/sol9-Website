import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import SiteFooter from "@/components/SiteFooter";
import festiveMenuArtwork from "@/assets/SOL9_Festive_Menu.png.asset.json";
import { trackReservationStart } from "@/lib/analytics";
import { CHRISTMAS_SOL } from "@/lib/christmasSol";
import { seoConfig } from "@/lib/seoData";
import { Nav } from "./Home";

const ChristmasSol = () => (
  <div className="min-h-screen overflow-x-hidden bg-primary text-primary-foreground">
    <SEO {...seoConfig.christmasSol} />
    <Nav />

    <main className="pt-16 sm:pt-20">
      <section aria-labelledby="christmas-sol-title" className="border-b border-primary-foreground/10 py-10 sm:py-16 lg:py-20">
        <div className="container-wide grid items-center gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] lg:gap-16">
          <div>
            <p className="mb-3 font-ui text-xs uppercase tracking-[0.18em] text-highlight">The Festive Menu</p>
            <h1 id="christmas-sol-title" className="font-display text-5xl font-normal leading-none sm:text-6xl lg:text-7xl">
              Christmas SOL
            </h1>
            <p className="mt-4 font-ui text-sm text-sand">The Festive Menu · {CHRISTMAS_SOL.dates}</p>

            <div className="mt-10 border-t border-primary-foreground/15 pt-7 sm:mt-12">
              <p className="mb-3 font-ui text-xs uppercase tracking-[0.16em] text-highlight">Opening</p>
              <h2 className="mb-5 font-display text-3xl leading-tight sm:text-4xl">Three nights, one menu.</h2>
              <div className="max-w-2xl space-y-4 font-serif text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
                {CHRISTMAS_SOL.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <p className="mt-7 font-ui text-sm text-sand">Five courses · {CHRISTMAS_SOL.price}</p>
              <Button asChild size="lg" className="mt-5 h-auto min-h-12 rounded-none bg-highlight px-7 py-3 font-ui text-sm font-medium text-primary hover:bg-highlight/90">
                <a
                  href={CHRISTMAS_SOL.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackReservationStart}
                >
                  Reserve your table
                </a>
              </Button>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[28rem]">
            <img
              src={festiveMenuArtwork.url}
              alt="Christmas SOL festive menu for 24–26 December 2026"
              className="h-auto max-h-[50rem] w-full object-contain"
              onError={(event) => {
                if (!event.currentTarget.dataset.fallbackApplied) {
                  event.currentTarget.dataset.fallbackApplied = "true";
                  event.currentTarget.src = "/images/SOL9_Festive_Menu.png";
                }
              }}
            />
          </figure>
        </div>
      </section>

      <section aria-labelledby="christmas-menu-title" className="bg-background py-14 text-foreground sm:py-20">
        <div className="container-wide">
          <h2 id="christmas-menu-title" className="mb-10 font-display text-4xl sm:mb-14 sm:text-5xl">The menu</h2>
          <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
            {CHRISTMAS_SOL.menu.map((section) => (
              <section key={section.heading} aria-label={section.heading} className="border-t border-border pt-5">
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-2xl sm:text-3xl">{section.heading}</h3>
                  {section.chooseOne && <span className="font-ui text-xs text-muted-foreground">(choose one)</span>}
                </div>
                <div className="space-y-3">
                  {section.dishes.map((dish, index) => (
                    <div key={dish.name}>
                      {section.chooseOne && index > 0 && <p className="mb-2 font-ui text-sm text-highlight">or</p>}
                      <p className="font-serif text-base leading-relaxed sm:text-lg">
                        <span className="font-medium">{dish.name}</span>
                        <span className="text-muted-foreground"> · {dish.description}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside aria-label="Dining information" className="mt-12 border-t border-border pt-8 sm:mt-16">
            <div className="max-w-4xl space-y-3 font-serif text-sm leading-relaxed text-muted-foreground sm:text-base">
              {CHRISTMAS_SOL.notes.map((note) => <p key={note}>{note}</p>)}
            </div>
          </aside>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
);

export default ChristmasSol;