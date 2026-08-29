import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

interface NewsCardProps {
  slug: string;
  title: string;
  summary: string;
  source: string;
  date: string;
  category: string;
}

export function NewsCard({ slug, title, summary, source, date, category }: NewsCardProps) {
  return (
    <Link
      href={`/noticias/${slug}`}
      className="block rounded-lg border border-gray-100 p-4 transition-colors hover:border-blue-600"
    >
      <div className="mb-2 flex items-center gap-2">
        <Badge tone="blue">{category}</Badge>
        <span className="text-[11px] text-gray-600">{date}</span>
      </div>
      <h3 className="mb-1 text-sm font-semibold leading-snug text-gray-900">{title}</h3>
      <p className="mb-2 line-clamp-2 text-sm text-gray-600">{summary}</p>
      <p className="text-[11px] font-medium uppercase tracking-wide text-gray-600/70">
        {source}
      </p>
    </Link>
  );
}
