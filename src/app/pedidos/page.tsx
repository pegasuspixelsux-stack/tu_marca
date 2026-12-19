import type { Metadata } from "next";
import { MyOrders } from "@/components/MyOrders";

export const metadata: Metadata = { title: "Mis pedidos", robots: { index: false, follow: false } };

export default function OrdersPage() {
  return <MyOrders />;
}
