const Drinks = () => {
  const wineCategories = [
    {
      category: 'Sparkling',
      wines: ['Prosecco, Veneto', 'Champagne, Ruinart', 'Crémant de Loire'],
    },
    {
      category: 'White',
      wines: ['Gavi di Gavi, Piedmont', 'Sancerre, Loire Valley', 'Vermentino, Sardinia'],
    },
    {
      category: 'Red',
      wines: ['Chianti Classico, Tuscany', 'Barolo, Piedmont', 'Côtes du Rhône'],
    },
    {
      category: 'Natural',
      wines: ['Orange Wine, Georgia', 'Pét-Nat, Loire', 'Skin Contact, Slovenia'],
    },
  ];

  return (
    <section id="drinks" className="section bg-background">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[3/4] overflow-hidden bg-stone">
              <img
                src="/wine-image.jpg"
                alt="Wine selection at SOL 9"
                className="w-full h-full object-cover img-warm"
              />
            </div>
            <div className="absolute -top-6 -right-6 bg-bronze/10 w-32 h-32 hidden lg:block" />
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2">
            <p className="caption text-bronze mb-4">The Drinks</p>
            <h2 className="display-md text-foreground mb-8">
              Wine is the engine.
            </h2>
            <p className="body-lg text-muted-foreground mb-8">
              Our list is built for exploration. Italian-leaning but not exclusive, 
              with a strong by-the-glass program that changes weekly. We believe great 
              wine shouldn't require a sommelier to explain it.
            </p>
            
            <div className="editorial-line-bronze mb-8" />
            
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              {wineCategories.map((cat, index) => (
                <div key={index}>
                  <h3 className="font-secondary text-xl text-foreground mb-3">
                    {cat.category}
                  </h3>
                  <ul className="space-y-1">
                    {cat.wines.map((wine, i) => (
                      <li key={i} className="text-muted-foreground text-sm">
                        {wine}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-stone/50 p-6 border-l-2 border-bronze">
              <p className="text-sm text-muted-foreground">
                <span className="text-bronze font-medium">By the glass</span> — 
                15+ wines available nightly. Ask our team what's open.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Drinks;