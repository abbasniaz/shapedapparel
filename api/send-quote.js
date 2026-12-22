// Deprecated: quote requests are handled by the Formspree form in index.html.
// This endpoint is intentionally disabled so no placeholder sender is used.
export default function handler(req, res) {
  return res.status(410).json({ error: "Gone. Please use the quote form on the website." });
}
