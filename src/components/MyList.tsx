"use client";

import Link from "next/link";
import { Heart, Minus, Plus, RotateCcw, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCatalog } from "@/context/CatalogContext";
import { useData } from "@/context/DataContext";
import { useUI } from "@/context/UIContext";
import { useWholesale } from "@/context/WholesaleContext";
import { setFavorite, useFavorites } from "@/lib/favorites";
import { money } from "@/lib/format";
import { lastOrder, orderLines, resolveLine, type Lines } from "@/lib/quickOrder";
import { ProductThumb } from "@/components/ProductThumb";

const stepper = "press grid size-9 shrink-0 place-items-center rounded-lg";

/** Lista diaria o de favoritos de cada mayorista: la arma el cliente, se pide con un clic o se modifica antes de pedir. */
export function MyList() {
  const { client, tiers } = useWholesale();
  const { products } = useCatalog();
  const { orders } = useData();
  const { setQuantity } = useCart();
  const { openCart, openWholesale } = useUI();
  const favorites = useFavorites(client?.id);

  if (!client) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <Heart aria-hidden className="mx-auto size-10 text-secondary" />
        <h1 className="mt-4 text-2xl font-bold uppercase tracking-tight">Mi lista diaria</h1>
        <p className="mt-3 text-muted">Cada cuenta mayorista tiene su propia lista de productos habituales para pedir con un solo clic. Ingresá con tu cuenta mayorista para verla.</p>
        <button type="button" onClick={openWholesale} className="press mt-6 min-h-12 rounded-lg bg-brand-dark px-6 font-semibold text-white hover:bg-brand-mid">
          Acceso mayorista
        </button>
      </main>
    );
  }

  const entries = Object.entries(favorites);
  const rows = entries.map(([key, quantity]) => ({ key, quantity, line: resolveLine(key, quantity, products, client, tiers) }));
  const available = rows.flatMap((r) => (r.line ? [r.line] : []));
  const total = available.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
  const last = lastOrder(orders, client.id);

  // Un clic: la lista pasa al carrito (editable) y se abre para confirmar el pedido.
  function order(lines: Lines) {
    for (const [key, quantity] of Object.entries(lines)) {
      if (resolveLine(key, quantity, products, client, tiers)) setQuantity(key, quantity);
    }
    openCart();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 md:py-12">
      <h1 className="text-2xl font-bold uppercase tracking-tight">Mi lista diaria</h1>
      <p className="mt-1 text-muted">
        {client.name}. Los productos que guardes con el corazón en el <Link href="/catalogo" className="text-secondary underline underline-offset-4">catálogo</Link> aparecen acá con su cantidad habitual.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          disabled={available.length === 0}
          onClick={() => order(favorites)}
          className="press flex min-h-12 items-center gap-2 rounded-lg bg-brand-dark px-5 font-semibold text-white hover:bg-brand-mid disabled:opacity-50"
        >
          <ShoppingCart aria-hidden className="size-5" /> Pedir mi lista ({available.length})
        </button>
        <button
          type="button"
          disabled={!last}
          onClick={() => order(orderLines(last))}
          className="press flex min-h-12 items-center gap-2 rounded-lg bg-brand-light px-5 font-semibold text-black disabled:opacity-50"
        >
          <RotateCcw aria-hidden className="size-5" /> Repetir último pedido
        </button>
        <Link href="/catalogo" className="press flex min-h-12 items-center rounded-lg box bg-white px-5 font-semibold">Agregar productos</Link>
      </div>

      {entries.length === 0 ? (
        <p className="mt-8 rounded-lg box bg-white p-6 text-center text-muted">
          Tu lista está vacía. En el catálogo, tocá el corazón de un producto para guardarlo con su cantidad.
        </p>
      ) : (
        <>
          <ul className="mt-6 space-y-2">
            {rows.map(({ key, quantity, line }) => (
              <li key={key} className="flex items-center gap-3 rounded-lg box bg-white p-2">
                {line ? <ProductThumb product={line.product} className="size-16" iconClass="size-7" /> : <div className="size-16 shrink-0 rounded-lg bg-surface" />}
                <div className="min-w-0 flex-1">
                  {line ? (
                    <>
                      <p className="truncate font-card font-semibold">{line.product.name}</p>
                      <p className="text-sm text-muted">{line.option.label} · {money(line.unitPrice)}</p>
                    </>
                  ) : (
                    <p className="text-sm text-muted">Producto sin stock o ya no disponible</p>
                  )}
                </div>
                {line && (
                  <div className="flex items-center gap-1 rounded-lg bg-brand-light p-0.5">
                    <button type="button" onClick={() => setFavorite(client.id, key, quantity - 1)} aria-label={`Quitar uno de ${line.product.name}`} className={`${stepper} bg-white`}>
                      <Minus aria-hidden className="size-4" />
                    </button>
                    <output aria-label={`Cantidad de ${line.product.name}`} className="price w-8 text-center">{quantity}</output>
                    <button type="button" onClick={() => setFavorite(client.id, key, quantity + 1)} aria-label={`Agregar uno de ${line.product.name}`} className={`${stepper} bg-brand-dark text-white`}>
                      <Plus aria-hidden className="size-4" />
                    </button>
                  </div>
                )}
                <button type="button" onClick={() => setFavorite(client.id, key, 0)} aria-label={line ? `Sacar ${line.product.name} de la lista` : "Sacar de la lista"} className="press grid size-10 shrink-0 place-items-center rounded-lg text-muted hover:text-black">
                  <Trash2 aria-hidden className="size-5" />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-right text-lg">Total estimado: <span className="price font-bold">{money(total)}</span></p>
        </>
      )}
    </main>
  );
}
