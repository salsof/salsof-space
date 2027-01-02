import { useCallback, useEffect, useState } from "react";
import { sound } from "../lib/sound";

export function useHotelControls() {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const wake = (event) => !event.target.closest?.("#sound") && sound.start();
    const follow = () => {
      if (document.hidden) sound.pause();
      else if (navigator.userActivation?.hasBeenActive) sound.start();
    };
    setMuted(sound.muted());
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

  const toggleSound = useCallback(() => {
    sound.toggle();
    setMuted(sound.muted());
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const night = root.dataset.theme !== "night";
    root.dataset.theme = night ? "night" : "day";
    window.Zoom.write("salsof-night", night);
    sound.click();
  }, []);

  return { muted, toggleSound, toggleTheme };
}
