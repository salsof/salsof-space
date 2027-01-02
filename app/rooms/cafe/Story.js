import { useState } from "react";
import Cup from "./Cup";
import { drinks } from "./data";

export default function Story({ drink, story }) {
  const Layout = drinks[drink].format === "card" ? FlipCard : Postcard;
  return (
    <>
      {!story.real && <span className="sample">Sample story</span>}
      <Layout drink={drink} title={story.title} text={story.beats.join(" ")} />
    </>
  );
}

function FlipCard({ drink, title, text }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button type="button" className="flip-card" aria-pressed={flipped} onClick={() => setFlipped((value) => !value)}>
      <span className="flip-inner">
        <span className="face front">
          <Cup drink={drink} />
          <strong>{title}</strong>
          <em>Tap to flip</em>
        </span>
        <span className="face back">{text}</span>
      </span>
    </button>
  );
}

function Postcard({ drink, title, text }) {
  return (
    <div className="postcard">
      <div className="photo">
        <Cup drink={drink} />
        <em>Your photo goes here</em>
      </div>
      <div className="words">
        <strong>{title}</strong>
        <p>{text}</p>
        <span className="stamp">Salsof</span>
      </div>
    </div>
  );
}
