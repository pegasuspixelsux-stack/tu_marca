"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { useData } from "@/context/DataContext";
import { money } from "@/lib/format";
import { adjustmentUrl, awaitingAuthorization, confirmationRequestUrl, deliveryLabel, itemsTotal, orderTotal, qty } from "@/lib/order";
import type { Order, OrderItem } from "@/lib/types";
import { button, primaryButton } from "@/components/admin/ui";

/** Productos que se venden por peso o volumen: la cantidad real casi nunca es exacta. */
const byWeight = (unit: string) => /\b(kg|g|gr|lb|l|lt|litros?)\b/i.test(unit);

/**
 * Detalle editable del pedido: el operador cambia cantidades (pesos reales) y el precio se recalcula
 * al instante. Al guardar puede avisarle al cliente por WhatsApp con lo que cambió y el nuevo total.
 */
export function AdjustOrder({ order }: { order: Order }) {
  const { adjustOrder, authorizeOrder, requestConfirmation, skipConfirmation } = useData();
  const locked = order.status === "Entregado" || order.status === "Cancelado";
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(order.items.map((i) => [i.id, String(i.quantity)])));
  const [note, setNote] = useState(order.adjusted?.note ?? "");

  const parsed = (i: OrderItem) => {
    const n = Number(String(values[i.id] ?? "").replace(",", "."));
    return Number.isFinite(n) && n > 0 ? Math.round(n * 1000) / 1000 : 0;
  };
  const items = order.items.map((i) => ({ ...i, quantity: parsed(i) })).filter((i) => i.quantity > 0);
  const subtotal = itemsTotal(items);
  const tax = order.tax !== undefined && order.taxRate ? Math.round((subtotal * order.taxRate) / 100) : order.tax;
  const draft: Order = { ...order, items, tax };
  const total = orderTotal(draft);
  const before = orderTotal(order);
  const changed = items.length !== order.items.length || items.some((i) => i.quantity !== order.items.find((x) => x.id === i.id)?.quantity);

  function save(notify: boolean) {
    const next = adjustOrder(order.id, items, note, notify);
    if (notify && next) window.open(adjustmentUrl(next, before), "_blank", "noopener,noreferrer");
  }

  return (
    <div>
      <ul className="divide-y divide-line border-y border-line">
        {order.items.map((i) => {
          const q = parsed(i);
          const asked = i.orderedQuantity ?? i.quantity;
          return (
            <li key={i.id} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2">
              <div className="min-w-0 basis-full sm:flex-1 sm:basis-44">
                <p>{i.name} <span className="text-muted">({i.unit})</span></p>
                {asked !== q && <p className="text-sm text-muted">Pidió {qty(asked)}</p>}
              </div>
              {locked ? (
                <span className="price">{qty(i.quantity)}</span>
              ) : (
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={byWeight(i.unit) ? 0.05 : 1}
                  value={values[i.id] ?? ""}
                  onChange={(e) => setValues({ ...values, [i.id]: e.target.value })}
                  aria-label={`Cantidad de ${i.name}`}
                  className="field w-24 text-center"
                />
              )}
              <span className="price w-24 shrink-0 text-right">{money(i.price * q)}</span>
            </li>
          );
        })}
      </ul>

      {!locked && (
        <div className="mt-3">
          <label htmlFor="adjust-note" className="mb-1 block">Nota para el cliente (opcional)</label>
          <input id="adjust-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ej.: la pieza pesó un poco más" className="field" />
        </div>
      )}

      <dl className="mt-4 tabular-nums">
        <div className="price flex justify-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
        {tax ? <div className="price flex justify-between"><dt>IVA ({order.taxRate}%)</dt><dd>{money(tax)}</dd></div> : null}
        <div className="price flex justify-between"><dt>Envío</dt><dd>{deliveryLabel(order)}</dd></div>
        <div className="price flex justify-between font-display text-xl font-medium"><dt>Total</dt><dd>{money(total)}</dd></div>
        {total !== before && <p className="mt-1 text-right text-sm text-muted">Antes {money(before)}</p>}
      </dl>

      {!locked && (
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" disabled={!changed || items.length === 0} onClick={() => save(true)} className={`${primaryButton} inline-flex items-center gap-2 disabled:opacity-50`}>
            <MessageCircle aria-hidden className="size-5" /> Guardar y avisar al cliente
          </button>
          <button type="button" disabled={!changed || items.length === 0} onClick={() => save(false)} className={`${button} box disabled:opacity-50`}>
            Solo guardar
          </button>
        </div>
      )}
      {/* Opcional: sirve para cualquier pedido, ajustado o no. */}
      {!locked && !awaitingAuthorization(order) && (
        <button
          type="button"
          disabled={changed}
          title={changed ? "Guardá los cambios primero" : undefined}
          onClick={() => {
            window.open(confirmationRequestUrl(order), "_blank", "noopener,noreferrer");
            requestConfirmation(order.id);
          }}
          className={`${button} box mt-2 inline-flex items-center gap-2 disabled:opacity-50`}
        >
          <MessageCircle aria-hidden className="size-5" /> Pedir confirmación por WhatsApp (opcional)
        </button>
      )}
      {awaitingAuthorization(order) && (
        <div className="mt-4 rounded-lg bg-[#fef9c3] p-3 text-[#713f12]">
          <p className="font-semibold">Esperando la confirmación del cliente por WhatsApp</p>
          <p className="text-sm">Hasta que responda CONFIRMO (o autorice desde Mis pedidos) no se confirma ni se cobra. Pedirla es opcional: podés seguir sin ella.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" onClick={() => authorizeOrder(order.id, "operador")} className="press min-h-11 rounded-xl bg-[#16a34a] px-4 text-sm font-semibold text-white hover:brightness-95">
              Registrar confirmación recibida
            </button>
            <button type="button" onClick={() => skipConfirmation(order.id)} className="press min-h-11 rounded-xl bg-white px-4 text-sm font-semibold text-black">
              Seguir sin confirmación
            </button>
          </div>
        </div>
      )}
      {order.authorization && (
        <p className="mt-3 text-sm font-semibold text-[#14532d]">
          Autorizado por {order.authorization.by === "cliente" ? "el cliente" : "el cliente (registrado por un operador)"} el {new Date(order.authorization.at).toLocaleString("es-UY")}.
        </p>
      )}
      {order.adjusted && (
        <p className="mt-3 text-sm text-secondary">
          Ajustado el {new Date(order.adjusted.at).toLocaleString("es-UY")}{order.adjusted.notified ? ", cliente avisado por WhatsApp" : ", sin avisar al cliente"}.
        </p>
      )}
    </div>
  );
}
