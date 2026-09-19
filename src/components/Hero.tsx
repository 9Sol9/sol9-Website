const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-navy overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-40 img-warm"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/30 via-navy/50 to-navy" />
      </div>

      <div className="relative z-10 container-editorial text-center">
        <div className="max-w-4xl mx-auto">
          <p className="caption text-sand/70 mb-6 opacity-0 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Pizza & Wine Bar · Thonglor, Bangkok
          </p>
          
          <h1 className="display-xl text-sand mb-8 opacity-0 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            SOL 9
          </h1>
          
          <p className="heading-lg text-sand/80 max-w-xl mx-auto mb-12 opacity-0 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            Exceptional pizza and drinks, without the ceremony.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-slide-up" style={{ animationDelay: '0.8s' }}>
            <a href="#book" className="btn-primary bg-sand text-navy border-sand hover:bg-transparent hover:text-sand">
              Book a Table
            </a>
            <a href="#menu" className="btn-secondary text-sand border-sand/40 hover:bg-sand hover:text-navy hover:border-sand">
              View Menu
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-0 animate-fade-in" style={{ animationDelay: '1.2s' }}>
        <span className="caption text-sand/50">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-sand/50 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;