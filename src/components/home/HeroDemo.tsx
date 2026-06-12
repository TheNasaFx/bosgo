import { Badge } from "@/components/ui/Badge";
import { ThresholdScale } from "@/components/ui/ThresholdScale";

// A static, illustrative preview of the score matcher — the hero demonstrates
// the product instead of merely describing it. Numbers are clearly labelled
// «Жишээ» so they are never mistaken for real admission data.
const samples = [
  { uni: "МУИС", major: "Программ хангамж", state: "high" as const, margin: "+170" },
  { uni: "ШУТИС", major: "Мэдээллийн технологи", state: "ok" as const, margin: "+50" },
];

export function HeroDemo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-5 text-ink shadow-lift ring-1 ring-white/50">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink-faint">Оноогоо шалгахад</span>
        <Badge variant="high">Тэнцэх боломж өндөр</Badge>
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm text-ink-muted">Математик</p>
          <p className="nums text-4xl font-extrabold text-ink">650</p>
        </div>
        <p className="nums text-sm font-semibold text-state-high">босго 480 · +170</p>
      </div>

      <div className="mt-3">
        <ThresholdScale threshold={480} score={650} state="high" showScale />
      </div>

      <ul className="mt-4 space-y-2 border-t border-hairline pt-3">
        {samples.map((s) => (
          <li key={s.uni} className="flex items-center justify-between gap-2">
            <span className="min-w-0 truncate text-sm">
              <span className="font-semibold text-ink">{s.uni}</span>
              <span className="text-ink-muted"> · {s.major}</span>
            </span>
            <span className="nums shrink-0 text-xs font-semibold text-ink-faint">{s.margin}</span>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-[11px] text-ink-faint">Жишээ үзүүлбэр</p>
    </div>
  );
}
