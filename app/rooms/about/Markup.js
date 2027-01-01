import { memo } from "react";

export default memo(function Markup({ root }) {
  return (
    <section ref={root} id="vanity" aria-label="About Me">
      <nav className="vn-places" aria-label="Walk to">
        <button type="button" data-go="mirror">Boutique</button>{" "}
        <button type="button" data-go="display">Display cases</button>{" "}
        <button type="button" data-go="dress">Dress up</button>{" "}
        <button type="button" data-go="match">Match</button>{" "}
        <button type="button" data-go="quiz">Quiz</button>{" "}
        <button type="button" className="vn-music" aria-pressed="true">Music on</button>
      </nav>
      <div className="vn-stage" data-part="mirror"><div className="vn-scene"></div></div>
      <div className="vn-rail" aria-hidden="true"><svg viewBox="0 0 120 40"><path style={{ fill: "var(--em)" }} d="M60 20C52 2 26 0 29 17S52 34 60 20c8 14 30 14 31-3S68 2 60 20zM55 22l-10 17 9-3 4 4 4-17zM65 22l10 17-9-3-4 4-4-17z" /><circle cx="60" cy="20" r="6" style={{ fill: "var(--gold)" }} /></svg></div>
      <div className="vn-part vn-display" data-part="display">
        <h3>The display cases</h3>
        <p className="vn-lead">Everything about me, priced in smiles. Tap a piece to pick it up.</p>
        <div className="vn-cases"></div>
      </div>
      <div className="vn-rail" aria-hidden="true"><svg viewBox="0 0 120 40"><path d="M60 4q7 0 6 7l-5 4v3l30 16H29l30-16v-4l5-4q0-3-4-3z" style={{ fill: "var(--gold)" }} /><circle cx="14" cy="22" r="4" style={{ fill: "var(--gold)" }} /><circle cx="106" cy="22" r="4" style={{ fill: "var(--gold)" }} /></svg></div>
      <div className="vn-part vn-match" data-part="match">
        <h3>Are we a match?</h3>
        <p className="vn-lead">Five quick picks. Every match dresses your mannequin.</p>
        <div className="vn-pips" aria-hidden="true"></div>
        <div className="vn-duo">
          <div className="vn-me"></div>
          <div className="vn-table">
            <div className="vn-arena"></div>
            <div className="vn-result" hidden>
              <b></b>
              <p></p>
              <button type="button" className="vn-reset">New questions</button>
            </div>
          </div>
          <div className="vn-you"></div>
        </div>
      </div>
      <div className="vn-rail" aria-hidden="true"><svg viewBox="0 0 120 40"><path d="M38 16q0-12 10-12t10 12h-3q0-9-7-9t-7 9zM68 20q0-10 8-10t8 10h-3q0-7-5-7t-5 7z" style={{ fill: "var(--gold)" }} /><path d="M34 14h28l3 24H31z" style={{ fill: "var(--em)" }} /><path d="M64 19h24l3 19H61z" style={{ fill: "var(--leaf)" }} /></svg></div>
      <div className="vn-part" data-part="quiz">
        <h3>Friends board</h3>
        <p className="vn-lead">Score high enough and you get a spot on a cake.</p>
        <div className="vn-card"></div>
        <div className="vn-party">
          <div className="vn-confetti" aria-hidden="true"></div>
          <ol className="vn-podium" aria-label="Top three"></ol>
        </div>
        <p className="vn-local">In this demo your score stays on your own screen.</p>
      </div>
      <p className="demo-note">Answers and podium names are samples until I fill in my own.</p>
    </section>
  );
});
