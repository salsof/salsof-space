import { useEffect } from "react";
import { sound } from "../lib/sound";

function arrive() {
  const [, way, room] = location.hash.match(/^#(at|room)=(\w+)$/) || [];
  const spot = room && document.querySelector(`.hotel .spot[data-room="${room}"]`);
  if (!spot) return;
  if (way === "room") return location.replace(`/rooms/${room}`);
  history.replaceState(null, "", location.pathname);
  const from = window.Zoom.read("salsof-from");
  window.Zoom.write("salsof-from", null);
  const settle = () => (from ? scrollTo(0, from.scroll) : spot.scrollIntoView({ block: "center" }));
  settle();
  if (document.readyState !== "complete") addEventListener("load", settle, { once: true });
  sound.backFromRoom();
}

export function useArrival() {
  useEffect(() => {
    arrive();
    addEventListener("hashchange", arrive);
    return () => removeEventListener("hashchange", arrive);
  }, []);
}
