import { useEffect, useRef, useState } from "react";
import { coraSay } from "../../lib/cora";
import { sound } from "../../lib/sound";
import { reactions } from "./data";

export default function Reactions({ chosen, onChange, orderId }) {
  const [bits, setBits] = useState([]);
  const serial = useRef(0);

  useEffect(() => setBits([]), [orderId]);

  const float = (emoji) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fresh = Array.from({ length: 6 }, (_, at) => ({
      id: (serial.current += 1),
      emoji,
      style: { left: `${10 + Math.random() * 80}%`, animationDelay: `${at * 0.08}s` }
    }));
    setBits((list) => [...list, ...fresh]);
  };

  const toggle = (label, emoji) => {
    const on = !chosen.includes(label);
    onChange(on ? [...chosen, label] : chosen.filter((other) => other !== label));
    sound.click();
    if (!on) return;
    float(emoji);
    coraSay("Aww, noted!");
  };

  return (
    <div className="react">
      <div id="reactions" role="group" aria-label="React to this story">
        {reactions.map(([emoji, label]) => (
          <button key={label} type="button" title={label} aria-label={label} aria-pressed={chosen.includes(label)} onClick={() => toggle(label, emoji)}>
            {emoji}
          </button>
        ))}
      </div>
      <div id="burst" aria-hidden="true">
        {bits.map(({ id, emoji, style }) => (
          <span key={id} style={style} onAnimationEnd={() => setBits((list) => list.filter((bit) => bit.id !== id))}>{emoji}</span>
        ))}
      </div>
    </div>
  );
}
