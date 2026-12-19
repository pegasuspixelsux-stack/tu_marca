"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBasket } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { money } from "@/lib/format";

export function CartBar() {
  const { count, subtotal } = useCart();
  const { openCart } = useUI();

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.aside
          aria-label="Resumen del carrito"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ type: "spring", duration: 0.45, bounce: 0.2 }}
          className="fixed inset-x-3 bottom-[calc(var(--tabbar)+0.5rem)] z-40 mx-auto flex max-w-xl items-center gap-3 rounded-2xl bg-brand-light text-ink shadow-[0_6px_18px_var(--shade-22)] py-2 pr-2 pl-4 md:bottom-4"
        >
          <ShoppingBasket aria-hidden className="size-6 shrink-0 text-ink" />
          <p className="min-w-0 flex-1 leading-tight">
            <span className="block text-sm text-ink">{count} {count === 1 ? "producto" : "productos"}</span>
            <span className="price text-lg">{money(subtotal)}</span>
          </p>
          <button type="button" onClick={openCart} aria-label="Ver Carrito" className="press grid size-12 shrink-0 place-items-center rounded-full bg-primary text-white">
            <ArrowRight aria-hidden className="size-6" />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
