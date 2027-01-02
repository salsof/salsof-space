import { shelfArt } from "./art";
import { stations } from "./data";

export default function Shelf({ tapes, hidden, station, lit, float, dial, onSelect, onDial, onStep, onTune, onLeave }) {
  return (
    <div className="mx-shelf" hidden={hidden}>
      <p className="mx-hint">pick a tape for your mood</p>
      <div className="mx-float" ref={float}>
        {tapes.map((tape, index) => (
          <button
            key={tape.name}
            type="button"
            className={lit === index ? "mx-slot on" : "mx-slot"}
            style={{ "--i": index }}
            aria-label={`Open the ${tape.name} tape`}
            onClick={() => onSelect(index)}
            onPointerEnter={() => onTune(index, false)}
          >
            <span className="mx-shade" />
            <span className="mx-bob" dangerouslySetInnerHTML={shelfArt[index]} />
            <span className="mx-tag"><strong>{tape.name}</strong><small>{tape.count ?? tape.tracks.length} {(tape.count ?? tape.tracks.length) === 1 ? "song" : "songs"}</small></span>
          </button>
        ))}
      </div>
      <div className="mx-dial" style={{ "--at": station }} ref={dial} onPointerLeave={onLeave}>
        <button type="button" className="mx-knob" aria-label="Previous station" onClick={() => onStep(-1)} />
        <div className="mx-glass">
          <span className="mx-needle" aria-hidden="true" />
          {tapes.map((tape, index) => (
            <button
              key={tape.name}
              type="button"
              className={station === index ? "mx-station tuned" : "mx-station"}
              aria-label={`Open the ${tape.name} tape`}
              onClick={() => onDial(index)}
              onPointerOver={() => onTune(index, true)}
              onFocus={() => onTune(index, true)}
            >
              {stations[index]}
            </button>
          ))}
        </div>
        <button type="button" className="mx-knob" aria-label="Next station" onClick={() => onStep(1)} />
      </div>
    </div>
  );
}
