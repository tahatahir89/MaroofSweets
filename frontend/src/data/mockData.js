// Fallback data so the storefront looks and works fully even before the
// backend/database is connected. Every page tries the real API first
// (see src/api/axios.js) and only falls back to this data on failure.

export const categories = [
  { _id: "cakes", name: "Cakes", slug: "cakes", description: "Layered, frosted, made for the moment.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop" },
  { _id: "pastries", name: "Pastries", slug: "pastries", description: "Flaky, buttery, baked fresh daily.", image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=800&auto=format&fit=crop" },
  { _id: "traditional-sweets", name: "Traditional Sweets", slug: "traditional-sweets", description: "Classic mithai, done right.", image: "https://images.unsplash.com/photo-1601303516534-1a2e10093c50?q=80&w=800&auto=format&fit=crop" },
  { _id: "donuts", name: "Donuts", slug: "donuts", description: "Glazed, filled, sprinkled.", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=800&auto=format&fit=crop" },
  { _id: "cupcakes", name: "Cupcakes", slug: "cupcakes", description: "Single-serve celebrations.", image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?q=80&w=800&auto=format&fit=crop" },
  { _id: "cookies", name: "Cookies", slug: "cookies", description: "Crisp edges, soft centers.", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=800&auto=format&fit=crop" },
  { _id: "gift-boxes", name: "Gift Boxes", slug: "gift-boxes", description: "Curated boxes for every occasion.", image: "https://images.unsplash.com/photo-1607478900766-efe13248b125?q=80&w=800&auto=format&fit=crop" },
];

export const deliveryZones = [
  { _id: "z1", name: "Within Local Area", charge: 150, estimatedTime: "30–60 minutes" },
  { _id: "z2", name: "Nearby Areas", charge: 200, estimatedTime: "45–75 minutes" },
  { _id: "z3", name: "Outside Main Area", charge: 300, estimatedTime: "60–120 minutes" },
];
