"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCatalog } from "@/context/CatalogContext";
import type { Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const INTERVAL = 5000;

/** Carrusel de productos: 2,5 columnas en móvil, 3,5 en tablet, 4,5, 5,5 y 6,5 al crecer la pantalla. Solo avanza solo si `auto`. */
export function ProductScroller({ id, title, items, auto = false, flat = false }: { id: string; title: string; items: Product[]; auto?: boolean; flat?: boolean }) {
  const track = useRef<HTMLUListElement>(null);
  const [held, setHeld] = useState(false);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    if (!auto || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => step(1), INTERVAL);
    return () => clearInterval(timer);
  }, [held, auto]);

  if (items.length === 0) return null;

  return (
    <section
      id={id}
      aria-roledescription="carrusel"
      aria-labelledby={`${id}-titulo`}
      className="mt-10"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 id={`${id}-titulo`} className="font-bold uppercase tracking-tight text-lg">{title}</h2>
        <div className="flex items-center gap-1">
          <Link href="/catalogo" className="mr-1 text-sm font-semibold text-secondary underline underline-offset-4">Ver todo</Link>
          <button type="button" aria-label="Anteriores" onClick={() => step(-1)} className="press grid size-9 place-items-center rounded-full text-black/35 hover:bg-black/5 hover:text-black focus-visible:text-black">
            <ChevronLeft aria-hidden className="size-5" strokeWidth={1.5} />
          </button>
          <button type="button" aria-label="Siguientes" onClick={() => step(1)} className="press grid size-9 place-items-center rounded-full text-black/35 hover:bg-black/5 hover:text-black focus-visible:text-black">
            <ChevronRight aria-hidden className="size-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <ul
        ref={track}
        className={`no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto [&>li]:w-[calc((100%-24px)/2.5)] [&>li]:shrink-0 [&>li]:snap-start md:[&>li]:w-[calc((100%-36px)/3.5)] tl:[&>li]:w-[calc((100%-48px)/4.5)] lg:[&>li]:w-[calc((100%-60px)/5.5)] lp:[&>li]:w-[calc((100%-72px)/6.5)] ${flat ? "[&>li]:shadow-none" : ""}`}
      >
        {items.map((p) => (
          <ProductCard key={p.id} product={p} view="grid" hideArrow toCatalog />
        ))}
      </ul>
    </section>
  );
}

const inStock = (products: Product[]) => products.filter((p) => p.inStock);

/** Destacados: productos en oferta primero. */
export function Featured() {
  const { products } = useCatalog();
  const items = [...inStock(products)].sort((a, b) => Number(!!b.was) - Number(!!a.was)).slice(0, 18);
  return <ProductScroller id="destacados" title="Destacados" items={items} auto flat />;
}

/** Sin datos de ventas todavía: se toma un producto de cada dos del catálogo. */
export function BestSellers() {
  const { products } = useCatalog();
  const items = inStock(products).filter((_, i) => i % 2 === 0).slice(0, 18);
  return <ProductScroller id="mas-vendidos" title="Más vendidos" items={items} />;
}

/** Recomendados: los productos sin oferta, para variar respecto de Destacados. */
export function Recommended() {
  const { products } = useCatalog();
  const items = inStock(products).filter((p) => !p.was).slice(0, 18);
  return <ProductScroller id="recomendados" title="Recomendados" items={items} />;
}

/** Últimas novedades: los productos agregados al final del catálogo. */
export function LatestArrivals() {
  const { products } = useCatalog();
  const items = inStock(products).slice(-18).reverse();
  return <ProductScroller id="novedades" title="Últimas novedades" items={items} />;
}
