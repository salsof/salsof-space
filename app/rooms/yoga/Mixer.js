"use client";

import { useEffect, useRef, useState } from "react";
import { sound } from "../../lib/sound";

const channels = [["water", "Pond and birds"], ["wind", "Wind and chime"], ["bowl", "Singing bowl"]];

export default function Mixer() {
  const levels = useRef({ water: 0, wind: 0, bowl: 0 });
  const timer = useRef(0);
  const [note, setNote] = useState("");

  const hum = () => {
    clearTimeout(timer.current);
    const now = levels.current;
    const playing = Object.values(now).some((level) => level > 0);
    const heard = Object.entries(now).map(([name, level]) => sound.ambient(name, level));
    sound.hush(playing);
    setNote(playing && !heard.some(Boolean) ? "Sound is off. Turn it on to hear the mix." : "");
    if (!playing) return;
    timer.current = setTimeout(() => {
      if (!document.hidden) {
        if (now.water && Math.random() < .55) sound.birds();
        if (now.wind && Math.random() < .5) sound.furin(now.wind);
      }
      hum();
    }, 2400 + Math.random() * 2400);
  };

  useEffect(() => {
    const now = levels.current;
    return () => {
      clearTimeout(timer.current);
      Object.keys(now).forEach((name) => {
        now[name] = 0;
        sound.ambient(name, 0);
      });
      sound.hush(false);
    };
  }, []);

  return (
    <div className="yg-mixer">
      <h3>Sound mixer</h3>
      {channels.map(([name, label]) => (
        <label key={name}>
          {label}
          <input
            type="range"
            name={name}
            min="0"
            max="100"
            defaultValue="0"
            onChange={(event) => {
              levels.current[name] = Number(event.target.value) / 100;
              sound.start();
              hum();
            }}
          />
        </label>
      ))}
      <p className="yg-mix-note" aria-live="polite">{note}</p>
    </div>
  );
}
