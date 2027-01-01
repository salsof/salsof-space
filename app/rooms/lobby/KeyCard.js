import { useEffect, useRef, useState } from "react";
import { coraSay } from "../../lib/cora";
import { roomUrl, rooms } from "../../lib/rooms";
import { sound } from "../../lib/sound";
import Charm from "./Charm";
import { stops } from "./data";

const count = () => {
  let keys = 0;
  try {
    keys = Number(localStorage.getItem("salsof-keys")) || 0;
  } catch {}
  keys += 1;
  try {
    localStorage.setItem("salsof-keys", String(keys));
  } catch {}
  return String(keys).padStart(2, "0");
};

export default function KeyCard() {
  const card = useRef(null);
  const [name, setName] = useState("");
  const [pass, setPass] = useState(null);

  useEffect(() => {
    if (!pass) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.current.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }, [pass]);

  const checkIn = (event) => {
    event.preventDefault();
    const number = count();
    setPass({
      number,
      guest: name.trim() || "Lovely guest",
      stop: stops[Math.floor(Math.random() * stops.length)]
    });
    sound.ding();
    coraSay("Here is your key!");
  };

  return (
    <div id="keycard">
      <h3>Room key</h3>
      <p className="about">Check in and get a key with your name on it.</p>
      <form id="key-form" onSubmit={checkIn}>
        <label htmlFor="key-name">Name on the key</label>
        <input id="key-name" type="text" maxLength="16" autoComplete="off" placeholder="Insert your initials or name here" value={name} onChange={(event) => setName(event.target.value)} />
        <button type="submit">Get my key</button>
      </form>
      <div id="pass" key={pass?.number} ref={card} hidden={!pass}>
        <Charm />
        <div className="pass-card">
          <span className="chip" />
          <p className="shop-name">Salsof Space</p>
          <p id="pass-guest">{pass?.guest}</p>
          <p id="pass-number">{pass && `Key No. ${pass.number}`}</p>
          <p id="pass-stop">{pass && `First stop: ${rooms[pass.stop].name}`}</p>
          <button id="pass-go" type="button" onClick={() => location.assign(roomUrl(pass.stop))}>Take me there</button>
        </div>
      </div>
    </div>
  );
}
