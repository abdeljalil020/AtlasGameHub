import { pgTable, text, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  category: text("category").notNull(),
  keySpec: text("key_spec").notNull(),
  price: integer("price").notNull(),
  stock: text("stock").notNull(), // Legacy field - keep for compatibility
  stockAlgiers: integer("stock_algiers").notNull().default(0), // Algiers warehouse stock
  stockOran: integer("stock_oran").notNull().default(0), // Oran warehouse stock
  image: text("image"),
  specs: jsonb("specs"),
  compatibilityData: jsonb("compatibility_data"), // Socket, chipset, RAM gen, TDP, etc.
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const templates = pgTable("templates", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  title: text("title").notNull(),
  tier: text("tier", { enum: ["Good", "Better", "Best"] }).notNull(),
  target: text("target").notNull(),
  resolution: text("resolution").notNull(),
  fps: text("fps").notNull(),
  price: integer("price").notNull(),
  readyUnits: integer("ready_units").notNull().default(0),
  cpu: text("cpu").notNull(),
  gpu: text("gpu").notNull(),
  image: text("image").notNull(),
  components: jsonb("components").notNull(), // All components data
  lockedParts: jsonb("locked_parts").notNull().default('[]'), // Array of locked component categories
  benchmarks: jsonb("benchmarks"), // Performance data for various games
  description: text("description"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const cartItems = pgTable("cart_items", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  sessionId: text("session_id").notNull(),
  productId: integer("product_id"),
  templateId: integer("template_id"),
  quantity: integer("quantity").notNull().default(1),
  customBuild: jsonb("custom_build"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const orders = pgTable("orders", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  orderId: text("order_id").notNull().unique(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerEmail: text("customer_email"),
  wilaya: text("wilaya").notNull(),
  address: text("address").notNull(),
  deliveryMethod: text("delivery_method").notNull(),
  deliveryFee: integer("delivery_fee").notNull(),
  subtotal: integer("subtotal").notNull(),
  total: integer("total").notNull(),
  status: text("status").notNull().default("new"),
  trackingNumber: text("tracking_number"),
  assemblyRequested: boolean("assembly_requested").notNull().default(false),
  assemblyFee: integer("assembly_fee").notNull().default(0),
  estimatedDeliveryDate: timestamp("estimated_delivery_date"),
  notes: text("notes"), // Internal notes for admin
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  orderId: integer("order_id").notNull(),
  productId: integer("product_id"),
  templateId: integer("template_id"),
  customBuild: jsonb("custom_build"),
  name: text("name").notNull(),
  quantity: integer("quantity").notNull(),
  price: integer("price").notNull(),
});

// New Tables

export const users = pgTable("users", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  role: text("role", { enum: ["admin", "customer"] }).notNull().default("customer"),
  phone: text("phone"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const compatibilityRules = pgTable("compatibility_rules", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name").notNull(),
  ruleType: text("rule_type").notNull(), // 'socket', 'chipset', 'ram_gen', 'pcie', 'case_size', 'psu_wattage'
  category1: text("category_1").notNull(), // e.g., 'CPU'
  category2: text("category_2"), // e.g., 'Motherboard' (null for numeric rules)
  condition: jsonb("condition").notNull(), // Rule logic in JSON format
  errorMessage: text("error_message").notNull(),
  warningMessage: text("warning_message"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const reservations = pgTable("reservations", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  productId: integer("product_id").notNull(),
  quantity: integer("quantity").notNull(),
  warehouse: text("warehouse").notNull(), // 'Algiers' or 'Oran'
  orderId: integer("order_id"), // Link to order if confirmed
  sessionId: text("session_id"), // Temporary hold for cart
  expiresAt: timestamp("expires_at").notNull(),
  status: text("status", { enum: ["pending", "confirmed", "released"] }).notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const posts = pgTable("posts", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  language: text("language", { enum: ["en", "fr", "ar"] }).notNull().default("fr"),
  category: text("category"),
  tags: jsonb("tags"), // Array of tags
  featuredImage: text("featured_image"),
  authorId: integer("author_id"),
  isPublished: boolean("is_published").notNull().default(false),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const settings = pgTable("settings", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  key: text("key").notNull().unique(),
  value: jsonb("value").notNull(),
  description: text("description"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Insert Schemas and Types

export const insertProductSchema = createInsertSchema(products);
export const insertTemplateSchema = createInsertSchema(templates);
export const insertCartItemSchema = createInsertSchema(cartItems);
export const insertOrderSchema = createInsertSchema(orders);
export const insertOrderItemSchema = createInsertSchema(orderItems);
export const insertUserSchema = createInsertSchema(users);
export const insertCompatibilityRuleSchema = createInsertSchema(compatibilityRules);
export const insertReservationSchema = createInsertSchema(reservations);
export const insertPostSchema = createInsertSchema(posts);
export const insertSettingSchema = createInsertSchema(settings);

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

export type InsertTemplate = z.infer<typeof insertTemplateSchema>;
export type Template = typeof templates.$inferSelect;

export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
export type CartItem = typeof cartItems.$inferSelect;

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

export type InsertOrderItem = z.infer<typeof insertOrderItemSchema>;
export type OrderItem = typeof orderItems.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertCompatibilityRule = z.infer<typeof insertCompatibilityRuleSchema>;
export type CompatibilityRule = typeof compatibilityRules.$inferSelect;

export type InsertReservation = z.infer<typeof insertReservationSchema>;
export type Reservation = typeof reservations.$inferSelect;

export type InsertPost = z.infer<typeof insertPostSchema>;
export type Post = typeof posts.$inferSelect;

export type InsertSetting = z.infer<typeof insertSettingSchema>;
export type Setting = typeof settings.$inferSelect;
