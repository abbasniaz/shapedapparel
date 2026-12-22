# SHAPED Apparel Website

Premium custom apparel storefront ("Built by Intent") with shop, cart,
Stripe Checkout, quote form and Design Studio. Hosted on Netlify.

## Deploy
1. Connect this GitHub repository to Netlify. No build command is required;
   the publish directory is `.` and functions live in `netlify/functions`.
2. In Netlify, add the environment variable `STRIPE_SECRET_KEY`
   (Site settings → Environment variables) using the secret key from the
   Stripe Dashboard. Never commit this key to the repository.
3. Test checkout first with a Stripe test-mode key (`sk_test_...`) and card
   `4242 4242 4242 4242`, then switch to the live key (`sk_live_...`).

## Payments
- Checkout is handled by `netlify/functions/create-checkout.mjs`, which
  creates a Stripe Checkout Session. Card, Apple Pay and Google Pay are
  available through Stripe; card details never touch this site.
- Prices are defined server-side in that function AND in `script.js` for
  display. Keep both in sync when prices change.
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
