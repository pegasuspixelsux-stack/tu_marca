"use client";

import Image from "next/image";
import { Store, Truck } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { useCharges } from "@/lib/charges";
import { money } from "@/lib/format";

const card = "press relative isolate flex min-h-40 items-center gap-4 overflow-hidden rounded-lg bg-black p-6 text-left text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.5)] md:gap-6 md:p-8";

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
  const { deliveryFee, freeDeliveryFrom } = useCharges();
  const { openRequest } = useUI();
  return (
    <section aria-label="Envíos y mayoristas" className="mt-10 grid gap-3 md:grid-cols-2 md:gap-4">
      <a href="#preguntas" className={card}>
        <Background src="/backgrounds/mercado.jpg" />
        <Truck aria-hidden className="size-10 shrink-0" />
        <div className="min-w-0 flex-1">
          <h2 className="font-bold uppercase tracking-tight text-xl text-white">Envío a domicilio</h2>
          <p className="mt-2 text-white/90">
            Te lo llevamos en el día.
            {deliveryFee > 0 && freeDeliveryFrom > 0 && <> Envío gratis desde {money(freeDeliveryFrom)}.</>}
          </p>
        </div>
      </a>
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
