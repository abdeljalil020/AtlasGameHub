# Atlas Game Hub - Gaming E-commerce Platform

## Overview

Atlas Game Hub is a gaming e-commerce platform designed specifically for the Algerian market, selling pre-configured gaming PC templates and individual PC components. The platform operates exclusively in Algeria with DZD currency, supporting both Arabic and French languages. It features a template-first shopping experience inspired by gaming configurator platforms like NZXT BLD and ZTTBuilds, where customers can start with curated PC builds and customize them, or shop for individual parts. The application supports Cash on Delivery (COD) and In-store Pickup payment methods only.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast HMR and optimized production builds
- Wouter for lightweight client-side routing (single-page application approach)

**UI Component System**
- Shadcn/ui component library with Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theme system supporting light/dark modes via ThemeProvider context
- Design system based on gaming aesthetics (dark themes, neon accents) following design_guidelines.md specifications

**Typography Strategy**
- Rajdhani font family for headings and UI elements (tech-forward, angular aesthetic)
- Inter for body text and specifications (clean readability)
- Orbitron for accent elements (sparingly used for hero statements)

**State Management**
- TanStack Query (React Query) for server state management, caching, and data fetching
- React Context for global UI state (theme, potentially cart/auth in future)
- Component-local state with useState for UI interactions

**Styling Architecture**
- Custom CSS variables defined in index.css for theme tokens (colors, borders, elevation)
- Hover and active state elevation system using CSS custom properties (--elevate-1, --elevate-2)
- Responsive design with mobile-first approach
- New York style variant from Shadcn (rounded corners, modern aesthetic)

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- Session management using express-session with MemoryStore (development) or connect-pg-simple (production-ready PostgreSQL sessions)
- RESTful API design pattern

**API Structure**
- `/api/products` - Product catalog endpoints (GET products list, GET individual product)
- `/api/templates` - Gaming PC template endpoints (GET templates list, GET individual template)
- `/api/cart` - Shopping cart management (likely to be implemented)
- `/api/orders` - Order processing and tracking (likely to be implemented)

**Storage Layer**
- Interface-based storage abstraction (IStorage) allowing multiple implementations
- MemStorage class for in-memory data storage (development/demo)
- Designed to support database-backed storage (PostgreSQL via Drizzle ORM)
- Seed data system for populating initial product catalog and templates

**Session Strategy**
- Cookie-based sessions with HTTP-only cookies for security
- 7-day session expiration (maxAge: 7 * 24 * 60 * 60 * 1000)
- Session data stored server-side, only session ID sent to client
- Secure flag enabled in production environments

### Data Storage Solutions

**Database Architecture**
- Drizzle ORM configured for PostgreSQL (@neondatabase/serverless driver)
- Schema-first approach with TypeScript type generation via drizzle-zod
- Migration system managed through Drizzle Kit

**Database Schema Design**
The application uses five main tables:

1. **products** - Individual PC components catalog
   - Fields: id, name, brand, category, keySpec, price, stock, image, specs (JSONB), compatibilityData (JSONB)
   - Auto-incrementing integer primary key
   - Stock status as text enum (in_stock, low_stock, preorder, out_of_stock)

2. **templates** - Pre-configured gaming PC builds
   - Fields: id, title, tier, target, resolution, fps, price, readyUnits, cpu, gpu, image, components (JSONB)
   - Tier system: Good, Better, Best
   - Target categories: Esports, AAA, Creator
   - Components stored as JSON for flexibility

3. **cartItems** - Shopping cart state
   - Fields: id, sessionId, productId, templateId, quantity, customBuild (JSONB), createdAt
   - Session-based cart (not user-based, allowing guest checkout)
   - Support for both individual products and customized templates

4. **orders** - Order records
   - Fields: id, orderId (unique text), customerName, customerPhone, customerEmail, wilaya, address, status
   - Order tracking through text-based unique orderId
   - Wilaya-based delivery system (Algerian administrative divisions)

5. **orderItems** - Line items for orders
   - Fields: orderId (foreign key), productId, templateId, quantity, price, customBuild (JSONB)
   - Supports both product and template orders
   - Stores price at time of purchase

**Data Validation**
- Zod schemas generated from Drizzle tables for runtime validation
- Insert schemas enforce data integrity on create operations
- Type-safe database queries through Drizzle ORM

### External Dependencies

**Database Service**
- Neon Serverless PostgreSQL (@neondatabase/serverless)
- Serverless-optimized driver for PostgreSQL connections
- Connection string required via DATABASE_URL environment variable

**UI Component Libraries**
- Radix UI primitive components (18 packages) for accessible, unstyled component foundations
- Embla Carousel for product/template carousels
- cmdk for command palette/search functionality
- date-fns for date formatting and manipulation
- Lucide React for icon system

**Form Management**
- React Hook Form with @hookform/resolvers for form state and validation
- Zod integration for schema-based validation

**Build & Development Tools**
- Vite plugins: @vitejs/plugin-react, runtime error overlay, Replit-specific tooling
- TypeScript for static type checking
- esbuild for server-side bundling in production
- PostCSS with Tailwind CSS and Autoprefixer

**Production Considerations**
- Environment variables: DATABASE_URL (required), SESSION_SECRET (production), NODE_ENV
- Session store should be migrated from MemoryStore to connect-pg-simple for production
- Static asset serving configured for production builds
- CORS and security headers should be configured for production deployment

**Internationalization Ready**
- Language support for Arabic (AR) and French (FR) mentioned in design requirements
- Wilaya selector component includes all 58 Algerian administrative divisions
- Delivery fee and timeline calculated based on wilaya selection

**Payment Integration**
- Cash on Delivery (COD) only - no online payment gateway integration
- In-store pickup option available
- Order tracking system with status progression: new → assembling → ready → shipped → delivered → settled