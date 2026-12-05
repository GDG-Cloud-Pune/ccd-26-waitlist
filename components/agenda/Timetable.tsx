"use client";

import Image from "next/image";
import { Fragment, useEffect, useState } from "react";
import { DAY_END, DAY_START, SLOT_MINUTES, durationLabel, minutesOf, type AgendaTrack, type Session } from "@/data/agenda";
import { TRACKS } from "@/lib/event";
import styles from "./Timetable.module.css";

const NARROW = 760;
type Focus = "All" | "Main Stage" | "Workshops";

const BASE = minutesOf(DAY_START);
/** Breaks shared by both tracks (lunch) are drawn at half scale, so they take less of the grid than sessions. */
const SHARED_BREAK_SCALE = 0.5;

/** Stretches of the day with nothing on (e.g. registration ends before the opening): drawn with no height. */
const idleSpans = (sessions: Session[]) => {
  const spans: (readonly [number, number])[] = [];
  let covered = BASE;
  for (const s of [...sessions].sort((x, y) => minutesOf(x.start) - minutesOf(y.start))) {
    if (minutesOf(s.start) > covered) spans.push([covered, minutesOf(s.start)]);
    covered = Math.max(covered, minutesOf(s.end));
  }
  return spans;
};

/** Grid rows for a running order: minutes map to rows, with shared breaks compressed and idle time removed. */
const gridRows = (sessions: Session[]) => {
  const scaled = [
    ...sessions
      .filter((s) => s.track === "all" && s.kind === "Break")
      .map((s) => [minutesOf(s.start), minutesOf(s.end), 1 - SHARED_BREAK_SCALE] as const),
    ...idleSpans(sessions).map(([from, to]) => [from, to, 1] as const),
  ];
  const rowOf = (time: string) => {
    const t = minutesOf(time);
    let minutes = t - BASE;
    for (const [from, to, cut] of scaled) minutes -= (Math.min(t, to) - Math.min(t, from)) * cut;
    return minutes / SLOT_MINUTES + 1;
  };
  return { rowOf, rows: rowOf(DAY_END) - 1 };
};

const keyOf = (session: Session) => `${session.track}-${session.start}-${session.title}`;

type TrackLabel = keyof typeof TRACKS;

export function Timetable({ sessions }: { sessions: Session[] }) {
  const [focus, setFocus] = useState<Focus>("All");
  const [narrow, setNarrow] = useState(false);
  const { rowOf, rows } = gridRows(sessions);

  useEffect(() => {
    const query = window.matchMedia(`(max-width: ${NARROW - 1}px)`);
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // On phones one track at a time; "All" isn't offered there.
  const effectiveFocus: Focus = narrow && focus === "All" ? "Main Stage" : focus;
  const inFocus = (track: AgendaTrack) =>
    track === "all" || effectiveFocus === "All" || (effectiveFocus === "Main Stage" ? track === "main" : track === "work");

  const visible = narrow ? sessions.filter((s) => inFocus(s.track)) : sessions;
  const columns = narrow ? "64px minmax(0,1fr)" : "84px minmax(0,1fr) minmax(0,1fr)";
  const startTimes = [...new Set(visible.map((s) => s.start))];
  const headers = (["Main Stage", "Workshops"] as const).filter((label) => !narrow || label === effectiveFocus);
  const tabs: Focus[] = narrow ? ["Main Stage", "Workshops"] : ["All", "Main Stage", "Workshops"];

  const columnOf = (track: AgendaTrack) => {
    if (track === "all") return narrow ? "2" : "2 / 4";
    if (narrow) return "2";
    return track === "main" ? "2" : "3";
  };

  const renderCard = (session: Session, stacked: boolean) => {
    const isBreak = session.kind === "Break";
    const isHighlight = session.highlight || session.kind === "Keynote" || session.kind === "Opening" || session.kind === "Closing";
    const trackColor = session.track === "work" ? TRACKS.Workshops.color : TRACKS["Main Stage"].color;
    const dimmed = !stacked && !inFocus(session.track);
    const kind = !isBreak && (
      <span className={styles.kind} style={isHighlight ? undefined : { background: trackColor, borderColor: trackColor }}>
        {session.kind}
      </span>
    );
    const duration = <span className={styles.duration}>{durationLabel(session.start, session.end)}</span>;
    const speaker = session.speaker && (
      <div className={styles.speaker}>
        {session.photos?.length ? (
          <span className={styles.speakerPhotos} aria-hidden="true">
            {session.photos.map((src) => (
              <Image key={src} src={src} alt="" width={28} height={28} unoptimized loading="eager" className={styles.speakerPhoto} />
            ))}
          </span>
        ) : (
          <span className={styles.speakerAvatar} aria-hidden="true" />
        )}
        <span>{session.speaker}</span>
      </div>
    );

    return (
      <div
        className={styles.session}
        data-stacked={stacked ? "" : undefined}
        data-break={isBreak ? "" : undefined}
        data-highlight={isHighlight ? "" : undefined}
        data-dim={dimmed ? "" : undefined}
        style={{
          ...(stacked
            ? {}
            : { gridColumn: columnOf(session.track), gridRow: `${rowOf(session.start)} / ${rowOf(session.end)}` }),
          ...(isBreak || isHighlight
            ? {}
            : {
                borderColor: trackColor,
                background: session.track === "work" ? "var(--tint-green)" : session.track === "main" ? "var(--tint-blue)" : "var(--surface)",
              }),
        }}
      >
        {stacked ? (
          <>
            <div className={styles.stackTop}>
              <span className={styles.clock}>
                <span className={styles.clockStart}>{session.start}</span>
                <span className={styles.clockEnd}>
                  to {session.end} · {durationLabel(session.start, session.end)}
                </span>
              </span>
              {kind}
            </div>
            <div className={styles.sessionTitle}>{session.title}</div>
            {session.note && <div className={styles.note}>{session.note}</div>}
            {speaker}
          </>
        ) : (
          <>
            <div className={styles.sessionTop}>
              {kind}
              <span className={styles.range}>
                {session.start} – {session.end}
              </span>
              {duration}
            </div>
            <div className={styles.sessionTitle}>{session.title}</div>
            {session.note && <div className={styles.note}>{session.note}</div>}
            {speaker}
          </>
        )}
      </div>
    );
  };

  return (
    <>
      <div className={styles.filterRow}>
        <div className={styles.filters} role="group" aria-label="Focus a track">
          {tabs.map((label) => {
            const color = label === "Main Stage" ? TRACKS["Main Stage"].color : label === "Workshops" ? TRACKS.Workshops.color : null;
            const active = effectiveFocus === label;
            return (
              <button
                key={label}
                type="button"
                className={styles.filter}
                data-active={active ? "" : undefined}
                aria-pressed={active}
                onClick={() => setFocus(label)}
              >
                {color && <span className={styles.filterDot} style={{ background: color }} aria-hidden="true" />}
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.inner}>
          {narrow ? (
            <>
              <p className={styles.trackNote}>
                <span
                  className={styles.headDot}
                  style={{ background: TRACKS[effectiveFocus as TrackLabel].color }}
                  aria-hidden="true"
                />
                {TRACKS[effectiveFocus as TrackLabel].blurb}
              </p>
              {/* Phones: one full-width list in time order, with the time leading each card. */}
              <ol className={styles.list}>
                {[...visible]
                  .sort((a, b) => minutesOf(a.start) - minutesOf(b.start))
                  .map((session) => (
                    <li key={keyOf(session)}>{renderCard(session, true)}</li>
                  ))}
              </ol>
            </>
          ) : (
            <>
              <div className={styles.headRow} style={{ gridTemplateColumns: columns }}>
                <span />
                {headers.map((label) => (
                  <div key={label} className={styles.head} data-dim={effectiveFocus !== "All" && effectiveFocus !== label ? "" : undefined}>
                    <span className={styles.headDot} style={{ background: TRACKS[label].color }} aria-hidden="true" />
                    {label}
                    <span className={styles.headSub}>{TRACKS[label].blurb}</span>
                  </div>
                ))}
              </div>

              <div
                className={styles.grid}
                style={{ gridTemplateColumns: columns, gridTemplateRows: `repeat(${rows}, minmax(${SLOT_MINUTES * 2}px, auto))` }}
              >
                {startTimes.map((time) => (
                  <div key={time} className={styles.time} style={{ gridRow: `${rowOf(time)} / span 1` }}>
                    {time}
                  </div>
                ))}

                {visible.map((session) => (
                  <Fragment key={keyOf(session)}>{renderCard(session, false)}</Fragment>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
