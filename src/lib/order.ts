import { store } from "@/data/store";
import { money } from "@/lib/format";
import type { Order, OrderItem } from "@/lib/types";

export const itemsTotal = (items: OrderItem[]) => items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export const orderTotal = (order: Order) => itemsTotal(order.items) + (order.tax ?? 0) + order.delivery;

/** Texto de la línea de envío: retiro, gratis o el costo. */
export const deliveryLabel = (order: Pick<Order, "pickup" | "delivery">) =>
  order.pickup ? "Retiro en el local" : order.delivery ? money(order.delivery) : "Gratis";

/** Solo si el operador pidió confirmación: hasta que el cliente autoriza no se confirma ni se cobra. Pedirla es opcional. */
export const awaitingAuthorization = (o: Pick<Order, "confirmationRequestedAt" | "authorization">) => Boolean(o.confirmationRequestedAt && !o.authorization);

/** Cantidad con coma decimal y sin ceros de más (1,25). */
export const qty = (n: number) => n.toLocaleString("es-UY", { maximumFractionDigits: 3 });

/** Teléfono del cliente en formato internacional para WhatsApp (Uruguay: 598 y sin el 0 inicial). */
export function customerWhatsapp(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d.startsWith("598") ? d : `598${d.replace(/^0/, "")}`;
}

/** Aviso al cliente cuando un operador ajustó el pedido (pesos reales, faltantes). */
export function adjustmentText(order: Order, previousTotal: number, storeName: string = store.name) {
  const changed = order.items.filter((i) => i.orderedQuantity !== undefined && i.orderedQuantity !== i.quantity);
  return [
    `Hola ${order.customer}, ajustamos tu pedido ${order.id} en ${storeName}.`,
    ...changed.map((i) => `• ${i.name} (${i.unit}): pediste ${qty(i.orderedQuantity!)}, preparamos ${qty(i.quantity)}`),
    ...(order.adjusted?.note ? [`Nota: ${order.adjusted.note}`] : []),
    `Nuevo total: ${money(orderTotal(order))}${previousTotal !== orderTotal(order) ? ` (antes ${money(previousTotal)})` : ""}`,
    ...(order.payment ? [`Pago: ${order.payment}`] : []),
    "Si algo no te sirve, escribinos por acá.",
  ].join("\n");
}

/** Pedido de confirmación por WhatsApp: el resumen y el total para que el cliente responda CONFIRMO. */
export function confirmationText(order: Order, storeName: string = store.name) {
  return [
    `Hola ${order.customer}, te pedimos confirmar tu pedido ${order.id} en ${storeName}:`,
    ...order.items.map((i) => `• ${qty(i.quantity)} x ${i.name} (${i.unit}): ${money(i.price * i.quantity)}`),
    `Total: ${money(orderTotal(order))}`,
    ...(order.adjusted?.note ? [`Nota: ${order.adjusted.note}`] : []),
    "Respondé CONFIRMO para que lo preparemos.",
  ].join("\n");
}

export const confirmationRequestUrl = (order: Order, storeName?: string) =>
  `https://wa.me/${customerWhatsapp(order.phone)}?text=${encodeURIComponent(confirmationText(order, storeName))}`;

/** El cliente confirma el pedido ajustado escribiéndole a la tienda por WhatsApp. */
export const confirmUrl = (order: Order) =>
  `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(`CONFIRMO pedido ${order.id}. Total ${money(orderTotal(order))}.`)}`;

export const adjustmentUrl = (order: Order, previousTotal: number, storeName?: string) =>
  `https://wa.me/${customerWhatsapp(order.phone)}?text=${encodeURIComponent(adjustmentText(order, previousTotal, storeName))}`;

/** `storeName`: el nombre configurado en el panel, si lo hay. */
export function whatsappUrl(order: Order, storeName: string = store.name) {
  const text = [
    `Hola ${storeName}, soy ${order.customer}. Pedido ${order.id}:`,
    ...(order.wholesale ? [`Mayorista: ${order.wholesale.name} (${order.wholesale.tierName})`] : []),
    ...order.items.map((i) => `• ${i.quantity} x ${i.name} (${i.unit}): ${money(i.price * i.quantity)}`),
    `Subtotal: ${money(itemsTotal(order.items))}`,
    ...(order.tax ? [`IVA (${order.taxRate ?? ""}%): ${money(order.tax)}`] : []),
    `Envío: ${deliveryLabel(order)}`,
    `Total: ${money(orderTotal(order))}`,
    ...(order.payment ? [`Pago: ${order.payment}`] : []),
    order.pickup ? `Retira en: ${store.address}` : `Dirección: ${order.address}`,
    ...(order.notes ? [`Notas: ${order.notes}`] : []),
  ].join("\n");
  return `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Cuerpo de una preferencia de Mercado Pago Checkout Pro. Enviar desde un
 * Route Handler con el access token del servidor; nunca desde el navegador.
 * El servidor debe recalcular los precios a partir de cada id.
 */
export function checkoutProPreference(order: Order) {
  return {
    external_reference: order.id,
    items: [
      ...order.items.map((i) => ({
        id: i.id,
        title: `${i.name} (${i.unit})`,
        quantity: i.quantity,
        unit_price: i.price,
        currency_id: store.currency,
      })),
      // El IVA va como un ítem más para que el total cobrado coincida con el del pedido.
      ...(order.tax ? [{ id: "iva", title: `IVA ${order.taxRate ?? ""}%`, quantity: 1, unit_price: order.tax, currency_id: store.currency }] : []),
    ],
    shipments: { cost: order.delivery, mode: "not_specified" },
  };
}
