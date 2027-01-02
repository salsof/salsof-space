import { projects } from "./data";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const samples = projects.filter((project) => project.sample);

const link = (value) => (/^https?:\/\//i.test(value) ? value : "");

const model = (row) => ({
  id: row.id,
  name: row.name,
  shape: row.shape,
  purpose: row.purpose,
  stack: row.stack,
  problem: row.problem,
  solution: row.solution,
  role: row.role,
  demo: link(row.demo_url),
  github: link(row.github_url),
  sample: false
});

export async function loadShelf() {
  if (!url || !key) return projects;
  try {
    const answer = await fetch(`${url}/rest/v1/projects?select=*&published=eq.true&order=starter.desc,created_at.desc`, {
      headers: { apikey: key },
      cache: "no-store",
      signal: AbortSignal.timeout(3500)
    });
    if (!answer.ok) return projects;
    const rows = await answer.json();
    const shelf = rows.map(model);
    return rows.every((row) => row.starter) ? [...shelf, ...samples] : shelf;
  } catch {
    return projects;
  }
}
