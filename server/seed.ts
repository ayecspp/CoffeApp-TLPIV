import { db } from "./db";
import { users, products } from "@shared/schema";
import bcrypt from "bcrypt";

async function seed() {
  console.log("Seeding database...");

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 10);
  await db.insert(users).values({
    username: "admin",
    password: hashedPassword,
    role: "admin",
  }).onConflictDoNothing();

  console.log("✓ Admin user created (username: admin, password: admin123)");

  // Create sample products
  const productData = [
    {
      name: "Cappuccino",
      description: "Espresso con espuma de leche cremosa y arte latte",
      price: "4.50",
      category: "coffee",
      imageUrl: null,
    },
    {
      name: "Espresso",
      description: "Café expreso intenso de origen único",
      price: "3.00",
      category: "coffee",
      imageUrl: null,
    },
    {
      name: "Latte Helado",
      description: "Café con leche servido sobre hielo",
      price: "5.00",
      category: "coffee",
      imageUrl: null,
    },
    {
      name: "Americano",
      description: "Espresso diluido con agua caliente",
      price: "3.50",
      category: "coffee",
      imageUrl: null,
    },
    {
      name: "Croissant",
      description: "Croissant de mantequilla recién horneado",
      price: "3.00",
      category: "pastries",
      imageUrl: null,
    },
    {
      name: "Muffin de Chocolate",
      description: "Muffin húmedo con chispas de chocolate",
      price: "3.50",
      category: "pastries",
      imageUrl: null,
    },
    {
      name: "Tarta de Manzana",
      description: "Tarta casera de manzana con canela",
      price: "4.00",
      category: "pastries",
      imageUrl: null,
    },
    {
      name: "Sándwich Gourmet",
      description: "Pan artesanal con vegetales frescos y queso",
      price: "7.50",
      category: "sandwiches",
      imageUrl: null,
    },
    {
      name: "Club Sandwich",
      description: "Triple sandwich con pollo, tocino y aguacate",
      price: "8.50",
      category: "sandwiches",
      imageUrl: null,
    },
  ];

  await db.insert(products).values(productData).onConflictDoNothing();
  console.log("✓ Sample products created");

  console.log("Database seeded successfully!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error seeding database:", error);
  process.exit(1);
});
