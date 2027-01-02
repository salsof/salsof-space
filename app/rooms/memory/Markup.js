import { memo } from "react";

export default memo(function Markup({ hall, albums, real, cover = "/demo/img/mem-campus-1.webp" }) {
  return (
    <>
      <section ref={hall} id="darkroom" aria-label="The Darkroom">
        <svg className="dk-defs" width="0" height="0" aria-hidden="true"><defs></defs></svg>
        <nav className="dk-places dk-row" aria-label="Walk to">
          <button type="button" data-go="entrance">Entrance</button>{" "}
          <button type="button" data-go="photos">Photos</button>{" "}
          <button type="button" data-go="cinema">Cinema</button>{" "}
          <button type="button" data-go="booth">Photobooth</button>{" "}
          <button type="button" data-album="">Album</button>
        </nav>
        <div className="dk-hall">
          <div className="dk-strip">
            <svg className="dk-scene" viewBox="0 0 4760 620" role="group" aria-label="A night gallery: Salsa holds a camera at the entrance, photos hang under warm lamps, a big screen plays films, Cora is the curator and a photobooth stands at the end"></svg>
          </div>
          <div className="dk-walk">
            <button type="button" className="dk-back" aria-label="Walk back">&#8249;</button>{" "}
            <button type="button" className="dk-next"><span><small>Up next, on your right</small><b>Golden hour</b></span><i aria-hidden="true">&#8250;</i></button>
          </div>
        </div>
        <p className="dk-say" aria-live="polite"></p>
        <p className="demo-note">{real ? "Films are samples until I hang my own." : "Photos and films are samples until I hang my own."}</p>
        <dialog data-name="photo" aria-label="Photo">
          <div className="dk-stage"></div>
          <div className="dk-foot"><button type="button" data-turn="-1" aria-label="Previous photo">&#8249;</button><button type="button" className="dk-close">Close</button><button type="button" data-turn="1" aria-label="Next photo">&#8250;</button></div>
        </dialog>
        <dialog data-name="booth" aria-label="Photobooth">
          <div className="dk-leaf">
            <h3>Photobooth</h3>
            <h4 className="dk-formats-head">Shape</h4>
            <div className="dk-row dk-formats" role="group" aria-label="Print shape"></div>
            <h4>Frame</h4>
            <div className="dk-row dk-frames" role="group" aria-label="Frame"></div>
            <h4>Filter</h4>
            <div className="dk-row dk-filters" role="group" aria-label="Filter"></div>
            <div className="dk-view">
              <span className="dk-idle">Camera is off</span>
              <video playsInline muted></video>
              <span className="dk-count" aria-live="assertive"></span>
            </div>
            <div className="dk-thumbs"></div>
            <canvas className="dk-result" aria-label="Your photobooth print"></canvas>
            <img className="dk-keep" alt="Your photobooth print" />
            <p className="dk-note" aria-live="polite"></p>
            <div className="dk-row dk-take">
              <button type="button" className="dk-camera">Turn on camera</button>{" "}
              <button type="button" className="dk-shoot">Take photos</button>{" "}
              <label className="dk-upload">Upload photos<input type="file" accept="image/*" multiple /></label>
            </div>
            <div className="dk-row dk-after">
              <button type="button" className="dk-save">Download</button>{" "}
              <button type="button" className="dk-again">Take again</button>
            </div>
          </div>
          <div className="dk-foot"><button type="button" className="dk-close">Close</button></div>
          <div className="dk-blitz" aria-hidden="true"></div>
          <div className="dk-rain" aria-hidden="true"></div>
        </dialog>
      </section>
      <section ref={albums} id="memory" aria-label="Memory albums">
        <div id="album" data-open="false">
          <button id="album-cover" type="button" aria-label="Open the album">
            <span className="cover-face">
              <span className="cover-spine"></span>{" "}
              <span className="cover-lace">
                <span className="cover-small">Salsof’s album of</span>{" "}
                <span className="cover-script">Memory</span>{" "}
                <span className="cover-hand">Gallery</span>{" "}
                <span className="cover-photo"><img src={cover} alt="" /></span>{" "}
                <span className="cover-tag">little moments, kept</span>
              </span>
            </span>{" "}
            <span className="cover-open">Open the album</span>
          </button>
          <div id="album-inside" hidden>
            <nav id="album-tabs" className="album-extra" aria-label="Moments"></nav>
            <div id="book"><div id="pages"></div></div>
            <div className="turner album-extra">
              <button id="page-prev" type="button">Previous</button>{" "}
              <span id="page-count" aria-live="polite"></span>{" "}
              <button id="page-next" type="button">Next</button>
            </div>
            <button id="album-close" className="album-extra" type="button">Close the album</button>
          </div>
        </div>
        {!real && <p className="demo-note">These are sample photos and captions. Your own go in through the admin panel.</p>}
        <dialog id="viewer" aria-label="Photo">
          <button id="viewer-close" type="button">Close</button>
          <div id="flip">
            <div className="flip-inner">
              <div className="flip-face flip-front">
                <img id="viewer-image" src={cover} alt="" />
                <span className="film" id="viewer-film"></span>
              </div>
              <div className="flip-face flip-back">
                <p id="viewer-caption"></p>
                <p id="viewer-time"></p>
                <p id="viewer-moment"></p>
              </div>
            </div>
          </div>
          <div className="viewer-controls">
            <button id="viewer-prev" type="button">Previous</button>{" "}
            <button id="viewer-turn" type="button">Turn it over</button>{" "}
            <button id="viewer-next" type="button">Next</button>
          </div>
          <div id="viewer-reactions"></div>
        </dialog>
      </section>
      <div hidden>
        <svg id="charm" viewBox="0 0 160 300" aria-hidden="true">
        <g fill="none" strokeLinecap="round">
        <rect x="66" y="6" width="30" height="78" rx="15" stroke="#a78bd4" strokeWidth="8" />
        <path d="M96 34V62" stroke="#c7b2ec" strokeWidth="8" />
        <circle cx="81" cy="90" r="11" stroke="#cfa763" strokeWidth="4" />
        <path d="M76 98L72 112M86 98L98 112" stroke="#b79cdf" strokeWidth="7" />
        <path d="M72 166C66 210 64 250 60 288M76 166C80 214 76 250 80 284" stroke="#cbb8ea" strokeWidth="6" />
        <path d="M98 166C92 220 92 282 114 284C136 282 122 214 102 166" stroke="#ded0f3" strokeWidth="7" />
        <path d="M72 92C52 104 40 130 46 166M80 100C72 118 58 140 58 164" stroke="#b8b6c4" strokeWidth="4.5" strokeDasharray="0.1 6.5" />
        <path d="M90 92L112 96" stroke="#f0cf6a" strokeWidth="6" />
        </g>
        <rect x="61" y="112" width="22" height="11" rx="5.5" fill="#b79cdf" /><rect x="61" y="121" width="22" height="11" rx="5.5" fill="#c4ace8" /><rect x="61" y="130" width="22" height="11" rx="5.5" fill="#b79cdf" /><rect x="61" y="139" width="22" height="11" rx="5.5" fill="#c4ace8" /><rect x="61" y="148" width="22" height="11" rx="5.5" fill="#b79cdf" /><rect x="61" y="157" width="22" height="11" rx="5.5" fill="#c4ace8" /><rect x="87" y="112" width="22" height="11" rx="5.5" fill="#b79cdf" /><rect x="87" y="121" width="22" height="11" rx="5.5" fill="#c4ace8" /><rect x="87" y="130" width="22" height="11" rx="5.5" fill="#b79cdf" /><rect x="87" y="139" width="22" height="11" rx="5.5" fill="#c4ace8" /><rect x="87" y="148" width="22" height="11" rx="5.5" fill="#b79cdf" /><rect x="87" y="157" width="22" height="11" rx="5.5" fill="#c4ace8" />
        <g transform="translate(124 108) rotate(12)">
        <path d="M0-30L9-10 31-7 15 8 19 30 0 19-19 30-15 8-31-7-9-10Z" fill="#f8dc7e" stroke="#f8dc7e" strokeWidth="9" strokeLinejoin="round" />
        </g>
        <g fill="#fbead0"><circle cx="88.0" cy="196.0" r="8" /><circle cx="87.0" cy="203.9" r="9" /><circle cx="83.9" cy="211.3" r="10" /><circle cx="78.9" cy="217.9" r="8" /><circle cx="72.5" cy="223.2" r="9" /><circle cx="64.8" cy="226.9" r="10" /><circle cx="56.3" cy="228.8" r="8" /><circle cx="47.7" cy="228.8" r="9" /><circle cx="39.2" cy="226.9" r="10" /><circle cx="31.5" cy="223.2" r="8" /><circle cx="25.1" cy="217.9" r="9" /><circle cx="20.1" cy="211.3" r="10" /><circle cx="17.0" cy="203.9" r="8" /><circle cx="16.0" cy="196.0" r="9" /><circle cx="17.0" cy="188.1" r="10" /><circle cx="20.1" cy="180.7" r="8" /><circle cx="25.1" cy="174.1" r="9" /><circle cx="31.5" cy="168.8" r="10" /><circle cx="39.2" cy="165.1" r="8" /><circle cx="47.7" cy="163.2" r="9" /><circle cx="56.3" cy="163.2" r="10" /><circle cx="64.8" cy="165.1" r="8" /><circle cx="72.5" cy="168.8" r="9" /><circle cx="78.9" cy="174.1" r="10" /><circle cx="83.9" cy="180.7" r="8" /><circle cx="87.0" cy="188.1" r="9" /><ellipse cx="52" cy="196" rx="38" ry="34" /></g>
        <image href="/demo/img/cora-face.webp" x="6" y="148" width="92" height="92" />
        <g transform="translate(108 196) rotate(6)">
        <rect width="40" height="30" rx="3" fill="#fff" />
        <text x="20" y="19" textAnchor="middle" fontFamily="Gaegu, cursive" fontSize="10" fill="#7a63a8">salsof</text>
        </g>
        </svg>
      </div>
    </>
  );
});
