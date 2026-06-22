"use client";

import { Badge } from "@/components/ui/badge";
import { RARITY_STYLE } from "@/hooks/use-prizes";
import { cn } from "@/lib/utils";
import type { RarityTier } from "@/lib/types";

export function RarityBadge({
  rarity,
  dropRate,
  className,
}: {
  rarity: RarityTier;
  dropRate?: number;
  className?: string;
}) {
  const style = RARITY_STYLE[rarity];
  return (
    <Badge
      variant="outline"
      className={cn("gap-1 font-semibold", style.className, className)}
    >
      {style.label}
      {dropRate !== undefined && (
        <span className="font-normal opacity-80">· {dropRate}%</span>
      )}
    </Badge>
  );
}
