"use client";

import { useCallback, useEffect, useRef } from "react";
import Cora from "./Cora";
import { hotelUrl, roomUrl, rooms, thumbnail } from "../lib/rooms";
import { sound } from "../lib/sound";
import "./room.css";

function useHotelTheme() {
  useEffect(() => {
    const hour = new Date().getHours();
    const stored = window.Zoom?.read("salsof-night");
    const night = stored ?? (hour < 6 || hour >= 18);
    document.documentElement.dataset.theme = night ? "night" : "day";
  }, []);
}

function useHotelSound() {
  useEffect(() => {
    const wake = () => sound.start();
    const follow = () => {
      if (document.hidden) sound.pause();
      else if (navigator.userActivation?.hasBeenActive) sound.start();
    };
    if (window.Zoom?.read("salsof-from")) sound.enterRoom();
    document.addEventListener("pointerup", wake);
    document.addEventListener("keydown", wake);
    document.addEventListener("visibilitychange", follow);
    addEventListener("pagehide", sound.remember);
    return () => {
      document.removeEventListener("pointerup", wake);
      document.removeEventListener("keydown", wake);
      document.removeEventListener("visibilitychange", follow);
      removeEventListener("pagehide", sound.remember);
    };
  }, []);
}

export default function RoomShell({ id, children }) {
  const room = rooms[id];
  const back = useRef(null);
  useHotelTheme();
  useHotelSound();

  const leave = useCallback(() => {
    const from = window.Zoom?.read("salsof-from");
    sound.remember();
    const url = hotelUrl(id);
    if (window.Zoom) window.Zoom.go(url, from && { way: "out", clip: from.clip });
    else location.assign(url);
  }, [id]);

  useEffect(() => {
    back.current.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const escape = (event) => {
      if (event.key !== "Escape" || event.target.matches?.("input, textarea") || document.querySelector("dialog[open]")) return;
      leave();
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [leave]);

  return (
    <>
      <main id="room" data-key={id}>
        <div className="room-inner">
          <button id="back" type="button" ref={back} onClick={leave}>Back to the hotel</button>
          <h2 id="room-title">{room.name}</h2>
          <p id="room-text">{room.text}</p>
          {children}
          <nav id="queue" aria-label="Other rooms">
            {Object.keys(rooms).filter((key) => key !== id).map((key) => (
              <a key={key} href={roomUrl(key)}>
                <img src={thumbnail(key)} alt="" loading="lazy" />
                {rooms[key].name}
              </a>
            ))}
          </nav>
        </div>
      </main>
      <Cora greeting={room.greeting} />
    </>
  );
}
