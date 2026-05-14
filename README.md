# Northline Goods — demo e-commerce

Small storefront for browsing products, managing a cart, and going through a **mock** checkout. Built as a take-home style assignment: no real payments or backend.

## Stack

- **React 18** + **TypeScript** + **Vite** — fast local dev, simple deploy as static files
- **Tailwind CSS** — layout and styling without juggling separate CSS files for every component
- **Redux Toolkit** — `cart` slice for line items + **RTK Query** (`productsApi`) for catalogue calls
- **React Router** — home, shop, product, cart, checkout
- **Data** — [Fake Store API](https://fakestoreapi.com/) (public, no key)

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build   # production bundle
npm run preview # serve built files locally
```

## What’s included

| Area | Behaviour |
|------|-----------|
| **Home** | Hero + featured products (first items from the API). |
| **Shop** | Category chips (URL `?cat=`), search on title, sort by price or rating. |
| **Product** | Detail view, add to cart. |
| **Cart** | Change quantity, remove lines, subtotal + fake shipping rule ($5 under $50). |
| **Checkout** | Simple shipping form; submit clears the cart and shows a confirmation — **no server**. |

Cart state is persisted in **`localStorage`** so a refresh does not wipe the basket.

## Decisions

1. **RTK Query for products** — keeps loading/error/refetch consistent and avoids hand-written `useEffect` + fetch boilerplate. Cart stayed a plain slice because it’s local state with simple reducers.
2. **Fake Store API** — realistic enough for UI work and avoids maintaining a large mock JSON file. Trade-off: images are a bit random (API quirk) and rate limits could bite if you hammer refresh.
3. **Vite instead of CRA** — lighter tooling; `npm run dev` is the standard story the brief asked for.
4. **Branding** — invented “Northline Goods” so the app feels like a shop rather than a generic template.

## If I had more time

- **Tests** — a few React Testing Library specs for cart reducers and checkout happy path.
- **A11y polish** — richer `aria-live` on add-to-cart, skip link, focus management on route change.
- **Image UX** — placeholder skeletons per card, `onError` fallback image.
- **Auth / wishlist** — still client-only, but persisted slices and route guards for “account” demos.
- **PWA or SSR** — only if deployment goals needed SEO or offline; for this scope, SPA is enough.

## Repo / submission

This folder is the full app. Push it to your GitHub (for example under your account) as a new public repository, then share that link with the interviewer.

```bash
git init
git add .
git commit -m "Initial commit: demo e-commerce storefront"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Replace `YOUR_USERNAME` / `YOUR_REPO` with your details.
