import { readFile } from "node:fs/promises";
import path from "node:path";
import { legacyRooms } from "./legacyRooms";
import { styles } from "./legacyStyles";
import { rooms } from "./rooms";

const markup = (section) => readFile(path.join(process.cwd(), "app", "legacy", `${section}.html`), "utf8");

const stylesheet = (name) => `<link rel="stylesheet" href="/demo/${name}.css">`;

const script = (name) => `<script src="/demo/${name}.js"></script>`;

export async function renderRoom(key) {
  const room = legacyRooms[key];
  const sections = await Promise.all(room.sections.map(markup));
  const charm = ["memory", "team"].includes(key) ? `<div hidden>${await markup("charm")}</div>` : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="An interactive portfolio shaped like a pastel hotel.">
<title>${rooms[key].name} · Salsof Space</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap">
${styles.map(stylesheet).join("\n")}
<link rel="stylesheet" href="/transition.css">
<script src="/transition.js"></script>
</head>
<body>
<div id="room" role="dialog" aria-modal="true" aria-labelledby="room-title" data-key="${key}">
<div class="room-inner">
<button id="back" type="button">Back to the hotel</button>
<h2 id="room-title"></h2>
<div id="scene">
<img id="room-image" alt="">
<div id="hotspots" hidden></div>
</div>
<p id="room-text"></p>
<p class="soon" hidden></p>
${sections.join("")}<section id="secret" aria-label="Staff Only" hidden></section>
<div id="keynook" hidden></div>
<nav id="queue" aria-label="Other rooms"></nav>
</div>
</div>
${charm}
<section id="chat" role="dialog" aria-label="Chat with Cora" hidden>
<header><img src="/demo/img/cora-face.webp" alt=""><strong>Cora</strong><button id="chat-close" type="button" aria-label="Close chat">&#10005;</button></header>
<p id="chat-text" aria-live="polite"></p>
<div id="chat-options"></div>
</section>
<div id="cora">
<span id="bubble" aria-live="polite" hidden></span>
<button id="pet" type="button" aria-label="Pet Cora">
<img id="cora-tail" src="/demo/img/cora-tail.webp" alt="">
<img id="cora-image" src="/demo/img/cora-body.webp" alt="">
</button>
</div>
${["sound", "cora", "rooms", "memo", ...room.scripts, "solid", "room"].map(script).join("\n")}
<script>openRoom([${room.modules.join(", ")}]);</script>
</body>
</html>
`;
}
