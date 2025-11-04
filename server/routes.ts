import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcrypt";
import { authenticateToken, requireAdmin, generateToken, type AuthRequest } from "./middleware/auth";
import { upload } from "./middleware/upload";
import {
  registerSchema,
  loginSchema,
  insertProductSchema,
  insertOrderSchema,
  insertOrderItemSchema,
} from "@shared/schema";
import cookieParser from "cookie-parser";

export async function registerRoutes(app: Express): Promise<Server> {
  app.use(cookieParser());

  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = registerSchema.parse(req.body);
      
      const existingUser = await storage.getUserByUsername(data.username);
      if (existingUser) {
        return res.status(400).json({ error: "El usuario ya existe" });
      }

      const hashedPassword = await bcrypt.hash(data.password, 10);
      const user = await storage.createUser({
        username: data.username,
        password: hashedPassword,
        role: "customer",
      });

      const token = generateToken(user.id, user.role);
      res.cookie("token", token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.json({
        id: user.id,
        username: user.username,
        role: user.role,
        token,
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const data = loginSchema.parse(req.body);
      
      const user = await storage.getUserByUsername(data.username);
      if (!user) {
        return res.status(401).json({ error: "Credenciales inválidas" });
      }

      const validPassword = await bcrypt.compare(data.password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Credenciales inválidas" });
      }

      const token = generateToken(user.id, user.role);
      res.cookie("token", token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.json({
        id: user.id,
        username: user.username,
        role: user.role,
        token,
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Sesión cerrada" });
  });

  app.get("/api/auth/me", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.userId!);
      if (!user) {
        return res.status(404).json({ error: "Usuario no encontrado" });
      }
      res.json({
        id: user.id,
        username: user.username,
        role: user.role,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Product routes
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Producto no encontrado" });
      }
      res.json(product);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post(
    "/api/products",
    authenticateToken,
    requireAdmin,
    upload.single("image"),
    async (req: AuthRequest, res) => {
      try {
        const productData = {
          name: req.body.name,
          description: req.body.description,
          price: req.body.price,
          category: req.body.category,
          imageUrl: req.file ? `/uploads/${req.file.filename}` : null,
        };

        const validatedData = insertProductSchema.parse(productData);
        const product = await storage.createProduct(validatedData);
        res.status(201).json(product);
      } catch (error: any) {
        res.status(400).json({ error: error.message });
      }
    }
  );

  app.put(
    "/api/products/:id",
    authenticateToken,
    requireAdmin,
    upload.single("image"),
    async (req: AuthRequest, res) => {
      try {
        const updateData: any = {
          name: req.body.name,
          description: req.body.description,
          price: req.body.price,
          category: req.body.category,
        };

        if (req.file) {
          updateData.imageUrl = `/uploads/${req.file.filename}`;
        }

        const product = await storage.updateProduct(req.params.id, updateData);
        if (!product) {
          return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json(product);
      } catch (error: any) {
        res.status(400).json({ error: error.message });
      }
    }
  );

  app.delete(
    "/api/products/:id",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const deleted = await storage.deleteProduct(req.params.id);
        if (!deleted) {
          return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json({ message: "Producto eliminado" });
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  // Order routes
  app.post("/api/orders", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const { items, total } = req.body;

      if (!items || items.length === 0) {
        return res.status(400).json({ error: "La orden debe tener al menos un item" });
      }

      const orderData = insertOrderSchema.parse({
        userId: req.userId,
        total: total.toString(),
        status: "pending",
      });

      const order = await storage.createOrder(orderData);

      for (const item of items) {
        await storage.createOrderItem({
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          price: item.price.toString(),
        });
      }

      res.status(201).json(order);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/orders", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const orders = await storage.getOrdersByUser(req.userId!);
      
      const ordersWithItems = await Promise.all(
        orders.map(async (order) => {
          const items = await storage.getOrderItems(order.id);
          return { ...order, items };
        })
      );

      res.json(ordersWithItems);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get(
    "/api/orders/all",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const orders = await storage.getAllOrders();
        
        const ordersWithItems = await Promise.all(
          orders.map(async (order) => {
            const items = await storage.getOrderItems(order.id);
            return { ...order, items };
          })
        );

        res.json(ordersWithItems);
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  app.patch(
    "/api/orders/:id/status",
    authenticateToken,
    requireAdmin,
    async (req: AuthRequest, res) => {
      try {
        const { status } = req.body;
        const order = await storage.updateOrderStatus(req.params.id, status);
        if (!order) {
          return res.status(404).json({ error: "Orden no encontrada" });
        }
        res.json(order);
      } catch (error: any) {
        res.status(400).json({ error: error.message });
      }
    }
  );

  const httpServer = createServer(app);

  return httpServer;
}
