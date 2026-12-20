"use client";

import { TabHeader } from "@/components/admin/ui";

const base = [
  { name: "Blanco", hex: "#FFFFFF", token: "--white", cls: "bg-white text-black", uses: "Fondos de tarjetas, barra superior y pie de página por defecto, y texto sobre azul o negro." },
  { name: "Negro", hex: "#000000", token: "--black", cls: "bg-black text-white", uses: "Texto, franja superior de avisos y detalles. También la barra superior y el pie si se configuran en negro." },
];
const blues = [
  { name: "Azul oscuro", hex: "#1E3A8A", token: "--blue-dark", cls: "bg-brand-dark text-white", uses: "Botones, íconos, cajas de íconos y botón de sumar." },
  { name: "Azul medio", hex: "#1D4ED8", token: "--blue-mid", cls: "bg-brand-mid text-white", uses: "Acentos, estados al pasar el cursor y tonos alternos del carrusel." },
  { name: "Azul claro", hex: "#BAE6FD", token: "--blue-light", cls: "bg-brand-light text-black", uses: "Contador de cantidad, resaltados y degradado de la portada." },
];
const fonts = [
  { role: "Títulos", family: "Poppins", weight: "Negrita 700", cls: "font-title font-bold uppercase tracking-tight text-xl", sample: "Destacados · Comprar por categoría", token: "font-title" },
  { role: "Tarjetas", family: "Inter", weight: "Seminegrita 600", cls: "font-card font-semibold text-base", sample: "Manzana roja · 1 kg · $ 120", token: "font-card" },
  { role: "Cuerpo", family: "Inter", weight: "Normal 400", cls: "font-body text-base", sample: "Te lo llevamos en el día. Precios especiales para comercios y empresas.", token: "font-body" },
  { role: "Resto del texto", family: "DM Sans", weight: "Medio 500", cls: "font-ui font-medium text-sm", sample: "Menú, botones, etiquetas, campos y texto pequeño", token: "font-ui" },
];

function Swatch({ name, hex, token, cls, uses }: (typeof base)[number]) {
  return (
    <li className="overflow-hidden rounded-lg box">
      <div className={`flex h-24 items-end p-3 ${cls} ${name === "Blanco" ? "border-b border-line" : ""}`}>
        <span className="font-title text-lg font-bold">{name}</span>
      </div>
      <dl className="space-y-1 p-3 text-sm">
        <div className="flex justify-between gap-2"><dt className="text-muted">Hex</dt><dd className="font-medium">{hex}</dd></div>
        <div className="flex justify-between gap-2"><dt className="text-muted">Variable</dt><dd className="font-medium">{token}</dd></div>
        <p className="pt-1 text-muted">{uses}</p>
      </dl>
    </li>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h3 className="mb-3 text-lg font-bold uppercase tracking-tight">{title}</h3>
      {children}
    </section>
  );
}

/** Guía de marca: documenta el sistema que usa todo el sitio. Los ejemplos usan las mismas variables y clases que la tienda. */
export function BrandTab() {
  return (
    <div className="pb-10">
      <TabHeader title="Guía de marca" />
      <p className="max-w-prose text-muted">
        Dos colores base (blanco y negro) y tres azules de detalle. Todo lo demás se obtiene mezclando o dando transparencia a estos cinco; no se agregan colores nuevos.
      </p>

      <p className="mt-2 max-w-prose text-muted">
        La barra de navegación superior y el pie de página son blancos con texto negro por defecto. Se cambian en <code>src/data/theme.ts</code> con <code>&quot;black&quot;</code>, <code>&quot;white&quot;</code> o cualquier color hexadecimal; el color del texto se elige solo para que siempre contraste.
      </p>

      <Section title="Colores base">
        <ul className="grid gap-3 sm:grid-cols-2">{base.map((c) => <Swatch key={c.name} {...c} />)}</ul>
      </Section>

      <Section title="Azules de detalle">
        <ul className="grid gap-3 sm:grid-cols-3">{blues.map((c) => <Swatch key={c.name} {...c} />)}</ul>
        <p className="mt-3 text-sm text-muted">
          Texto atenuado: negro al 65 %. Fondos suaves y bordes: azul claro mezclado con blanco. Única excepción fuera de la paleta: el rojo de los mensajes de error en formularios, por accesibilidad.
        </p>
        <p className="mt-2 flex items-center gap-2 text-sm"><span className="size-4 rounded-full bg-danger" aria-hidden /> Error (#A5362B)</p>
      </Section>

      <Section title="Tipografía">
        <ul className="grid gap-3 md:grid-cols-2">
          {fonts.map((f) => (
            <li key={f.role} className="rounded-lg box p-4">
              <p className="text-sm text-muted">{f.role} · {f.family} · {f.weight} · <code>{f.token}</code></p>
              <p className={`mt-2 ${f.cls}`}>{f.sample}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Componentes">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg box p-4">
            <p className="mb-3 text-sm text-muted">Botones</p>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="press min-h-11 rounded-lg bg-brand-dark px-5 font-semibold text-white hover:bg-brand-mid">Principal</button>
              <button type="button" className="press min-h-11 rounded-lg bg-brand-light px-5 font-semibold text-black">Secundario</button>
              <button type="button" className="press min-h-11 rounded-lg bg-black px-5 font-semibold text-white">Oscuro</button>
            </div>
          </div>
          <div className="rounded-lg box p-4">
            <p className="mb-3 text-sm text-muted">Contador de cantidad</p>
            <div className="flex w-40 items-center justify-between rounded-lg bg-brand-light p-0.5">
              <span className="grid size-9 place-items-center rounded-lg bg-white text-lg font-semibold">−</span>
              <span className="price text-lg">2</span>
              <span className="grid size-9 place-items-center rounded-lg bg-brand-dark text-lg font-semibold text-white">+</span>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Reglas">
        <ul className="list-disc space-y-1 pl-5 text-muted">
          <li>Esquinas de 8 px en todas las cajas, tarjetas, botones, campos e imágenes. Solo los círculos (insignias, puntos) son redondos.</li>
          <li>Títulos de sección en mayúsculas, negrita y letras juntas.</li>
          <li>Texto negro sobre blanco o azul claro; texto blanco sobre negro y azul oscuro o medio.</li>
          <li>Las fotos llevan un degradado oscuro cuando hay texto encima.</li>
          <li>Las tarjetas son blancas sobre un fondo azul claro muy suave.</li>
        </ul>
      </Section>
    </div>
  );
}
