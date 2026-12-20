import { BadgePercent, ChartColumn, Columns3, Megaphone, Package, Palette, ReceiptText, Settings, Tags, Truck, Users } from "lucide-react";

/** Secciones del panel: se usan en el menú lateral y en el menú móvil. */
export const adminTabs = [
  { id: "orders", label: "Pedidos", icon: ReceiptText },
  { id: "pipeline", label: "Seguimiento", icon: Columns3 },
  { id: "fleet", label: "Reparto", icon: Truck },
  { id: "products", label: "Productos", icon: Package },
  { id: "users", label: "Usuarios", icon: Users },
  { id: "wholesale", label: "Mayoristas", icon: BadgePercent },
  { id: "tiers", label: "Precios", icon: Tags },
  { id: "reports", label: "Reportes", icon: ChartColumn },
  { id: "offers", label: "Ofertas", icon: Megaphone },
  { id: "settings", label: "Configuración", icon: Settings },
  { id: "brand", label: "Guía de marca", icon: Palette },
] as const;
