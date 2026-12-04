import {
  CircuitBoard,
  Gauge,
  Refrigerator,
  Snowflake,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";
import type { ProductCategory } from "@/lib/products";

const icons: Record<ProductCategory, LucideIcon> = {
  kulkas: Refrigerator,
  "mesin-cuci": WashingMachine,
  "freezer-showcase": Snowflake,
  freon: Gauge,
  umum: CircuitBoard,
};

export function ProductThumb({
  category,
  code,
  size = "md",
}: {
  category: ProductCategory;
  code: string;
  size?: "md" | "lg";
}) {
  const Icon = icons[category];
  return (
    <div className="relative grid aspect-square place-items-center overflow-hidden bg-frost">
      <div
        className="absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,oklch(0.24_0.045_255/0.08)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.24_0.045_255/0.08)_1px,transparent_1px)] [background-size:20px_20px]"
        aria-hidden
      />
      <Icon
        className={size === "lg" ? "relative size-32 text-ink/80" : "relative size-16 text-ink/80"}
        strokeWidth={1.25}
        aria-hidden
      />
      <span className="absolute bottom-2 left-2 font-mono text-[10px] tracking-widest text-ink/65 uppercase">
        {code}
      </span>
    </div>
  );
}
