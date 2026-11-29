"use client";

import { useEffect, useState } from "react";

type CountdownProps = {
  // Tacan trenutak isteka sa vremenskom zonom (npr. "2026-11-29T23:59:00+01:00"),
  // pa svaki posetilac vidi isto, bez obzira na sat i zonu na svom telefonu.
  deadline: string;
  label: string;
  units: { hours: string; minutes: string; seconds: string };
  closed: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

export default function Countdown({ deadline, label, units, closed }: CountdownProps) {
  const target = new Date(deadline).getTime();
  // null dok se komponenta ne ucita u pregledacu: server i prvo iscrtavanje
  // prikazuju "--", pa nema razlike izmedju serverskog i klijentskog HTML-a.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const remaining = now === null ? null : Math.max(0, target - now);

  if (remaining === 0) {
    return (
      <div className="mt-8 inline-flex rounded-[24px] border border-[var(--line)] bg-[var(--surface)] px-6 py-5 text-base leading-7 text-[var(--muted-strong)]">
        {closed}
      </div>
    );
  }

  const totalSeconds = remaining === null ? null : Math.floor(remaining / 1000);
  const parts = [
    { value: totalSeconds === null ? "--" : pad(Math.floor(totalSeconds / 3600)), unit: units.hours },
    { value: totalSeconds === null ? "--" : pad(Math.floor((totalSeconds % 3600) / 60)), unit: units.minutes },
    { value: totalSeconds === null ? "--" : pad(totalSeconds % 60), unit: units.seconds },
  ];

  return (
    <div
      role="timer"
      className="mt-8 inline-flex flex-col rounded-[24px] border border-[var(--line)] bg-[var(--surface)] px-6 py-5"
    >
      <div className="text-xs uppercase tracking-[0.22em] text-[var(--accent-strong)]">{label}</div>
      <div className="mt-3 flex items-end gap-5">
        {parts.map((part) => (
          <div key={part.unit} className="flex flex-col items-start">
            <span
              className="text-4xl leading-none tabular-nums text-[var(--text)] sm:text-5xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {part.value}
            </span>
            <span className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">{part.unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
