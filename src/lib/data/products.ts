export interface Product3DConfig {
  shape: "powder" | "grains" | "chunks" | "jar";
  color: string;
  secondaryColor?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  config3D: Product3DConfig;
}

export interface Category {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlight: string;
  products: Product[];
}

export const categories: Category[] = [
  {
    id: "pulses",
    title: "Pulses",
    tagline: "The Protein Powerhouse",
    description: "Premium-grade lentils and dals sourced from Uttar Pradesh's finest growing regions, cleaned and graded to international export standards.",
    highlight: "Sorted, cleaned & export-packed",
    products: [
      { id: "green-moong", name: "Green Moong Dal", description: "High-protein green gram, perfectly sorted for uniform size and uncompromised quality.", config3D: { shape: "grains", color: "#65a30d", secondaryColor: "#4d7c0f" } },
      { id: "yellow-moong", name: "Yellow Moong Dal", description: "Hulled and split green gram, quick-cooking and easily digestible.", config3D: { shape: "grains", color: "#facc15", secondaryColor: "#eab308" } },
      { id: "masoor-dal", name: "Masoor Dal", description: "Premium red lentils, known for their rich earthy flavor and rapid cooking time.", config3D: { shape: "grains", color: "#f97316", secondaryColor: "#ea580c" } },
      { id: "chana-dal", name: "Chana Dal", description: "Split baby chickpeas, delivering a sweet, nutty flavor and excellent texture.", config3D: { shape: "grains", color: "#fde047", secondaryColor: "#facc15" } },
      { id: "urad-dal", name: "Urad Dal", description: "Black gram, available whole or split, essential for authentic South Indian cuisine.", config3D: { shape: "grains", color: "#f3f4f6", secondaryColor: "#d1d5db" } },
      { id: "toor-dal", name: "Toor Dal", description: "Pigeon peas, the staple of Indian households, rich in flavor and nutrition.", config3D: { shape: "grains", color: "#fcd34d", secondaryColor: "#fbbf24" } },
    ]
  },
  {
    id: "spices",
    title: "Spices",
    tagline: "Aromatic Excellence",
    description: "Freshly ground and whole spices processed in our own facility with grinding capacity of 1 tonne per day. Rich aroma, vibrant colour, guaranteed purity.",
    highlight: "In-house grinding · 1T/day capacity",
    products: [
      { id: "red-chilli", name: "Red Chilli", description: "Vibrant red chilli powder with the perfect balance of heat and color.", config3D: { shape: "powder", color: "#ef4444", secondaryColor: "#b91c1c" } },
      { id: "turmeric", name: "Turmeric", description: "High-curcumin turmeric powder, boasting a brilliant golden hue and earthy aroma.", config3D: { shape: "powder", color: "#eab308", secondaryColor: "#ca8a04" } },
      { id: "coriander", name: "Coriander", description: "Freshly ground coriander seeds with a citrusy, floral flavor profile.", config3D: { shape: "powder", color: "#a3e635", secondaryColor: "#65a30d" } },
      { id: "cumin-seeds", name: "Cumin Seeds", description: "Premium whole cumin seeds, prized for their strong, warm, and aromatic nature.", config3D: { shape: "grains", color: "#92400e", secondaryColor: "#78350f" } },
      { id: "mustard-seeds", name: "Mustard Seeds", description: "Pungent and flavorful mustard seeds, essential for tempering.", config3D: { shape: "grains", color: "#1c1917", secondaryColor: "#292524" } },
      { id: "blended-masalas", name: "Blended Masalas", description: "Proprietary spice blends crafted for authentic regional flavors.", config3D: { shape: "powder", color: "#b45309", secondaryColor: "#92400e" } },
    ]
  },
  {
    id: "cattle-feed",
    title: "Cattle Feed",
    tagline: "Nutrition for Livestock",
    description: "Nutritionally balanced cattle feed products formulated for optimal milk yields and animal health — sourced from trusted milling partners.",
    highlight: "Balanced nutrition · Bulk supply",
    products: [
      { id: "soybean-doc", name: "Soybean DOC / Meal", description: "High-protein soybean de-oiled cake, an excellent supplement for livestock.", config3D: { shape: "chunks", color: "#d97706", secondaryColor: "#b45309" } },
      { id: "wheat-bran", name: "Wheat Bran", description: "Digestible fiber-rich wheat bran for healthy cattle diets.", config3D: { shape: "powder", color: "#a8a29e", secondaryColor: "#78716c" } },
      { id: "rice-bran", name: "Rice Bran", description: "Energy-dense rice bran, perfect for maintaining livestock vitality.", config3D: { shape: "powder", color: "#d6d3d1", secondaryColor: "#a8a29e" } },
      { id: "churi-dal-chunni", name: "Churi / Dal Chunni", description: "Nutritious pulse by-products packed with essential proteins.", config3D: { shape: "chunks", color: "#fcd34d", secondaryColor: "#d97706" } },
      { id: "bypass-protein", name: "Bypass Protein Feed", description: "Specialized protein feed that bypasses rumen degradation for maximum absorption.", config3D: { shape: "chunks", color: "#78350f", secondaryColor: "#451a03" } },
    ]
  },
  {
    id: "pickles",
    title: "Pickles",
    tagline: "Traditional Artisan Craft",
    description: "Authentic Indian pickles handcrafted using time-honoured recipes with fresh local produce. Available for private label and custom formulations.",
    highlight: "Private label available",
    products: [
      { id: "mango", name: "Mango Pickle", description: "Classic tangy and spicy raw mango pickle made with traditional spices.", config3D: { shape: "jar", color: "#166534", secondaryColor: "#facc15" } },
      { id: "lime", name: "Lime Pickle", description: "Zesty and flavorful lime pickle, aged to perfection.", config3D: { shape: "jar", color: "#ca8a04", secondaryColor: "#854d0e" } },
      { id: "mixed-veg", name: "Mixed Vegetable", description: "A crunchy medley of seasonal vegetables in aromatic spices.", config3D: { shape: "jar", color: "#dc2626", secondaryColor: "#ea580c" } },
      { id: "green-chilli", name: "Green Chilli", description: "Fiery green chilli pickle for those who love an extra kick.", config3D: { shape: "jar", color: "#15803d", secondaryColor: "#166534" } },
      { id: "garlic", name: "Garlic Pickle", description: "Pungent and robust garlic cloves pickled in traditional spices.", config3D: { shape: "jar", color: "#fef3c7", secondaryColor: "#d97706" } },
      { id: "private-label", name: "Custom / Private Label", description: "Custom pickle formulations manufactured and packaged under your own brand.", config3D: { shape: "jar", color: "#64748b", secondaryColor: "#334155" } },
    ]
  }
];
