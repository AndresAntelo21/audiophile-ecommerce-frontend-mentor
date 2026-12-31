# Audiophile e-commerce website

A responsive audio equipment storefront built for the [Audiophile challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/audiophile-ecommerce-website-C8cuSd_wx).

- [Live site](https://audiophile-ecommerce-frontend-mento.vercel.app)
- [Source repository](https://github.com/AndresAntelo21/audiophile-ecommerce-frontend-mentor)

![Audiophile home page](docs/captura-inicio.png)

## Built with

- Next.js App Router, React and TypeScript
- Tailwind CSS, CSS Grid and Flexbox
- Motion for transitions, with reduced-motion support
- Vitest and React Testing Library

## Getting started

Use Node.js 24.15 or newer in the 24.x series, or Node.js 26 or newer. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm test` for the test suite and `npm run build` to validate the production build.

## Project structure

- `app/` contains the Next.js route and product API handlers.
- `components/catalog/` contains the storefront and product views.
- `components/cart/` and `components/checkout/` contain interactive shopping flows.
- `components/layout/` contains the shared header, footer and page shell.
- `lib/` contains catalog data, route resolution and cart calculations.
- `public/assets/` contains the images supplied with the challenge.
- `test/` contains catalog, rendering and shopping-flow tests.

## Implementation decisions and lessons

The catalog pages render through React components on the server, so product content is present in the initial response. Shared catalog functions validate routes and look up products for both pages and API handlers. Cart state is stored in localStorage and restored on reload; invalid stored values are ignored.

The checkout validates required fields and payment details. Shipping is $50 and the 20% VAT displayed in the summary is already included in the product total. Order confirmation is a local demonstration: no payment is processed, email sent or order saved to a server.

Using responsive image sources and preserving their natural aspect ratios prevents the product cards from overlapping. Native dialogs handle modal focus, and motion is reduced when requested by the operating system. The test suite checks invalid routes and persisted cart data, pricing, quantity changes, checkout validation and confirmation.

## Deployment

The Vercel project is connected to this repository. Changes pushed to `main` trigger a production deployment.
