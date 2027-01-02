import { supabase } from "./supabase";

export async function isOwner() {
  if (!supabase) return false;
  try {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return false;
    const answer = await supabase.rpc("is_owner").abortSignal(AbortSignal.timeout(8000));
    return answer.error ? null : answer.data === true;
  } catch {
    return null;
  }
}

export async function signOut() {
  await supabase?.auth.signOut({ scope: "local" });
}

export async function signIn(email, password) {
  if (!supabase) return "Sign in is not set up on this copy of the site.";
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error?.status === 429) return "Too many tries. Wait a minute, then try again.";
  if (error?.status === 400) return "That email and password do not match.";
  if (error) return "Cannot reach the server. Try again in a moment.";
  const owner = await isOwner();
  if (owner) return "";
  await signOut();
  return owner === null ? "The database is not ready yet." : "This account does not own the hotel.";
}
