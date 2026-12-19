import Link from "next/link";
import { Banknote, CreditCard, Wallet } from "lucide-react";
import { navLinks, store } from "@/data/store";
import { FooterBottom } from "@/components/FooterBottom";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";

const payments = [
  { label: "Débito y crédito", icon: CreditCard },
  { label: "Mercado Pago", icon: Wallet },
  { label: "Efectivo", icon: Banknote },
];

export function Footer() {
  return (
    <footer className="border-t border-current/15 bg-(--footer-bg) text-(--footer-fg)">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-14 md:grid-cols-4 md:gap-10 md:py-20">
        <div>
          <Logo text="Tu marca" />
          <p className="mt-4 max-w-xs leading-relaxed text-inherit">Tu súper de barrio, con frescos de productores cercanos y envío en el día.</p>
          <SocialLinks />
        </div>
        <nav aria-label="Pie de página">
          <h2 className="mb-4 text-lg text-inherit">Navegación</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="inline-block py-1.5 hover:underline">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 text-lg text-inherit">Horarios</h2>
          <div className="space-y-1.5">{store.hours.map((h) => <p key={h.days}>{h.days}: {h.time}</p>)}</div>
        </div>
        <div>
          <h2 className="mb-4 text-lg text-inherit">Medios de pago</h2>
          <ul className="flex flex-col items-start gap-3">
            {payments.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-1.5 rounded-lg border border-current/30 px-3 py-2 text-sm">
                <Icon aria-hidden className="size-4" />{label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <FooterBottom />
    </footer>
  );
}
