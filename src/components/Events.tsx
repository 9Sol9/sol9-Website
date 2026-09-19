const Events = () => {
  return (
    <section id="events" className="section section-dark">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Content */}
          <div>
            <p className="caption text-bronze mb-4">Private Events</p>
            <h2 className="display-md text-sand mb-8">
              Your night, your way.
            </h2>
            <p className="body-lg text-sand/70 mb-8">
              Whether it's an intimate dinner for 12 or a full venue buyout for 60, 
              SOL 9 offers a versatile space for private gatherings. Two floors, 
              dedicated service, and custom menus designed around your vision.
            </p>

            <ul className="space-y-4 mb-12">
              {[
                'Private dining on the second floor (up to 24 guests)',
                'Full venue buyout available',
                'Custom menu curation with our chef',
                'Wine pairing packages',
                'AV equipment for presentations',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-sand/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-bronze mt-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="mailto:events@sol9.co?subject=Private Event Enquiry"
              className="btn-primary bg-sand text-navy border-sand hover:bg-transparent hover:text-sand"
            >
              Enquire Now
            </a>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-navy-light">
              <img
                src="/events-image.jpg"
                alt="Private dining at SOL 9"
                className="w-full h-full object-cover img-warm opacity-90"
              />
            </div>
            <div className="absolute bottom-8 left-8 right-8 bg-navy/90 backdrop-blur-sm p-6 border-l-2 border-bronze">
              <p className="text-sand/70 text-sm mb-1">For enquiries</p>
              <p className="font-secondary text-xl text-sand">events@sol9.co</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;