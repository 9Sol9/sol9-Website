import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import SiteFooter from "@/components/SiteFooter";
import festiveCocktailArtwork from "@/assets/Festive_Cocktails_A5.png.asset.json";
import festiveMenuArtwork from "@/assets/SOL9_Festive_Menu.png.asset.json";
import festiveDiningRoom from "@/assets/SOL9_Festive_Upstairs_1080x480-2.png.asset.json";
import { trackReservationStart } from "@/lib/analytics";
import { CHRISTMAS_SOL } from "@/lib/christmasSol";
import { seoConfig } from "@/lib/seoData";
import { Nav } from "./Home";

const ChristmasSol = () => (
  <div className="min-h-screen overflow-x-hidden bg-sol-night text-off-white">
    <SEO {...seoConfig.christmasSol} />
    <Nav />

    <main>
      <header aria-labelledby="christmas-sol-title" className="dark-section relative isolate flex min-h-[55vh] items-end overflow-hidden bg-sol-night pt-20 sm:min-h-[60vh] sm:pt-24">
        <img
          src={festiveDiningRoom.url}
          alt="Festive dining room at SOL9 set for Christmas"
          className="absolute inset-0 h-full w-full object-cover object-center"
          onError={(event) => {
            if (!event.currentTarget.dataset.fallbackApplied) {
              event.currentTarget.dataset.fallbackApplied = "true";
              event.currentTarget.src = "/images/SOL9_Festive_Upstairs_1080x480-2.png";
            }
          }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-sol-night/45" />
        <div className="container-wide relative z-10 pb-10 sm:pb-14">
          <h1 id="christmas-sol-title" className="font-display text-5xl font-normal leading-none text-off-white sm:text-6xl lg:text-7xl">
            Christmas SOL
          </h1>
          <p className="mt-4 font-ui text-sm text-off-white sm:text-base">
            The Festive Menu · {CHRISTMAS_SOL.dates}
          </p>
        </div>
      </header>

      <section aria-labelledby="christmas-opening-title" className="dark-section border-b border-primary-foreground/10 bg-sol-night py-12 sm:py-16 lg:py-20">
        <div className="container-wide grid items-center gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] lg:gap-16">
          <div>
            <h2 id="christmas-opening-title" className="mb-5 font-display text-3xl leading-tight text-off-white sm:text-4xl">
              5-Course Christmas Menu
            </h2>
            <div className="max-w-2xl space-y-4 font-serif text-base leading-relaxed text-off-white/85 sm:text-lg">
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

      <section aria-labelledby="christmas-menu-title" className="dark-section bg-sol-night py-14 text-off-white sm:py-20">
        <div className="container-narrow">
          <h2 id="christmas-menu-title" className="mb-10 text-center font-display text-4xl text-off-white sm:mb-14 sm:text-5xl">The menu</h2>
          <div className="space-y-10">
            {CHRISTMAS_SOL.menu.map((section) => (
              <section key={section.heading} aria-label={section.heading} className="border-t border-primary-foreground/15 pt-5 text-center">
                <div className="mb-5 flex flex-col items-center gap-1">
                  <h3 className="font-display text-2xl text-off-white sm:text-3xl">{section.heading}</h3>
                  {section.chooseOne && <span className="font-ui text-xs text-off-white/70">(choose one)</span>}
                </div>
                <div className="space-y-3">
                  {section.dishes.map((dish, index) => (
                    <div key={dish.name}>
                      {section.chooseOne && index > 0 && <p className="mb-2 font-ui text-sm text-highlight">or</p>}
                      <p className="font-serif text-base leading-relaxed sm:text-lg">
                        <span className="font-medium text-off-white">{dish.name}</span>
                        <span className="text-off-white/70"> · {dish.description}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside aria-label="Dining information" className="mt-12 border-t border-primary-foreground/15 pt-8 text-center sm:mt-16">
            <div className="mx-auto max-w-4xl space-y-3 font-serif text-sm leading-relaxed text-off-white/75 sm:text-base">
              {CHRISTMAS_SOL.notes.map((note) => <p key={note}>{note}</p>)}
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="christmas-cocktails-title" className="dark-section border-t border-primary-foreground/10 bg-sol-night py-14 text-off-white sm:py-20 md:pt-32">
        <div className="container-wide grid items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(18rem,1.1fr)] lg:gap-16">
          <div className="mx-auto w-full max-w-xl">
            <h2 id="christmas-cocktails-title" className="mb-5 font-display text-4xl text-off-white sm:text-5xl">
              Festive Cocktails
            </h2>
            <p className="mb-3 font-serif text-lg leading-relaxed text-off-white sm:text-xl">
              {CHRISTMAS_SOL.cocktailIntroduction}
            </p>
            <p className="mb-5 font-serif text-base leading-relaxed text-off-white/80 sm:text-lg">
              {CHRISTMAS_SOL.cocktailMenuIntroduction}
            </p>
            <ul className="mb-6 border-t border-primary-foreground/15">
              {CHRISTMAS_SOL.cocktails.map((cocktail) => (
                <li key={cocktail.name} className="border-b border-primary-foreground/15 py-3 font-display text-xl text-off-white sm:text-2xl">
                  <span aria-hidden="true" className="mr-2">{cocktail.icon}</span>
                  {cocktail.name}
                </li>
              ))}
            </ul>
            <p className="font-ui text-sm text-sand sm:text-base">
              {CHRISTMAS_SOL.cocktailAvailability} <span aria-hidden="true">|</span> {CHRISTMAS_SOL.cocktailPrice}
            </p>
            <p className="mt-3 font-serif text-base leading-relaxed text-off-white/80 sm:text-lg">
              {CHRISTMAS_SOL.cocktailClosing}
            </p>
          </div>

          <figure className="mx-auto w-full max-w-[32rem]">
            <img
              src={festiveCocktailArtwork.url}
              alt="SOL9 festive cocktail menu featuring Snowfall in the Garden, Silent Night, Golden Light, Evergreen Christmas, and The Red Letter"
              className="h-auto w-full object-contain"
              onError={(event) => {
                if (!event.currentTarget.dataset.fallbackApplied) {
                  event.currentTarget.dataset.fallbackApplied = "true";
                  event.currentTarget.src = "/images/Festive_Cocktails_A5.png";
                }
              }}
            />
          </figure>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
);

export default ChristmasSol;