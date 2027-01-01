import { bead, charm, piece, potMarkup, story, workPage } from "./art";
import { beads, charms, choices, glazes, patterns, secret, shapes, wishes, works } from "./data";

const dismiss = (event) => {
  if (event.target === event.currentTarget || event.target.closest(".cy-close")) event.currentTarget.close();
};

const picks = beads.map(([, kind, fill]) => ({ __html: bead(kind, fill, 0, 0, 1.15) }));
const storyMarkup = { __html: story() };

function ring(picked) {
  return picked.map((index, at) => {
    const turn = (at / picked.length) * Math.PI * 2 - Math.PI / 2;
    const [, kind, fill] = beads[index];
    return bead(kind, fill, Math.cos(turn) * 34, Math.sin(turn) * 34, .7);
  }).join("");
}

function Close() {
  return <div className="cy-foot"><button type="button" className="cy-close">Close</button></div>;
}

export function Wheel({ view, api }) {
  return (
    <dialog data-name="wheel" aria-label="Pottery wheel" onClick={dismiss}>
      <div className="cy-leaf">
        <h3>Pottery wheel</h3>
        <svg className="cy-pot" viewBox="0 30 300 220" role="img" aria-label="Clay spinning on the wheel">
          <ellipse cx="150" cy="232" rx="128" ry="14" fill="#5a2a22" opacity=".18" />
          <ellipse cx="150" cy="226" rx="122" ry="17" fill="#8d2430" />
          <ellipse cx="150" cy="221" rx="122" ry="15" fill="#d4606a" />
          <ellipse cx="150" cy="217" rx="98" ry="11" fill="#fdf3e3" />
          <g className="cy-pot-art" />
        </svg>
        <p className="cy-made" aria-live="polite">{view.made}</p>
        <h4>Shape</h4>
        <div className="cy-row cy-shapes" role="group" aria-label="Shape">
          {choices.map(([key, name]) => (
            <button key={key} type="button" data-shape={key} aria-pressed={key === view.shape} onClick={() => api().shapeTo(key)}>{name}</button>
          ))}
        </div>
        <h4>Glaze</h4>
        <div className="cy-row cy-glazes" role="group" aria-label="Glaze colour">
          {glazes.map(([name, color]) => (
            <button key={color} type="button" data-tone={color} aria-pressed={color === view.tone} style={{ "--dot": color }} onClick={() => api().glaze(color)}><i />{name}</button>
          ))}
        </div>
        <h4>Motif</h4>
        <div className="cy-row cy-motifs" role="group" aria-label="Motif">
          {patterns.map(([key, name]) => (
            <button key={key} type="button" data-motif={key} aria-pressed={key === view.motif} onClick={() => api().pattern(key)}>{name}</button>
          ))}
        </div>
      </div>
      <div className="cy-foot">
        <button type="button" className="cy-save" disabled={view.blank} onClick={() => api().fire()}>Put it on my shelf</button>
        <button type="button" className="cy-close">Close</button>
      </div>
    </dialog>
  );
}

export function Beads({ view, api, name, onName, onTie }) {
  const { count, tagged, tags } = view;
  let words = "";
  if (tagged) words = `Tagged. ${tagged}'s bracelet is on the tag wall.`;
  else if (count !== null) words = count < 4 ? `${count} beads. Add at least 4, then name your tag.` : `${count} of 14 beads. Give it a name and tie the tag.`;
  return (
    <dialog data-name="beads" aria-label="Bead jars" onClick={dismiss}>
      <div className="cy-leaf">
        <h3>Make a bracelet</h3>
        <svg className="cy-string" viewBox="14 18 332 104" role="img" aria-label="Your bracelet on a string"><g className="cy-strand" /></svg>
        <p className="cy-count" aria-live="polite">{words}</p>
        <div className="cy-row cy-picks" role="group" aria-label="Beads">
          {beads.map(([label], index) => (
            <button key={label} type="button" data-bead={index} aria-label={`Add a ${label.toLowerCase()} bead`} onClick={() => api().pick(index)}>
              <svg viewBox="-16 -16 32 32" aria-hidden="true" dangerouslySetInnerHTML={picks[index]} />
              <span>{label}</span>
            </button>
          ))}
        </div>
        <div className="cy-row">
          <button type="button" className="cy-undo" onClick={() => api().undo()}>Undo</button>
          <button type="button" className="cy-clear" onClick={() => api().startOver()}>Start over</button>
        </div>
        <form onSubmit={onTie}>
          <input type="text" maxLength={18} autoComplete="off" aria-label="Name for your tag" placeholder="Name for your tag" value={name} onChange={onName} />
          <div className="cy-row" style={{ marginTop: 0 }}>
            <button type="submit" className="cy-tie" disabled={count === null ? undefined : count < 4 || !name.trim()}>Tie the tag</button>
          </div>
        </form>
        <h4 style={{ marginTop: "16px" }}>Tag wall</h4>
        <p className="cy-empty" hidden={tags.length > 0}>No bracelets yet. Yours can be the first.</p>
        <ul className="cy-tags">
          {tags.map((tag, at) => (
            <li key={at}>
              <svg viewBox="-48 -48 96 96" aria-hidden="true" dangerouslySetInnerHTML={{ __html: `<path fill-rule="evenodd" d="M0-35.500a35.500 35.500 0 1 1 0 71a35.500 35.500 0 1 1 0-71zm0 3a32.500 32.500 0 1 0 0 65a32.500 32.500 0 1 0 0-65z" fill="#8a5340"/>${ring(tag.beads.filter((index) => beads[index]))}` }} />
              <b>{tag.name}</b>
            </li>
          ))}
        </ul>
        <p className="cy-local">Saved on this device only.</p>
      </div>
      <Close />
    </dialog>
  );
}

export function Shelf({ view, api }) {
  return (
    <dialog data-name="shelf" aria-label="My works" onClick={dismiss}>
      <div className="cy-leaf" dangerouslySetInnerHTML={{ __html: view.worked === null ? "" : workPage((view.worked + works.length) % works.length) }} />
      <div className="cy-foot">
        <button type="button" aria-label="Previous work" onClick={() => api().turn(-1)}>&#8249;</button>
        <button type="button" className="cy-close">Close</button>
        <button type="button" aria-label="Next work" onClick={() => api().turn(1)}>&#8250;</button>
      </div>
    </dialog>
  );
}

export function Boxes({ view, api }) {
  const { found, fresh, prize, opening } = view;
  let all = [];
  let score = "";
  if (found) {
    all = [...charms, ...(found.includes(secret[0]) ? [secret] : [])];
    const normal = charms.filter(([id]) => found.includes(id)).length;
    score = `${normal} of ${charms.length} charms found${found.includes(secret[0]) ? ", plus the secret one" : ""}`;
  }
  return (
    <dialog data-name="boxes" aria-label="Blind box" onClick={dismiss}>
      <div className="cy-leaf">
        <h3>Blind box</h3>
        <div className="cy-gift">
          <span className="cy-burst" />
          <span className="cy-inside" />
          <svg viewBox="0 0 170 150" aria-hidden="true">
            <rect x="22" y="54" width="126" height="92" rx="10" fill="#c9404c" />
            <rect x="74" y="54" width="22" height="92" fill="#fdf3e3" />
            <g className="cy-lid">
              <rect x="12" y="34" width="146" height="28" rx="8" fill="#b8323f" />
              <rect x="74" y="34" width="22" height="28" fill="#fdf3e3" />
              <path d="M85 34q-34-30-34-6q6 14 34 6q28 8 34-6q0-24-34 6z" fill="#fdf3e3" />
            </g>
          </svg>
          <span className="cy-confetti" aria-hidden="true" />
        </div>
        <p className="cy-prize" aria-live="polite">{prize}</p>
        <div className="cy-row"><button type="button" className="cy-open" disabled={opening} onClick={() => api().unwrap()}>Open a box</button></div>
        <p className="cy-score">{score}</p>
        <ul className="cy-found">
          {all.map(([id, label]) =>
            found.includes(id) ? (
              <li key={`${id}-${id === fresh}`} className={id === fresh ? "fresh" : ""} dangerouslySetInnerHTML={{ __html: `${charm(id)}<span>${label}</span>` }} />
            ) : (
              <li key={id} className="unknown"><i>?</i><span>Still wrapped</span></li>
            )
          )}
        </ul>
      </div>
      <Close />
    </dialog>
  );
}

export function Kiln({ view, api }) {
  const pots = view.pots || [];
  return (
    <dialog data-name="kiln" aria-label="From my wheel" onClick={dismiss}>
      <div className="cy-leaf">
        <h3>From my wheel</h3>
        <p className="cy-empty" hidden={pots.length > 0}>Nothing yet. Make something on the wheel and put it here.</p>
        <ul className="cy-pots">
          {pots.map((pot, index) => {
            const form = shapes[pot.shape] || shapes.mug;
            const glaze = glazes.find((item) => item[1] === pot.tone);
            return (
              <li key={index}>
                <svg viewBox="0 30 300 205" aria-hidden="true" dangerouslySetInnerHTML={{ __html: potMarkup(form, `cy-rack-${index}`, pot.tone, pot.motif) }} />
                <b>{glaze ? glaze[0] : "Raw"} {form.name}</b>
                <button type="button" data-drop={index} onClick={() => api().drop(index)}>Remove</button>
              </li>
            );
          })}
        </ul>
        <p className="cy-local">Saved on this device only.</p>
      </div>
      <Close />
    </dialog>
  );
}

export function Note() {
  return (
    <dialog data-name="note" aria-label="How it started" onClick={dismiss}>
      <div className="cy-leaf" dangerouslySetInnerHTML={storyMarkup} />
      <Close />
    </dialog>
  );
}

export function Wishes() {
  return (
    <dialog data-name="board" aria-label="Want to try" onClick={dismiss}>
      <div className="cy-leaf">
        <p className="cy-from">Want to try<em>sample</em></p>
        <ul className="cy-wishes">
          {wishes.map(([name, line]) => <li key={name}><b>{name}</b><span>{line}</span></li>)}
        </ul>
      </div>
      <Close />
    </dialog>
  );
}
