# 🎮 Atlas Game Hub

**Gaming PC E-commerce Platform for Algeria**

A modern, template-first gaming PC e-commerce platform specifically designed for the Algerian market, featuring comprehensive compatibility validation, multi-language support, and local payment methods.

[![Live Demo](https://img.shields.io/badge/demo-live-success)](https://github.com/abdeljalil020/AtlasGameHub)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Languages](https://img.shields.io/badge/languages-AR%20%7C%20FR%20%7C%20EN-informational)](#internationalization)

---

## ✨ Features

### 🛒 E-commerce Core
- **Template-First UX** - Curated PC builds inspired by NZXT BLD
- **Shopping Cart** - Session-based with real-time updates
- **Checkout** - 3-step process with validation
- **Order Tracking** - Public tracking by order ID
- **COD Payment** - Cash on Delivery for all 58 Algerian wilayas
- **In-store Pickup** - Alternative delivery method

### 🔧 PC Configurator
- **Comprehensive Compatibility Engine** with 6 validation rules:
  - Socket compatibility (CPU ↔ Motherboard)
  - RAM type and slot validation
  - GPU size vs case clearance
  - Cooler height checks
  - PSU length validation
  - Motherboard form factor support
- **Real-time Power Calculation** - TDP-based with 20% headroom
- **Smart Filtering** - Only show compatible parts
- **Visual Warnings** - Instant feedback on issues

### 🌍 Localization
- **3 Languages**: Arabic (العربية), French (Français), English
- **RTL Support** - Full right-to-left layout for Arabic
- **350+ Translation Keys** - Comprehensive coverage
- **Automatic Detection** - Browser language preference

### 📦 Algerian Market Features
- **58 Wilayas** - Complete coverage with delivery fees
- **DZD Currency** - Algerian Dinar pricing
- **Local Warehouses** - Algiers & Oran stock tracking
- **Wilaya-based Delivery** - Dynamic pricing (600-3500 DZD)

---

## 🚀 Tech Stack

### Frontend
- **React 18** + TypeScript
- **Vite** - Lightning-fast build tool
- **TanStack Query** - Server state management
- **Wouter** - Lightweight routing
- **Shadcn/ui** - Beautiful UI components (60+ components)
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **react-i18next** - Internationalization

### Backend
- **Express.js** - HTTP server
- **TypeScript** - Type safety
- **Drizzle ORM** - Database toolkit
- **PostgreSQL** - Neon Serverless
- **Express-session** - Session management

### Development
- **esbuild** - Fast bundling
- **ESLint** + **Prettier** - Code quality

---

## 📋 Prerequisites

- **Node.js** 20+
- **PostgreSQL** database (Neon Serverless recommended)
- **npm** or **yarn**

---

## 🔧 Installation

### 1. Clone the repository
```bash
git clone https://github.com/abdeljalil020/AtlasGameHub.git
cd AtlasGameHub
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Create a `.env` file in the root directory:

```env
DATABASE_URL=postgresql://user:password@host:5432/database?sslmode=require
SESSION_SECRET=your-super-secret-session-key
NODE_ENV=development
PORT=5000
```

### 4. Push database schema
```bash
npm run db:push
```

### 5. Start development server
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

---

## 📦 Build & Deploy

### Production build
```bash
npm run build
```

### Start production server
```bash
npm run start
```

### Type checking
```bash
npm run check
```

---

## 🗂️ Project Structure

```
AtlasGameHub/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Route pages
│   │   ├── contexts/      # React contexts
│   │   ├── hooks/         # Custom hooks
│   │   ├── i18n/          # Translations (AR/FR/EN)
│   │   └── lib/           # Utilities
│   └── public/            # Static assets
├── server/                # Express backend
│   ├── compatibility/     # Compatibility engine
│   ├── routes.ts          # API endpoints
│   ├── storage.ts         # Database layer
│   └── seed.ts            # Initial data
├── shared/                # Shared types
│   ├── schema.ts          # Database schema
│   └── wilayas.ts         # Algerian wilayas
└── docs/                  # Documentation
```

---

## 📚 Documentation

- **[Project Status](PROJECT_STATUS.md)** - Current implementation status
- **[Requirements Comparison](REQUIREMENTS_COMPARISON.md)** - Features vs requirements
- **[Compatibility Engine](COMPATIBILITY_ENGINE.md)** - How validation works
- **[i18n Usage Guide](I18N_USAGE_GUIDE.md)** - Translation system
- **[Implementation Progress](IMPLEMENTATION_PROGRESS.md)** - Development roadmap

---

## 🌐 API Endpoints

### Products & Templates
```
GET    /api/products           - List all products
GET    /api/products/:id       - Get single product
GET    /api/templates          - List all templates
GET    /api/templates/:id      - Get single template
```

### Shopping Cart
```
GET    /api/cart               - Get cart items
POST   /api/cart               - Add to cart
PATCH  /api/cart/:id           - Update quantity
DELETE /api/cart/:id           - Remove item
DELETE /api/cart               - Clear cart
```

### Orders
```
POST   /api/orders             - Create order
GET    /api/orders/:orderId    - Get order details
GET    /api/admin/orders       - List all orders (admin)
PATCH  /api/orders/:id/status  - Update order status
```

### Compatibility Engine
```
POST   /api/validate-build              - Validate PC build
POST   /api/calculate-power             - Calculate power requirements
GET    /api/compatible-parts/:category  - Filter compatible parts
```

---

## 🎨 Design Philosophy

### Gaming Aesthetic
- **Dark Mode First** - Gaming-focused dark theme
- **Neon Accents** - Electric blue (#00D9FF) primary color
- **Clean Typography** - Rajdhani (headings) + Inter (body)
- **Smooth Animations** - Framer Motion transitions

### UX Principles
- **Template-First** - Start with proven builds
- **Compatibility Guaranteed** - Real-time validation
- **Mobile-First** - Fully responsive design
- **Accessible** - WCAG compliant components

---

## 🔐 Security

- **httpOnly Cookies** - Session security
- **Input Validation** - Zod schemas
- **TypeScript** - Type safety throughout
- **Environment Variables** - Sensitive data protection

### Production Requirements
- [ ] Migrate session store to PostgreSQL (connect-pg-simple)
- [ ] Configure CORS whitelist
- [ ] Add rate limiting
- [ ] Enable Helmet.js security headers
- [ ] Configure SSL/TLS

---

## 🧪 Testing

```bash
# Type checking
npm run check

# Run tests (coming soon)
npm test
```

---

## 🗺️ Roadmap

### ✅ Completed (Phases 1-3)
- [x] Database schema extensions
- [x] Internationalization (AR/FR/EN)
- [x] Compatibility engine
- [x] Templates page with filtering

### 🚧 In Progress (Phase 4)
- [ ] Template detail pages
- [ ] Locked parts display
- [ ] Benchmark visualization

### 📅 Upcoming
- [ ] Parts shop with advanced filtering
- [ ] Full configurator integration
- [ ] Blog system
- [ ] Admin dashboard (CRUD)
- [ ] Authentication
- [ ] PDF generation (quotes, invoices)
- [ ] Email notifications
- [ ] Production deployment

See [IMPLEMENTATION_PROGRESS.md](IMPLEMENTATION_PROGRESS.md) for detailed roadmap.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**abdeljalil020**

- GitHub: [@abdeljalil020](https://github.com/abdeljalil020)
- Repository: [AtlasGameHub](https://github.com/abdeljalil020/AtlasGameHub)

---

## 🙏 Acknowledgments

- Design inspiration: NZXT BLD, ZTTBuilds, PC Part Picker
- UI Components: [Shadcn/ui](https://ui.shadcn.com/)
- Icons: [Lucide](https://lucide.dev/)
- Built with assistance from Claude Code

---

## 📞 Support

For questions or issues:
- Open an [Issue](https://github.com/abdeljalil020/AtlasGameHub/issues)
- Check the [Documentation](docs/)

---

<div align="center">

**Made with ❤️ for the Algerian gaming community**

[⬆ Back to Top](#-atlas-game-hub)

</div>
