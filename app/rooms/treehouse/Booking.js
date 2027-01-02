"use client";

import { useEffect, useRef, useState } from "react";
import { sound } from "../../lib/sound";

const ways = ["Chat", "Video call", "Meet in Bandung"];

const short = (day) => day.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");

function openTimes(slots) {
  if (slots) {
    const today = new Date().toLocaleDateString("en-CA");
    return slots
      .filter((slot) => slot.date >= today && slot.time)
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
      .map((slot) => ({ date: short(new Date(`${slot.date}T00:00:00`)), time: slot.time }));
  }
  const list = [];
  const day = new Date();
  for (let step = 1; step <= 21 && list.length < 6; step += 1) {
    day.setDate(day.getDate() + 1);
    const weekday = day.getDay();
    const time = weekday === 6 ? "15.00" : weekday === 0 ? "16.00" : weekday === 2 || weekday === 4 ? "19.30" : "";
    if (time) list.push({ date: short(day), time });
  }
  return list;
}

export default function Booking({ slots: open }) {
  const slots = useRef(null);
  const [times, setTimes] = useState([]);
  const [chosen, setChosen] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    setTimes(openTimes(open));
  }, []);

  const ask = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const empty = ["nickname", "topic", "known", "contact"].map((name) => form.elements[name]).find((field) => !field.value.trim());
    if (!chosen || empty) {
      setStatus(chosen ? "A few lines are still empty." : "Pick a time first.");
      (chosen ? empty : slots.current.firstElementChild)?.focus();
      return;
    }
    const via = form.elements.via.value;
    setStatus(`Waiting for my yes: ${chosen}, ${via.charAt(0).toLowerCase() + via.slice(1)}. This is a demo, so nothing was sent or saved.`);
    form.reset();
    setChosen("");
    setTimes(openTimes(open));
    sound.ding();
  };

  return (
    <div className="th-part meet">
      <h3>Sit with me for 30 minutes</h3>
      <p className="th-lead">Pick a time. I say yes first, then I reach out to you. Your contact is only for me.</p>
      {open && !times.length && <p className="th-lead">No open times right now. Write me a letter instead.</p>}
      <form className="th-booking" noValidate onSubmit={ask}>
        <div className="th-slots" role="group" aria-label="Open times" ref={slots}>
          {times.map(({ date, time }) => {
            const slot = `${date}, ${time} WIB`;
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={chosen === slot}
                onClick={() => {
                  setChosen(slot);
                  sound.click();
                }}
              >
                <strong>{date}</strong>
                <span>{`${time} WIB`}</span>
              </button>
            );
          })}
        </div>
        <fieldset className="th-via">
          <legend>How we talk</legend>
          {ways.map((way, index) => (
            <label key={way}><input type="radio" name="via" value={way} defaultChecked={index === 0} /><span>{way}</span></label>
          ))}
        </fieldset>
        <label>What should I call you?<input name="nickname" maxLength={40} autoComplete="off" /></label>
        <label>What would you like to talk about?<input name="topic" maxLength={160} autoComplete="off" /></label>
        <label>How do you know me?<input name="known" maxLength={120} autoComplete="off" /></label>
        <label>Email or LINE ID<input name="contact" maxLength={120} autoComplete="off" /></label>
        <button type="submit" className="th-send">Ask for this time</button>
      </form>
      <p className="th-asked" role="status">{status}</p>
    </div>
  );
}
