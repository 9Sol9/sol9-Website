export type ChristmasSolDish = {
  name: string;
  description: string;
};

export type ChristmasSolSection = {
  heading: string;
  chooseOne?: boolean;
  dishes: ChristmasSolDish[];
};

export type ChristmasSolCocktail = {
  icon: string;
  name: string;
};

export type ChristmasSolContent = {
  dates: string;
  price: string;
  bookingUrl: string;
  introduction: [string, string];
  menu: ChristmasSolSection[];
  notes: string[];
  cocktailIntroduction: string;
  cocktailMenuIntroduction: string;
  cocktails: ChristmasSolCocktail[];
  cocktailAvailability: string;
  cocktailPrice: string;
  cocktailClosing: string;
};

export const CHRISTMAS_SOL: ChristmasSolContent = {
  dates: "24–26 December 2026",
  price: "THB 3,500++ per person",
  bookingUrl: "https://www.sevenrooms.com/experiences/solgroupfoodandbeveragecoltd/christmas-soul-the-festive-menu-5057061453021184",
  introduction: [
    "From 24 to 26 December, the kitchen serves one festive menu made to be lingered over: five courses of soulfood from our chef's heart, rooted in Southern European cooking.",
    "Gather your favourite people, raise a glass, and come home to SOL9 this Christmas.",
  ],
  menu: [
    {
      heading: "Bites",
      dishes: [
        { name: "Eel Cheesecake", description: "drunk grapes, salmon roe, lemon gel" },
        { name: "Beignet", description: "caviar, crème fraîche" },
        { name: "Mini Panzerotti", description: "taleggio, porcini, black garlic" },
      ],
    },
    {
      heading: "Starter",
      chooseOne: true,
      dishes: [
        { name: "Carabinero Carpaccio", description: "extra virgin olive oil, ajo blanco, cecina" },
        { name: "Burrata Panna Cotta", description: "pesto, rosemary & walnut crumble, strawberry, candy tomato" },
      ],
    },
    {
      heading: "Pasta",
      chooseOne: true,
      dishes: [
        { name: "Lobster Ravioli", description: "saffron bisque, kaki, fennel salad, lardo" },
        { name: "Beetroot Angelotti", description: "beetroot sauce, caramelised onion cream, pistachio & parmesan crumble" },
      ],
    },
    {
      heading: "Main Course",
      chooseOne: true,
      dishes: [
        { name: "Beef Wellington", description: "beef & bone marrow jus, rösti" },
        { name: "Porchetta", description: "truffle jus, grilled radicchio" },
      ],
    },
    {
      heading: "Dessert",
      dishes: [
        { name: "Panettone", description: "chestnut crumble, mascarpone, rum raisin gelato" },
      ],
    },
  ],
  notes: [
    "Please inform our team of any allergies or dietary requirements.",
    "Walk-ins are welcome for drinks only, subject to space. Dining is by reservation.",
    "Bringing a bottle? Corkage is THB 1,000 per bottle of wine and THB 1,500 per bottle of spirits.",
  ],
  cocktailIntroduction: "Four ways to toast the season. 🍸✨",
  cocktailMenuIntroduction: "The SOL9 Festive Cocktail Menu is now pouring:",
  cocktails: [
    { icon: "❄️", name: "Snowfall in the Garden" },
    { icon: "✨", name: "Silent Night, Golden Light" },
    { icon: "🎄", name: "Evergreen Christmas" },
    { icon: "💌", name: "The Red Letter" },
  ],
  cocktailAvailability: "Available all December",
  cocktailPrice: "THB 270++ per cocktail",
  cocktailClosing: "Christmas in a glass, now pouring at SOL9",
};