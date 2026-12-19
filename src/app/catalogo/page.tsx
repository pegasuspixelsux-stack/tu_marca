import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogPage } from "@/components/CatalogPage";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = { title: "Catálogo | Tu marca" };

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
