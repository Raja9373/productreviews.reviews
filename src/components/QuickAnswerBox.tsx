import { Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";

interface QuickAnswerBoxProps {
  answer: string;
  locale: Locale;
}

const LABELS: Record<Locale, string> = {
  en: "Quick Answer",
  de: "Kurzantwort",
  es: "Respuesta rápida",
  fr: "Réponse rapide",
};

export default function QuickAnswerBox({ answer, locale }: QuickAnswerBoxProps) {
  return (
    <aside
      aria-label={LABELS[locale]}
      className="mt-4 max-w-4xl border-l-4 border-blue-700 border-t border-r border-b border-t-blue-200/70 border-r-blue-200/70 border-b-blue-200/70 bg-blue-50/40 px-4 py-3.5 sm:px-5 sm:py-4"
    >
      <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-800">
        <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
        <span>{LABELS[locale]}</span>
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-800 sm:text-[15px]">
        {answer}
      </p>
    </aside>
  );
}
