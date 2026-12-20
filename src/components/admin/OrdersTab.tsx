"use client";

import { useState } from "react";
import { Printer } from "lucide-react";
import { useData } from "@/context/DataContext";
import { money, when } from "@/lib/format";
import { awaitingAuthorization, orderTotal } from "@/lib/order";
import { orderStatuses, type Order } from "@/lib/types";
import { Drawer } from "@/components/Drawer";
import { Modal } from "@/components/Modal";
import { AdjustOrder } from "@/components/admin/AdjustOrder";
import { PhoneOrder } from "@/components/admin/PhoneOrder";
import { statusTone } from "@/components/StatusBadge";
import { button, TabHeader } from "@/components/admin/ui";

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Ticket de preparación: qué sacar del depósito. Sin precios ni totales (no es una factura). */
function printPickTicket(o: Order) {
  const rows = o.items
    .map((i) => `<tr><td class="box">&#9744;</td><td class="qty">${i.quantity}</td><td>${esc(i.name)} <small>(${esc(i.unit)})</small></td></tr>`)
    .join("");
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Ticket ${esc(o.id)}</title><style>
    body{font:14px/1.4 system-ui,sans-serif;margin:16px;max-width:80mm;color:#000}
    h1{font-size:18px;margin:0 0 4px}p{margin:2px 0}table{width:100%;border-collapse:collapse;margin-top:10px}
    td{padding:6px 2px;border-bottom:1px dashed #000;vertical-align:top}.box{width:18px;font-size:18px}.qty{width:34px;font-weight:700;font-size:16px}
    small{color:#333}.notes{margin-top:10px;padding:6px;border:2px solid #000;font-weight:700}
  </style></head><body>
    <h1>Preparación de pedido ${esc(o.id)}</h1>
    <p>${esc(when(o.createdAt))}</p>
    <p><b>${esc(o.customer)}</b> ${esc(o.phone)}</p>
    <p>${esc(o.address || "Retira en el local")}</p>
    <table>${rows}</table>
    ${o.notes ? `<p class="notes">Notas: ${esc(o.notes)}</p>` : ""}
    <p style="margin-top:12px">Preparado por: ____________</p>
  </body></html>`;
  const w = window.open("", "_blank", "width=420,height=640");
  if (!w) return;
  w.document.write(html);
  w.document.close();
  w.focus();
  w.print();
}

function StatusSelect({ order }: { order: Order }) {
  const { setStatus } = useData();
  return (
    <div role="group" aria-label={`Estado del pedido ${order.id}`} className="flex flex-wrap gap-1.5">
      {orderStatuses.map((s) => {
        const active = order.status === s;
        const blocked = awaitingAuthorization(order) && s !== "Pendiente" && s !== "Cancelado";
        return (
          <button
            key={s}
            type="button"
            disabled={blocked}
            title={blocked ? "Falta la autorización del cliente" : undefined}
            aria-pressed={active}
            onClick={() => setStatus(order.id, s)}
            className={`press min-h-11 rounded-xl px-3 text-sm whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-40 ${active ? `${statusTone[s]} font-semibold` : "border border-line bg-white text-muted hover:text-ink"}`}
          >
            {s}
          </button>
        );
      })}
    </div>
  );
}

function PaymentRow({ order }: { order: Order }) {
  const { setPaid, processPayment } = useData();
  const total = orderTotal(order);
  const gap = order.paid && order.paidAmount !== undefined ? total - order.paidAmount : 0;
  const options = [{ label: "Pago pendiente", value: false }, { label: "Pago confirmado", value: true }];
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <p className="text-sm">Forma de pago: <span className="font-semibold">{order.payment ?? "Sin definir"}</span></p>
      <div role="group" aria-label={`Pago del pedido ${order.id}`} className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const active = Boolean(order.paid) === o.value;
          return (
            <button
              key={o.label}
              type="button"
              aria-pressed={active}
              onClick={() => setPaid(order.id, o.value)}
              className={`press min-h-11 rounded-xl px-3 text-sm whitespace-nowrap ${active ? (o.value ? "border border-secondary bg-secondary text-white font-semibold" : "border border-primary bg-primary/15 text-ink font-semibold") : "border border-line bg-white text-muted hover:text-ink"}`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      {/* El cobro se procesa sobre el total final, ya ajustado por el operador. */}
      {awaitingAuthorization(order) && <p className="text-sm text-muted">El pago se procesa cuando el cliente autorice el ajuste.</p>}
      {!awaitingAuthorization(order) && (!order.paid || gap !== 0) && order.status !== "Cancelado" && (
        <button type="button" onClick={() => processPayment(order.id)} className="press min-h-11 rounded-xl bg-[#16a34a] px-4 text-sm font-semibold text-white hover:brightness-95">
          {order.paid ? `Procesar diferencia (${money(Math.abs(gap))})` : `Procesar pago (${money(total)})`}
        </button>
      )}
    </div>
  );
}

export function OrdersTab() {
  const { orders } = useData();
  const [openId, setOpenId] = useState("");
  const [phoneOpen, setPhoneOpen] = useState(false);
  const detail = orders.find((o) => o.id === openId);

  return (
    <section>
      <TabHeader title="Pedidos">
        <button type="button" onClick={() => setPhoneOpen(true)} className={`${button} bg-(--brand-deep) text-white hover:brightness-110`}>Pedido telefónico</button>
      </TabHeader>
      <ul className="grid gap-2 min-[85rem]:grid-cols-2">
        {orders.map((o) => (
          <li key={o.id} data-testid={`order-${o.id}`} className="rounded-2xl box bg-white p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p><span className="font-display text-lg font-medium">{o.id}</span> <span className="text-sm text-muted">{when(o.createdAt)}</span></p>
              <p className="price text-lg">{money(orderTotal(o))}</p>
            </div>
            <p className="">{o.customer} <span className="font-normal text-muted">{o.phone}</span></p>
            <p className="text-sm text-muted">Pago: <span className="font-semibold text-ink">{o.payment ?? "Sin definir"}</span>{o.paid ? ", cobrado" : ", pendiente de cobro"}</p>
            {o.wholesale && <p className="text-sm text-secondary">Mayorista: {o.wholesale.name}, {o.wholesale.tierName}{o.channel === "phone" ? ", por teléfono" : ""}</p>}
            <p className="truncate text-sm text-muted">{o.items.map((i) => `${i.quantity} x ${i.name}`).join(", ")}</p>
            <div className="mt-3 space-y-2">
              <PaymentRow order={o} />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <StatusSelect order={o} />
              <button type="button" onClick={() => setOpenId(o.id)} className={`${button} box`}>Ver detalle</button>
            </div>
          </li>
        ))}
      </ul>

      <Drawer open={phoneOpen} onClose={() => setPhoneOpen(false)} title="Pedido telefónico">
        {phoneOpen && <PhoneOrder onDone={() => setPhoneOpen(false)} />}
      </Drawer>

      <Modal open={Boolean(detail)} onClose={() => setOpenId("")} title={`Pedido ${openId}`}>
        {detail && (
          <div className="space-y-4 overflow-y-auto p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <StatusSelect order={detail} />
              <button type="button" onClick={() => printPickTicket(detail)} className={`${button} box inline-flex items-center gap-2`}>
                <Printer aria-hidden className="size-5" /> Imprimir ticket de preparación
              </button>
            </div>
            <PaymentRow order={detail} />
            {detail.wholesale && <p className=" text-secondary">Mayorista: {detail.wholesale.name}, {detail.wholesale.tierName}</p>}
            <div>
              <p className="">{detail.customer}</p>
              <p className="text-muted">{detail.phone}</p>
              <p className="text-muted">{detail.address}</p>
              <p className="text-sm text-muted">{when(detail.createdAt)}</p>
            </div>
            <AdjustOrder key={`${detail.id}-${detail.adjusted?.at ?? ""}`} order={detail} />
            {detail.notes && <p><span className="">Notas:</span> {detail.notes}</p>}
          </div>
        )}
      </Modal>
    </section>
  );
}
