"use client";

import { useState } from "react";
import { coraSay } from "../../lib/cora";
import { sound } from "../../lib/sound";

export default function SongForm({ tape }) {
  const [thanks, setThanks] = useState(null);

  const send = (event) => {
    event.preventDefault();
    const { song, from } = event.currentTarget.elements;
    const title = song.value.trim();
    if (!title) return song.focus();
    setThanks({ title, line: `from ${from.value.trim() || "a kind stranger"}, for the ${tape} tape` });
    sound.ding();
    coraSay("Ooh, a new song!");
  };

  return (
    <>
      <form className="mx-form" noValidate hidden={thanks !== null} onSubmit={send}>
        <h4>Leave me a song</h4>
        <label>Song and artist<input name="song" maxLength={80} autoComplete="off" /></label>
        <label>Your name (optional)<input name="from" maxLength={30} autoComplete="off" /></label>
        <button type="submit">Send it</button>
      </form>
      <div className="mx-thanks" hidden={!thanks}>
        Added to my listening list<strong>{thanks?.title}</strong><span>{thanks?.line}</span>
      </div>
    </>
  );
}
