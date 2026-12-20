"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ClockIcon } from "./icons";

interface CountdownLabels {
  title: string;
  ended: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

interface CountdownTimerProps {
  targetIso: string;
  labels: CountdownLabels;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isEnded: boolean;
}

function calculateTimeLeft(targetMs: number, nowMs: number): TimeRemaining {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isEnded: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isEnded: false };
}

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

const emptySubscribe = () => () => {};

export function CountdownTimer({ targetIso, labels }: CountdownTimerProps) {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const targetMs = new Date(targetIso).getTime();
  const [nowMs, setNowMs] = useState<number>(() => targetMs);

  useEffect(() => {
    const syncTimer = window.setTimeout(() => {
      setNowMs(Date.now());
    }, 0);
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => {
      window.clearTimeout(syncTimer);
      window.clearInterval(interval);
    };
  }, []);

  const remaining = isMounted
    ? calculateTimeLeft(targetMs, nowMs)
    : { days: 0, hours: 0, minutes: 0, seconds: 0, isEnded: false };

  const units = [
    { label: labels.days, value: isMounted ? String(remaining.days) : "--" },
    { label: labels.hours, value: isMounted ? padTwo(remaining.hours) : "--" },
    {
      label: labels.minutes,
      value: isMounted ? padTwo(remaining.minutes) : "--",
    },
    {
      label: labels.seconds,
      value: isMounted ? padTwo(remaining.seconds) : "--",
    },
  ];

  return (
    <div
      className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6"
      aria-label={labels.title}
    >
      <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
        <ClockIcon className="size-4" />
        <span>{labels.title}</span>
      </div>

      {isMounted && remaining.isEnded ? (
        <p className="rounded-xl bg-secondary px-4 py-3 text-sm font-medium text-secondary-foreground">
          {labels.ended}
        </p>
      ) : (
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center justify-center rounded-xl border border-border/80 bg-muted/60 px-2 py-3 text-center sm:py-4"
            >
              <span className="font-mono text-2xl font-bold tracking-tight text-foreground tabular-nums sm:text-3xl">
                {unit.value}
              </span>
              <span className="mt-1 text-[11px] font-medium text-muted-foreground sm:text-xs">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
