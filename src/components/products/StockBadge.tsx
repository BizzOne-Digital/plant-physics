import { cn } from "@/lib/utils";

export function StockBadge({ stock, dark }: { stock: number; dark?: boolean }) {
  const [label, tone] = stock <= 0 ? ["Out of stock", "bg-brand-red/15 text-brand-red"] : stock <= 5 ? [`Only ${stock} left`, "bg-gold/20 text-gold-deep"] : ["In stock", dark ? "bg-white/10 text-white/80" : "bg-emerald-50 text-emerald-800"];
  return <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", tone, dark && stock <= 5 && stock > 0 && "text-gold")}>{label}</span>;
}
