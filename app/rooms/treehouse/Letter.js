"use client";

import { useEffect, useRef, useState } from "react";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Letter({ onSend }) {
  const flying = useRef(false);
  const waits = useRef([]);
  const [status, setStatus] = useState("");

  useEffect(() => () => waits.current.forEach(clearTimeout), []);

  const later = (run, time) => waits.current.push(setTimeout(run, calm() ? 0 : time));

  const send = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const field = form.elements.message;
    if (!field.value.trim()) {
      setStatus("The page is still empty. Write a line or two first.");
      field.focus();
      return;
    }
    if (flying.current) {
      setStatus("Cora is still on her way. Give her a few seconds.");
      return;
    }
    flying.current = true;
    setStatus("Folding your letter...");
    form.classList.add("folding");
    later(() => onSend(() => (flying.current = false)), 1000);
    later(() => {
      form.reset();
      form.classList.remove("folding");
      setStatus("Cora has your envelope. This is a demo, so it was not sent or saved.");
    }, 1900);
  };

  return (
    <div className="th-part write">
      <h3>An anonymous letter</h3>
      <p className="th-lead">No name needed. Only I read these, and I can&apos;t write back.</p>
      <form className="th-letter" noValidate onSubmit={send}>
        <label htmlFor="th-message">Dear Salsa,</label>
        <textarea id="th-message" name="message" maxLength={3000} />
        <button type="submit" className="th-send">Give it to Cora</button>
      </form>
      <p className="th-sent" role="status">{status}</p>
    </div>
  );
}
