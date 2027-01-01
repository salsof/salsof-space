import { icons } from "./data";

export default function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {icons[name].split("|").map((d) => <path key={d} fillRule="evenodd" d={d} />)}
    </svg>
  );
}
