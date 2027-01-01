import { icons } from "./data";

export function Icon({ mark }) {
  return (
    <svg className="tm-icon" viewBox="0 0 24 24" aria-hidden="true">
      {icons[mark].split("|").map((shape) => <path key={shape} fillRule="evenodd" d={shape} />)}
    </svg>
  );
}

export default function Badge({ team }) {
  return (
    <span className={`tm-badge ${team.tone}`}>
      <span className="tm-inside">
        <span className="tm-slot" />
        <span className="tm-mark"><Icon mark={team.mark} /></span>
        <span className="tm-org">{team.name}</span>
      </span>
    </span>
  );
}
