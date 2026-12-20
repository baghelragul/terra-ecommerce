# Terra Home

A responsive React storefront for eight illustrated home products. All products are fictional. Prices use Indian rupees. No personal data, payments or orders are sent to a server.

## Try the demo

Open docs/index.html in a modern browser. Search for Sora, save the lamp, add two to the bag and review the total of INR 4,998. Place a demo order to clear the bag. The wishlist stays saved in the same browser when storage is available.

## Development

Use Node.js 22 or newer. Run npm ci, then npm run dev. Run npm test to check filters, sorting and totals. Run npm run build followed by node bundle.cjs to regenerate the self-contained demo.

## How the code works

- src.jsx keeps the search, selected category, sort order and open dialog in React state. The useSaved hook saves the bag and wishlist to localStorage.
- store.mjs filters the catalog and computes totals from quantities and prices. The filtered list never changes the bag.
- Art.jsx draws product illustrations in SVG. React useId prevents gradients from colliding across product cards.
- style.css combines Tailwind utilities and custom layout rules. postcss.config.cjs configures Tailwind.
- test.mjs uses Node assertions. No external test service is required.

## Hosting

Publish the docs directory through GitHub Pages from main. Keep the source files in the repository root. Do not upload node_modules. The generated demo bundles React, Lucide icons and DM fonts. See notices.txt for licenses.

## Practice

Add a new product to store.mjs, then try adding a maximum price filter and a test for it. Explain why the checkout is a simulation and why real prices would need server validation.
