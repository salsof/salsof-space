"use client";

import { useEffect, useRef } from "react";
import { sound } from "../../lib/sound";
import { Cup } from "./art";
import { confetti } from "./confetti";

export default function TrophyStory({ story, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (!story || dialog.current.open) return;
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
    sound.clap();
    confetti(dialog.current, 60);
  }, [story]);

  const close = () => dialog.current.close();

  return (
    <dialog className="tr-story" aria-labelledby="tr-title" ref={dialog} onClose={onClose} onClick={(event) => event.target === dialog.current && close()}>
      {story && (
        <div className="tr-card">
          <div className="tr-figure"><Cup shape={story.shape} /></div>
          <p className="tr-kind">{story.group} · {story.date}</p>
          <h3 id="tr-title">{story.name}</h3>
          <p className="tr-result">{story.result}</p>
          <dl>
            <div><dt>The competition</dt><dd>{story.about}</dd></div>
            <div><dt>My team</dt><dd>{story.team}</dd></div>
            <div><dt>What I took home besides the trophy</dt><dd>{story.learned}</dd></div>
          </dl>
          <button type="button" className="tr-close" onClick={close}>Back to the shelf</button>
        </div>
      )}
    </dialog>
  );
}
