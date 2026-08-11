// Run with: npm run seed
// Creates an initial admin user and a starter set of categories/products.
import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import DeliveryZone from "../models/DeliveryZone.js";

dotenv.config();
await connectDB();

const run = async () => {
  const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (!adminExists) {
    await User.create({
      name: "Maroof Sweets Admin",
      email: process.env.ADMIN_EMAIL,
      phone: "0000000000",
      password: process.env.ADMIN_PASSWORD,
      role: "admin",
    });
    console.log("Admin user created:", process.env.ADMIN_EMAIL);
  }

  const categories = [
    { name: "Cakes", slug: "cakes" },
    { name: "Pastries", slug: "pastries" },
    { name: "Traditional Sweets", slug: "traditional-sweets" },
    { name: "Donuts", slug: "donuts" },
    { name: "Cupcakes", slug: "cupcakes" },
    { name: "Cookies", slug: "cookies" },
    { name: "Gift Boxes", slug: "gift-boxes" },
  ];

  for (const cat of categories) {
    await Category.updateOne({ slug: cat.slug }, { $setOnInsert: cat }, { upsert: true });
  }
  console.log("Categories seeded");

  const cakeCategory = await Category.findOne({ slug: "cakes" });
  const sweetCategory = await Category.findOne({ slug: "traditional-sweets" });

  const sampleProducts = [
    {
      name: "Chocolate Fudge Cake",
      slug: "chocolate-fudge-cake",
      category: cakeCategory._id,
      shortDescription: "Rich layers of fudge cake with silky chocolate ganache.",
      basePrice: 1499,
      variants: [
        { label: "1 Pound", price: 1499, stock: 20 },
        { label: "2 Pound", price: 2799, stock: 15 },
        { label: "3 Pound", price: 3999, stock: 10 },
        { label: "5 Pound", price: 6299, stock: 5 },
      ],
      images: [],
      isFeatured: true,
      stock: 50,
    },
    {
      name: "Gulab Jamun",
      slug: "gulab-jamun",
      category: sweetCategory._id,
      shortDescription: "Soft milk-solid dumplings soaked in rose-cardamom syrup.",
      basePrice: 899,
      variants: [
        { label: "500g", price: 899, stock: 30 },
        { label: "1kg", price: 1699, stock: 20 },
      ],
      images: [],
      isFeatured: true,
      stock: 50,
    },
  ];

  for (const p of sampleProducts) {
    await Product.updateOne({ slug: p.slug }, { $setOnInsert: p }, { upsert: true });
  }
  console.log("Sample products seeded");

  const zones = [
    { name: "Within Local Area", areas: ["Local"], charge: 150, estimatedTime: "30-60 minutes" },
    { name: "Nearby Areas", areas: ["Nearby"], charge: 200, estimatedTime: "45-75 minutes" },
    { name: "Outside Main Area", areas: ["Outside"], charge: 300, estimatedTime: "60-120 minutes" },
  ];
  for (const z of zones) {
    await DeliveryZone.updateOne({ name: z.name }, { $setOnInsert: z }, { upsert: true });
  }
  console.log("Delivery zones seeded");

  console.log("Seeding complete.");
  process.exit();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
