const Concept = () => {
  const features = [
    {
      title: 'Wood-Fired Pizza',
      description: 'Neapolitan-style, hand-stretched, fired in 90 seconds.',
    },
    {
      title: 'Wine-First Approach',
      description: 'Thoughtfully curated, approachable by the glass.',
    },
    {
      title: 'Day-to-Night',
      description: 'From coffee and lunch to aperitivo and late evening.',
    },
    {
      title: 'No Ceremony',
      description: 'Premium quality, neighbourhood warmth.',
    },
  ];

  return (
    <section id="concept" className="section bg-background">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left column - Text */}
          <div>
            <p className="caption text-bronze mb-4">The Concept</p>
            <h2 className="display-md text-foreground mb-8">
              A pizza & wine bar for the neighbourhood.
            </h2>
            <p className="body-lg text-muted-foreground mb-12">
              SOL 9 sits under Somerset Thonglor, bringing wood-fired pizza and 
              carefully chosen wines to one of Bangkok's most vibrant districts. 
              We're bar-forward but not a pub, premium but not precious.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="border-l border-bronze/30 pl-6">
                  <h3 className="font-secondary text-xl text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column - Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-stone">
              <img
                src="/concept-image.jpg"
                alt="SOL 9 interior with warm lighting"
                className="w-full h-full object-cover img-warm"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-navy p-8 max-w-xs hidden lg:block">
              <p className="text-sand/70 text-sm mb-2">Open Daily</p>
              <p className="font-secondary text-2xl text-sand">11am – Late</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Concept;