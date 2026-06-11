import { Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/data/config";

// Reusable disclaimer shown on every data page. Wording is fixed per the spec.
export function Disclaimer({ className }: { className?: string }) {
  return (
    <aside
      className={cn(
        "flex gap-3 rounded-card border border-altan/30 bg-altan/8 p-4 text-sm text-ink-muted",
        className,
      )}
      aria-label="Анхааруулга"
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-altan-deep" aria-hidden="true" />
      <p>
        Босго оноо болон элсэлтийн шаардлага жил бүр өөрчлөгддөг. Эцсийн шийдвэр гаргахын өмнө
        тухайн сургуулийн элсэлтийн журам болон{" "}
        <a
          href={site.official.eec}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-tengri underline underline-offset-2 hover:text-tengri-strong"
        >
          eec.mn
        </a>
        -ээс албан ёсны мэдээллийг шалгана уу.
      </p>
    </aside>
  );
}
