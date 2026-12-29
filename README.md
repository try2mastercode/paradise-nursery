# Paradise Nursery

Project name: **Paradise Nursery**, a houseplant shopping app built with React and Redux Toolkit.

Live app: https://try2mastercode.github.io/paradise-nursery/

## What it does

- Landing page with the company name, a short description and a Get Started button
- Product page with 18 houseplants in three groups: air purifying, aromatic and easy care
- Add to Cart buttons that disable once a plant is in the cart
- Header with links to Home, Plants and Cart, plus a live item count
- Cart page with quantity controls, delete, per-plant subtotals and a grand total
- Checkout button that shows a Coming Soon message

## Run it

- `npm install`
- `npm run dev` for local development
- `npm run build` for a production build
- `npm run deploy` to publish the build to GitHub Pages

## Files

- `src/App.jsx` landing page
- `src/AboutUs.jsx` about the company
- `src/ProductList.jsx` plant catalogue and header
- `src/CartItem.jsx` shopping cart page
- `src/CartSlice.jsx` Redux slice for the cart
- `src/store.js` Redux store
