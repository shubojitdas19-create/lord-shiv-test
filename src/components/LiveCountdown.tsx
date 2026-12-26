import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { STORE_INFO } from '../data/store';

function getNextLiveCountdown(): string {
  const now = new Date();
  let target: Date | null = null;
  for (const slot of STORE_INFO.liveSlots) {
    const candidate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      slot.h,
      slot.m,
      0
    );
    if (candidate > now) {
      target = candidate;
      break;
    }
  }
  if (!target) {
    const first = STORE_INFO.liveSlots[0];
    target = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      first.h,
      first.m,
      0
    );
  }
  const diff = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const hrs = String(Math.floor(diff / 3600)).padStart(2, '0');
  const mins = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
  const secs = String(diff % 60).padStart(2, '0');
  return `NEXT LIVE IN ${hrs}:${mins}:${secs}`;
}

export function LiveCountdown() {
  const [label, setLabel] = useState<string>(() => getNextLiveCountdown());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLabel(getNextLiveCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-on-primary tabular-nums">
      <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="font-label text-xs font-bold whitespace-nowrap">{label}</span>
    </div>
  );
}
