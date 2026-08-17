# Bandage — E-Commerce Storefront

Bandage is a frontend e-commerce storefront built from scratch for a frontend development assessment. It rebuilds a supplied Figma design, wires up a real product catalogue and a working shopping cart, and works properly on a phone screen as well as a desktop monitor.

Where the brief asked for real behaviour: live products, a working cart, this app calls a genuine third-party API and stores cart state using a proper state-management library. Some part of te design called for something no free API could ever supply (specific product photography, custom icon artwork), the project uses real image exports instead.

## What it does

- Shows real products pulled live from a public API: images, names, categories, prices, and discounts, none of it typed in by hand.
- **Load More Products** fetches the next batch and adds it underneath what's already showing, rather than replacing the list.
- A working shopping cart: add a product, change how many you want, remove it, watch the total update instantly.
- Real blog post titles and real comment counts, pulled from a live API same as the products.
- Sensible screens for loading, a failed request, an empty product list, and an empty cart.
- All fully responsive.

## Technology Stack

| Tool |
|---|---|
| **React** | The library that builds the interface. Every button, card, and menu on the page is a small reusable piece written in React. |
| **Vite** | Runs the site on your own computer while you're building it, then packages everything into fast files once it's ready to go live. |
| **TypeScript** | JavaScript with a safety net. It catches typos and mismatched data before the code even runs. |
| **Redux Toolkit** | One shared store of information the whole app can read from. Used here for the shopping cart. |
| **RTK Query** | Handles talking to the product and blog API: fetching data, remembering it so the same thing isn't downloaded twice, and tracking whether a request is loading or has failed. |
| **Vanilla CSS** | Plain CSS.
| **Netlify** | Hosts the finished site online. |

## Features

| Area | Details |
|---|---|
| Product listing | Real data from `dummyjson.com/products`, shown in a grid that goes from 2 columns on a phone up to 5 on a wide desktop screen. |
| Pagination | "Load More Products" appends the next page onto the same list instead of starting over. |
| Cart | Add, remove, increase or decrease quantity, live subtotal, live item count all kept in sync automatically. |
| Featured Posts | Real titles and excerpts from `/posts`, plus a real comment count pulled from `/comments` — two separate API calls combined into one clean result. |
| States | A loading spinner, an error message with a retry button, an empty product list, an empty cart. |
| Accessibility | Real `<button>` elements (not clickable `<div>`s), labels on icon-only buttons, a visible focus outline for keyboard users, and pressing Escape closes the cart. |
| Responsive | No sideways scrolling at any width from a small phone up to a large monitor. |

## Project Structure

```
src/
├── app/            # the shared cart store, plus two small typed helper functions
├── components/
│   ├── layout/     # header, footer, top bar — the parts on every page
│   ├── home/       # each homepage section: hero banner, services, blog posts, testimonial, call-to-action
│   └── common/     # small reusable pieces used in more than one place, star ratings, loading spinners, icons
├── features/
│   ├── products/   # everything about fetching and showing products
│   ├── posts/      # everything about fetching the blog posts
│   └── cart/       # everything about the shopping cart
├── styles/         # one file holding every colour, spacing value, and font size used across the app
├── App.tsx
└── main.tsx
```

## State Management

"State" just means whatever the app currently knows: what's in the cart right now, whether a request is still loading. Two different kinds of state live in two different places here, deliberately.

**RTK Query owns anything that came from the internet.** Products and blog posts are both fetched, cached (kept in memory so the same thing doesn't get downloaded twice), and tracked for loading and error status entirely by RTK Query. No component calls `fetch` directly.

**Redux Toolkit owns the cart, and only the cart.** The cart slice stores one simple list: which products are in it, and how many of each. Nothing else. The subtotal shown at the bottom of the cart, and the small number on the cart icon, aren't stored anywhere at all — they're calculated fresh from that list every single time using something a selector.

Everything else whether the cart drawer is open, whether the mobile menu is open lives in ordinary React state, right inside the component that needs it.

## API Integration

| Section | Where the data comes from | What's real vs. supplied |
|---|---|---|
| Bestseller Products | `dummyjson.com/products` | Everything — image, title, category, price, discount. |
| Featured Posts | `dummyjson.com/posts` and `.../comments` | Title, excerpt, and comment count are real. The image and the date aren't, since that API doesn't have either field — see Static Assets below. |
| Hero tiles, testimonial, testimonial gallery, CTA background | — | Fully supplied. No product API has this specific photography, and none has a testimonial from someone named "Regina Miles" — so these use real Figma image exports and matching text instead. |

Testimonial section originally pulled a real person's name, photo, and job title from a `/users` endpoint. That was genuinely live data, just not the specific person shown in the design. Partway through the project that got reversed on purpose — see Assumptions below for why.

## Static Assets

A few sections use real image and icon files instead of API data, for one of two reasons: the photography is specific design work no product API could ever supply (the four hero tiles, the CTA banner background, the nine testimonial gallery photos), or it's custom icon artwork exported straight from the Figma file rather than redrawn by hand (the three Services icons, the small account icon beside Login/Register, and the calendar and comment icons on each blog post card).


## Installation

```bash
npm install
```

Downloads every code library the project depends on. Only needs running once, or again after pulling new changes.

## Running Locally

```bash
npm run dev
```

Starts the site on your own computer usually at `localhost:5173` and updates instantly as files are edited.

## Production Build

```bash
npm run build   # checks the TypeScript, then bundles everything for the internet — output lands in dist/
npm run preview # view that finished, bundled version locally before deploying
```

## Deployment (Netlify)

1. After pushing repository to GitHub.
2. In Netlify: **Add new site → Import an existing project**, connect the repo.
3. Build command `npm run build`, publish directory `dist` — already set in `netlify.toml`, so Netlify picks these up on its own.
4. `public/_redirects` is included too, so refreshing the page directly doesn't show a 404. This app has no separate pages to refresh into, so it's not strictly needed here, but it costs nothing and shows the reasoning was understood rather than skipped.

**Live URL:** [shopbandage.netlify.app](https://shopbandage.netlify.app/)

## Environment Variables

None needed. The API this app calls (`dummyjson.com`) is public and doesn't require a key.

## Technical Decisions

- **No router.** One scrollable page with a cart drawer has nothing to route between.
- **No CSS framework.** The brief calls for plain CSS. A single file of shared colours, spacing, and font sizes gives most of the reuse benefit of a framework without adding a dependency.
- **The cart doesn't store a full product.** It keeps its own small shape — just the fields it actually needs — instead of storing whatever the product API happens to return. If that API's response ever changed shape, the cart wouldn't break with it.
- **Featured Posts makes two API calls behind one clean result.** Getting a post's comment count needs a separate call from the one that gets the post itself. RTK Query's simplest setup only knows how to point at one web address, so this one endpoint uses a slightly more advanced version that makes both calls itself and hands back one combined result — nothing downstream needs to know two requests happened.
- **Mobile-only and desktop-only content differences are handled in CSS, not duplicated code, wherever that's practical.** The Featured Posts heading exists as two versions in the markup, one hidden depending on screen width; the CTA banner's reordering uses a CSS property that changes visual order without changing the actual code order. Less duplication, one place to fix something if it ever needs changing.
- **Section-specific style tweaks are scoped to that section, not applied globally.** A handful of sections share a heading style. When one needed a size or spacing change that the others didn't, the fix targets just that section rather than the shared style everyone uses — so fixing Services can't accidentally break Testimonials.

## Testing / Verification Performed

- `npm run build` passes with zero errors.
- Every required cart behaviour checked by hand: add, remove, increase, decrease (won't go below 1), an empty cart, an empty product list, and what happens if the API call fails.
- Checked at phone, tablet, and desktop widths in the browser's device toolbar, matched directly against the design's own separate mobile export — not just "does it look fine once it's squashed down."

## Improvements With More Time

Product search and category filtering, since the API already supports both and neither is wired into the interface yet. Saving the cart's contents so it survives closing the tab. A working wishlist with its own small piece of state. An actual checkout flow. Automated tests around the cart logic. Skeleton-shaped loading placeholders instead of one spinner.