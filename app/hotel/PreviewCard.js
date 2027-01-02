import { rooms } from "../lib/rooms";
import { clues, front, picture } from "./data";
import Glass from "./Glass";

export default function PreviewCard({ card, curtain, onEnter, ref }) {
  const { room, open, twin } = card;
  return (
    <div id="card" role="dialog" aria-labelledby="card-title" hidden={!open} ref={ref}>
      <img id="card-image" src={room ? front(room) : picture("lobby")} alt="" hidden={Boolean(twin)} />
      <div id="card-window" aria-hidden="true" hidden={!twin} style={twin?.holder}>
        {twin && (
          <span className={twin.names} style={twin.style}>
            <Glass room={room} curtain={curtain} />
          </span>
        )}
      </div>
      <div className="card-body">
        <h3 id="card-title">{room && rooms[room].name}</h3>
        <p id="card-text">{room && rooms[room].text}</p>
        <p id="card-clue">{clues[room]}</p>
        <p id="card-hint">Click the window to step inside</p>
        <button id="card-enter" type="button" onClick={onEnter}>Step inside</button>
      </div>
    </div>
  );
}
