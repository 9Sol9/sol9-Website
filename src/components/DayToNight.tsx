const DayToNight = () => {
  const timeSlots = [
    {
      time: '11am – 3pm',
      title: 'Lunch',
      description: 'Coffee, light plates, wood-fired pizza. Perfect for a working lunch or leisurely afternoon.',
      highlight: 'Express lunch menu available',
    },
    {
      time: '4pm – 7pm',
      title: 'Aperitivo',
      description: 'The golden hour. Spritzes, Negronis, and snacks to start the evening right.',
      highlight: 'Daily aperitivo specials',
    },
    {
      time: '7pm – Late',
      title: 'Evening',
      description: 'Full menu, by-the-bottle wines, the oven in full swing. This is when SOL 9 truly comes alive.',
      highlight: 'Reserve for dinner',
    },
  ];

  return (
    <section className="section bg-stone">
      <div className="container-editorial">
        <div className="text-center mb-16">
          <p className="caption text-bronze mb-4">Day to Night</p>
          <h2 className="display-md text-foreground mb-6">
            Three rhythms, one room.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {timeSlots.map((slot, index) => (
            <div
              key={index}
              className="group bg-background p-8 lg:p-12 transition-all duration-500 hover:shadow-xl"
            >
              <span className="text-bronze font-secondary text-lg">{slot.time}</span>
              <h3 className="font-secondary text-3xl lg:text-4xl text-foreground mt-2 mb-6">
                {slot.title}
              </h3>
              <p className="text-muted-foreground mb-6">{slot.description}</p>
              <p className="text-sm text-bronze">{slot.highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DayToNight;