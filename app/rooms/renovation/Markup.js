import { memo } from "react";

export default memo(function Markup({ root, real }) {
  return (
    <section ref={root} id="renovation" aria-label="Renovation Room">
      <svg className="rv-defs" width="0" height="0" aria-hidden="true"><defs></defs></svg>
      <nav className="rv-places" aria-label="Walk to">
        <button type="button" data-go="wall">Paint wall</button>{" "}
        <button type="button" data-go="tower">Tower</button>{" "}
        <button type="button" data-go="blueprint">Blueprint</button>{" "}
        <button type="button" data-go="ideas">Ideas</button>{" "}
        <button type="button" className="rv-music" aria-pressed="true">Music on</button>
      </nav>
      <div className="rv-stage" data-part="wall">
        <div className="rv-wall">
          <div className="rv-goals">
            <h3>Salsa 2.0 is loading</h3>
            <ul>
              <li><svg viewBox="-16 -16 32 32" aria-hidden="true"><path d="M-13-11h26q4 0 4 4v11q0 4-4 4H-1l-9 8v-8h-3q-4 0-4-4V-7q0-4 4-4z" fill="#ffd25a" /></svg><b>Speak up first</b><span>Say the idea before it feels perfect.</span><em aria-label="3 of 5 done"><i className="on"></i><i className="on"></i><i className="on"></i><i className=""></i><i className=""></i></em></li>
              <li><svg viewBox="-16 -16 32 32" aria-hidden="true"><path d="M-14-10q8-4 13 1v21q-6-4-13-1zM14-10q-8-4-13 1v21q6-4 13-1z" fill="#ffd25a" /></svg><b>Read 12 books</b><span>One a month, any genre.</span><em aria-label="2 of 5 done"><i className="on"></i><i className="on"></i><i className=""></i><i className=""></i><i className=""></i></em></li>
              <li><svg viewBox="-16 -16 32 32" aria-hidden="true"><path d="M3-14a14 14 0 1 0 11 21q-12 2-16-7t5-14z" fill="#ffd25a" /></svg><b>Softer nights</b><span>Close the laptop a little earlier.</span><em aria-label="1 of 5 done"><i className="on"></i><i className=""></i><i className=""></i><i className=""></i><i className=""></i></em></li>
              <li><svg viewBox="-16 -16 32 32" aria-hidden="true"><path d="M0-15q11 9 8 23H-8q-3-14 8-23zM-8 3l-7 11l8-2zM8 3l7 11l-8-2z" fill="#ffd25a" /><circle cy="-4" r="3.500" fill="#2f5597" /><path d="M-4 9h8l-4 8z" fill="#ff9d6b" /></svg><b>Ship Salsof Space</b><span>Open every last window.</span><em aria-label="4 of 5 done"><i className="on"></i><i className="on"></i><i className="on"></i><i className="on"></i><i className=""></i></em></li>
            </ul>
          </div>
          <canvas className="rv-primer" aria-label="A primed wall you can paint"></canvas>
        </div>
        <div className="rv-floor">
          <svg className="rv-prop rv-cloth" viewBox="0 0 400 64" aria-hidden="true"></svg>
          <div className="rv-prints"></div>
        </div>
        <svg className="rv-prop rv-lamp a" viewBox="0 0 90 150" aria-hidden="true"></svg>
        <svg className="rv-prop rv-lamp b" viewBox="0 0 90 150" aria-hidden="true"></svg>
        <svg className="rv-prop rv-rack" viewBox="0 0 240 124" aria-hidden="true"></svg>
        <svg className="rv-prop rv-sketches" viewBox="-34 -6 368 108" aria-hidden="true"></svg>
        <svg className="rv-prop rv-garland" viewBox="-34 -6 368 108" aria-hidden="true"></svg>
        <svg className="rv-prop rv-palette" viewBox="0 0 120 100" aria-hidden="true"></svg>
        <svg className="rv-prop rv-frame" viewBox="0 0 130 118" aria-hidden="true"></svg>
        <svg className="rv-prop rv-easel" viewBox="0 0 140 236" aria-hidden="true"></svg>
        <svg className="rv-prop rv-plant" viewBox="0 0 92 134" aria-hidden="true"></svg>
        <svg className="rv-prop rv-cans" viewBox="0 0 150 96" aria-hidden="true"></svg>
        <svg className="rv-ladder" viewBox="0 0 150 320" aria-hidden="true"><ellipse cx="75" cy="312" rx="72" ry="7" fill="#3b2b17" opacity=".14" /><path d="M46 14h14L26 312H10zM90 14h14l36 298h-16z" fill="#c28f5c" /><rect x="38.0" y="62" width="74.0" height="12" rx="4" fill="#d9a874" /><rect x="31.6" y="114" width="86.8" height="12" rx="4" fill="#d9a874" /><rect x="25.2" y="166" width="99.6" height="12" rx="4" fill="#d9a874" /><rect x="18.799999999999997" y="218" width="112.4" height="12" rx="4" fill="#d9a874" /><rect x="12.399999999999999" y="270" width="125.2" height="12" rx="4" fill="#d9a874" /><rect x="40" y="6" width="70" height="16" rx="5" fill="#a8744c" /></svg>
        <button type="button" className="rv-girl" data-pose="paint" aria-label="Say hi to Salsa">
          <img className="paint" src="/demo/img/salsa-reno-paint.webp" alt="" /><img className="wipe" src="/demo/img/salsa-reno-wipe.webp" alt="" />
        </button>{" "}
        <button type="button" className="rv-pup" aria-label="Say hi to Cora">
          <span className="rv-body"><img className="rv-tail" src="/demo/img/cora-reno-tail.webp" alt="" /><img src="/demo/img/cora-reno-body.webp" alt="" /></span>
        </button>
        <svg className="rv-roller" viewBox="0 0 90 120" aria-hidden="true" hidden><rect x="6" y="6" width="78" height="30" rx="14" fill="#ffd25a" /><rect x="14" y="10" width="62" height="7" rx="3.500" fill="#ffe9a8" /><path d="M82 18h6v36H48v18h-8V48h42z" fill="#7b8ba3" /><rect x="37" y="68" width="14" height="46" rx="6" fill="#a8744c" /></svg>
      </div>
      <div className="rv-under">
        <p className="rv-say" aria-live="polite"></p>
        <button type="button" className="rv-fill">Paint it for me</button>
      </div>

      <svg className="rv-ledge" data-ledge="tower" viewBox="0 0 1200 178" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg>

      <div className="rv-part" data-part="tower">
        <h3>Build the progress tower</h3>
        <p className="rv-lead">Drag a block onto the plot, or just tap it. Each one is something I'm still building.</p>
        <div className="rv-yard">
          <div className="rv-pile"></div>
          <div className="rv-plot">
            <svg className="rv-flag" viewBox="0 0 40 44" aria-hidden="true" hidden><rect x="6" y="2" width="5" height="42" rx="2.500" fill="#a8744c" /><path d="M11 4l26 9l-26 10z" fill="#ffd25a" /></svg>
            <div className="rv-tower"></div>
            <div className="rv-ground" aria-hidden="true"></div>
          </div>
        </div>
        <p className="rv-height" aria-live="polite"></p>
        <button type="button" className="rv-topple">Knock it down</button>
      </div>

      <svg className="rv-ledge" data-ledge="plan" viewBox="0 0 1200 178" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg>

      <div className="rv-part" data-part="blueprint">
        <h3>The blueprint table</h3>
        <p className="rv-lead">How Salsof Space got here. Slide to compare, then unroll a plan.</p>
        <div className="rv-table">
          <div className="rv-compare">
            <div className="rv-before"></div>
            <div className="rv-after"></div>
            <span className="rv-tag was">Before</span><span className="rv-tag now">Now</span>{" "}
            <span className="rv-knob" aria-hidden="true"></span>{" "}
            <input type="range" min="4" max="96" defaultValue="50" aria-label="Compare before and now" />
          </div>
          <div className="rv-rolls">
            <button type="button" data-plan="stiff"><i aria-hidden="true"></i><span>Version 0</span></button>{" "}
            <button type="button" data-plan="hotel"><i aria-hidden="true"></i><span>Version 1</span></button>{" "}
            <button type="button" data-plan="rooms"><i aria-hidden="true"></i><span>Version 2</span></button>{" "}
            <button type="button" data-plan="next"><i aria-hidden="true"></i><span>Up next</span></button>
          </div>
        </div>
      </div>

      <svg className="rv-ledge" data-ledge="idea" viewBox="0 0 1200 178" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg>

      <div className="rv-part" data-part="ideas">
        <h3>Leave me an idea</h3>
        <p className="rv-lead">What should this hotel get next? Stick a note on the wall.</p>
        <form className="rv-form">
          <input name="words" type="text" maxLength={80} autoComplete="off" aria-label="Your idea" placeholder="Your idea" />{" "}
          <input name="who" type="text" maxLength={18} autoComplete="off" aria-label="Your name" placeholder="Your name (optional)" />
          <fieldset aria-label="Note colour">
            <label className="yellow"><input type="radio" name="tone" defaultValue="yellow" defaultChecked /><span>Yellow</span></label>{" "}
            <label className="blue"><input type="radio" name="tone" defaultValue="blue" /><span>Blue</span></label>{" "}
            <label className="cream"><input type="radio" name="tone" defaultValue="cream" /><span>Cream</span></label>
          </fieldset>
          <button type="submit">Stick it</button>
        </form>
        <ul className="rv-notes"></ul>
        <p className="rv-local">In this demo your notes stay on your own screen.</p>
      </div>

      <p className="demo-note">{real ? "The blueprint plans and wall notes are samples until I add my own." : "Goals, projects and progress numbers are samples until I add my own."}</p>
      <dialog className="rv-plan" aria-label="Blueprint">
        <div className="rv-sheet">
          <div className="rv-paper"></div>
          <span className="rv-curl" aria-hidden="true"></span>
        </div>
        <button type="button" className="rv-close">Roll it up</button>
      </dialog>
    </section>
  );
});
