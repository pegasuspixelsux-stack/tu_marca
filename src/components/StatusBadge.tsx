import type { OrderStatus } from "@/lib/types";

export const statusTone: Record<OrderStatus, string> = {
  // Semáforo de pedidos, colores sólidos: nuevo = rojo (urgente), en proceso = amarillo (falta completar), completado = verde.
  Pendiente: "bg-[#dc2626] font-semibold text-white",
  Preparando: "bg-[#facc15] text-black",
  "En Camino": "bg-[#f59e0b] text-black",
  Entregado: "bg-[#16a34a] text-white",
  Cancelado: "border border-field bg-surface text-ink",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <span className={`rounded-2xl px-3 py-1 text-sm whitespace-nowrap ${statusTone[status]}`}>{status}</span>;
}
