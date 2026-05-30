const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

// Routes
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Serve static assets from the frontend build in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "../frontend", "dist", "index.html"));
  });
} else {
  // Test Route
  app.get("/", (req, res) => {
    res.send("API Running...");
  });
}

// MongoDB Connection & Seeding
const Product = require("./models/Product");
const seedProducts = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      console.log("Database has no products. Seeding initial catalog...");
      const initialProducts = [
        {
          name: "AlphaSound Pro ANC Wireless Headset",
          description: "Immersive sound quality featuring cutting-edge hybrid Active Noise Cancellation (ANC), ambient transparent listening, dynamic 40mm drivers, and an outstanding battery life of up to 45 hours. Styled with comfort-crafted ultra-plush memory foam and modern aesthetic accents.",
          price: 199.99,
          image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop",
          category: "electronics",
          rating: 4.8,
          reviewsCount: 142,
          isFeatured: true,
          stock: 25
        },
        {
          name: "Minima Chrono Classic Watch",
          description: "A masterpiece of contemporary horological design. This watch features single-piece hand-polished steel casting, scratch-proof sapphire crystal glass, a fine-grain Italian leather strap, and Japanese precision quartz chronograph movement with silent tracking.",
          price: 149.50,
          image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop",
          category: "apparel",
          rating: 4.6,
          reviewsCount: 89,
          isFeatured: true,
          stock: 12
        },
        {
          name: "HyperStrike Carbon Running Shoes",
          description: "Engineered for exceptional speeds and maximum comfort. Built with a breathable woven mesh upper, dynamic energy-returning responsive foam midsoles, and an optimized carbon fiber flight plate. Suitable for both intense athletic running and premium comfort-centric daily wear.",
          price: 120.00,
          image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
          category: "fitness",
          rating: 4.9,
          reviewsCount: 215,
          isFeatured: true,
          stock: 30
        },
        {
          name: "TactileScribe RGB Mechanical Keyboard",
          description: "A customizable tactile desk asset for creators and developers. Outfitted with hot-swappable tactile mechanical switches, premium durable double-shot PBT keycaps, an anodized aerospace-grade aluminum top plate, and immersive per-key dynamic backlighting.",
          price: 89.99,
          image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=600&auto=format&fit=crop",
          category: "electronics",
          rating: 4.7,
          reviewsCount: 112,
          isFeatured: false,
          stock: 18
        },
        {
          name: "AcousticWave Studio Vocal Microphone",
          description: "Premium cardiod condenser microphone designed specifically for high-definition streaming, professional podcasts, and studio vocal duties. Featuring zero-latency head-monitoring, intuitive gain dial controls, and a solid integrated desktop metal stand.",
          price: 159.00,
          image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=600&auto=format&fit=crop",
          category: "electronics",
          rating: 4.5,
          reviewsCount: 57,
          isFeatured: false,
          stock: 8
        },
        {
          name: "SpectraView 15\" Slate Gray Laptop",
          description: "The ultimate portable powerhouse. Powered by an 8-core high-efficiency processor, 16GB dual-channel memory, 512GB ultra-fast storage, and an amazing high-contrast 2.5K fluid display. Packed thin in a minimalist sleek space gray aluminum unibody.",
          price: 999.00,
          image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=600&auto=format&fit=crop",
          category: "electronics",
          rating: 4.9,
          reviewsCount: 74,
          isFeatured: true,
          stock: 5
        },
        {
          name: "Voyager Leather-Trim Canvas Backpack",
          description: "A rugged yet refined travel and study essential. Crafted from water-repellent heavyweight biological canvas with genuine crazy-horse leather straps. Includes a dedicated padded 16\" laptop sleeve, multi-point organization pockets, and brass hardware.",
          price: 75.00,
          image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
          category: "apparel",
          rating: 4.4,
          reviewsCount: 65,
          isFeatured: false,
          stock: 22
        },
        {
          name: "OmniBalance Ergonomic Office Chair",
          description: "Elevate your workspace health and layout. Built with advanced self-adjusting lumbar support, responsive 3D armrests, full-depth breathable elastic double-mesh back, and premium class-4 hydraulic gas cylinder for absolute reliability.",
          price: 249.99,
          image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=600&auto=format&fit=crop",
          category: "home-office",
          rating: 4.6,
          reviewsCount: 43,
          isFeatured: true,
          stock: 10
        },
        {
          name: "SmartFlow Vacuum Insulated Thermos",
          description: "Integrated intelligent temperature readout screen on the cap cap. Keeps your drinks piping hot for 12 hours or ice-cold for up to 24 hours. Produced with premium 316 surgical-grade stainless steel inside and a tactile anti-slip exterior finish.",
          price: 34.50,
          image: "/smartflow_thermos.png",
          category: "fitness",
          rating: 4.5,
          reviewsCount: 120,
          isFeatured: false,
          stock: 45
        }
      ];
      await Product.insertMany(initialProducts);
      console.log("Database seeded successfully with 9 products.");
    }
  } catch (err) {
    console.error("Failed to seed initial products:", err);
  }
};

const connectDatabase = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (mongoUri) {
    try {
      console.log("Attempting to connect to MongoDB Atlas...");
      await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 5000
      });
      console.log("MongoDB Connected to Atlas");
      await seedProducts();
      return;
    } catch (err) {
      console.warn("MongoDB Atlas connection failed:", err.message);
      console.warn("Falling back to local in-memory MongoDB database...");
    }
  } else {
    console.warn("No MONGO_URI found in environment variables. Using in-memory fallback...");
  }

  try {
    const { MongoMemoryServer } = require("mongodb-memory-server");
    const mongoServer = await MongoMemoryServer.create();
    const fallbackUri = mongoServer.getUri();

    await mongoose.connect(fallbackUri);
    console.log("MongoDB Connected to In-Memory Database at:", fallbackUri);
    await seedProducts();
  } catch (fallbackErr) {
    console.error("Failed to start in-memory MongoDB database:", fallbackErr);
    process.exit(1);
  }
};

connectDatabase();

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});