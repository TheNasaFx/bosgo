"use client";

import { useEffect, useState } from "react";

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function diff(targetISO: string): Remaining {
  const ms = new Date(targetISO).getTime() - Date.now();
  if (ms <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  const sec = Math.floor(ms / 1000);
  return {
    days: Math.floor(sec / 86400),
    hours: Math.floor((sec % 86400) / 3600),
    minutes: Math.floor((sec % 3600) / 60),
    seconds: sec % 60,
    passed: false,
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function Countdown({ targetISO }: { targetISO: string }) {
  // Avoid hydration mismatch: render time only after mount.
  const [r, setR] = useState<Remaining | null>(null);

  useEffect(() => {
    // Time is client-only to avoid a hydration mismatch — set it after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setR(diff(targetISO));
    const id = setInterval(() => setR(diff(targetISO)), 1000);
    return () => clearInterval(id);
  }, [targetISO]);

  const cells: Array<{ value: string; label: string }> = r
    ? [
        { value: pad(r.days), label: "өдөр" },
        { value: pad(r.hours), label: "цаг" },
        { value: pad(r.minutes), label: "мин" },
        { value: pad(r.seconds), label: "сек" },
      ]
    : [
        { value: "––", label: "өдөр" },
        { value: "––", label: "цаг" },
        { value: "––", label: "мин" },
        { value: "––", label: "сек" },
      ];

  if (r?.passed) {
    return (
      <p className="text-sm font-medium text-white/90">
        ЭЕШ-ийн хугацаа эхэлсэн байна — амжилт хүсье!
      </p>
    );
  }

  return (
    <div>
      <p className="mb-2 text-xs font-medium tracking-wide text-white/70">ЭЕШ-д үлдсэн хугацаа</p>
      <div className="flex items-stretch gap-1.5" role="timer" aria-label="ЭЕШ-д үлдсэн хугацаа">
        {cells.map((c, i) => (
          <div
            key={c.label}
            className="flex min-w-[3.25rem] flex-col items-center rounded-lg bg-white/12 px-2.5 py-2 ring-1 ring-white/15"
          >
            <span className="nums text-xl font-semibold text-white tabular-nums sm:text-2xl">
              {c.value}
            </span>
            <span className="text-[10px] text-white/70">{c.label}</span>
            <span className="sr-only">{i < 3 ? "," : ""}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
