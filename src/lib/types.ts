export const orderStatuses = ["Pendiente", "Preparando", "En Camino", "Entregado", "Cancelado"] as const;
export type OrderStatus = (typeof orderStatuses)[number];

/** "Cuenta corriente" se ofrece solo a clientes con sesión iniciada. */
export const paymentMethods = ["Efectivo", "Tarjeta", "Cuenta corriente"] as const;
export type PaymentMethod = (typeof paymentMethods)[number];

export type OrderItem = {
  id: string;
  name: string;
  unit: string;
  price: number;
  quantity: number;
  /** Cantidad que pidió el cliente, si el operador la ajustó (productos por peso). */
  orderedQuantity?: number;
};

export type Order = {
  id: string;
  customer: string;
  phone: string;
  address: string;
  notes: string;
  items: OrderItem[];
  delivery: number;
  /** IVA cobrado sobre los productos. Ausente en pedidos anteriores al IVA. */
  tax?: number;
  /** Porcentaje de IVA vigente al hacer el pedido. */
  taxRate?: number;
  /** true si el cliente retira en el local (sin envío). */
  pickup?: boolean;
  /** Cómo paga el cliente. */
  payment?: PaymentMethod;
  /** true cuando la tienda confirmó el pago. Ausente = pendiente. */
  paid?: boolean;
  /** Monto cobrado al procesar el pago (el total final, ya ajustado). */
  paidAmount?: number;
  /** Presente si un operador ajustó cantidades o pesos; `notified`: se avisó al cliente. */
  adjusted?: { at: string; note?: string; notified?: boolean };
  /** El operador le pidió al cliente que confirme por WhatsApp. Es opcional: hasta que no se pide, el pedido sigue su curso normal. */
  confirmationRequestedAt?: string;
  /** El cliente aceptó el pedido ajustado (él mismo en Mis pedidos, o el operador al recibir su "CONFIRMO"). */
  authorization?: { at: string; by: "cliente" | "operador" };
  status: OrderStatus;
  createdAt: string;
  /** "phone" si lo cargó una persona de la tienda a pedido del cliente. */
  channel?: "web" | "phone";
  /** Repartidor asignado (id en drivers). */
  driverId?: string;
  /** Presente si el pedido lo hizo un mayorista, con el nivel aplicado. */
  wholesale?: { clientId: string; name: string; level: number; tierName: string };
};

/** Personal de la tienda: entra al panel. Los mayoristas son clientes y no son usuarios del panel. */
export const staffRoles = ["Admin", "Propietario", "Operador", "Chofer"] as const;
export const clientRoles = ["Cliente", "Mayorista"] as const;
export const roles = [...staffRoles, ...clientRoles] as const;
export type Role = (typeof roles)[number];
export const isStaff = (role: Role | undefined): boolean => role !== undefined && (staffRoles as readonly string[]).includes(role);

export type User = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: Role;
  /** Solo para la demo. Con autenticación real nunca se guarda el PIN en el cliente. */
  pin?: string;
  active: boolean;
};

export type Session = { userId: string; name: string; role: Role; phone: string };
