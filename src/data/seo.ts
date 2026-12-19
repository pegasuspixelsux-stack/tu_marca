/** Datos de SEO y de las vistas previas al compartir el sitio (Open Graph, Twitter, buscadores). */
export const seo = {
  siteName: "Merkado",
  tagline: "Tu súper de barrio, a domicilio",
  title: "Merkado | Tu súper de barrio, a domicilio",
  description:
    "Merkado: frutas, verduras, lácteos, panadería, bebidas, carnicería y almacén con envío a domicilio en el día. Pedí online, envío gratis desde $U 2.500 y entregas de 6 a 12 h.",
  keywords: [
    "supermercado online",
    "súper a domicilio",
    "compras de supermercado",
    "frutas y verduras",
    "lácteos",
    "panadería",
    "carnicería",
    "envío gratis",
    "mayorista",
    "Uruguay",
    "Merkado",
  ],
  locale: "es_UY",
  language: "es-UY",
  /** Imagen para compartir (1200 x 630), hecha con Remotion en tools/og. */
  image: { url: "/og.jpg", width: 1200, height: 630, alt: "Merkado: tu súper de barrio, a domicilio. Envío gratis desde $U 2.500." },
};

/** Dirección pública del sitio. Definí NEXT_PUBLIC_SITE_URL con el dominio real (por ejemplo https://merkado.com.uy). */
export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
