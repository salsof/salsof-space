const letterFor = (name, ribbon, question, answer, message) => ({
  name,
  ribbon,
  question,
  answer,
  message,
  date: "26 Dec 2026",
  song: `A song for ${name}`,
  spotify: ""
});

export const bottles = [
  {
    to: "Friends",
    people: [
      letterFor("Friend 1", "#a96674", "What do we always order after class?", "matcha", [
        "Hey you, this is a sample letter.",
        "Thanks for the long talks, the random detours and for staying even on my messy days. The next matcha is on me."
      ]),
      letterFor("Friend 2", "#7b7736", "Where do we hide when a deadline is close?", "library", [
        "Hi, this one is a sample too.",
        "You make the hard weeks lighter. Thank you for saving me a seat and for reminding me to eat."
      ])
    ]
  },
  {
    to: "Family",
    people: [
      letterFor("Family 1", "#541329", "What did I always ask you to cook when I was sad?", "soto", [
        "Hi, this is a sample letter while the real one is still being written.",
        "Thank you for every warm bowl, every late night and every quiet prayer. I noticed all of it, even when I didn’t say so."
      ]),
      letterFor("Family 2", "#a96674", "Where do we end up when we can’t decide where to eat?", "padang", [
        "Hi, this is a sample letter for now.",
        "Home is the noise, the teasing and the food that runs out too fast. Thank you for being the place I can always come back to."
      ])
    ]
  },
  {
    to: "the one who taught me",
    tag: "To: the one who<br>taught me",
    people: [
      {
        ...letterFor("the one who taught me", "#541329", "What did you always tell me to do before an exam?", "breathe", [
          "Dear teacher, this is a sample letter.",
          "You explained things twice without making me feel slow. I still borrow your patience whenever I teach someone else."
        ]),
        song: "A song for my teacher"
      }
    ]
  }
];

export const glass = (inside = "") => `
  <svg class="bq-glass" viewBox="0 0 100 200" aria-hidden="true">
    <path class="bq-body" d="M38 34V68C38 82 14 88 14 112V178C14 190 22 196 34 196H66C78 196 86 190 86 178V112C86 88 62 82 62 68V34Z"/>
    ${inside}
    <path d="M23 116V174" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75" fill="none"/>
    <path d="M44 40V66" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".7" fill="none"/>
    <path d="M76 120V150" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45" fill="none"/>
    <rect x="35" y="30" width="30" height="9" rx="4.5" fill="#a9c6e6" opacity=".85"/>
  </svg>`;

export const cork = `<svg class="bq-cork" viewBox="0 0 30 24" aria-hidden="true"><path d="M3 2H27L24 22H6Z" fill="#c29273" stroke="#c29273" stroke-width="3" stroke-linejoin="round"/><g fill="#a97657"><circle cx="10" cy="8" r="1.6"/><circle cx="19" cy="13" r="1.3"/><circle cx="14" cy="18" r="1.1"/></g></svg>`;

export const insideScroll = (ribbon, x = 0, tilt = 14) => `
  <g transform="translate(${x} 0) rotate(${tilt} 50 150)">
    <rect x="39" y="100" width="22" height="88" rx="8" fill="#fff8ef"/>
    <rect x="39" y="100" width="7" height="88" rx="3.5" fill="#f0d9cd"/>
    <rect x="37" y="138" width="26" height="9" rx="3" fill="${ribbon}"/>
  </g>`;

const scrolls = (people) =>
  people.length > 1
    ? insideScroll(people[1].ribbon, 11, 20) + insideScroll(people[0].ribbon, -11, -10)
    : insideScroll(people[0].ribbon);

export const bottle = (group) => `
  <button type="button" class="bq-bottle" data-to="${group.to}" aria-label="Open the bottle for ${group.to}">
    <span class="bq-figure">${glass(scrolls(group.people))}${cork}</span>
    <span class="bq-tag${group.tag ? " long" : ""}">${group.tag ?? `To: ${group.to}<small>${group.people.length} ${group.people.length === 1 ? "letter" : "letters"} inside</small>`}</span>
  </button>`;

export const sea = `
  <svg class="bq-sea" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="bq-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#cfe0f6"/>
        <stop offset=".55" stop-color="#deeaf8"/>
        <stop offset="1" stop-color="#fae0e9"/>
      </linearGradient>
    </defs>
    <rect width="600" height="360" fill="url(#bq-sky)"/>
    <circle cx="430" cy="118" r="44" fill="#fff3ea"/>
    <circle cx="430" cy="118" r="62" fill="#fff3ea" opacity=".45"/>
    <g fill="#fff" class="bq-cloud">
      <ellipse cx="150" cy="96" rx="62" ry="20"/><circle cx="132" cy="84" r="22"/><circle cx="170" cy="80" r="28"/>
    </g>
    <g fill="#fff" opacity=".8" class="bq-cloud slow">
      <ellipse cx="345" cy="60" rx="44" ry="14"/><circle cx="335" cy="52" r="15"/><circle cx="360" cy="50" r="19"/>
    </g>
    <rect y="208" width="600" height="152" fill="#b4cbe8"/>
    <g class="bq-boat">
      <path d="M188 208L190 152L232 204Z" fill="#a96674"/>
      <path d="M184 204L186 164L158 204Z" fill="#fae0e9"/>
      <path d="M148 210H240L224 228H166Z" fill="#541329"/>
    </g>
    <path class="bq-wave" d="M-80 240Q-50 228-20 240T40 240T100 240T160 240T220 240T280 240T340 240T400 240T460 240T520 240T580 240T640 240T700 240V360H-80Z" fill="#a3bfe2"/>
    <path class="bq-wave far" d="M-80 280Q-40 264 0 280T80 280T160 280T240 280T320 280T400 280T480 280T560 280T640 280T720 280V360H-80Z" fill="#93b1d9"/>
    <path class="bq-wave" d="M-80 322Q-50 308-20 322T40 322T100 322T160 322T220 322T280 322T340 322T400 322T460 322T520 322T580 322T640 322T700 322V360H-80Z" fill="#bcd2ee"/>
    <g class="bq-drift" visibility="hidden">
      <g transform="translate(360 262) rotate(68)">
        <path d="M-5-30V-18C-5-12-13-10-13 0V26Q-13 32-7 32H7Q13 32 13 26V0C13-10 5-12 5-18V-30Z" fill="#fae0e9"/>
        <rect x="-5" y="-4" width="10" height="28" rx="3" fill="#fff"/>
        <rect x="-6" y="-37" width="12" height="9" rx="3" fill="#c29273"/>
      </g>
    </g>
  </svg>`;

export const curtain = (side) => `
  <svg class="bq-curtain ${side}" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 0H92C88 70 70 130 34 176C62 214 72 252 78 300H0Z" fill="#a96674"/>
    <path d="M18 0C22 70 20 130 16 176C22 220 24 260 26 300H44C42 250 36 210 22 176C44 130 52 70 52 0Z" fill="#b97a87"/>
    <path d="M66 0C64 60 50 120 26 170L34 176C62 136 80 70 80 0Z" fill="#995765"/>
    <rect x="6" y="166" width="34" height="14" rx="7" fill="#7b7736"/>
  </svg>`;

export const sprig = `
  <svg class="bq-vase" viewBox="0 0 100 150" aria-hidden="true">
    <g stroke="#7b7736" stroke-width="3" fill="none" stroke-linecap="round">
      <path d="M50 95Q44 55 24 30M50 95Q52 50 54 14M50 95Q62 62 80 42"/>
    </g>
    <g fill="#7b7736">
      <ellipse cx="34" cy="58" rx="11" ry="5" transform="rotate(34 34 58)"/>
      <ellipse cx="61" cy="52" rx="11" ry="5" transform="rotate(-52 61 52)"/>
      <ellipse cx="42" cy="38" rx="10" ry="5" transform="rotate(62 42 38)"/>
      <ellipse cx="73" cy="62" rx="10" ry="5" transform="rotate(-24 73 62)"/>
    </g>
    <g fill="#fae0e9"><circle cx="24" cy="28" r="12"/><circle cx="55" cy="14" r="10"/></g>
    <circle cx="80" cy="40" r="11" fill="#a96674"/>
    <g fill="#541329"><circle cx="24" cy="28" r="4"/><circle cx="55" cy="14" r="3.5"/><circle cx="80" cy="40" r="3.5"/></g>
    <path d="M32 90H68C66 98 78 108 78 124C78 142 66 146 50 146C34 146 22 142 22 124C22 108 34 98 32 90Z" fill="#deeaf8"/>
    <path d="M32 112Q30 124 36 134" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
  </svg>`;

export const props = `
  <svg class="bq-props" viewBox="0 0 600 110" aria-hidden="true">
    <g transform="translate(36 22) rotate(-9)">
      <rect width="108" height="74" rx="4" fill="#deeaf8"/>
      <rect x="8" y="6" width="108" height="74" rx="4" fill="#fdf1f4" transform="rotate(7 62 43)"/>
      <g stroke="#d8aab5" stroke-width="3" stroke-linecap="round"><path d="M22 26H88M20 40H100M18 54H70"/></g>
    </g>
    <g transform="translate(176 36) rotate(6)">
      <rect width="96" height="60" rx="5" fill="#fae0e9"/>
      <path d="M2 4L48 36L94 4" fill="none" stroke="#e7bcc8" stroke-width="3"/>
      <circle cx="48" cy="34" r="11" fill="#541329"/>
      <path d="M48 40C38 34 42 26 48 31C54 26 58 34 48 40Z" fill="#fae0e9"/>
    </g>
    <g transform="translate(318 40) rotate(-7)">
      <path d="M0 0h50v58H0z" fill="#fff"/>
      <path d="M0 0h50v58H0z" fill="none" stroke="#4e2825" stroke-width="5" stroke-dasharray="0.1 9" stroke-linecap="round"/>
      <rect x="7" y="7" width="36" height="44" fill="#deeaf8"/>
      <path d="M25 40C10 30 16 17 25 25C34 17 40 30 25 40Z" fill="#a96674"/>
    </g>
    <g transform="translate(372 30) rotate(11)">
      <path d="M0 0h44v52H0z" fill="#fff"/>
      <path d="M0 0h44v52H0z" fill="none" stroke="#4e2825" stroke-width="5" stroke-dasharray="0.1 8.8" stroke-linecap="round"/>
      <rect x="6" y="6" width="32" height="40" fill="#7b7736"/>
      <circle cx="22" cy="26" r="9" fill="#fae0e9"/><circle cx="22" cy="26" r="3.5" fill="#541329"/>
    </g>
    <g transform="translate(470 44)">
      <path d="M34 26C46-6 76-34 112-40C106-8 84 20 46 30Z" fill="#deeaf8"/>
      <path d="M30 40C50 6 78-20 106-36" stroke="#8fabd4" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="14" y="24" width="28" height="12" rx="3" fill="#c29273"/>
      <path d="M4 36H52C60 44 62 60 52 62H4C-6 60-4 44 4 36Z" fill="#541329"/>
      <path d="M6 45Q4 52 9 56" stroke="#a96674" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>
  </svg>`;

export const clean = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

export const stage = (ribbon) => `
  <div class="bq-stage">
    <span class="bq-scroll"><i style="background:${ribbon}"></i></span>
    <span class="bq-holder">${glass()}${cork}</span>
  </div>`;

const stamp = `
  <span class="bq-stamp"><span><img src="/demo/img/cora-face.webp" alt=""><em>Salsof post</em></span></span>`;

const postmark = (date) => `
  <svg class="bq-postmark" viewBox="0 0 150 80" aria-hidden="true">
    <g fill="none" stroke="#541329" stroke-width="2">
      <circle cx="40" cy="40" r="34"/><circle cx="40" cy="40" r="28"/>
      <path d="M78 26q9-7 18 0t18 0t18 0t16 0M78 40q9-7 18 0t18 0t18 0t16 0M78 54q9-7 18 0t18 0t18 0t16 0"/>
    </g>
    <g fill="#541329" text-anchor="middle" font-family="Gaegu, cursive" font-weight="700">
      <text x="40" y="36" font-size="13">${date.slice(0, 6)}</text>
      <text x="40" y="52" font-size="13">${date.slice(7)}</text>
    </g>
  </svg>`;

const player = (person) =>
  person.spotify
    ? `<iframe class="bq-spotify" src="https://open.spotify.com/embed/track/${person.spotify}" title="${person.song}" loading="lazy" allow="encrypted-media"></iframe>`
    : person.song ? `<div class="bq-player"><span class="bq-disc"></span><p><strong>${person.song}</strong>${person.id ? "" : "The Spotify player sits here once a song link is added."}</p></div>` : "";

export const letter = (person) => `
  <button type="button" class="bq-close">Put it back</button>
  <article class="bq-letter">
    <span class="bq-roll" style="--ribbon:${person.ribbon}"></span>
    <div class="bq-sheet">
      <div class="bq-paper">
        <div class="bq-top">${postmark(person.date)}${stamp}</div>
        <p class="bq-date">${person.date}</p>
        <h3 id="bq-name">To: ${person.name}</h3>
        ${person.message.map((line) => `<p>${line}</p>`).join("")}
        <p class="bq-from">from <span>Salsof</span></p>
        <p class="bq-song">a song for you</p>
        ${player(person)}
      </div>
    </div>
    <span class="bq-roll"></span>
  </article>`;

export const boxOf = (node) => node.getBoundingClientRect();

export const gentle = "cubic-bezier(.5,0,.2,1)";
