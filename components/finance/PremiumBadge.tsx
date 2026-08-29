import { cn } from "@/lib/utils";

export function PremiumBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm bg-navy-950 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white",
        className
      )}
    >
      <span className="text-blue-500">★</span> PRO
    </span>
  );
}
