/** Datos de SEO y de las vistas previas al compartir el sitio (Open Graph, Twitter, buscadores). */
export const seo = {
  siteName: "Merkado",
  tagline: "La app de pedidos para tu mercado",
  title: "Merkado | App de pedidos online para mercados y almacenes",
  description:
    "Merkado es la app de pedidos online para mercados, súper y almacenes: catálogo con buscador, pedidos desde el celular, precios mayoristas por nivel, lista diaria para repetir pedidos y panel de administración. Hecha a medida y en español.",
  keywords: [
    "app para mercados",
    "tienda online para supermercado",
    "software para almacén",
    "pedidos online",
    "venta mayorista online",
    "panel de administración",
    "catálogo online",
    "app de pedidos",
    "Uruguay",
    "Merkado",
  ],
  locale: "es_UY",
  language: "es-UY",
  /** Imagen para compartir (1200 x 630), hecha con Remotion en tools/og. */
  image: { url: "/og.jpg", width: 1200, height: 630, alt: "Merkado: la app de pedidos online para tu mercado, con catálogo, precios mayoristas y panel de administración, con la portada de la app en un teléfono." },
};

/** Dirección pública del sitio. Definí NEXT_PUBLIC_SITE_URL con el dominio real (por ejemplo https://merkado.com.uy). */
export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
