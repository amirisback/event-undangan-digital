"use client";

import { useMemo, useState } from "react";
import type { RundownSession, SessionTrack } from "@/types/event";
import { ClockIcon, MapPinIcon, UsersIcon } from "./icons";

interface RundownTimelineProps {
  sessions: RundownSession[];
  allTracksLabel: string;
}

const TRACK_BADGE_MAP: Record<SessionTrack, string> = {
  Keynote:
    "bg-primary/12 text-primary border-primary/25 dark:bg-primary/18 dark:text-primary",
  Workshop:
    "bg-coral/12 text-coral border-coral/25 dark:bg-coral/18 dark:text-coral",
  Talkshow:
    "bg-emerald-500/12 text-emerald-700 border-emerald-500/25 dark:text-emerald-300",
  Pameran:
    "bg-amber-500/12 text-amber-800 border-amber-500/25 dark:text-amber-300",
};

const TRACKS: SessionTrack[] = ["Keynote", "Workshop", "Talkshow", "Pameran"];

export function RundownTimeline({
  sessions,
  allTracksLabel,
}: RundownTimelineProps) {
  const [activeDay, setActiveDay] = useState<1 | 2>(1);
  const [activeTrack, setActiveTrack] = useState<SessionTrack | "all">("all");

  const days = useMemo(() => {
    const day1 = sessions.find((item) => item.day === 1)?.dayLabel ?? "Hari 1";
    const day2 = sessions.find((item) => item.day === 2)?.dayLabel ?? "Hari 2";
    return [
      { value: 1 as const, label: day1 },
      { value: 2 as const, label: day2 },
    ];
  }, [sessions]);

  const filteredSessions = useMemo(() => {
    return sessions.filter((session) => {
      if (session.day !== activeDay) return false;
      if (activeTrack !== "all" && session.track !== activeTrack) return false;
      return true;
    });
  }, [sessions, activeDay, activeTrack]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Pilih hari acara"
          className="inline-flex rounded-xl border border-border bg-muted/70 p-1"
        >
          {days.map((day) => {
            const isSelected = activeDay === day.value;
            return (
              <button
                key={day.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveDay(day.value)}
                className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isSelected
                    ? "bg-card text-primary shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {day.label}
              </button>
            );
          })}
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          aria-label="Filter kategori sesi"
        >
          <button
            type="button"
            onClick={() => setActiveTrack("all")}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTrack === "all"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground"
            }`}
          >
            {allTracksLabel}
          </button>
          {TRACKS.map((track) => {
            const isSelected = activeTrack === track;
            return (
              <button
                key={track}
                type="button"
                onClick={() => setActiveTrack(track)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground"
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>
      </div>

      {filteredSessions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-12 text-center text-sm text-muted-foreground">
          Tidak ada sesi pada kategori ini di hari tersebut. Pilih kategori lain
          untuk melihat jadwal lengkap.
        </div>
      ) : (
        <ol className="relative space-y-4 before:absolute before:top-4 before:bottom-4 before:left-[18px] before:w-px before:bg-border sm:before:left-[138px]">
          {filteredSessions.map((session) => (
            <li
              key={session.id}
              className="relative grid grid-cols-1 gap-3 pl-10 sm:grid-cols-[120px_1fr] sm:gap-8 sm:pl-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-5 left-3 size-3.5 rounded-full border-2 border-card bg-coral ring-2 ring-coral/30 sm:left-[131.5px]"
              />

              <div className="pt-3 sm:pr-4 sm:text-right">
                <p className="font-mono text-sm font-bold text-primary tabular-nums">
                  {session.time}
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground sm:justify-end">
                  <ClockIcon className="size-3.5" />
                  <span>{session.duration}</span>
                </p>
              </div>

              <article className="rounded-2xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-primary/40">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${TRACK_BADGE_MAP[session.track]}`}
                  >
                    {session.track}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPinIcon className="size-3.5 text-coral" />
                    <span>{session.room}</span>
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-bold tracking-tight text-foreground sm:text-lg">
                  {session.title}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {session.description}
                </p>

                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-foreground/85">
                  <UsersIcon className="size-3.5 text-primary" />
                  <span>{session.speaker}</span>
                </p>
              </article>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
