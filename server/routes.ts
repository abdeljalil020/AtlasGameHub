import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertProductSchema,
  insertTemplateSchema,
  insertCartItemSchema,
  insertOrderSchema,
  insertOrderItemSchema,
} from "@shared/schema";
import { checkCompatibility } from "./compatibility/checker";
import type { PCBuild } from "./compatibility/types";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const product = await storage.getProduct(id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.get("/api/templates", async (req, res) => {
    try {
      const templates = await storage.getTemplates();
      res.json(templates);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch templates" });
    }
  });

  app.get("/api/templates/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const template = await storage.getTemplate(id);
      if (!template) {
        return res.status(404).json({ error: "Template not found" });
      }
      res.json(template);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch template" });
    }
  });

  app.get("/api/cart", async (req, res) => {
    try {
      const sessionId = req.sessionID;
      const items = await storage.getCartItems(sessionId);
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cart" });
    }
  });

  app.post("/api/cart", async (req, res) => {
    try {
      const sessionId = req.sessionID;
      
      if (req.body.productId && req.body.templateId) {
        return res.status(400).json({ error: "Cannot add both product and template" });
      }
      
      if (!req.body.productId && !req.body.templateId && !req.body.customBuild) {
        return res.status(400).json({ error: "Must specify productId, templateId, or customBuild" });
      }
      
      const data = insertCartItemSchema.parse({ ...req.body, sessionId });
      const item = await storage.addToCart(data);
      res.json(item);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid cart item data" });
    }
  });

  app.patch("/api/cart/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { quantity } = req.body;
      
      if (!quantity || quantity < 1) {
        return res.status(400).json({ error: "Invalid quantity" });
      }
      
      const item = await storage.updateCartItem(id, quantity);
      if (!item) {
        return res.status(404).json({ error: "Cart item not found" });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.removeFromCart(id);
      if (!success) {
        return res.status(404).json({ error: "Cart item not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to remove cart item" });
    }
  });

  app.delete("/api/cart", async (req, res) => {
    try {
      const sessionId = req.sessionID;
      await storage.clearCart(sessionId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to clear cart" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const data = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(data);
      
      if (req.body.items && Array.isArray(req.body.items)) {
        for (const item of req.body.items) {
          const validatedItem = insertOrderItemSchema.parse({
            orderId: order.id,
            ...item,
          });
          await storage.createOrderItem(validatedItem);
        }
      }
      
      const sessionId = req.sessionID;
      await storage.clearCart(sessionId);
      
      res.json(order);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid order data" });
    }
  });

  app.get("/api/orders/:orderId", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.orderId);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      
      const items = await storage.getOrderItems(order.id);
      res.json({ ...order, items });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  app.get("/api/admin/orders", async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  app.patch("/api/orders/:id/status", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }

      const order = await storage.updateOrderStatus(id, status);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to update order status" });
    }
  });

  // Compatibility Engine Endpoints

  app.post("/api/validate-build", async (req, res) => {
    try {
      const build: PCBuild = req.body;

      if (!build || typeof build !== 'object') {
        return res.status(400).json({ error: "Invalid build data" });
      }

      const result = checkCompatibility(build);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Failed to validate build" });
    }
  });

  app.post("/api/calculate-power", async (req, res) => {
    try {
      const build: PCBuild = req.body;

      if (!build || typeof build !== 'object') {
        return res.status(400).json({ error: "Invalid build data" });
      }

      const result = checkCompatibility(build);
      res.json({
        estimatedWattage: result.powerAnalysis.estimatedWattage,
        recommendedPSU: result.powerAnalysis.recommendedPSU,
        psuSufficient: result.powerAnalysis.psuSufficient,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Failed to calculate power" });
    }
  });

  app.get("/api/compatible-parts/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const currentBuild: PCBuild = req.query.build ? JSON.parse(req.query.build as string) : {};

      // Get all products in the requested category
      const allProducts = await storage.getProducts();
      const categoryProducts = allProducts.filter(p => p.category.toLowerCase() === category.toLowerCase());

      // Filter compatible products based on current build
      const compatibleProducts = categoryProducts.filter(product => {
        const testBuild = {
          ...currentBuild,
          [category.toLowerCase()]: {
            id: product.id,
            name: product.name,
            category: product.category,
            compatibilityData: product.compatibilityData as any,
            price: product.price,
          }
        };

        const result = checkCompatibility(testBuild);
        return result.isCompatible || result.issues.every(issue => issue.severity === 'warning');
      });

      res.json(compatibleProducts);
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Failed to fetch compatible parts" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
