import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogPage } from "@/components/CatalogPage";
import { Footer } from "@/components/Footer";
import { seo } from "@/data/seo";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Todo el catálogo de Merkado: frutas, verduras, lácteos, panadería, bebidas, carnicería y almacén. Buscá por nombre o categoría y pedí con envío a domicilio.",
  alternates: { canonical: "/catalogo" },
  openGraph: { title: "Catálogo | Merkado", description: "Buscá por nombre o categoría y pedí con envío a domicilio.", url: "/catalogo", images: [seo.image] },
};

export default function Page() {
  return (
    <>
      <Suspense fallback={<main className="min-h-[60dvh] p-6 text-muted">Cargando catálogo…</main>}>
        <CatalogPage />
      </Suspense>
      <Suspense>
        <div className="mt-16 md:mt-24">
          <Footer />
        </div>
      </Suspense>
    </>
  );
}
