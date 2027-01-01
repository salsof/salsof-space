import { useState } from "react";
import { sound } from "../../lib/sound";
import { icons } from "./data";

export default function KeyHooks() {
  const [note, setNote] = useState("");

  const take = (name, key) => {
    sound.click();
    key.classList.remove("swing");
    void key.offsetWidth;
    key.classList.add("swing");
    setNote(`${name}: the real link gets added in the admin panel.`);
  };

  return (
    <div id="keys">
      <h3>Key hooks</h3>
      <p className="about">Pick a key to find a way to reach me.</p>
      <div id="hooks">
        {Object.entries(icons).map(([name, shape]) => (
          <button key={name} type="button" className="key" onClick={(event) => take(name, event.currentTarget)}>
            <i className="pin" />
            <span className="hang">
              <svg className="brass" viewBox="0 0 24 46" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2a8 8 0 110 16a8 8 0 110-16zm0 4.500a3.500 3.500 0 100 7a3.500 3.500 0 100-7z" />
                <rect x="10.200" y="16" width="3.600" height="29" rx="1.800" />
                <rect x="12" y="32" width="8" height="4" rx="1.500" />
                <rect x="12" y="39" width="6" height="4" rx="1.500" />
              </svg>
              <span className="tag">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {shape.split("|").map((d) => <path key={d} fillRule="evenodd" d={d} />)}
                </svg>
                {name}
              </span>
            </span>
          </button>
        ))}
      </div>
      <p id="key-note" aria-live="polite">{note}</p>
    </div>
  );
}
