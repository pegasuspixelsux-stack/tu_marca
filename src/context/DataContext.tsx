"use client";

import { createContext, useContext, useMemo } from "react";
import { seedOrders, seedUsers } from "@/data/seed";
import { persisted } from "@/lib/persisted";
import { awaitingAuthorization, itemsTotal, orderTotal } from "@/lib/order";
import type { Order, OrderItem, OrderStatus, User } from "@/lib/types";

const orders = persisted<Order[]>("orders", seedOrders);
export const usersStore = persisted<User[]>("users", seedUsers);
/** Pedidos hechos desde este navegador, para que un invitado pueda seguirlos. */
const ownOrderIds = persisted<string[]>("own-orders", []);

const nextId = (all: Order[]) => `SD-${Math.max(1000, ...all.map((o) => Number(o.id.slice(3)) || 0)) + 1}`;

const actions = {
  placeOrder(input: Omit<Order, "id" | "status" | "createdAt">, own = true): Order {
    const order: Order = { ...input, id: nextId(orders.get()), status: "Pendiente", createdAt: new Date().toISOString() };
    orders.set((all) => [order, ...all]);
    if (own) ownOrderIds.set((ids) => [order.id, ...ids]);
    return order;
  },
  /** Mientras el cliente no autorice un pedido ajustado, solo se puede dejar pendiente o cancelar. */
  setStatus: (id: string, status: OrderStatus) =>
    orders.set((all) =>
      all.map((o) => (o.id === id && (!awaitingAuthorization(o) || status === "Pendiente" || status === "Cancelado") ? { ...o, status } : o)),
    ),
  /** Pedir confirmación al cliente es opcional; mientras espera, el pedido no avanza ni se cobra. */
  requestConfirmation: (id: string) =>
    orders.set((all) => all.map((o) => (o.id === id ? { ...o, confirmationRequestedAt: new Date().toISOString(), authorization: undefined } : o))),
  skipConfirmation: (id: string) =>
    orders.set((all) => all.map((o) => (o.id === id ? { ...o, confirmationRequestedAt: undefined, authorization: undefined } : o))),
  authorizeOrder: (id: string, by: "cliente" | "operador") =>
    orders.set((all) => all.map((o) => (o.id === id ? { ...o, authorization: { at: new Date().toISOString(), by } } : o))),
  setPaid: (id: string, paid: boolean) =>
    orders.set((all) => all.map((o) => (o.id === id ? { ...o, paid } : o))),
  /** Un operador ajusta cantidades o pesos. Recalcula el IVA y deja lo que pidió el cliente en cada línea. */
  adjustOrder(id: string, items: OrderItem[], note: string, notified: boolean): Order | undefined {
    const current = orders.get().find((o) => o.id === id);
    if (!current) return undefined;
    const lines = items.map((i) => ({ ...i, orderedQuantity: current.items.find((x) => x.id === i.id)?.orderedQuantity ?? current.items.find((x) => x.id === i.id)?.quantity ?? i.quantity }));
    const tax = current.tax !== undefined && current.taxRate ? Math.round((itemsTotal(lines) * current.taxRate) / 100) : current.tax;
    const next: Order = { ...current, items: lines, tax, adjusted: { at: new Date().toISOString(), note: note.trim() || undefined, notified }, authorization: undefined };
    orders.set((all) => all.map((o) => (o.id === id ? next : o)));
    return next;
  },
  /** Cobra el total final (ya ajustado) y deja registrado el monto. */
  processPayment: (id: string) =>
    orders.set((all) => all.map((o) => (o.id === id && !awaitingAuthorization(o) ? { ...o, paid: true, paidAmount: orderTotal(o) } : o))),
  setDriver: (id: string, driverId: string | undefined) =>
    orders.set((all) => all.map((o) => (o.id === id ? { ...o, driverId } : o))),
  addUser: (user: Omit<User, "id">) => usersStore.set((all) => [...all, { ...user, id: crypto.randomUUID() }]),
  toggleUser: (id: string) =>
    usersStore.set((all) => all.map((u) => (u.id === id ? { ...u, active: !u.active } : u))),
};

type Data = { orders: Order[]; users: User[]; ownOrderIds: string[]; nextOrderId: string } & typeof actions;

const DataContext = createContext<Data | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const orderList = orders.useValue();
  const userList = usersStore.useValue();
  const own = ownOrderIds.useValue();
  const value = useMemo(
    () => ({ orders: orderList, users: userList, ownOrderIds: own, nextOrderId: nextId(orderList), ...actions }),
    [orderList, userList, own],
  );
  return <DataContext value={value}>{children}</DataContext>;
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData debe usarse dentro de DataProvider");
  return context;
}
