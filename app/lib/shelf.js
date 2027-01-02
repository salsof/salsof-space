import { plain } from "./text";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const clean = (row) => Object.fromEntries(Object.entries(row || {}).map(([name, value]) => [name, plain(value)]));

async function ask(path, options = {}) {
  if (!url || !key) return [];
  try {
    const answer = await fetch(`${url}/rest/v1/${path}`, {
      ...options,
      headers: { apikey: key, "Content-Type": "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(3500)
    });
    if (!answer.ok) return [];
    const rows = await answer.json();
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}

export async function loadRoom(room) {
  const rows = await ask(`items?select=id,title,data&room=eq.${room}&published=eq.true&hidden=eq.false&order=created_at.desc`);
  return rows.map((row) => ({ ...clean(row.data), id: row.id, title: plain(row.title) }));
}

export async function loadBottles() {
  const rows = await ask("rpc/list_bottles", { method: "POST", body: "{}" });
  return rows.map(clean);
}
