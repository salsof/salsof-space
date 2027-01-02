import { rooms } from "../lib/rooms";
import { picture } from "./data";
import Glass from "./Glass";

export default function Spot({ room, curtain, base, kind, active, events }) {
  const names = ["spot window", kind, active === room && "active"].filter(Boolean).join(" ");
  return (
    <button className={names} type="button" data-room={room} aria-label={rooms[room].name} {...events(room)}>
      <Glass room={room} curtain={curtain} />
      {base && <img className={`base ${base}`} src={picture(base)} alt="" />}
    </button>
  );
}
