"use client";

import Link from "next/link";
import { BrandIcon } from "@/components/BrandIcon";
import { useBrand } from "@/context/StoreConfigContext";

export function Logo({ compact = false, text }: { compact?: boolean; text?: string }) {
  const { name } = useBrand();
  return (
    <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2">
      <BrandIcon box="rounded-xl bg-primary text-white" />
      <span className={`font-display text-[17px] font-medium ${compact ? "md:sr-only lg:not-sr-only" : ""}`}>
        {text ?? name}
      </span>
    </Link>
  );
}
