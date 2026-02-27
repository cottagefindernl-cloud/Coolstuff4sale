export interface Product {
  id: string;
  name: string;
  price: number | null;
  category: "art" | "spirits" | "collectibles" | "cars" | "private";
  image: string;
  description: string;
  artist?: string;
  rarity?: string;
  provenance?: string;
  condition?: string;
  investmentNote?: string;
  priceOnRequest?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  category: "artist" | "news" | "insight";
}

export const products: Product[] = [
  // Art
  {
    id: "1",
    name: "Abstract Gold Odyssey",
    price: 8500,
    category: "art",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=1000&fit=crop",
    description: "A stunning abstract oil painting with gold leaf accents on gallery-wrapped canvas. 48×60 inches. This piece captures the interplay between organic movement and metallic permanence.",
    artist: "Elena Voss",
    condition: "Mint",
    provenance: "Acquired directly from the artist's studio, Berlin 2025",
    investmentNote: "Elena Voss's work has appreciated 40% annually since 2023.",
  },
  {
    id: "2",
    name: "Midnight Reflections",
    price: 15000,
    category: "art",
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&h=1000&fit=crop",
    description: "Mixed media on linen. A contemplative piece exploring light and shadow through layers of pigment and resin. Signed and numbered edition.",
    artist: "Marcus Chen",
    condition: "Excellent",
    provenance: "Private collection, London. Exhibited at the Tate Modern 2024.",
    investmentNote: "Marcus Chen's 'Midnight' series has become highly sought after by institutional collectors.",
  },
  {
    id: "3",
    name: "Ethereal Bloom Series No. 7",
    price: 6200,
    category: "art",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&h=1000&fit=crop",
    description: "Acrylic and resin on wood panel. Organic forms meet geometric precision. 36×48 inches.",
    artist: "Sofia Armand",
    condition: "Mint",
    provenance: "Gallery Perrotin, Paris",
  },
  {
    id: "4",
    name: "The Weight of Silence",
    price: null,
    priceOnRequest: true,
    category: "art",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=1000&fit=crop",
    description: "Oil on canvas triptych. A powerful meditation on solitude. Exhibited at the Venice Biennale 2025. Museum-quality work.",
    artist: "Marcus Chen",
    condition: "Excellent",
    provenance: "Venice Biennale 2025, acquired post-exhibition",
    investmentNote: "Biennale-exhibited works historically command premium valuations.",
  },
  // Rare Spirits
  {
    id: "5",
    name: "Macallan 1926 Fine & Rare",
    price: null,
    priceOnRequest: true,
    category: "spirits",
    image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800&h=1000&fit=crop",
    description: "One of the rarest whiskies ever produced. Aged 60 years in sherry-seasoned oak. Complete with original presentation case and documentation.",
    condition: "Sealed, original packaging",
    provenance: "Private Scottish estate, direct lineage from original purchase",
    investmentNote: "Macallan vintage bottles have shown 600%+ returns over the past decade.",
  },
  {
    id: "6",
    name: "Romanée-Conti 2005 Grand Cru",
    price: 28000,
    category: "spirits",
    image: "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=800&h=1000&fit=crop",
    description: "Domaine de la Romanée-Conti, arguably the finest Pinot Noir in existence. Provenance-verified with unbroken storage chain.",
    condition: "Perfect storage, professional cellar",
    provenance: "Direct from DRC allocation, stored at 13°C since release",
    investmentNote: "DRC wines from great vintages are considered the gold standard of wine investment.",
  },
  // Cars
  {
    id: "7",
    name: "1967 Shelby GT500 Eleanor",
    price: 185000,
    category: "cars",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=1000&fit=crop",
    description: "Fully restored Eleanor GT500 in pristine condition. Matching numbers, documented history. Frame-off restoration completed in 2023.",
    condition: "Concours-ready",
    provenance: "Single owner since 2010, full Barrett-Jackson documentation",
    investmentNote: "Classic American muscle continues to appreciate, especially documented examples.",
  },
  {
    id: "8",
    name: "Porsche 911 Carrera RS 2.7",
    price: null,
    priceOnRequest: true,
    category: "cars",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=1000&fit=crop",
    description: "1973 Carrera RS 2.7 in Grand Prix White with green script. One of 1,580 produced. Complete with Porsche Certificate of Authenticity.",
    condition: "Exceptional, numbers matching",
    provenance: "Two owners from new, European delivery",
    investmentNote: "The RS 2.7 is widely considered the pinnacle of air-cooled Porsche collecting.",
  },
  // Collectibles
  {
    id: "9",
    name: "Charizard 1st Edition Holo PSA 10",
    price: 45000,
    category: "collectibles",
    image: "https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?w=800&h=1000&fit=crop",
    description: "The holy grail of Pokémon collecting. 1st Edition Base Set Charizard, gem mint PSA 10. One of fewer than 120 in existence at this grade.",
    rarity: "Gem Mint",
    condition: "PSA 10",
    provenance: "Original owner since 1999, graded 2022",
    investmentNote: "PSA 10 Charizards have appreciated over 1,000% in the past five years.",
  },
  {
    id: "10",
    name: "Pikachu Illustrator Promo",
    price: null,
    priceOnRequest: true,
    category: "collectibles",
    image: "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?w=800&h=1000&fit=crop",
    description: "The rarest Pokémon card in existence. Only 39 copies were originally distributed. PSA-authenticated with full provenance documentation.",
    rarity: "Legendary",
    condition: "PSA 9",
    provenance: "Japanese collector, acquired at original CoroCoro event",
    investmentNote: "The most valuable trading card of any kind, with recent sales exceeding $5M.",
  },
  {
    id: "11",
    name: "Rolex Daytona 'Paul Newman' Ref. 6239",
    price: 275000,
    category: "collectibles",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&h=1000&fit=crop",
    description: "Vintage Rolex Cosmograph Daytona with exotic 'Paul Newman' dial. Complete with box, papers, and service history from Rolex Geneva.",
    condition: "Excellent, unpolished",
    provenance: "Single family ownership, Swiss-purchased",
    investmentNote: "Paul Newman Daytonas remain one of the strongest performing vintage watch investments.",
  },
  // Private Sales
  {
    id: "12",
    name: "Signed Banksy — Girl with Balloon",
    price: null,
    priceOnRequest: true,
    category: "private",
    image: "https://images.unsplash.com/photo-1531913764164-f85c3e01b2aa?w=800&h=1000&fit=crop",
    description: "Authenticated signed screenprint. Edition of 150. Complete with Pest Control certificate of authenticity. Pristine condition, professionally framed.",
    artist: "Banksy",
    condition: "Mint, museum-framed",
    provenance: "Acquired directly from Pest Control, private collection since 2015",
    investmentNote: "Banksy signed editions have shown consistent annual appreciation of 20-30%.",
  },
  {
    id: "13",
    name: "Urban Decay in Gold — Diptych",
    price: 11000,
    category: "private",
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800&h=1000&fit=crop",
    description: "Large-scale photography printed on brushed aluminum with gold ink overlay. Limited edition of 10. A striking conversation piece from a private European collection.",
    artist: "Javier Ruiz",
    condition: "Excellent",
    provenance: "Private collection, Madrid",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Rise of Tangible Assets in Modern Portfolios",
    excerpt: "Why discerning investors are increasingly allocating to art, rare spirits, and collectibles as a hedge against market volatility.",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=900&h=600&fit=crop",
    author: "Claire Dubois",
    date: "2026-02-20",
    category: "insight",
  },
  {
    id: "2",
    title: "Marcus Chen: The Quietude of Oil",
    excerpt: "An intimate look at the process and philosophy behind one of the most exciting contemporary artists working today.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900&h=600&fit=crop",
    author: "Anika Patel",
    date: "2026-02-18",
    category: "artist",
  },
  {
    id: "3",
    title: "Vintage Pokémon: The New Blue-Chip Collectible",
    excerpt: "How first-generation Pokémon cards became one of the most compelling alternative asset classes of the decade.",
    image: "https://images.unsplash.com/photo-1613771404721-1f92b2d1f4a4?w=900&h=600&fit=crop",
    author: "Jake Morrison",
    date: "2026-02-15",
    category: "insight",
  },
];

export const categories = [
  { id: "art", label: "Fine Art", description: "Contemporary and modern works" },
  { id: "spirits", label: "Rare Spirits", description: "Whisky, wine & fine vintages" },
  { id: "collectibles", label: "Collectibles", description: "Cards, watches & rarities" },
  { id: "cars", label: "Automotive", description: "Classic & investment vehicles" },
  { id: "private", label: "Private Sales", description: "From curated collections" },
] as const;
