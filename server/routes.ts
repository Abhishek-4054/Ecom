import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // === Product Routes ===
  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  });

  // === Order Routes ===
  app.post(api.orders.create.path, async (req, res) => {
    try {
      const input = api.orders.create.input.parse(req.body);
      const order = await storage.createOrder(input);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // === Seeding ===
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const products = await storage.getProducts();
  if (products.length === 0) {
    console.log("Seeding database with products...");
    const seedProducts = [
      {
        name: "Wireless Noise-Canceling Headphones",
        description: "Experience silence and superior sound quality with these premium headphones. Features 30-hour battery life and comfort cushions.",
        price: "299.99",
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
        category: "Electronics",
        stock: 50,
      },
      {
        name: "Mechanical Keyboard",
        description: "Tactile and responsive mechanical switches for the ultimate typing experience. RGB backlighting included.",
        price: "149.99",
        imageUrl: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80",
        category: "Electronics",
        stock: 30,
      },
      {
        name: "Modern Coffee Table",
        description: "Minimalist design oak coffee table that fits perfectly in any modern living room. Durable and stylish.",
        price: "199.00",
        imageUrl: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80",
        category: "Home",
        stock: 15,
      },
      {
        name: "Smart Watch Series 5",
        description: "Track your fitness, heart rate, and notifications on the go. Water-resistant and stylish design.",
        price: "399.99",
        imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
        category: "Electronics",
        stock: 100,
      },
      {
        name: "Classic Denim Jacket",
        description: "Timeless denim jacket with a vintage wash. Perfect for layering in any season.",
        price: "79.50",
        imageUrl: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800&q=80",
        category: "Clothing",
        stock: 60,
      },
      {
        name: "Leather Messenger Bag",
        description: "Handcrafted leather bag with ample storage for your laptop and documents. Durable and elegant.",
        price: "185.00",
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
        category: "Accessories",
        stock: 25,
      },
      {
        name: "Ceramic Plant Pot",
        description: "Beautifully glazed ceramic pot for your indoor plants. Adds a touch of nature to your home.",
        price: "24.99",
        imageUrl: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80",
        category: "Home",
        stock: 200,
      }
    ];

    for (const p of seedProducts) {
      await storage.createProduct(p);
    }
    console.log("Database seeded successfully.");
  }
}
