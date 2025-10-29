# 🗄️ Database Structure - Atlas Game Hub

## Overview
Atlas Game Hub uses **PostgreSQL** with **Drizzle ORM** for type-safe database operations.

---

## 📊 Database Tables

### 1. **products** - PC Components Catalog
Stores all individual PC parts (CPUs, GPUs, RAM, etc.)

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | integer | PRIMARY KEY, AUTO INCREMENT | Unique product ID |
| `name` | text | NOT NULL | Product name |
| `brand` | text | NOT NULL | Manufacturer (AMD, Intel, NVIDIA, etc.) |
| `category` | text | NOT NULL | Component type (CPU, GPU, RAM, etc.) |
| `key_spec` | text | NOT NULL | Main specification |
| `price` | integer | NOT NULL | Price in DZD (Algerian Dinar) |
| `stock` | text | NOT NULL | Legacy stock field |
| `stock_algiers` | integer | NOT NULL, DEFAULT 0 | Stock in Algiers warehouse |
| `stock_oran` | integer | NOT NULL, DEFAULT 0 | Stock in Oran warehouse |
| `image` | text | NULL | Product image URL |
| `specs` | jsonb | NULL | Detailed specifications |
| `compatibility_data` | jsonb | NULL | Socket, TDP, dimensions, etc. |
| `created_at` | timestamp | NOT NULL, DEFAULT NOW | Creation timestamp |
| `updated_at` | timestamp | NOT NULL, DEFAULT NOW | Last update timestamp |

**Sample compatibilityData:**
```json
{
  "socket": "AM5",
  "tdp": 120,
  "type": "DDR5",
  "speed": 6000,
  "length": 305,
  "wattage": 750
}
```

---

### 2. **templates** - Pre-configured PC Builds
Curated gaming PC templates (Good/Better/Best tiers)

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | integer | PRIMARY KEY, AUTO INCREMENT | Unique template ID |
| `title` | text | NOT NULL | Template name |
| `tier` | text | NOT NULL, ENUM | "Good", "Better", or "Best" |
| `target` | text | NOT NULL | Target use (Esports, AAA Games, Creator) |
| `resolution` | text | NOT NULL | Target resolution (1080p, 1440p, 4K) |
| `fps` | text | NOT NULL | Expected FPS |
| `price` | integer | NOT NULL | Total price in DZD |
| `ready_units` | integer | NOT NULL, DEFAULT 0 | Pre-assembled units in stock |
| `cpu` | text | NOT NULL | CPU name |
| `gpu` | text | NOT NULL | GPU name |
| `image` | text | NOT NULL | Template image URL |
| `components` | jsonb | NOT NULL | All component details |
| `locked_parts` | jsonb | NOT NULL, DEFAULT [] | Array of locked component categories |
| `benchmarks` | jsonb | NULL | Performance data for games |
| `description` | text | NULL | Template description |
| `created_at` | timestamp | NOT NULL, DEFAULT NOW | Creation timestamp |
| `updated_at` | timestamp | NOT NULL, DEFAULT NOW | Last update timestamp |

**Sample components:**
```json
{
  "cpu": { "id": 1, "name": "AMD Ryzen 7 7800X3D", "price": 45000 },
  "gpu": { "id": 2, "name": "RTX 4070", "price": 75000 },
  "motherboard": { "id": 3, "name": "ASUS B650", "price": 25000 }
}
```

---

### 3. **cart_items** - Shopping Cart
Session-based shopping cart items

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | integer | PRIMARY KEY, AUTO INCREMENT | Cart item ID |
| `session_id` | text | NOT NULL | Session identifier |
| `product_id` | integer | NULL | Product ID (if single product) |
| `template_id` | integer | NULL | Template ID (if template) |
| `quantity` | integer | NOT NULL, DEFAULT 1 | Quantity |
| `custom_build` | jsonb | NULL | Custom PC build data |
| `created_at` | timestamp | NOT NULL, DEFAULT NOW | Added to cart timestamp |

---

### 4. **orders** - Customer Orders
Completed customer orders

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | integer | PRIMARY KEY, AUTO INCREMENT | Internal order ID |
| `order_id` | text | NOT NULL, UNIQUE | Public tracking ID (AGH-xxxxx) |
| `customer_name` | text | NOT NULL | Customer full name |
| `customer_phone` | text | NOT NULL | Algerian phone number |
| `customer_email` | text | NULL | Email (optional) |
| `wilaya` | text | NOT NULL | Delivery wilaya |
| `address` | text | NOT NULL | Full delivery address |
| `delivery_method` | text | NOT NULL | "delivery" or "pickup" |
| `delivery_fee` | integer | NOT NULL | Delivery cost in DZD |
| `subtotal` | integer | NOT NULL | Items total in DZD |
| `total` | integer | NOT NULL | Grand total in DZD |
| `status` | text | NOT NULL, DEFAULT "new" | Order status |
| `tracking_number` | text | NULL | Courier tracking number |
| `assembly_requested` | boolean | NOT NULL, DEFAULT FALSE | Assembly service requested |
| `assembly_fee` | integer | NOT NULL, DEFAULT 0 | Assembly cost in DZD |
| `estimated_delivery_date` | timestamp | NULL | Expected delivery date |
| `notes` | text | NULL | Admin notes |
| `created_at` | timestamp | NOT NULL, DEFAULT NOW | Order creation timestamp |
| `updated_at` | timestamp | NOT NULL, DEFAULT NOW | Last update timestamp |

**Order Statuses:**
- `new` - Order received
- `assembling` - PC being assembled
- `ready` - Ready for shipping
- `shipped` - In transit
- `delivered` - Delivered to customer
- `completed` - Order completed
- `settled` - COD payment received

---

### 5. **order_items** - Order Line Items
Individual items within orders

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | integer | PRIMARY KEY, AUTO INCREMENT | Line item ID |
| `order_id` | integer | NOT NULL | Reference to orders.id |
| `product_id` | integer | NULL | Product ID (if single product) |
| `template_id` | integer | NULL | Template ID (if template) |
| `custom_build` | jsonb | NULL | Custom build details |
| `name` | text | NOT NULL | Item name |
| `quantity` | integer | NOT NULL | Quantity ordered |
| `price` | integer | NOT NULL | Unit price in DZD |

---

### 6. **users** - User Accounts
Customer and admin accounts

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | integer | PRIMARY KEY, AUTO INCREMENT | User ID |
| `email` | text | NOT NULL, UNIQUE | Email address |
| `password_hash` | text | NOT NULL | Hashed password |
| `name` | text | NOT NULL | Full name |
| `role` | text | NOT NULL, DEFAULT "customer" | "admin" or "customer" |
| `phone` | text | NULL | Phone number |
| `created_at` | timestamp | NOT NULL, DEFAULT NOW | Account creation |
| `updated_at` | timestamp | NOT NULL, DEFAULT NOW | Last update |

---

### 7. **compatibility_rules** - Validation Rules
Custom compatibility validation rules

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | integer | PRIMARY KEY, AUTO INCREMENT | Rule ID |
| `name` | text | NOT NULL | Rule name |
| `rule_type` | text | NOT NULL | socket, chipset, ram_gen, pcie, etc. |
| `category_1` | text | NOT NULL | First component category |
| `category_2` | text | NULL | Second component category |
| `condition` | jsonb | NOT NULL | Rule logic in JSON |
| `error_message` | text | NOT NULL | Error message to display |
| `warning_message` | text | NULL | Warning message (non-blocking) |
| `is_active` | boolean | NOT NULL, DEFAULT TRUE | Rule enabled |
| `created_at` | timestamp | NOT NULL, DEFAULT NOW | Creation timestamp |
| `updated_at` | timestamp | NOT NULL, DEFAULT NOW | Last update |

---

### 8. **reservations** - Stock Reservations
Temporary stock holds for pending orders

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | integer | PRIMARY KEY, AUTO INCREMENT | Reservation ID |
| `product_id` | integer | NOT NULL | Product being reserved |
| `quantity` | integer | NOT NULL | Quantity reserved |
| `warehouse` | text | NOT NULL | "Algiers" or "Oran" |
| `order_id` | integer | NULL | Order ID (when confirmed) |
| `session_id` | text | NULL | Session ID (temporary hold) |
| `expires_at` | timestamp | NOT NULL | Reservation expiration |
| `status` | text | NOT NULL, DEFAULT "pending" | pending, confirmed, released |
| `created_at` | timestamp | NOT NULL, DEFAULT NOW | Creation timestamp |

---

### 9. **posts** - Blog Content
Multilingual blog posts

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | integer | PRIMARY KEY, AUTO INCREMENT | Post ID |
| `slug` | text | NOT NULL, UNIQUE | URL-friendly slug |
| `title` | text | NOT NULL | Post title |
| `excerpt` | text | NOT NULL | Short summary |
| `content` | text | NOT NULL | Full content (markdown) |
| `language` | text | NOT NULL, DEFAULT "fr" | en, fr, or ar |
| `category` | text | NULL | Post category |
| `tags` | jsonb | NULL | Array of tags |
| `featured_image` | text | NULL | Image URL |
| `author_id` | integer | NULL | Author user ID |
| `is_published` | boolean | NOT NULL, DEFAULT FALSE | Published status |
| `published_at` | timestamp | NULL | Publication date |
| `created_at` | timestamp | NOT NULL, DEFAULT NOW | Creation timestamp |
| `updated_at` | timestamp | NOT NULL, DEFAULT NOW | Last update |

---

### 10. **settings** - System Configuration
Key-value store for app settings

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | integer | PRIMARY KEY, AUTO INCREMENT | Setting ID |
| `key` | text | NOT NULL, UNIQUE | Setting key |
| `value` | jsonb | NOT NULL | Setting value |
| `description` | text | NULL | Setting description |
| `updated_at` | timestamp | NOT NULL, DEFAULT NOW | Last update |

---

## 🔗 Relationships

```
orders
  ├─→ order_items (1:many)
  └─→ users (many:1)

cart_items
  ├─→ products (many:1)
  └─→ templates (many:1)

order_items
  ├─→ products (many:1)
  └─→ templates (many:1)

reservations
  ├─→ products (many:1)
  └─→ orders (many:1)

posts
  └─→ users (many:1, author)
```

---

## 📝 Setup Instructions

### 1. Get a PostgreSQL Database

**Option A: Neon Serverless (Recommended)**
1. Go to https://neon.tech
2. Create a free account
3. Create a new project
4. Copy the connection string

**Option B: Local PostgreSQL**
```bash
# Install PostgreSQL
# Create database
createdb atlasgamehub
```

**Option C: Supabase**
1. Go to https://supabase.com
2. Create project
3. Get connection string from Settings

---

### 2. Configure Environment Variables

Create `.env` file in project root:

```env
DATABASE_URL=postgresql://user:password@host:5432/database?sslmode=require
SESSION_SECRET=your-super-secret-random-string-here
NODE_ENV=development
PORT=5000
```

**Generate SESSION_SECRET:**
```bash
# Windows (PowerShell)
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | % {[char]$_})

# Linux/Mac
openssl rand -base64 32
```

---

### 3. Push Database Schema

```bash
npm run db:push
```

This will create all 10 tables in your PostgreSQL database.

---

### 4. Verify Tables Created

**Option A: Using Drizzle Studio**
```bash
npx drizzle-kit studio
```
Opens web interface at http://localhost:4983

**Option B: Using SQL**
```sql
-- List all tables
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public';

-- Should show:
-- products
-- templates
-- cart_items
-- orders
-- order_items
-- users
-- compatibility_rules
-- reservations
-- posts
-- settings
```

---

## 🔍 Current Status

**✅ Schema Defined:** All 10 tables fully designed
**❓ Database Created:** Need to run `npm run db:push`
**⏳ Data Seeded:** No initial data yet

---

## 🚀 Next Steps

1. **Set DATABASE_URL** in `.env` file
2. **Run `npm run db:push`** to create tables
3. **Add seed data** for products and templates
4. **Test API endpoints** to verify database connectivity

---

## 📊 Total Database Capacity

| Table | Purpose | Est. Rows |
|-------|---------|-----------|
| products | PC components | 100-500 |
| templates | PC builds | 10-50 |
| cart_items | Active carts | 100-1000 |
| orders | Customer orders | 1000+ |
| order_items | Order details | 5000+ |
| users | Accounts | 100-10000 |
| compatibility_rules | Validation | 20-50 |
| reservations | Stock holds | 10-100 |
| posts | Blog articles | 10-100 |
| settings | Configuration | 10-50 |

---

**Created:** October 29, 2025
**Last Updated:** October 29, 2025
