"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Search, X } from "lucide-react";

let pending = false;

/** Hay dos buscadores (móvil arriba, escritorio bajo el banner); se enfoca el que se ve. */
export function focusSearch() {
  const input = [...document.querySelectorAll<HTMLInputElement>("input[data-home-search]")].find((el) => el.offsetParent !== null);
  window.scrollTo({ top: 0 });
  input?.focus({ preventScroll: true });
}

/** Pide el foco para cuando la portada vuelva a mostrarse. */
export function requestSearch() {
  pending = true;
}

export function SearchBar({ value, onChange, className = "", focusOnMount = false }: { value: string; onChange: (v: string) => void; className?: string; focusOnMount?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!pending) return;
    const frame = requestAnimationFrame(() => {
      pending = false;
      focusSearch();
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  // Dentro de una ventana el foco inicial lo toma el botón de cerrar; se pide el del campo un instante después.
  useEffect(() => {
    if (!focusOnMount) return;
    const timer = setTimeout(() => input.current?.focus({ preventScroll: true }), 120);
    return () => clearTimeout(timer);
  }, [focusOnMount]);

  return (
    <div role="search" className={className}>
      <div className="relative">
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" />
      <input
        ref={input}
        data-home-search
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Buscar productos por nombre o categoría"
        placeholder="Buscar productos o categorías"
        enterKeyHint="search"
        className="h-11 w-full rounded-2xl bg-white text-black ring-1 ring-black/15 pr-12 pl-12 text-base placeholder:text-muted"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange("");
            input.current?.focus();
          }}
          aria-label="Borrar búsqueda"
          className="press absolute top-0.5 right-0.5 grid size-11 place-items-center text-muted"
        >
          <X aria-hidden className="size-5" />
        </button>
      )}
      </div>
    </div>
  );
}
