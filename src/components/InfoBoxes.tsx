"use client";

import Image from "next/image";
import { MessageCircle, Store, Truck } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { store } from "@/data/store";
import { useCharges } from "@/lib/charges";
import { money } from "@/lib/format";

const card = "press relative isolate flex min-h-44 items-center gap-4 overflow-hidden rounded-lg bg-black p-7 text-left text-white md:gap-6 md:p-10";

function Background({ src }: { src: string }) {
  return (
    <>
      <Image src={src} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-20 object-cover" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/50 to-black/25" />
    </>
  );
}

/** Dos tarjetas grandes bajo los destacados: envío y compra mayorista. Toda la tarjeta es el enlace. */
export function InfoBoxes() {
  const { deliveryFee, freeDeliveryFrom, taxRate } = useCharges();
  const { openRequest } = useUI();
  return (
    <section aria-label="Envíos y mayoristas" className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 md:gap-6">
      <div className={card}>
        <a href="#preguntas" aria-label="Ver preguntas frecuentes sobre envíos" className="absolute inset-0 z-[1]" />
        <Background src="/backgrounds/mercado.jpg" />
        <Truck aria-hidden className="size-10 shrink-0" />
        <div className="min-w-0 flex-1">
          <h2 className="font-bold uppercase tracking-tight text-xl text-white">Envío a domicilio</h2>
          <p className="mt-2 text-white/90">Te lo llevamos en el día.</p>
          {/* Costos tomados de la configuración del panel (los mismos que usa el carrito). */}
          <ul className="mt-3 space-y-1 text-sm text-white/90">
            <li>
              Costo de envío:{" "}
              <span className="font-semibold text-white">{deliveryFee > 0 ? money(deliveryFee) : "gratis"}</span>
              {deliveryFee > 0 && freeDeliveryFrom > 0 && <> · gratis desde {money(freeDeliveryFrom)}</>}
            </li>
            {taxRate > 0 && (
              <li>
                IVA: <span className="font-semibold text-white">{taxRate} %</span> sobre los productos
              </li>
            )}
          </ul>
          <a
            href={`https://wa.me/${store.whatsapp}?text=${encodeURIComponent("Hola, quiero consultar por un envío a domicilio.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="press relative z-10 mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-black hover:bg-brand-light"
          >
            <MessageCircle aria-hidden className="size-4" />
            Consultar por WhatsApp
          </a>
        </div>
      </div>
      <button type="button" onClick={openRequest} className={card}>
        <Background src="/backgrounds/reparto.jpg" />
        <Store aria-hidden className="size-10 shrink-0" />
        <div className="min-w-0 flex-1">
          <h2 className="font-bold uppercase tracking-tight text-xl text-white">Compra mayorista</h2>
          <p className="mt-2 text-white/90">Precios especiales para comercios y empresas. Solicitá tu acceso.</p>
        </div>
      </button>
    </section>
  );
}
