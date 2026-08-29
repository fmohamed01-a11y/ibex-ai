import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

type Tone = "neutral" | "blue" | "positive" | "negative" | "demo";

const toneStyles: Record<Tone, string> = {
  neutral: "bg-gray-100 text-gray-900",
  blue: "bg-blue-100 text-blue-600",
  positive: "bg-positive-100 text-positive-600",
  negative: "bg-negative-100 text-negative-600",
  demo: "bg-navy-950 text-white",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-xs font-medium tracking-wide",
        toneStyles[tone],
        className
      )}
      {...props}
    />
  );
}

/** Etiqueta obligatoria sobre cualquier dato que no sea real. */
export function DemoTag(props: HTMLAttributes<HTMLSpanElement>) {
  return (
    <Badge tone="demo" className="uppercase" {...props}>
      Datos demo
    </Badge>
  );
}
