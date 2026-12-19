"use client";

import Image from "next/image";
import { faqs, policies } from "@/data/content";
import { store } from "@/data/store";
import { categories, categoryDescriptions, type Category } from "@/data/products";
import { CategoryIcon } from "@/components/CategoryIcons";
import { About } from "@/components/About";
import { Accordion } from "@/components/Accordion";
import { Catalog } from "@/components/Catalog";
import { MobileCollapse } from "@/components/MobileCollapse";
import { Contact } from "@/components/Contact";
import { BestSellers, Featured, LatestArrivals, Recommended } from "@/components/Featured";
import { InfoBoxes } from "@/components/InfoBoxes";
import { Footer } from "@/components/Footer";
import { PromoBanner } from "@/components/PromoBanner";
import { categoryFilter, searchQuery } from "@/lib/searchQuery";

/** Foto de fondo de cada categoría. Las cuatro nuevas reutilizan fotos existentes hasta tener las propias. */
const categoryImages: Record<Category, string> = {
  "Frutas y Verduras": "/backgrounds/frutas.jpg",
  "Lácteos": "/backgrounds/oferta-lacteos.jpg",
  "Panadería": "/backgrounds/oferta-panaderia.jpg",
  "Bebidas": "/backgrounds/oferta-bebidas.jpg",
  "Carnicería": "/backgrounds/oferta-carniceria.jpg",
  "Almacén": "/backgrounds/gondola.jpg",
  "Congelados": "/backgrounds/mercado.jpg",
  "Limpieza": "/backgrounds/gondola.jpg",
  "Perfumería": "/backgrounds/mercado.jpg",
  "Mascotas": "/backgrounds/cosecha.jpg",
};

export type Filter = Category | "Todos";

export function Storefront() {
  const query = searchQuery.useValue();
  const setQuery = searchQuery.set;
  const category = categoryFilter.useValue() as Filter;
  const setCategory = (c: Filter) => categoryFilter.set(c);
  const showOffer = (offer: Category) => {
    setQuery("");
    setCategory(offer);
    document.getElementById("catalogo")?.scrollIntoView();
  };

  return (
    <>
      {/* Fondo gris azulado claro: las tarjetas blancas de producto se distinguen del fondo. */}
      <div className="relative isolate bg-surface">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-linear-to-b from-brand-light to-surface" />
      <main className="mx-auto max-w-[1440px] px-4 max-md:flex max-md:flex-col">
        <div className="max-md:-order-2"><PromoBanner onShop={showOffer} /></div>
        <ul aria-label="Categorías destacadas" className="mt-6 max-md:hidden grid grid-cols-2 gap-3 tl:grid-cols-4 lg:gap-4">
          {categories.slice(0, 4).map((c) => (
            <li key={c}>
              <button type="button" onClick={() => showOffer(c)} className="press relative isolate flex aspect-[2/1] w-full flex-col justify-between overflow-hidden rounded-lg bg-brand-dark p-4 text-left text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.5)]">
                <Image src={categoryImages[c]} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="-z-20 object-cover" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/40 to-black/10" />
                <span className="grid size-10 place-items-center rounded-lg bg-white/20 text-white">
                  <CategoryIcon name={c} className="size-6" />
                </span>
                <span>
                  <span className="block font-semibold">{c}</span>
                  <span className="line-clamp-1 text-sm text-white/90">{categoryDescriptions[c]}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <Featured />
        <InfoBoxes />
        <Recommended />
        <LatestArrivals />
        {/* Contiene la fila fija y el catálogo: la fila deja de fijarse al terminar los productos. */}
        <div>
        {/* La grilla "Nuestros productos" ya no se muestra sola: aparece al buscar o elegir una categoría. */}
        {(query.trim() || category !== "Todos") && (
          <Catalog
            query={query}
            category={category}
            onReset={() => {
              setQuery("");
              setCategory("Todos");
            }}
          />
        )}
        </div>
        <BestSellers />
        <section id="categorias" aria-labelledby="categorias-titulo" className="mt-10 max-md:-order-1 max-md:mt-6">
          <h2 id="categorias-titulo" className="mb-3 font-bold uppercase tracking-tight text-lg">Explorá el catálogo</h2>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-5 lg:gap-4">
            {categories.map((c) => (
              <li key={c}>
                <button type="button" onClick={() => showOffer(c)} className="press relative isolate flex aspect-square w-full flex-col items-start justify-between gap-3 overflow-hidden rounded-lg bg-brand-dark p-4 text-left font-semibold text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.5)]">
                  <Image src={categoryImages[c]} alt="" fill sizes="(min-width: 1024px) 20vw, 50vw" className="-z-20 object-cover" />
                  <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/35 to-black/10" />
                  <CategoryIcon name={c} className="size-10" />
                  <span>{c}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        {/* En móvil son franjas que se abren; en escritorio van sobre fondo blanco, como el pie. */}
        <div className="max-md:contents md:mt-20 md:bg-(--footer-bg) md:text-(--footer-fg) md:shadow-[0_0_0_100vmax_var(--footer-bg)] md:[clip-path:inset(0_-100vmax)]">
        <MobileCollapse title="Sobre Nosotros" className="max-md:mt-10"><About /></MobileCollapse>
        <MobileCollapse title="Preguntas frecuentes">
        <section id="preguntas" aria-labelledby="preguntas-titulo" className="max-md:mt-2 md:mt-20 lg:mt-28 md:mx-auto md:grid md:max-w-[1200px] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-start md:gap-12">
          <div className="mb-4 md:sticky md:top-[209px]">
            <h2 id="preguntas-titulo" className="font-bold uppercase tracking-tight text-lg max-md:hidden">Preguntas frecuentes</h2>
            <p className="mt-3 text-muted">
              ¿No encontrás lo que buscabas? Escribinos a <a href={`mailto:${store.email}`} className="text-secondary underline underline-offset-4 max-md:text-inherit">{store.email}</a> o llamanos al <span className="whitespace-nowrap">{store.phone}</span>. Te respondemos de {store.hours[0].days.toLowerCase()}, {store.hours[0].time}.
            </p>
          </div>
          <Accordion entries={[...policies, ...faqs]} />
        </section>
        </MobileCollapse>
        <MobileCollapse title="Contacto"><Contact /></MobileCollapse>
        </div>
      </main>
      </div>
      <Footer />
    </>
  );
}
