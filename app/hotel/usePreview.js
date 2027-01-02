import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { coraPeek } from "../lib/cora";
import { sound } from "../lib/sound";

const closed = { room: null, open: false, twin: null };

const canHover = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

const spotOf = (room) => document.querySelector(`.hotel .spot[data-room="${room}"]`);

function portrait(spot) {
  if (!spot.querySelector(".glass")) return null;
  const width = spot.offsetWidth;
  const height = spot.offsetHeight;
  const style = getComputedStyle(spot);
  const scale = Math.min(290 / width, Math.min(280, innerHeight * .34) / height);
  return {
    names: `${[...spot.classList].filter((name) => name !== "active").join(" ")} twin active`,
    style: { width: `${width}px`, height: `${height}px`, padding: style.padding, borderRadius: style.borderRadius, scale: String(scale) },
    holder: { width: `${width * scale}px`, height: `${height * scale}px` }
  };
}

function place(card, spot) {
  const box = spot.getBoundingClientRect();
  const width = card.offsetWidth;
  const height = card.offsetHeight;
  let left = box.right + 16;
  if (left + width > innerWidth - 12) left = box.left - width - 16;
  if (left < 12) left = Math.max(12, (innerWidth - width) / 2);
  const top = Math.min(Math.max(12, box.top + box.height / 2 - height / 2), innerHeight - height - 12);
  card.style.left = `${left}px`;
  card.style.top = `${Math.max(12, top)}px`;
}

export function usePreview() {
  const [card, setCard] = useState(closed);
  const element = useRef(null);
  const timer = useRef(0);
  const shown = useRef(null);

  const close = useCallback(() => {
    shown.current = null;
    setCard((last) => (last.open ? { ...last, open: false } : last));
  }, []);

  const peek = useCallback((room) => {
    clearTimeout(timer.current);
    if (shown.current === room) return;
    shown.current = room;
    setCard({ room, open: true, twin: portrait(spotOf(room)) });
    coraPeek();
  }, []);

  const enter = useCallback((room) => {
    clearTimeout(timer.current);
    close();
    const box = spotOf(room).getBoundingClientRect();
    const clip = `inset(${box.top}px ${innerWidth - box.right}px ${innerHeight - box.bottom}px ${box.left}px round 40px)`;
    window.Zoom.write("salsof-from", { clip, scroll: scrollY });
    window.Zoom.go(`/rooms/${room}`, { way: "in", clip });
  }, [close]);

  const events = useCallback((room) => ({
    onPointerEnter: () => canHover() && peek(room),
    onPointerLeave: () => {
      if (!canHover()) return;
      clearTimeout(timer.current);
      timer.current = setTimeout(close, 260);
    },
    onFocus: (event) => canHover() && event.currentTarget.matches(":focus-visible") && peek(room),
    onClick: () => {
      if (canHover() || shown.current === room) return enter(room);
      sound.click();
      peek(room);
    }
  }), [close, enter, peek]);

  useLayoutEffect(() => {
    if (!card.open) return;
    const spot = spotOf(card.room);
    const settle = () => place(element.current, spot);
    settle();
    element.current.querySelector("#card-image").decode().then(settle).catch(() => {});
  }, [card]);

  useEffect(() => {
    const outside = (event) => !event.target.closest(".spot, #card, #cora, #chat") && close();
    const escape = (event) => event.key === "Escape" && close();
    const scrolled = () => canHover() && shown.current && close();
    document.addEventListener("click", outside);
    document.addEventListener("keydown", escape);
    addEventListener("scroll", scrolled, { passive: true });
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("click", outside);
      document.removeEventListener("keydown", escape);
      removeEventListener("scroll", scrolled);
    };
  }, [close]);

  return { card, element, events, enter, active: card.open ? card.room : null };
}
