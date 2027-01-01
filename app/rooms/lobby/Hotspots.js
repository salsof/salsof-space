import { useState } from "react";
import { sound } from "../../lib/sound";
import { spots } from "./data";

const canHover = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

export default function Hotspots({ onReveal }) {
  const [peek, setPeek] = useState(null);
  const [shown, setShown] = useState(false);

  const show = (spot) => {
    setPeek({ spot, touch: !canHover() });
    setShown(true);
  };

  const hide = () => setShown(false);

  const press = (spot) => {
    if (!canHover() && !(shown && peek.spot === spot)) {
      sound.click();
      return show(spot);
    }
    hide();
    onReveal(spot[0]);
  };

  const [, title, text, x, y] = peek?.spot || [];

  return (
    <div id="hotspots">
      <div
        className="preview-card"
        role="status"
        hidden={!shown}
        style={peek ? { left: `clamp(92px, ${x}%, calc(100% - 92px))`, top: `calc(${y}% - 16px)` } : undefined}
      >
        {peek && (
          <>
            <strong>{title}</strong>
            <span>{text}</span>
            {peek.touch && <em>Tap the dot again to open</em>}
          </>
        )}
      </div>
      {spots.map((spot) => {
        const [id, name, line, left, top] = spot;
        return (
          <button
            key={id}
            type="button"
            style={{ left: `${left}%`, top: `${top}%` }}
            aria-label={`${name}. ${line}`}
            onPointerEnter={() => canHover() && show(spot)}
            onPointerLeave={() => canHover() && hide()}
            onFocus={() => canHover() && show(spot)}
            onBlur={() => canHover() && hide()}
            onClick={() => press(spot)}
          />
        );
      })}
    </div>
  );
}
