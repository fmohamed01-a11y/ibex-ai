import { Card } from "@/components/ui/Card";

interface AIInsightProps {
  prompt: string;
  content: string;
  loading?: boolean;
}

/**
 * Panel de marca IBEX AI Insight. Aparece en noticias, empresas,
 * mercados y cartera. Siempre explica/contextualiza — nunca promete
 * rentabilidad ni se presenta como asesor personalizado (sección 15).
 */
export function AIInsight({ prompt, content, loading }: AIInsightProps) {
  return (
    <Card className="border-blue-100 bg-gradient-to-br from-blue-100/40 to-white">
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-950 text-[10px] font-bold text-white">
          AI
        </span>
        <p className="text-sm font-semibold text-navy-950">IBEX AI Insight</p>
      </div>

      <p className="mb-2 text-xs font-medium text-gray-600">“{prompt}”</p>

      {loading ? (
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded bg-gray-100" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-gray-100" />
          <div className="h-3 w-2/3 animate-pulse rounded bg-gray-100" />
        </div>
      ) : (
        <p className="text-sm leading-relaxed text-gray-900">{content}</p>
      )}

      <p className="mt-3 text-[11px] text-gray-600">
        Información educativa. No constituye asesoramiento financiero.
      </p>
    </Card>
  );
}
