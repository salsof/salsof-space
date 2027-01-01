"use client";

import { useState } from "react";
import { coraSay } from "../../lib/cora";
import { sound } from "../../lib/sound";

export default function Suggest() {
  const [thanks, setThanks] = useState(null);

  const send = (event) => {
    event.preventDefault();
    const { title, from } = event.currentTarget.elements;
    if (!title.value.trim()) return title.focus();
    setThanks({ title: title.value.trim(), from: from.value.trim() || "a kind stranger" });
    sound.ding();
    coraSay("I will bring the popcorn!");
  };

  return (
    <>
      <form className="sc-form" noValidate hidden={thanks !== null} onSubmit={send}>
        <h4>Recommend me something</h4>
        <label>Title<input name="title" maxLength={80} autoComplete="off" /></label>
        <label>Your name (optional)<input name="from" maxLength={30} autoComplete="off" /></label>
        <button type="submit">Add to movie night</button>
      </form>
      <div className="sc-thanks" hidden={!thanks}>
        On my list<strong>{thanks?.title}</strong><span>{thanks && `picked by ${thanks.from}, saved for movie night`}</span>
      </div>
    </>
  );
}
