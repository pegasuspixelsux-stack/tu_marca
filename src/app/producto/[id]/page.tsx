import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { ProductDetail } from "@/components/ProductDetail";
import type { Metadata } from "next";
import { connection } from "next/server";
import { seedProducts } from "@/data/products";
import { seo } from "@/data/seo";

export function generateStaticParams() {
  return seedProducts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = seedProducts.find((p) => p.id === id);
  if (!product) return { title: "Producto", robots: { index: false } };
  const description = `${product.name} (${product.unit}) en Merkado, a $U ${product.price}. ${product.category} con envío a domicilio en el día.`;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/producto/${id}` },
    openGraph: { type: "website", title: `${product.name} | Merkado`, description, url: `/producto/${id}`, images: [seo.image] },
    twitter: { card: "summary_large_image", title: `${product.name} | Merkado`, description, images: [seo.image.url] },
  };
}

// El título y la descripción dependen del producto de la dirección (params): se resuelven al pedir la página.
// Este marcador avisa a Next.js que eso es intencional y deja el resto de la página en el armazón estático.
async function Connection() {
  await connection();
  return null;
}

function DynamicMarker() {
  return (
    <Suspense fallback={null}>
      <Connection />
    </Suspense>
  );
}

export default function ProductPage() {
  return (
    <>
      <Suspense fallback={<main className="min-h-[60dvh] p-6 text-muted">Cargando producto…</main>}>
        <ProductDetail />
      </Suspense>
      {/* Mismo pie que el inicio, separado del contenido. */}
      {/* El pie usa hooks de cliente (ruta y sesión): necesita su propio Suspense en una ruta dinámica. */}
      <Suspense>
        <div className="mt-16 md:mt-24">
          <Footer />
        </div>
      </Suspense>
      <DynamicMarker />
    </>
  );
}
