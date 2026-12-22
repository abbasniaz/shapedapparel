# SHAPED Apparel Website

Premium custom apparel storefront ("Built by Intent") with shop, cart,
Stripe Payment Links, quote form and Design Studio. Hosted on GitHub Pages:
https://abbasniaz.github.io/shapedapparel/

## Deploy
GitHub Pages serves the `main` branch root. Push to `main` and the site
updates automatically at https://abbasniaz.github.io/shapedapparel/

## Payments
- GitHub Pages cannot run a backend, so checkout uses Stripe Payment
  Links. Create one Payment Link per product in the Stripe Dashboard
  (live mode), enable shipping address collection, a size dropdown custom
  field and adjustable quantity, then paste each `https://buy.stripe.com/...`
  URL into `PAYMENT_LINKS` in `script.js`.
- Card details never touch this site; Stripe hosts the payment page.
- Keep product prices in Stripe in sync with `script.js`.
- Shipping: $7.95 standard, free on orders over $100 (see `policies.html`).
- Bulk/custom orders use the quote form (Formspree) and invoicing.

## Files
- `index.html`: homepage, shop, payment, quote form, contact
- `styles.css`: responsive design
- `script.js`: products, cart, Stripe checkout, quote generator
- `designer.html` / `designer.css` / `designer.js`: Design Studio
- `policies.html`: privacy, shipping, returns, terms
- `thank-you.html`: post-payment confirmation
- `success.html`: quote-request confirmation
- `netlify/functions/create-checkout.mjs`: Stripe Checkout backend

## Contact shown on site
- Email: abbasniaz99@gmail.com
- WhatsApp: +1 626 944 3531
