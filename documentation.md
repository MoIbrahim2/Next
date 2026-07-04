# NextShop Lab Documentation

## Project Overview

NextShop is a complete small E-Commerce application built to demonstrate the capabilities of the Next.js 15 App Router. It uses internal API routes to proxy a public DummyJSON API, featuring a modern, responsive design with Tailwind CSS, Server Actions for form submissions, and robust type safety with TypeScript and Zod.

## Technologies Used

- **Next.js App Router**: Utilizing the modern file-system based router (v15).
- **TypeScript**: Ensuring end-to-end type safety.
- **TailwindCSS**: For rapid, responsive, and beautiful styling using utility classes and local configuration (Tailwind v4 style).
- **Server Actions**: Handling form submissions (Newsletter) directly on the server without needing API routes for mutations.
- **Zod**: Providing schema validation for form inputs.
- **Next/Image**: Optimized image rendering from remote domains.
- **Next/Font**: Loading local font files (`.woff2`) for optimal performance and no layout shifts.
- **Internal API Routes**: Proxies requests to `dummyjson.com` to prevent exposing external endpoints directly on the frontend.
- **Lucide React**: For scalable vector icons.

## Folder Structure

- `app/` - The core Next.js App Router directory containing all pages, layouts, loading boundaries, and error boundaries.
- `app/api/` - Internal Next.js API Routes (Route Handlers) used by our frontend to fetch data securely.
- `components/` - Reusable React components (Navbar, Footer, ProductCard, etc.).
- `lib/` - Shared utilities, including the `api.ts` fetch helpers and `validations.ts` Zod schemas.
- `actions/` - Server Actions, primarily `newsletter.ts` for handling form submissions.
- `types/` - TypeScript interface definitions for robust typing across the application.
- `public/fonts/` - Local font files loaded by `next/font/local`.

## Features Implemented

- [x] Home Page
- [x] Dynamic Product Details
- [x] Dynamic Routing (`app/products/[id]`)
- [x] Next/Image
- [x] Local Fonts
- [x] Dynamic Metadata (`generateMetadata()`)
- [x] Cached Fetching
- [x] Static Rendering
- [x] Dynamic Rendering
- [x] ISR (Incremental Static Regeneration)
- [x] SSG (Static Site Generation)
- [x] Search using URL Parameters
- [x] Server Actions
- [x] Validation (Zod)
- [x] Success/Error Feedback
- [x] Loading UI (Skeletons/Spinners)
- [x] Error Handling (Global Boundaries)
- [x] Reusable Components
- [x] Clean Folder Structure

## Rendering Strategy Used

- **Static Rendering (SSG)**: 
  - `/about`: Completely static, contains no dynamic data fetching.
  - `/ssg`: Fetches data at build time. Great for pages where data changes rarely.
- **Dynamic Rendering**: 
  - `/search`: Uses `force-dynamic` because it reads `searchParams` on every request. Ideal for user-specific or query-based data.
- **Incremental Static Regeneration (ISR)**: 
  - `/isr`: Uses `revalidate = 60`. It behaves like an SSG page but automatically regenerates in the background every 60 seconds if a request comes in.
- **Cached Fetching**: 
  - Used in `lib/api.ts` (`force-cache`) to ensure the home page and product details pages reuse the API responses efficiently without unnecessary network requests to the dummy JSON API.

## How to Run

1. `npm install`
2. `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000)

## Future Improvements

- **Shopping Cart**: Use React Context or Zustand to manage global cart state.
- **Authentication**: Integrate NextAuth.js for user login and session management.
- **Favorites**: Allow users to save products to a wishlist.
- **Product Reviews**: Create a database schema to store and display user reviews.
- **Pagination**: Handle API limits and skips to load more products.
- **Categories**: Dynamically generate category pages (e.g., `/category/smartphones`).
- **Checkout**: Integrate a payment provider like Stripe.
- **Database Integration**: Replace DummyJSON with a real database (e.g., PostgreSQL with Prisma or Drizzle).
- **Admin Dashboard**: A secure area for admins to add, edit, or remove products and view analytics.
