# Atlas Game Hub - Design Guidelines

## Design Approach

**Reference-Based: Gaming E-commerce + Tech Performance**

Drawing inspiration from:
- **NZXT BLD/Zack's ZTTBuilds**: Template-first configurator UX, performance-focused presentation
- **Razer/Corsair**: Gaming brand aesthetics, bold product showcases
- **PC Part Picker**: Clean compatibility-driven interface with detailed specs
- **Newegg Gaming**: Product-dense layouts with clear CTAs

**Core Design Philosophy**: High-performance tech meets accessible gaming culture - dark, sleek, with strategic neon accents that communicate power without overwhelming.

## Typography System

**Primary Font**: Rajdhani (700/600/500) - Angular, tech-forward for headlines and UI
**Secondary Font**: Inter (600/500/400) - Clean readability for body text and specs
**Accent Font**: Orbitron (700) - Sparingly for hero statements and special callouts

**Hierarchy**:
- Hero Headlines: Rajdhani 700, 3xl-5xl
- Section Headers: Rajdhani 600, 2xl-3xl
- Product Titles: Rajdhani 600, lg-xl
- Body Text: Inter 400, base-lg
- Specs/Data: Inter 500, sm-base (tabular numbers)
- CTAs: Rajdhani 600, base-lg
- Navigation: Inter 600, sm-base

## Layout System

**Spacing Primitives**: Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 to p-8
- Section spacing: py-16 to py-24 (desktop), py-8 to py-12 (mobile)
- Card gaps: gap-4 to gap-8
- Element spacing: space-y-4, space-x-4

**Container Strategy**:
- Max-width: 1400px for content-heavy pages (shop, configurator)
- Max-width: 1280px for marketing sections
- Full-bleed backgrounds with contained content

## Component Library

### Navigation
**Desktop Header**: Fixed, translucent dark background (backdrop-blur), height 16-20
- Logo left (Atlas Game Hub with geometric icon)
- Primary nav center: Templates | Configurator | Shop | Prebuilts
- Right utilities: Language (AR/FR toggle), Cart badge, Search icon
- Subtle bottom border with accent glow

**Mobile**: Hamburger with slide-in drawer, same hierarchy

### Hero Section (Home)
**Layout**: Full-viewport (min-h-screen), split asymmetric design
- **Left 60%**: Large hero image - dramatic gaming PC setup with RGB lighting, multiple monitors showing games
- **Right 40%**: Content overlay with subtle dark gradient
  - Headline: "Build Your Dream Gaming Setup"
  - Subtext: Performance specs or value prop
  - Three stacked CTAs (primary, secondary, tertiary styling)
  - Small trust indicators below (icons + text for COD, Warranty, Assembly)

**Image Treatment**: Dark overlay (40% opacity), accent color edge glow

### Template Cards
**Grid Layout**: 3 columns desktop, 2 tablet, 1 mobile (gap-6)
- Card: Rounded-2xl, dark background (bg-gray-900), border with subtle accent glow on hover
- Top: Template image or 3D PC render placeholder
- Badge overlay: Performance tier (Good/Better/Best) with accent background
- Content (p-6):
  - Title: Rajdhani 600, lg
  - Target specs: "Esports 1080p @ 144fps"
  - Price: Large, bold with DZD, "Ready: X units" stock badge
  - Key parts list: CPU + GPU icons with model names (compact, 2 columns)
  - Dual CTAs: "Buy Now" (primary) | "Customize" (outline)

### Configurator Interface
**Layout**: Sidebar + Main Panel
- **Left Sidebar (30%)**: Category picker with part slots
  - Each slot: Icon, category name, selected part preview, swap button
  - Locked parts: Grayed with lock icon, tooltip explaining template lock
  - Visual hierarchy: Selected parts highlighted with accent border
  
- **Main Panel (70%)**: Part selection grid or build summary
  - Part cards: Compact, image left, specs right, price, stock badge, compatibility icon
  - Bottom sticky bar: Total price, power draw gauge, "Add to Cart" CTA

**Real-time Feedback**: 
- Compatibility warnings: Yellow/red alert banners with icon
- PSU recommendation: Progress bar showing power headroom

### Product Cards (Shop)
**Grid**: 4 columns desktop, 3 tablet, 2 mobile
- Card structure: Square image ratio, hover lift effect
- Stock badge: Top-right corner (In Stock/Low Stock/Preorder)
- Content: Brand + model, key spec (e.g., "RTX 4070 Ti, 12GB"), Price large, "Build Around This" link

### Cart & Checkout
**Cart**: Table layout desktop, stacked mobile
- Columns: Product (image + name), Specs summary, Quantity, Price, Remove
- Sidebar: Order summary with assembly option checkbox, delivery estimate by wilaya

**Checkout**: Multi-step wizard with progress indicator
- Steps clearly numbered and labeled
- Active step highlighted with accent color
- Large input fields, clear labels, helper text for wilaya/address
- Payment method: Radio cards for COD vs Pickup with icons and descriptions

### Admin Dashboard
**Layout**: Sidebar navigation + main content area
- **Sidebar**: Dark, icons + labels, active state with accent left border
- **Main**: Data tables with search, filters, bulk actions
- Cards for metrics: Revenue, pending orders, stock alerts
- Charts: Line graphs for sales, bar for top products

## Interaction Patterns

**Animations**: Minimal, performance-focused
- Card hovers: Subtle lift (translate-y-1) + accent glow
- Page transitions: Fade only (avoid heavy animations)
- Loading states: Skeleton screens matching content structure
- CTA buttons: Scale(1.02) on hover

**Micro-interactions**:
- Add to cart: Item flies to cart icon
- Compatibility check: Green checkmark animation or red X shake
- Stock updates: Pulse effect on badge

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px (single column, stacked navigation)
- Tablet: 768px - 1024px (2-3 columns, condensed spacing)
- Desktop: > 1024px (full layout, multi-column grids)

**Mobile Priorities**:
- Templates grid: 1 column, full card info preserved
- Configurator: Tabs instead of sidebar, collapsible sections
- Shop filters: Drawer overlay instead of sidebar
- Cart: Stacked layout, sticky checkout button

## Bilingual (AR/FR) Considerations

**Layout Flexibility**: 
- RTL support via Tailwind (dir="rtl" on html)
- Mirrored layouts for Arabic (navigation flips, text alignment right)
- Icons remain universal position (cart stays top-right in both)

**Typography Adjustments**:
- Arabic: Use Tajawal or Cairo instead of Rajdhani
- Maintain same weight hierarchy (700/600/400)
- Increase line-height by 0.1-0.2 for Arabic readability

## Trust & Localization Elements

**Trust Indicators** (repeated on key pages):
- Icon + text badges: "Cash on Delivery", "Free Assembly", "1 Year Warranty", "Algeria-Wide Delivery"
- Delivery map: Visual wilaya selector showing coverage and ETAs
- Stock transparency: "X units in Algiers, Y in Oran" on product pages

**Wilaya Integration**:
- Dropdown with search, grouped by region
- Delivery calculator showing fees + ETA based on selected wilaya

## Images

**Required Images**:
1. **Hero Image**: Full-bleed gaming setup - RGB PC, dual monitors with vibrant game visuals, keyboard with backlighting, moody dramatic lighting. Dark with neon accents.
2. **Template Cards**: 3D renders or photos of PC builds from different angles, component highlights visible
3. **Featured Parts**: Clean product photography on dark backgrounds, angled for depth
4. **Blog Headers**: Gaming scenes, tech close-ups, build process photos
5. **Trust Section**: Icons for delivery truck, shield (warranty), tools (assembly), map (Algeria)

**Image Treatment**: All images have subtle vignette, accent color edge glow, maintain dark overall tone

---

**Design System Notes**:
- Accent colors: Electric blue (#00D9FF) primary, Red (#FF0055) for alerts/CTAs
- Dark palette: bg-gray-950, bg-gray-900, bg-gray-800 for layering
- Borders: border-gray-800 default, accent on hover/active
- Shadows: Minimal, use glow effects (box-shadow with accent color at low opacity)
- All components maintain consistent 2xl border radius
- Buttons: Solid accent for primary, outline for secondary, ghost for tertiary