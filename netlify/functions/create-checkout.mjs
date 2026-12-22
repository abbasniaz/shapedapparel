// Stripe Checkout session creator (Netlify Function).
// Requires STRIPE_SECRET_KEY in Netlify environment variables.
// Prices are defined server-side so they cannot be tampered with in the browser.
const CATALOG = {
  1: { name: "Intent Essential Tee", price: 2800 },
  2: { name: "Statement Tee", price: 3200 },
  3: { name: "Intent Pullover Hoodie", price: 5800 },
  4: { name: "Built Crewneck", price: 5200 },
  5: { name: "Studio Oversized Tee", price: 3500 },
  6: { name: "Core Zip Hoodie", price: 6400 },
  7: { name: "Utility Work Shirt", price: 4600 },
  8: { name: "Corporate Polo", price: 4200 }
};
const SIZES = new Set(["S", "M", "L", "XL"]);
const FREE_SHIPPING_OVER = 10000; // $100.00 in cents
const STANDARD_SHIPPING = 795; // $7.95 in cents

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return json(503, { error: "Online payment is being activated" });

  let payload;
  try { payload = await req.json(); } catch { return json(400, { error: "Invalid request" }); }
  const items = Array.isArray(payload?.items) ? payload.items : [];
  if (!items.length || items.length > 50) return json(400, { error: "Your bag is empty" });

  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("payment_method_types[0]", "card");
  params.set("billing_address_collection", "auto");
  params.set("phone_number_collection[enabled]", "true");
  params.set("shipping_address_collection[allowed_countries][0]", "US");
  params.set("shipping_address_collection[allowed_countries][1]", "CA");
  const origin = new URL(req.url).origin;
  params.set("success_url", `${origin}/thank-you.html?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${origin}/#shop`);

  let subtotal = 0;
  const summary = [];
  for (let idx = 0; idx < items.length; idx++) {
    const item = items[idx];
    const product = CATALOG[item?.id];
    const qty = Number(item?.qty);
    if (!product || !Number.isInteger(qty) || qty < 1 || qty > 99) {
      return json(400, { error: "One item in your bag is invalid" });
    }
    const size = item.size && SIZES.has(item.size) ? item.size : null;
    subtotal += product.price * qty;
    summary.push(`${product.name}${size ? ` (${size})` : ""} x${qty}`);
    params.set(`line_items[${idx}][quantity]`, String(qty));
    params.set(`line_items[${idx}][price_data][currency]`, "usd");
    params.set(`line_items[${idx}][price_data][unit_amount]`, String(product.price));
    params.set(`line_items[${idx}][price_data][product_data][name]`,
      size ? `${product.name} — Size ${size}` : product.name);
  }

  const shipping = subtotal >= FREE_SHIPPING_OVER ? 0 : STANDARD_SHIPPING;
  params.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  params.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(shipping));
  params.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "usd");
  params.set("shipping_options[0][shipping_rate_data][display_name]",
    shipping === 0 ? "Free standard shipping" : "Standard shipping");
  params.set("metadata[items]", summary.join("; ").slice(0, 500));
  params.set("metadata[source]", "shapedapparel-website");

  const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secret}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: params.toString()
  });
  const session = await stripeRes.json().catch(() => ({}));
  if (!stripeRes.ok || !session.url) {
    console.error("Stripe checkout error", session?.error?.message || stripeRes.status);
    return json(502, { error: "Secure checkout could not start" });
  }
  return json(200, { url: session.url });
};
