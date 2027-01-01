import { art } from "./data";

export function Motif({ name }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path fillRule="evenodd" d={art[name]} />
    </svg>
  );
}

function Corn({ full }) {
  return (
    <svg className={full ? "full" : ""} viewBox="0 0 24 28" aria-hidden="true">
      <g className="puff">
        <circle cx="7" cy="9" r="4.200" />
        <circle cx="12" cy="6" r="5" />
        <circle cx="17" cy="9" r="4.200" />
        <circle cx="12" cy="10" r="4" />
      </g>
      <path className="cup" d="M3 11h18l-3 16H6z" />
      <path className="band" d="M7.500 11l1.500 16h2.200l-.700-16zM13.500 11l-.700 16H15l1.500-16z" />
    </svg>
  );
}

export function Credits({ show }) {
  const [title, rating, review] = show;
  return (
    <div className="sc-scroll">
      <small>{rating ? "Now showing" : "Coming soon to my night"}</small>
      <h3>{title}</h3>
      {rating ? (
        <div className="sc-rating" role="img" aria-label={`${rating} out of 5`}>
          {[1, 2, 3, 4, 5].map((n) => <Corn key={n} full={n <= rating} />)}
        </div>
      ) : (
        <p className="sc-soon">Not watched yet</p>
      )}
      <small>{rating ? "My short review" : "Why it is on my list"}</small>
      <p>{review}</p>
    </div>
  );
}
