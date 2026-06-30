export const BAKERY = {
  name: "À la Fournée du Village",
  tagline: "Boulangerie artisanale",
  address: "63 rue Pierre Timbaud, 92230 Gennevilliers",
  phone: "06 47 98 40 16",
  phoneHref: "tel:+33647984016",
  rating: 4.1,
  reviewsCount: 354,
  amenity: "Coin places assises pour manger sur place",
  hours: [
    { day: "Lundi", time: "6h30 – 20h" },
    { day: "Mardi", time: "6h30 – 20h" },
    { day: "Mercredi", time: "Fermé", closed: true },
    { day: "Jeudi", time: "6h30 – 20h" },
    { day: "Vendredi", time: "6h30 – 20h" },
    { day: "Samedi", time: "7h – 20h" },
    { day: "Dimanche", time: "7h – 20h" },
  ],
};

export const IMAGES = {
  hero: "https://images.pexels.com/photos/20602641/pexels-photo-20602641.jpeg",
  bread: "https://images.unsplash.com/photo-1559811814-e2c57b5e69df?crop=entropy&cs=srgb&fm=jpg&q=85",
  pastry: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?crop=entropy&cs=srgb&fm=jpg&q=85",
  about: "https://images.unsplash.com/photo-1586765501019-cbe3973ef8fa",
  interior: "https://images.unsplash.com/photo-1536782896453-61d09f3aaf3e?crop=entropy&cs=srgb&fm=jpg&q=85",
  gallery: [
    "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?crop=entropy&cs=srgb&fm=jpg&q=85",
    "https://images.unsplash.com/photo-1601205741712-b261aff33a7d?crop=entropy&cs=srgb&fm=jpg&q=85",
    "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?crop=entropy&cs=srgb&fm=jpg&q=85",
    "https://images.pexels.com/photos/20002837/pexels-photo-20002837.jpeg",
    "https://images.unsplash.com/photo-1711672284661-bd70e38f31b2",
    "https://images.unsplash.com/photo-1533782654613-826a072dd6f3?crop=entropy&cs=srgb&fm=jpg&q=85",
  ],
};

export const PRODUCTS = [
  {
    title: "Les Pains",
    desc: "Baguette tradition, pain de campagne au levain, pains spéciaux. Cuits sur place chaque matin.",
    img: "https://images.unsplash.com/photo-1559811814-e2c57b5e69df?crop=entropy&cs=srgb&fm=jpg&q=85",
    items: ["Baguette tradition", "Pain au levain", "Pain de campagne", "Pains spéciaux"],
  },
  {
    title: "Viennoiseries",
    desc: "Croissants pur beurre, pains au chocolat et chaussons feuilletés à la main.",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?crop=entropy&cs=srgb&fm=jpg&q=85",
    items: ["Croissant pur beurre", "Pain au chocolat", "Chausson aux pommes", "Pain aux raisins"],
  },
  {
    title: "Pâtisseries",
    desc: "Tartes de saison, éclairs et entremets préparés avec des produits frais.",
    img: "https://images.pexels.com/photos/13736076/pexels-photo-13736076.jpeg",
    items: ["Tartes de saison", "Éclairs", "Entremets", "Flan maison"],
  },
];

export const REVIEWS = [
  { name: "Sophie M.", rating: 5, text: "Les meilleures baguettes du quartier ! Croustillantes à souhait et le coin pour s'asseoir est très agréable." },
  { name: "Karim B.", rating: 4, text: "Viennoiseries excellentes, croissants pur beurre fondants. Accueil toujours souriant." },
  { name: "Élodie R.", rating: 5, text: "Une vraie boulangerie de village. Le pain au levain est exceptionnel, je recommande vivement." },
  { name: "Thomas L.", rating: 4, text: "Pâtisseries gourmandes et fraîches. Parfait pour une pause café le matin." },
];
