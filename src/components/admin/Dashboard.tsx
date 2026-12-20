"use client";

import { isStaff } from "@/lib/types";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Fragment, useEffect } from "react";
import { motion } from "framer-motion";
import { PanelLeftClose, PanelLeftOpen, Store } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { BrandIcon } from "@/components/BrandIcon";
import { adminNavOpen as navOpen } from "@/lib/adminNav";
import { adminTabs } from "@/components/admin/tabsMeta";
import { Kpis } from "@/components/admin/Kpis";
import { FleetTab } from "@/components/admin/FleetTab";
import { OffersTab } from "@/components/admin/OffersTab";
import { OrdersTab } from "@/components/admin/OrdersTab";
import { PipelineTab } from "@/components/admin/PipelineTab";
import { ProductsTab } from "@/components/admin/ProductsTab";
import { ReportsTab } from "@/components/admin/ReportsTab";
import { SettingsTab } from "@/components/admin/SettingsTab";
import { BrandTab } from "@/components/admin/BrandTab";
import { TiersTab } from "@/components/admin/TiersTab";
import { UsersTab } from "@/components/admin/UsersTab";
import { WholesaleTab } from "@/components/admin/WholesaleTab";

const views = { orders: OrdersTab, pipeline: PipelineTab, fleet: FleetTab, products: ProductsTab, users: UsersTab, wholesale: WholesaleTab, tiers: TiersTab, reports: ReportsTab, offers: OffersTab, settings: SettingsTab, brand: BrandTab };
const tabs = adminTabs.map((t) => ({ ...t, view: views[t.id] }));

export function Dashboard() {
  const open = navOpen.useValue();
  const { session, ready } = useAuth();
  const router = useRouter();
  const requested = useSearchParams().get("tab");
  const allowed = isStaff(session?.role);

  // Guardia solo de interfaz; con un backend real, validar en el servidor.
  useEffect(() => {
    if (ready && !allowed) router.replace(session ? "/pedidos" : "/?ingresar=admin");
  }, [ready, allowed, session, router]);

  if (!ready || !allowed) return <main className="min-h-[60dvh] p-6 text-muted">Verificando acceso…</main>;

  const tab = tabs.find((t) => t.id === requested) ?? tabs[0];
  const View = tab.view;
  const label = (text: string) => (open ? text : <span className="md:sr-only">{text}</span>);
  return (
    <div className="px-4 py-5 md:px-6">
      <aside className={`md:fixed md:inset-y-0 md:left-0 md:z-40 md:flex md:flex-col md:rounded-r-2xl ${open ? "md:w-[17.6rem]" : "md:w-[4.5rem]"} md:bg-(--nav-bg) md:p-3 md:text-(--nav-fg) md:shadow-[0_6px_18px_var(--shade-08)]`}>
        {/* Fila del logo y el botón de contraer: solo en escritorio; en móvil el logo está en la barra superior. */}
        <div className={`hidden items-center justify-between gap-2 md:flex ${open ? "" : "md:flex-col"}`}>
          <div className="min-w-0">
            {/* En móvil la barra superior ya muestra el logo. */}
            <Link href="/" className="hidden min-h-11 items-center gap-2 md:flex">
              <BrandIcon />
              <span className={`font-display text-[17px] font-medium whitespace-nowrap ${open ? "" : "md:sr-only"}`}>Tu marca</span>
            </Link>
            
          </div>
          <button
            type="button"
            onClick={() => navOpen.set(!open)}
            aria-label={open ? "Contraer menú del panel" : "Expandir menú del panel"}
            aria-expanded={open}
            className="press hidden size-11 shrink-0 place-items-center rounded-2xl hover:bg-white/15 md:grid"
          >
            {open ? <PanelLeftClose aria-hidden className="size-5" /> : <PanelLeftOpen aria-hidden className="size-5" />}
          </button>
        </div>
        <nav aria-label="Secciones del panel" className="no-scrollbar mt-2 flex snap-x gap-1 overflow-x-auto overscroll-x-contain border-b border-line md:flex-1 md:border-b-0 md:flex-col md:overflow-visible md:bg-transparent md:p-0 md:shadow-none">
          {tabs.map(({ id, label: text, icon: Icon }) => (
            <Fragment key={id}>
              {id === "settings" && (
                <>
                  <div aria-hidden className="mt-auto mb-1 hidden h-px bg-white/30 md:block" />
                  <Link href="/" aria-label="Ver Tienda" className={`hidden min-h-11 items-center gap-2 rounded-2xl px-3 text-sm hover:bg-white/15 md:flex ${open ? "" : "justify-center"}`}>
                    <Store aria-hidden className={open ? "size-4" : "size-5"} /> {label("Ver Tienda")}
                  </Link>
                </>
              )}
              <Link
                href={`/dashboard?tab=${id}`}
                replace
                scroll={false}
                aria-current={tab.id === id ? "page" : undefined}
                aria-label={text}
                className={`relative flex min-h-12 shrink-0 flex-none flex-col whitespace-nowrap items-center justify-center gap-1 rounded-2xl px-1.5 text-xs aria-[current=page]:font-semibold aria-[current=page]:text-secondary md:aria-[current=page]:text-ink md:min-h-11 md:flex-none md:flex-row md:gap-2 md:px-3 md:text-sm ${open ? "md:justify-start" : "md:justify-center"}`}
              >
                {tab.id === id && <motion.span layoutId="admin-tab" transition={{ type: "spring", duration: 0.35, bounce: 0.1 }} className="absolute inset-x-2 bottom-0 h-[3px] rounded-full bg-secondary md:inset-0 md:h-auto md:rounded-2xl md:bg-brand-light" />}
                <Icon aria-hidden className={`relative ${open ? "size-4" : "md:size-5"}`} />
                <span className={`relative ${open ? "" : "md:sr-only"}`}>{text}</span>
              </Link>
            </Fragment>
          ))}
        </nav>
      </aside>
      <main className="min-w-0">
        <h1 className="sr-only">Panel de administración: {tab.label}</h1>
        {tab.id === "orders" && <Kpis />}
        <View />
      </main>
    </div>
  );
}
