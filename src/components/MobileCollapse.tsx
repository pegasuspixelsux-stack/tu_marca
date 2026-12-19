"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

/** En móvil: franja negra a todo el ancho (como el pie) que se abre y cierra. En escritorio no cambia nada. */
export function MobileCollapse({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`max-md:-mx-4 max-md:border-t max-md:border-current/20 max-md:bg-(--footer-bg) max-md:text-(--footer-fg) max-md:[&_.box]:text-ink max-md:[&_.text-muted]:text-current/70 max-md:[&_.box_.text-muted]:text-muted ${className}`}>
      <h2 className="text-inherit md:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen(!open)}
          className="press flex min-h-14 w-full items-center justify-between gap-3 px-4 text-left text-sm font-bold tracking-tight text-inherit uppercase"
        >
          {title}
          <ChevronDown aria-hidden className={`size-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </h2>
      <div id={`${id}-panel`} className={open ? "max-md:px-4 max-md:pb-6" : "max-md:hidden"}>
        {children}
      </div>
    </div>
  );
}
