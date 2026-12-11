import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const SITE = "https://www.nsquareinnovators.com";
const HOME_TITLE = "NSquare Innovators | AI Forecasting, Hiring & Interview Prep";
const HOME_DESC =
  "NSquare Innovators builds AI products for smarter decisions: PredictaX demand forecasting, GenieHire AI hiring, Pass98 mock interviews & Manthan 360 UPSC prep.";

// Extra pages of the single-page app that need their own title/description in the
// HTML itself, so Google, Bing, LinkedIn, WhatsApp etc. see the right text
// without running JavaScript. Each becomes dist/<file> and is served via vercel.json.
const PAGES = [
  {
    file: "predictax.html",
    path: "/predictaX",
    title: "PredictaX | AI Demand Forecasting Software – NSquare",
    description:
      "PredictaX turns your sales data into AI demand forecasts, so you know what to stock, when to stock it and how to price it. For retail, automotive and more.",
    image: `${SITE}/media/px/logo.png`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "PredictaX",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "AI demand forecasting and scenario planning that turns sales data into clear plans for stock, timing and pricing.",
      url: `${SITE}/predictaX`,
      publisher: { "@type": "Organization", name: "NSquare Innovators", url: `${SITE}/` },
    },
  },
];

function seoPages() {
  return {
    name: "seo-pages",
    apply: "build",
    enforce: "post",
    generateBundle(_, bundle) {
      const index = bundle["index.html"];
      if (!index) return;
      const base = String(index.source);
      for (const p of PAGES) {
        const url = `${SITE}${p.path}`;
        let html = base
          .split(HOME_TITLE).join(p.title)
          .split(HOME_DESC).join(p.description)
          .split(`content="${SITE}/media/logo.png"`).join(`content="${p.image}"`)
          .replace(`<link rel="canonical" href="${SITE}/" />`, `<link rel="canonical" href="${url}" />`)
          .replace(`<meta property="og:url" content="${SITE}/" />`, `<meta property="og:url" content="${url}" />`);
        html = html.replace(
          "</head>",
          `  <script type="application/ld+json">${JSON.stringify(p.jsonLd)}</script>\n  </head>`
        );
        this.emitFile({ type: "asset", fileName: p.file, source: html });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), seoPages()],
});
