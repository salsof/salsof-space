import { drinks, reactions } from "./data";

export default function Receipt({ order, chosen, comment, initials, onInitials }) {
  const marks = reactions.filter(([, label]) => chosen.includes(label)).map(([emoji]) => emoji);
  return (
    <div id="receipt">
      <p className="shop-name">Salsof Café</p>
      <p id="receipt-number">{order?.number}</p>
      <p id="receipt-time">{order?.time}</p>
      <hr />
      <p id="receipt-item">{order && `1 × ${drinks[order.key].name}`}</p>
      <p id="receipt-kind">{order && drinks[order.key].kind}</p>
      <p id="receipt-reactions" hidden={!marks.length}>{`Reactions: ${marks.join(" ")}`}</p>
      <p id="receipt-note" hidden={!comment}>{`Comment: ${comment}`}</p>
      <hr />
      <p>Guest: <span id="receipt-guest">{order && (initials.trim().toUpperCase() || "Anonymous")}</span></p>
      <label htmlFor="initials">Your initials, or leave blank to stay anonymous</label>
      <input id="initials" type="text" maxLength="4" autoComplete="off" placeholder="e.g. AB" value={initials} onChange={(event) => onInitials(event.target.value)} />
      <p>Thank you for stopping by.</p>
    </div>
  );
}
