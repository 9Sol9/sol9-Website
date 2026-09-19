const Menu = () => {
  const pizzas = [
    { name: 'Margherita', description: 'San Marzano, fior di latte, basil, olive oil', price: '฿320' },
    { name: 'Diavola', description: 'Spicy salami, mozzarella, chilli oil', price: '฿380' },
    { name: 'Funghi', description: 'Wild mushrooms, truffle cream, fontina', price: '฿420' },
    { name: 'Prosciutto', description: 'Parma ham, rocket, parmesan, aged balsamic', price: '฿450' },
    { name: 'Burrata', description: 'Burrata, cherry tomatoes, pesto, pine nuts', price: '฿480' },
    { name: 'Salsiccia', description: 'Italian sausage, broccolini, pecorino', price: '฿400' },
    { name: 'Marinara', description: 'San Marzano, garlic, oregano, olive oil', price: '฿280' },
  ];

  const smallPlates = [
    { name: 'Burrata', description: 'With heirloom tomatoes and basil oil', price: '฿380' },
    { name: 'Vitello Tonnato', description: 'Thinly sliced veal, tuna sauce, capers', price: '฿420' },
    { name: 'Carpaccio', description: 'Beef tenderloin, rocket, parmesan, truffle', price: '฿450' },
    { name: 'Arancini', description: 'Saffron risotto balls, nduja aioli', price: '฿280' },
    { name: 'Olives & Focaccia', description: 'House-baked, rosemary, olive oil', price: '฿180' },
  ];

  return (
    <section id="menu" className="section section-dark">
      <div className="container-editorial">
        <div className="text-center mb-16">
          <p className="caption text-bronze mb-4">The Menu</p>
          <h2 className="display-md text-sand mb-6">
            Simple ingredients, done right.
          </h2>
          <p className="body-lg text-sand/70 max-w-2xl mx-auto">
            Our dough ferments for 48 hours. Our tomatoes come from San Marzano. 
            Our mozzarella arrives weekly from Italy.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Pizzas */}
          <div>
            <h3 className="font-secondary text-2xl text-sand mb-8 pb-4 border-b border-sand/20">
              Pizza
            </h3>
            <div className="space-y-6">
              {pizzas.map((item, index) => (
                <div key={index} className="flex justify-between items-start group">
                  <div className="flex-1 pr-4">
                    <h4 className="font-secondary text-xl text-sand group-hover:text-bronze transition-colors duration-300">
                      {item.name}
                    </h4>
                    <p className="text-sand/60 text-sm mt-1">{item.description}</p>
                  </div>
                  <span className="text-sand/80 text-sm">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Small Plates */}
          <div>
            <h3 className="font-secondary text-2xl text-sand mb-8 pb-4 border-b border-sand/20">
              Small Plates
            </h3>
            <div className="space-y-6">
              {smallPlates.map((item, index) => (
                <div key={index} className="flex justify-between items-start group">
                  <div className="flex-1 pr-4">
                    <h4 className="font-secondary text-xl text-sand group-hover:text-bronze transition-colors duration-300">
                      {item.name}
                    </h4>
                    <p className="text-sand/60 text-sm mt-1">{item.description}</p>
                  </div>
                  <span className="text-sand/80 text-sm">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <a href="#" className="btn-secondary text-sand border-sand/40 hover:bg-sand hover:text-navy hover:border-sand">
            Full Menu PDF
          </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;