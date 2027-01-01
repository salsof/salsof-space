"use client";

import { sound } from "../../lib/sound";

export const length = 30;

const stamp = (seconds) => `0:${String(Math.floor(seconds)).padStart(2, "0")}`;

const bars = (held, song) => Array.from({ length: 44 }, (_, at) => Math.round(20 + Math.abs(Math.sin(at * 0.9 + held) * Math.sin(at * 0.37 + song * 2)) * 80));

export default function Player({ held, tape, track, playing, onPlay, onSkip, onSeek }) {
  const [title, artist] = tape.tracks[track.song];
  const done = Math.round((track.time / length) * 44);

  const seek = (event) => {
    const area = event.currentTarget.getBoundingClientRect();
    onSeek(Math.max(0, Math.min(length - 0.25, ((event.clientX - area.left) / area.width) * length)));
  };

  return (
    <div className="mx-player mx-rise">
      <strong className="mx-title">{title}</strong>
      <span className="mx-artist">{artist}</span>
      <div className="mx-wave" onClick={seek}>
        {bars(held, track.song).map((height, at) => (
          <i key={`${held}-${track.song}-${at}`} className={at < done ? "done" : undefined} style={{ "--h": `${height}%` }} />
        ))}
      </div>
      <div className="mx-times"><span className="mx-now">{stamp(track.time)}</span><span>0:30</span></div>
      <div className="mx-controls">
        <button
          type="button"
          aria-label="Previous song"
          onClick={() => {
            sound.click();
            onSkip(-1);
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
        </button>
        <button type="button" className="mx-play" aria-label={playing ? "Pause" : "Play"} onClick={onPlay}>
          <svg className="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          <svg className="halt" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
        </button>
        <button
          type="button"
          aria-label="Next song"
          onClick={() => {
            sound.click();
            onSkip(1);
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
        </button>
      </div>
    </div>
  );
}
