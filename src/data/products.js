const products = [
  {
    id: 1,
    name: "Glyphosate Herbicide (1L)",
    price: 3500,
    category: "Agrochemical",
    description: "Highly effective weed killer suitable for all farm types.",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400",
  },
  {
    id: 2,
    name: "NPK Fertilizer (50kg)",
    price: 18000,
    category: "Agrochemical",
    description:
      "Balanced nitrogen, phosphorus and potassium for healthy crops.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
  },
  {
    id: 3,
    name: "Harvest Sack (100 units)",
    price: 7500,
    category: "Harvest Sacks",
    description:
      "Durable woven polypropylene sacks, ideal for grain and produce.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400",
  },
  {
    id: 4,
    name: "Knapsack Sprayer (16L)",
    price: 12000,
    category: "Equipment",
    description:
      "Manual sprayer with adjustable nozzle for pesticide application.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400",
  },
  {
    id: 5,
    name: "Lambda Cyhalothrin (500ml)",
    price: 4200,
    category: "Agrochemical",
    description: "Broad spectrum insecticide for controlling pests on crops.",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400",
  },
  {
    id: 6,
    name: "Wheelbarrow (Steel)",
    price: 22000,
    category: "Equipment",
    description: "Heavy duty steel wheelbarrow for transporting farm produce.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
  },
  {
    id: 7,
    name: "Emamectin Benzoate (100g)",
    price: 2800,
    category: "Agrochemical",
    description:
      "Effective insecticide for controlling caterpillars and borers on crops.",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400",
  },
  {
    id: 8,
    name: "Urea Fertilizer (50kg)",
    price: 21000,
    category: "Agrochemical",
    description:
      "High nitrogen fertilizer for boosting leafy and vegetative growth.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
  },
  {
    id: 9,
    name: "Harvest Sack (50 units)",
    price: 4000,
    category: "Harvest Sacks",
    description:
      "Lightweight woven sacks perfect for smaller harvests and storage.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400",
  },
  {
    id: 10,
    name: "Motorized Sprayer (20L)",
    price: 45000,
    category: "Equipment",
    description:
      "Petrol-powered sprayer for large farm pesticide and herbicide application.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400",
  },
  {
    id: 11,
    name: "Atrazine Herbicide (1kg)",
    price: 3200,
    category: "Agrochemical",
    description:
      "Pre and post-emergent herbicide ideal for maize and sorghum farms.",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400",
  },
  {
    id: 12,
    name: "Jute Harvest Sack (100 units)",
    price: 9500,
    category: "Harvest Sacks",
    description:
      "Eco-friendly natural jute sacks suitable for grains and root crops.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400",
  },
  {
    id: 13,
    name: "Garden Hoe (Heavy Duty)",
    price: 5500,
    category: "Equipment",
    description:
      "Durable forged steel hoe for tilling, weeding and soil preparation.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400",
  },
  {
    id: 14,
    name: "Cypermethrin (1L)",
    price: 3800,
    category: "Agrochemical",
    description:
      "Fast-acting pyrethroid insecticide for a wide range of farm pests.",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400",
  },
  {
    id: 15,
    name: "Calcium Ammonium Nitrate (50kg)",
    price: 19500,
    category: "Agrochemical",
    description:
      "Dual nutrient fertilizer providing both calcium and nitrogen to crops.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
  },
  {
    id: 16,
    name: "Irrigation Hose (50m)",
    price: 8500,
    category: "Equipment",
    description:
      "Flexible PVC hose for drip and surface irrigation on all farm sizes.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400",
  },
  {
    id: 17,
    name: "Maize Storage Sack (200 units)",
    price: 14000,
    category: "Harvest Sacks",
    description:
      "Extra large heavy duty sacks designed for bulk maize storage.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400",
  },
  {
    id: 18,
    name: "Mancozeb Fungicide (1kg)",
    price: 2500,
    category: "Agrochemical",
    description:
      "Broad spectrum fungicide for controlling blight, rust and mildew.",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400",
  },
  {
    id: 19,
    name: "Shovel (Long Handle)",
    price: 6500,
    category: "Equipment",
    description:
      "Heavy duty long handle shovel for digging, planting and moving soil.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400",
  },
  {
    id: 20,
    name: "Potassium Chloride (25kg)",
    price: 11000,
    category: "Agrochemical",
    description:
      "High potassium fertilizer for improving fruit quality and crop yield.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
  },
  {
    id: 21,
    name: "Rice Storage Sack (100 units)",
    price: 8000,
    category: "Harvest Sacks",
    description:
      "Moisture resistant sacks specially designed for rice storage and transport.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400",
  },
];

export default products;
