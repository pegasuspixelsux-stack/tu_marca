"use client";

import { isStaff } from "@/lib/types";
import { Suspense, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { BottomNav } from "@/components/BottomNav";
import { CartBar } from "@/components/CartBar";
import { CartDrawer } from "@/components/CartDrawer";
import { NavDrawer } from "@/components/NavDrawer";
import { useCharges } from "@/lib/charges";
import { money } from "@/lib/format";
import { store } from "@/data/store";
import { adminNavOpen } from "@/lib/adminNav";
import { TopNav } from "@/components/TopNav";
import { LoginModal } from "@/components/LoginModal";
import { WholesaleRequestModal } from "@/components/WholesaleRequestModal";

function Header() {
  const pathname = usePathname();
  return <TopNav home={pathname === "/"} dashboard={pathname === "/dashboard"} />;
}

/** Los enlaces con ?ingresar=1 (por ejemplo el viejo /login) abren el inicio de sesión sobre la portada. */
function LoginTrigger() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { session, ready } = useAuth();
  const { openLogin } = useUI();
  const asked = params.has("ingresar");
  useEffect(() => {
    if (!asked || !ready) return;
    if (!isStaff(session?.role)) openLogin(params.get("ingresar") === "admin" ? "admin" : "cliente");
    router.replace(pathname);
  }, [asked, ready, session, openLogin, router, pathname, params]);
  return null;
}

/** En el panel el menú lateral ocupa toda la altura y la barra superior queda a su derecha. */
function AdminOffset() {
  const open = adminNavOpen.useValue();
  if (usePathname() !== "/dashboard") return null;
  return <style>{`@media (min-width: 48rem) { #page { padding-left: ${open ? "17.6rem" : "4.5rem"}; transition: padding-left 200ms ease; } }`}</style>;
}

/** Reserva el alto de las barras flotantes para que no tapen contenido. */
function BarSpacer() {
  const { count } = useCart();
  const pathname = usePathname();
  // En las páginas con pie de página (portada y producto) ese espacio lo pone el relleno del pie, para que el color siga sin corte.
  if (pathname === "/" || pathname === "/catalogo" || pathname.startsWith("/producto/")) return null;
  return <div aria-hidden className={count > 0 ? "h-[calc(var(--tabbar)+5rem)] md:h-24" : "h-[var(--tabbar)] md:h-0"} />;
}

/** Franja negra sobre el encabezado (solo en la portada): envío gratis a la izquierda; teléfono, horario y ubicación a la derecha. */
function TopBar() {
  const { deliveryFee, freeDeliveryFrom } = useCharges();
  if (usePathname() !== "/") return null;
  return (
    <div className="flex min-h-[27px] items-center justify-between gap-4 bg-black px-4 text-xs font-medium text-white">
      <p className="truncate">
        {deliveryFee > 0 && freeDeliveryFrom > 0 ? <>Envío gratis en compras desde {money(freeDeliveryFrom)}</> : <>Envío a domicilio</>}
      </p>
      <p className="flex shrink-0 items-center gap-x-4 max-md:hidden">
        <a href={`tel:${store.phone.replace(/\s/g, "")}`} className="hover:underline">Tel. {store.phone}</a>
        <span>{store.hours[0].days}: {store.hours[0].time}</span>
        <span className="max-lp:hidden">{store.address}</span>
      </p>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* #page queda inerte mientras hay un panel abierto; los paneles se montan en body. */}
      {/* usePathname necesita Suspense en las rutas dinámicas. */}
      <div id="page">
        <Suspense>
          <AdminOffset />
          <LoginTrigger />
        </Suspense>
        <Suspense>
          <TopBar />
        </Suspense>
        <Suspense fallback={<div className="h-[84px]" />}>
          <Header />
        </Suspense>
        {children}
        <Suspense>
          <BarSpacer />
        </Suspense>
        <CartBar />
        <Suspense>
          <BottomNav />
        </Suspense>
      </div>
      <CartDrawer />
      {/* NavDrawer usa usePathname: en rutas dinámicas necesita Suspense. */}
      <Suspense>
        <NavDrawer />
      </Suspense>
      <LoginModal />
      <WholesaleRequestModal />
    </>
  );
}
