"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Catalog } from "@/components/Catalog";
import { CategoryPills } from "@/components/CategoryPills";
import { categories } from "@/data/products";
import { catalogUrl, categoryFilter, searchQuery } from "@/lib/searchQuery";
import type { Filter } from "@/components/Storefront";

/** Catálogo completo. Se abre con la categoría o la búsqueda de la dirección (?categoria=…&q=…). */
export function CatalogPage() {
  const params = useSearchParams();
  const query = searchQuery.useValue();
  const category = categoryFilter.useValue() as Filter;

  // Solo al entrar: una dirección sin filtros muestra todo; con filtros, los carga.
  // (Si el visitante ya escribió en el buscador del encabezado, se respeta lo que escribió.)
  useEffect(() => {
    const q = params.get("q") ?? "";
    const wanted = params.get("categoria") ?? "";
    const cat = (categories as readonly string[]).includes(wanted) ? wanted : "Todos";
    if (!q && cat === "Todos") {
      searchQuery.set("");
      categoryFilter.set("Todos");
      return;
    }
    if (!searchQuery.get().startsWith(q) || !q) searchQuery.set(q);
    categoryFilter.set(cat);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (c: Filter) => {
    categoryFilter.set(c);
    window.history.replaceState(null, "", catalogUrl(searchQuery.get(), c));
  };

  return (
    <div className="min-h-[70dvh] bg-surface">
      <main className="mx-auto max-w-[1440px] px-4 pt-6 pb-4 md:pt-8">
        <h1 className="mb-1 text-xl font-bold tracking-tight uppercase md:text-2xl">Catálogo</h1>
        <CategoryPills value={category} onChange={choose} />
        <Catalog
          query={query}
          category={category}
          onReset={() => {
            searchQuery.set("");
            choose("Todos");
          }}
        />
      </main>
    </div>
  );
}
