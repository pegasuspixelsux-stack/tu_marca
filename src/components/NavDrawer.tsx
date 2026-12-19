"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, LayoutDashboard, LogIn, LogOut, Store } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useUI } from "@/context/UIContext";
import { useWholesale } from "@/context/WholesaleContext";
import { navLinks } from "@/data/store";
import { Drawer } from "@/components/Drawer";
import { adminTabs } from "@/components/admin/tabsMeta";

const row = "flex items-center gap-3 rounded-xl px-3 py-3 text-lg hover:bg-surface";

export function NavDrawer() {
  const { panel, close, openWholesale, openLogin } = useUI();
  const { client, signOut } = useWholesale();
  const { session, signOut: signOutAdmin } = useAuth();
  const inDashboard = usePathname().startsWith("/dashboard");

  // En el panel, el menú lista las secciones del panel y no las de la tienda.
  if (inDashboard) {
    return (
      <Drawer open={panel === "menu"} onClose={close} title="Panel">
        <nav aria-label="Menú del panel" className="flex flex-col overflow-y-auto p-3">
          {adminTabs.map(({ id, label, icon: Icon }) => (
            <Link key={id} href={`/dashboard?tab=${id}`} replace scroll={false} onClick={close} className={row}>
              <Icon aria-hidden className="size-5 text-secondary" /> {label}
            </Link>
          ))}
          <hr className="my-2 border-line" />
          <Link href="/" onClick={close} className={row}>
            <Store aria-hidden className="size-5 text-secondary" /> Ver Tienda
          </Link>
          {session && (
            <button type="button" onClick={() => { close(); signOutAdmin(); }} className={`${row} w-full text-left`}>
              <LogOut aria-hidden className="size-5 text-secondary" /> Cerrar sesión
            </button>
          )}
        </nav>
      </Drawer>
    );
  }

  return (
    <Drawer open={panel === "menu"} onClose={close} title="Menú">
      <nav aria-label="Menú móvil" className="flex flex-col overflow-y-auto p-3">
        {client ? (
          <div className="mb-2 rounded-2xl box bg-surface p-4">
            <p className="">{client.name}</p>
            <p className="text-sm text-secondary">Mayorista, nivel {client.level}</p>
            <Link href="/lista" onClick={close} className="press mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-dark font-semibold text-white">
              <Heart aria-hidden className="size-4" /> Mi lista diaria
            </Link>
            <button type="button" onClick={signOut} className="press mt-2 min-h-11 w-full rounded-2xl box bg-white">
              Cerrar sesión mayorista
            </button>
          </div>
        ) : (
          <button type="button" onClick={openWholesale} className="press mb-2 flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-primary text-on-primary hover:bg-primary-hover">
            <Store aria-hidden className="size-5" /> Acceso Mayorista
          </button>
        )}
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} onClick={close} className={row}>
            {link.label}
          </Link>
        ))}
        <hr className="my-2 border-line" />
        <button type="button" onClick={() => openLogin()} className={`${row} w-full text-left`}>
          <LogIn aria-hidden className="size-5 text-secondary" /> Iniciar Sesión
        </button>
        <Link href="/dashboard" onClick={close} className={row}>
          <LayoutDashboard aria-hidden className="size-5 text-secondary" /> Panel Admin
        </Link>
      </nav>
    </Drawer>
  );
}
