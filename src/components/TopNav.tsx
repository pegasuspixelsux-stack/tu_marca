"use client";

import { isStaff } from "@/lib/types";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, LogOut, Menu, Search, ShoppingCart, Tag, UserRound } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { useWholesale } from "@/context/WholesaleContext";
import { catalogUrl, categoryFilter, searchModal, searchQuery } from "@/lib/searchQuery";
import { categories } from "@/data/products";
import { SearchBar } from "@/components/SearchBar";
import { Modal } from "@/components/Modal";
import { AccessMenu } from "@/components/AccessMenu";
import { Logo } from "@/components/Logo";

function subscribeScroll(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
}

export function TopNav({ home = false, dashboard = false }: { home?: boolean; dashboard?: boolean }) {
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 8, () => false);
  const { count } = useCart();
  const { openCart, openMenu } = useUI();
  const { session, signOut } = useAuth();
  const { client } = useWholesale();
  const query = searchQuery.useValue();
  const router = useRouter();
  const pathname = usePathname();
  const searchOpen = searchModal.useValue();
  const chosen = categoryFilter.useValue();
  // Categorías y búsqueda llevan al catálogo, que es donde se hacen los pedidos.
  const inCatalog = pathname === "/catalogo";
  const pick = (c: string) => {
    categoryFilter.set(c);
    searchQuery.set("");
    if (inCatalog) window.history.replaceState(null, "", catalogUrl("", c));
    else router.push(catalogUrl("", c));
  };
  const onSearch = (v: string) => {
    searchQuery.set(v);
    if (inCatalog) {
      window.history.replaceState(null, "", catalogUrl(v, categoryFilter.get()));
    } else if (v.trim()) {
      categoryFilter.set("Todos");
      router.push(catalogUrl(v, "Todos"));
    }
  };

  return (
    <header
      data-scrolled={scrolled}
      data-home={home}
      // En el panel la barra superior es blanca (el menú lateral lleva el color de la configuración).
      style={dashboard ? ({ "--nav-bg": "#ffffff", "--nav-fg": "#000000" } as React.CSSProperties) : undefined}
      className="topbar sticky top-0 z-30 border-y border-current/15"
    >
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between gap-2 px-4">
        <div className={dashboard ? "flex items-center md:min-w-0" : ""}>
          <div className={dashboard ? "md:hidden" : ""}><Logo compact text="Tu marca" /></div>
          {dashboard && session && (
            <p className="hidden max-w-80 truncate text-xl md:block" title={session.name}>
              Hola, <span className="font-semibold">{session.name.split(" ")[0]}</span>
            </p>
          )}
        </div>
        {!dashboard && <SearchBar value={query} onChange={onSearch} className="mx-2 hidden max-w-xl min-w-0 flex-1 md:block" />}
        <div className="flex items-center gap-1">
          {session && !dashboard && (
            <p className="mr-1 hidden max-w-40 truncate text-sm md:block" title={session.name}>
              Hola, <span className="font-medium">{session.name.split(" ")[0]}</span>
            </p>
          )}
          <AccessMenu />
          {session && (
            <Link
              href={isStaff(session.role) ? "/dashboard" : "/pedidos"}
              aria-label={isStaff(session.role) ? "Panel" : "Mis pedidos"}
              className="press hidden size-11 place-items-center rounded-xl hover:bg-current/10 md:grid"
            >
              <UserRound aria-hidden className="size-6" />
            </Link>
          )}
          {client && (
            <Link href="/lista" aria-label="Mi lista diaria" title="Mi lista diaria" className="press grid size-11 place-items-center rounded-xl hover:bg-current/10">
              <Heart aria-hidden className="size-6" />
            </Link>
          )}
          {!dashboard && <button type="button" onClick={() => searchModal.set(true)} aria-label="Buscar productos" className="press grid size-11 place-items-center rounded-xl hover:bg-current/10 md:hidden">
            <Search aria-hidden className="size-6" />
          </button>}
          <button
            type="button"
            onClick={openCart}
            aria-label={`Abrir carrito, ${count} ${count === 1 ? "producto" : "productos"}`}
            className="press relative grid size-11 place-items-center rounded-xl hover:bg-current/10"
          >
            <ShoppingCart aria-hidden className="size-6" />
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.4, bounce: 0.4 }}
                data-testid="cart-count"
                className="absolute top-0.5 right-0.5 grid h-5 min-w-5 place-items-center rounded-full px-1 text-xs tabular-nums"
              >
                {count}
              </motion.span>
            )}
          </button>
          {dashboard && session && (
            <button type="button" onClick={() => signOut()} aria-label="Cerrar sesión" className="press flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-medium whitespace-nowrap hover:bg-current/10 md:px-3">
              <LogOut aria-hidden className="size-5" />
              <span className="hidden md:inline">Cerrar sesión</span>
            </button>
          )}
          <button type="button" onClick={openMenu} aria-label="Abrir menú" className="press grid size-11 place-items-center rounded-xl hover:bg-current/10 ">
            <Menu aria-hidden className="size-6" />
          </button>
        </div>
      </div>
      <Modal open={searchOpen} onClose={() => searchModal.set(false)} title="Buscar">
        <div className="space-y-3 p-4">
          <SearchBar value={query} onChange={onSearch} focusOnMount />
          <button
            type="button"
            onClick={() => {
              searchModal.set(false);
              if (!inCatalog) router.push(catalogUrl(query, "Todos"));
              else setTimeout(() => document.getElementById("catalogo")?.scrollIntoView(), 50);
            }}
            className="press min-h-12 w-full rounded-lg bg-brand-dark font-semibold text-white"
          >
            Ver resultados
          </button>
        </div>
      </Modal>
      {!dashboard && (
      <div className="border-t border-black/10 bg-white text-black">
      <nav aria-label="Categorías" className="no-scrollbar mx-auto flex h-[45px] max-w-[1440px] items-center gap-1 overflow-x-auto px-4 pb-[5px]">
        <button
          type="button"
          aria-pressed={inCatalog && chosen === "Ofertas"}
          onClick={() => pick("Ofertas")}
          className="press mr-2 flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-brand-dark px-3 text-sm font-bold tracking-tight whitespace-nowrap text-white uppercase aria-pressed:bg-black"
        >
          <Tag aria-hidden className="size-4" />
          Ofertas
        </button>
        {["Todos", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={inCatalog && chosen === c}
            onClick={() => pick(c)}
            className="press h-full shrink-0 px-3 text-sm font-medium whitespace-nowrap text-current/80 underline-offset-[10px] hover:text-current aria-pressed:font-bold aria-pressed:text-current aria-pressed:underline aria-pressed:decoration-current aria-pressed:decoration-2"
          >
            {c}
          </button>
        ))}
      </nav>
      </div>
      )}
    </header>
  );
}
