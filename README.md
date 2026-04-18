# Simba Store

Modern e-commerce website built with Next.js App Router, React, and Tailwind CSS. The experience is inspired by Amazon-style shopping patterns with a strong header, search-first browsing, reusable product cards, filters, cart state, auth screens, and responsive layouts.

## Project Structure

```text
simba/
  app/
    cart/page.js
    login/page.js
    products/[id]/loading.js
    products/[id]/page.js
    products/loading.js
    products/page.js
    signup/page.js
    globals.css
    layout.js
    loading.js
    page.js
  components/
    providers/
      app-providers.jsx
      cart-provider.jsx
      theme-provider.jsx
    add-to-cart-button.jsx
    cart-indicator.jsx
    category-grid.jsx
    deals-section.jsx
    filters-sidebar.jsx
    header.jsx
    hero-banner.jsx
    page-skeleton.jsx
    product-card.jsx
    product-gallery.jsx
    product-grid-skeleton.jsx
    quantity-control.jsx
    rating-stars.jsx
    reviews-section.jsx
    search-bar.jsx
    search-summary.jsx
    theme-toggle.jsx
  data/
    simba_products.json
  lib/
    products.js
  jsconfig.json
  package.json
  postcss.config.mjs
```

## Features

- Next.js App Router structure
- Tailwind CSS styling
- Responsive home, listing, product detail, cart, login, and signup pages
- Search functionality from the main header
- Product filters for category, rating, and price
- Sorting for featured, price low to high, price high to low, and rating
- Cart state management with Context API and localStorage
- Light and dark mode toggle
- Loading skeletons
- SEO-friendly metadata per page

## Run Locally

1. Install dependencies:

```powershell
npm install
```

2. Start the development server:

```powershell
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Notes

- Product data comes from `data/simba_products.json`.
- Ratings, descriptions, galleries, and reviews are mocked/enhanced in `lib/products.js`.
- Cart data is stored in local browser storage for demo purposes.
