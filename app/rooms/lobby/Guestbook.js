import { useEffect, useRef, useState } from "react";
import { coraSay } from "../../lib/cora";
import { sound } from "../../lib/sound";

export default function Guestbook() {
  const list = useRef(null);
  const [entries, setEntries] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (entries.length) list.current.lastElementChild.scrollIntoView({ block: "nearest" });
  }, [entries]);

  const sign = (event) => {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;
    setEntries([...entries, { text, by: name.trim() || "Anonymous" }]);
    setMessage("");
    sound.click();
    coraSay("Thanks for signing!");
  };

  return (
    <div id="guestbook">
      <span className="ribbon" aria-hidden="true" />
      <div className="page">
        <h3>Guest book</h3>
        <p className="about">Leave a little note before you wander off.</p>
        <ul id="entries" ref={list}>
          <li>Woof! Thanks for checking in.<em>Cora (sample entry)</em></li>
          {entries.map((entry, at) => (
            <li key={at}>{entry.text}<em>{entry.by}</em></li>
          ))}
        </ul>
      </div>
      <form id="sign-form" className="page" onSubmit={sign}>
        <label htmlFor="sign-name">Name</label>
        <input id="sign-name" type="text" maxLength="20" autoComplete="off" placeholder="Insert your name or initials here (optional)" value={name} onChange={(event) => setName(event.target.value)} />
        <label htmlFor="sign-message">Message</label>
        <textarea id="sign-message" rows="4" maxLength="120" required placeholder="Write your message here" value={message} onChange={(event) => setMessage(event.target.value)} />
        <button type="submit">Sign the book</button>
        <p>In this demo your entry stays on your screen and isn’t sent yet.</p>
      </form>
    </div>
  );
}
