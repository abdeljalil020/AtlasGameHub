# Internationalization (i18n) Usage Guide

## Overview
Atlas Game Hub now supports 3 languages:
- **French (FR)** - Default language for Algerian market
- **Arabic (AR)** - With RTL support
- **English (EN)** - International support

## How to Use i18n in Components

### 1. Import the hook
```typescript
import { useTranslation } from 'react-i18next';
```

### 2. Use in your component
```typescript
export default function MyComponent() {
  const { t, i18n } = useTranslation();

  return (
    <div>
      <h1>{t('common.loading')}</h1>
      <p>{t('home.whyChoose')}</p>
    </div>
  );
}
```

### 3. With interpolation
```typescript
// Translation file: "readyToShip": "{{count}} ready to ship"
<p>{t('templates.readyToShip', { count: 5 })}</p>
// Output: "5 ready to ship"
```

### 4. Change language programmatically
```typescript
i18n.changeLanguage('ar'); // Switch to Arabic
i18n.changeLanguage('fr'); // Switch to French
i18n.changeLanguage('en'); // Switch to English
```

### 5. Get current language
```typescript
const currentLang = i18n.language; // 'fr', 'ar', or 'en'
```

## Translation Keys Structure

```
common.*          - Common UI elements (buttons, loading, etc.)
header.*          - Navigation header
hero.*            - Homepage hero section
home.*            - Homepage content
templates.*       - Templates pages
cart.*            - Shopping cart
checkout.*        - Checkout process
order.*           - Order tracking and confirmation
admin.*           - Admin dashboard
configurator.*    - PC configurator
shop.*            - Parts shop
blog.*            - Blog system
support.*         - Support pages
footer.*          - Footer content
```

## RTL Support

The app automatically switches to RTL layout when Arabic is selected:
```typescript
// This happens automatically in client/src/i18n/config.ts
i18n.on('languageChanged', (lng) => {
  const dir = lng === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dir = dir;
});
```

## Adding New Translations

1. Add the key to all three translation files:
   - `client/src/i18n/locales/en/translation.json`
   - `client/src/i18n/locales/fr/translation.json`
   - `client/src/i18n/locales/ar/translation.json`

2. Use the key in your component:
```typescript
{t('yourSection.yourKey')}
```

## Components Already Translated

- ✅ **Header** - Navigation, search, language switcher
- ⚠️ **Hero** - Needs to be updated
- ⚠️ **TemplatesShowcase** - Needs to be updated
- ⚠️ **Checkout** - Needs to be updated
- ⚠️ **OrderTracking** - Needs to be updated
- ⚠️ **AdminOrders** - Needs to be updated

## Components Needing Translation

Update these components to use `t()` function:
1. Hero.tsx
2. TemplatesShowcase.tsx
3. TemplateCard.tsx
4. CartSheet.tsx
5. Checkout.tsx
6. OrderConfirmation.tsx
7. OrderTracking.tsx
8. AdminOrders.tsx
9. Footer.tsx
10. All future pages (Shop, Blog, Support, etc.)

## Testing

### Test language switching:
1. Run `npm install` to install i18n dependencies
2. Start dev server: `npm run dev`
3. Click the globe icon in header
4. Select different languages
5. Verify:
   - Text changes to selected language
   - Arabic triggers RTL layout
   - Language persists in localStorage

### Visual checks:
- Ensure UI doesn't break with longer/shorter translations
- Check RTL layout for Arabic (margins, paddings, icons)
- Verify all text is translated (no hardcoded English)

## Next Steps

After running `npm install`:
1. Update remaining components with `useTranslation` hook
2. Replace all hardcoded strings with `t('key')` calls
3. Test each page in all 3 languages
4. Adjust CSS/layouts for RTL if needed
5. Add any missing translation keys

## Notes

- Translations are loaded synchronously (no loading state needed)
- Language preference is saved in localStorage
- Default language is French (fr) for Algerian market
- Currency display uses "DZD" or "دج" depending on language
