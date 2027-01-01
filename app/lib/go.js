import { hotelUrl, roomUrl } from "./rooms";
import { sound } from "./sound";

export function goRoom(key) {
  const url = roomUrl(key);
  if (window.Zoom) window.Zoom.go(url);
  else location.assign(url);
}

export function leaveRoom(id) {
  const from = window.Zoom?.read("salsof-from");
  sound.remember();
  const url = hotelUrl(id);
  if (window.Zoom) window.Zoom.go(url, from && { way: "out", clip: from.clip });
  else location.assign(url);
}
