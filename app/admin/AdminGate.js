"use client";

import { useEffect, useState } from "react";
import { isOwner, signIn } from "../lib/owner";
import "./admin.css";

function enter() {
  try {
    sessionStorage.setItem("salsof-key-found", "yes");
    sessionStorage.setItem("salsof-staff-open", "yes");
  } catch {}
  location.replace("/rooms/staff#desk");
}

export default function AdminGate() {
  const [busy, setBusy] = useState(true);
  const [wrong, setWrong] = useState("");

  useEffect(() => {
    isOwner().then((owner) => (owner ? enter() : setBusy(false)));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setWrong("");
    const problem = await signIn(form.get("email").trim(), form.get("password"));
    if (!problem) return enter();
    setWrong(problem);
    setBusy(false);
  };

  return (
    <main className="admin">
      <form onSubmit={submit}>
        <img src="/demo/img/cora-staff-guard-body.webp" alt="Cora the guard" />
        <h1>Staff entrance</h1>
        <p>Cora checks every name at the gate.</p>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          <span>Password</span>
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {wrong && <p className="admin-wrong" role="alert">{wrong}</p>}
        <button type="submit" disabled={busy}>Sign in</button>
        <a href="/">Back to the hotel</a>
      </form>
    </main>
  );
}
