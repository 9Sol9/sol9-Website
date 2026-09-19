const Gallery = () => {
  const images = [
    { src: '/gallery-1.jpg', alt: 'Wood-fired pizza oven', aspect: 'aspect-square' },
    { src: '/gallery-2.jpg', alt: 'Wine bar display', aspect: 'aspect-[4/5]' },
    { src: '/gallery-3.jpg', alt: 'Interior seating', aspect: 'aspect-[4/5]' },
    { src: '/gallery-4.jpg', alt: 'Outdoor terrace', aspect: 'aspect-square' },
  ];

  return (
    <section id="atmosphere" className="section bg-background">
      <div className="container-editorial">
        <div className="text-center mb-16">
          <p className="caption text-bronze mb-4">The Space</p>
          <h2 className="display-md text-foreground mb-6">
            Where warmth meets design.
          </h2>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            The oven is the heart of the room. The bar, the focal point. 
            Natural materials, warm lighting, and indoor-outdoor flow.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className={`${img.aspect} overflow-hidden bg-stone group cursor-pointer ${
                index === 0 ? 'lg:col-span-2 lg:row-span-2 lg:aspect-square' : ''
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover img-warm transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-border">
          <div className="text-center">
            <h3 className="font-display text-4xl text-foreground mb-2">2</h3>
            <p className="text-muted-foreground">Floors</p>
          </div>
          <div className="text-center">
            <h3 className="font-display text-4xl text-foreground mb-2">60</h3>
            <p className="text-muted-foreground">Seats</p>
          </div>
          <div className="text-center">
            <h3 className="font-display text-4xl text-bronze mb-2">1</h3>
            <p className="text-muted-foreground">Wood-Fired Oven</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;