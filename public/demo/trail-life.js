const TrailLife = (() => {
  const repeat = (count, make) => Array.from({ length: count }, (_, index) => make(index)).join("");
  const eye = (x, y, r = 4.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2b1c14"/><circle cx="${x + r * .3}" cy="${y - r * .35}" r="${r * .34}" fill="#ffffff"/>`;
  const shadow = (x, wide) => `<ellipse cx="${x}" cy="1" rx="${wide}" ry="${wide * .16}" fill="#2f4a38" opacity=".22"/>`;
  const critter = (kind, x, y, flip, size, label, inner) => `<g transform="translate(${x} ${y})"><g class="tl-critter tl-${kind}" data-act="critter" data-kind="${kind}" role="button" tabindex="0" aria-label="${label}"><g transform="scale(${flip * size} ${size})">${inner}</g></g></g>`;

  function leg(x, color, hoof) {
    return `<path d="M${x - 6} -40Q${x - 7} -18 ${x - 4} -2H${x + 4}Q${x + 5} -20 ${x + 7} -40Z" fill="${color}"/><rect x="${x - 5}" y="-6" width="10" height="7" rx="2.5" fill="${hoof}"/>`;
  }

  function deer(x, y, flip, size, antlers) {
    const spots = [[-28, -66, 4], [-14, -72, 3.4], [2, -68, 4], [-22, -54, 3], [-5, -58, 3.2], [14, -62, 3], [-36, -56, 2.8], [10, -73, 2.6]];
    return critter("deer", x, y, flip, size, "Say hello to the deer", `${shadow(0, 52)}
      ${leg(-22, "#a56b40", "#4a3022")}${leg(30, "#a56b40", "#4a3022")}
      <g class="tl-flick"><path d="M-44 -68Q-62 -74 -60 -56Q-52 -52 -42 -58Z" fill="#b87a49"/><path d="M-58 -62Q-60 -52 -46 -56Z" fill="#fdf3e3"/></g>
      <ellipse cx="-4" cy="-56" rx="46" ry="26" fill="#c98a55"/>
      <path d="M-44 -48Q-10 -22 34 -44Q10 -30 -44 -48Z" fill="#efd8b5"/>
      <ellipse cx="-10" cy="-70" rx="28" ry="8" fill="#ffffff" opacity=".12"/>
      ${spots.map(([sx, sy, r]) => `<ellipse cx="${sx}" cy="${sy}" rx="${r}" ry="${r * .8}" fill="#fdf3e3"/>`).join("")}
      ${leg(-34, "#c4844f", "#5a3a26")}${leg(20, "#c4844f", "#5a3a26")}
      <g class="tl-neck">
        <path d="M14 -68Q34 -80 34 -104L54 -100Q56 -66 36 -46Z" fill="#c98a55"/>
        <path d="M40 -92Q50 -74 38 -52Q56 -66 53 -96Z" fill="#efd8b5"/>
        ${antlers ? `<g fill="#8a5f3f"><path d="M38 -122Q28 -140 32 -156L37 -155Q36 -145 40 -139Q42 -148 49 -153L52 -149Q44 -142 44 -122Z"/><path d="M50 -122Q56 -138 68 -144L70 -140Q62 -134 60 -128Q66 -130 72 -128L71 -124Q60 -124 55 -118Z"/></g>` : ""}
        <g class="tl-ear"><path d="M34 -114Q10 -128 12 -138Q32 -138 42 -120Z" fill="#b87a49"/><path d="M33 -118Q19 -128 19 -133Q31 -132 38 -121Z" fill="#f2c9b4"/></g>
        <ellipse cx="46" cy="-108" rx="20" ry="18" fill="#cf925c"/>
        <path d="M54 -112Q76 -108 76 -98Q72 -88 54 -92Z" fill="#f4e2c4"/>
        <ellipse cx="74" cy="-101" rx="5" ry="4.2" fill="#3d2618"/>
        ${eye(50, -111, 5)}
        <ellipse cx="50" cy="-99" rx="5" ry="3" fill="#e8928a" opacity=".55"/>
        <path d="M44 -124Q40 -142 52 -140Q56 -130 52 -122Z" fill="#c4844f"/><path d="M46 -127Q45 -136 50 -136Q52 -131 50 -125Z" fill="#f2c9b4"/>
      </g>`);
  }

  function rabbit(x, y, flip, size) {
    return critter("rabbit", x, y, flip, size, "Say hello to the rabbit", `${shadow(0, 26)}
      <circle cx="-22" cy="-18" r="9" fill="#fdf8ee"/>
      <ellipse cx="-2" cy="-18" rx="22" ry="18" fill="#d9bd9a"/>
      <ellipse cx="-8" cy="-8" rx="14" ry="9" fill="#cbab85"/>
      <g class="tl-ear"><ellipse cx="10" cy="-60" rx="5.5" ry="19" fill="#d9bd9a" transform="rotate(-14 10 -60)"/><ellipse cx="10" cy="-60" rx="2.6" ry="13" fill="#f2c9b4" transform="rotate(-14 10 -60)"/></g>
      <ellipse cx="22" cy="-59" rx="5.5" ry="19" fill="#e3cbaa" transform="rotate(10 22 -59)"/><ellipse cx="22" cy="-59" rx="2.6" ry="13" fill="#f2c9b4" transform="rotate(10 22 -59)"/>
      <circle cx="17" cy="-32" r="17" fill="#e3cbaa"/>
      <ellipse cx="28" cy="-27" rx="8" ry="6" fill="#fdf3e3"/><circle cx="33" cy="-30" r="3" fill="#c8766e"/>
      ${eye(21, -37, 3.8)}
      <ellipse cx="16" cy="-27" rx="4.5" ry="2.8" fill="#e8928a" opacity=".55"/>
      <ellipse cx="15" cy="-3" rx="10" ry="5" fill="#e3cbaa"/>`);
  }

  function squirrel(x, y, flip, size) {
    return critter("squirrel", x, y, flip, size, "Say hello to the squirrel", `${shadow(0, 38)}
      <path d="M-28 -34H28L32 -2Q0 8 -32 -2Z" fill="#8a5f3f"/><ellipse cx="0" cy="-34" rx="28" ry="10" fill="#d6a878"/><ellipse cx="0" cy="-34" rx="17" ry="6" fill="#b98557"/><ellipse cx="0" cy="-34" rx="7" ry="2.6" fill="#d6a878"/>
      <g class="tl-flick"><path d="M-6 -44Q-42 -40 -40 -74Q-38 -102 -10 -98Q4 -94 -2 -82Q-22 -88 -22 -72Q-22 -60 -4 -56Z" fill="#d07b45"/><path d="M-10 -52Q-32 -54 -31 -74Q-30 -90 -12 -90Q-26 -78 -20 -66Z" fill="#e9a268"/></g>
      <ellipse cx="4" cy="-52" rx="13" ry="18" fill="#c56f3b"/><ellipse cx="8" cy="-49" rx="7" ry="12" fill="#f4e2c4"/>
      <path d="M2 -82L4 -97L13 -84Z M15 -84L22 -95L23 -79Z" fill="#c56f3b"/>
      <circle cx="12" cy="-73" r="13" fill="#d07b45"/>
      <ellipse cx="20" cy="-68" rx="7" ry="5" fill="#f4e2c4"/><circle cx="26" cy="-71" r="2.4" fill="#3d2618"/>
      ${eye(15, -76, 3.4)}
      <ellipse cx="19" cy="-52" rx="6" ry="7" fill="#b98557"/><path d="M12 -55Q19 -65 26 -55Z" fill="#6b4a36"/>
      <ellipse cx="13" cy="-48" rx="5" ry="3.4" fill="#d07b45"/>
      <ellipse cx="-1" cy="-36" rx="7" ry="4" fill="#b8632f"/><ellipse cx="13" cy="-36" rx="7" ry="4" fill="#b8632f"/>`);
  }

  function duck(x, y, size, delay) {
    return `<g transform="translate(${x} ${y}) scale(${size})"><g class="tl-swim" style="animation-delay:${delay}s"><g class="tl-critter tl-duck" data-act="critter" data-kind="duck" role="button" tabindex="0" aria-label="Say hello to the duck">
      <ellipse cx="0" cy="3" rx="30" ry="7" fill="#eef8f2" opacity=".7"/>
      <path d="M-26 -12Q-30 -22 -20 -20Q-6 -26 12 -18Q28 -10 16 0Q0 8 -18 2Q-26 -2 -26 -12Z" fill="#fdf6e6"/>
      <path d="M-18 -12Q-4 -20 10 -10Q0 -2 -14 -5Z" fill="#e6d3ad"/>
      <circle cx="17" cy="-27" r="11" fill="#fdf6e6"/>
      <path d="M26 -28Q40 -27 39 -23Q33 -20 26 -22Z" fill="#f2a33c"/>
      ${eye(20, -29, 2.8)}<ellipse cx="17" cy="-23" rx="3.4" ry="2" fill="#e8928a" opacity=".55"/>
    </g></g></g>`;
  }

  function butterfly(x, y, color, delay) {
    return `<g transform="translate(${x} ${y})"><g class="tl-wander" style="animation-delay:${delay}s"><g class="tl-wings"><ellipse cx="-7" cy="-4" rx="8" ry="6" fill="${color}" transform="rotate(30 -7 -4)"/><ellipse cx="7" cy="-4" rx="8" ry="6" fill="${color}" transform="rotate(-30 7 -4)"/><ellipse cx="-5" cy="5" rx="5" ry="4" fill="${color}"/><ellipse cx="5" cy="5" rx="5" ry="4" fill="${color}"/></g><rect x="-1.5" y="-8" width="3" height="17" rx="1.5" fill="#5a3a26"/></g></g>`;
  }

  function mushrooms(x, y) {
    return `<g transform="translate(${x} ${y})">${[[-16, 0, .8], [4, 4, 1.15], [22, -3, .65]].map(([mx, my, s]) => `<g transform="translate(${mx} ${my}) scale(${s})"><path d="M-5 0Q-7 -12 -3 -16H3Q7 -12 5 0Z" fill="#fdf3e3"/><path d="M-17 -14Q-14 -34 0 -34Q14 -34 17 -14Q0 -9 -17 -14Z" fill="#c8643f"/><circle cx="-6" cy="-24" r="3" fill="#fdf3e3"/><circle cx="6" cy="-20" r="2.4" fill="#fdf3e3"/><circle cx="3" cy="-29" r="1.8" fill="#fdf3e3"/></g>`).join("")}</g>`;
  }

  function camp(x, y) {
    return `<g transform="translate(${x} ${y})">
      <ellipse cx="6" cy="0" rx="128" ry="34" fill="#c9b58c" opacity=".75"/>
      <g transform="translate(-60 -4)"><g class="tl-tent" data-act="tent" role="button" tabindex="0" aria-label="Peek into the tent">
        <ellipse cx="6" cy="6" rx="68" ry="11" fill="#2f4a38" opacity=".22"/>
        <path d="M-6 -108L-62 4H-6Z" fill="#e9b266"/><path d="M-6 -108L-6 4H50Z" fill="#dd9c50"/><path d="M-6 -108L50 4L72 -10L18 -106Z" fill="#c8643f"/>
        <path class="tl-mouth" d="M-6 -72L-34 4H22Z" fill="#5a3a26"/>
        <path class="tl-lamp" d="M-6 -58L-27 2H15Z" fill="#ffd27a"/>
        <path d="M-6 -72L-34 4L-44 4Q-24 -30 -6 -72Z M-6 -72L22 4L32 4Q12 -30 -6 -72Z" fill="#f4c983"/>
        <path d="M-9 -112H-3L-2 -100H-10Z" fill="#6b4a36"/><path class="tl-pennant" d="M-4 -124L18 -118L-4 -111Z" fill="#3f7259"/><rect x="-7" y="-126" width="4" height="20" rx="2" fill="#6b4a36"/>
      </g></g>
      <g transform="translate(44 10)"><g class="tl-fire" data-act="fire" role="button" tabindex="0" aria-label="Poke the campfire">
        <ellipse class="tl-glow" cx="0" cy="-8" rx="52" ry="30" fill="#ffd27a" opacity=".35"/>
        ${[[-22, 2], [-13, 8], [0, 10], [13, 8], [22, 2], [17, -4], [-17, -4]].map(([sx, sy]) => `<ellipse cx="${sx}" cy="${sy}" rx="7" ry="5.5" fill="#aaa393"/>`).join("")}
        <rect x="-21" y="-4" width="42" height="8" rx="4" fill="#6b4a36" transform="rotate(16)"/><rect x="-21" y="-4" width="42" height="8" rx="4" fill="#8a5f3f" transform="rotate(-16)"/>
        <g class="tl-flames"><path class="tl-flame" d="M-15 -2Q-18 -18 -7 -28Q-7 -19 -2 -18Q-7 -38 5 -52Q5 -34 13 -26Q19 -16 14 -4Q0 6 -15 -2Z" fill="#e8703a"/><path class="tl-flame b" d="M-9 -2Q-12 -14 -2 -22Q-1 -14 3 -14Q2 -26 9 -34Q9 -22 11 -16Q14 -5 6 -1Q-1 3 -9 -2Z" fill="#f4a940"/><path class="tl-flame c" d="M-5 -1Q-7 -9 0 -16Q1 -9 5 -9Q8 -3 3 0Q-1 2 -5 -1Z" fill="#ffe08a"/></g>
        ${repeat(6, (n) => `<circle class="tl-ember" cx="${-9 + n * 4}" cy="-26" r="${1.6 + (n % 2)}" fill="#ffd27a" style="animation-delay:${-n * .37}s"/>`)}
        ${repeat(4, (n) => `<circle class="tl-smoke" cx="${-4 + n * 3}" cy="-54" r="${7 + n}" fill="#fdf8ee" opacity=".55" style="animation-delay:${-n * 1.1}s"/>`)}
      </g></g>
      <g transform="translate(102 6)"><g class="tl-camper" data-act="hiker" role="button" tabindex="0" aria-label="Say hello to the camper">
        ${shadow(0, 30)}
        <rect x="-24" y="-18" width="50" height="17" rx="8" fill="#8a5f3f"/><ellipse cx="-22" cy="-9.5" rx="6" ry="8.5" fill="#d6a878"/>
        <path d="M-8 -18Q-26 -20 -26 -4L-17 0L-13 -10L4 -12Z" fill="#4c5668"/><ellipse cx="-22" cy="1" rx="8" ry="4.5" fill="#3d2618"/>
        <path d="M-12 -16Q-16 -52 4 -54Q22 -52 18 -18Q4 -12 -12 -16Z" fill="#6f9a7c"/><path d="M8 -52Q24 -48 19 -20Q12 -36 8 -52Z" fill="#5f8a6c"/>
        <circle cx="0" cy="-67" r="17" fill="#f4d0b0"/>
        <path d="M-17 -68Q-18 -88 1 -88Q20 -88 18 -66Q12 -74 2 -75Q-8 -76 -17 -68Z" fill="#c8643f"/><circle cx="1" cy="-90" r="5" fill="#fdf3e3"/>
        <path d="M17 -70Q20 -56 11 -53Q17 -62 13 -72Z" fill="#5a3a26"/>
        ${eye(-8, -66, 2.6)}<ellipse cx="-6" cy="-59" rx="4" ry="2.4" fill="#e8928a" opacity=".6"/>
        <rect x="-24" y="-40" width="13" height="14" rx="3.5" fill="#fdf3e3"/><ellipse cx="-17.5" cy="-40" rx="5" ry="1.8" fill="#8a5f3f"/>
        <path d="M-6 -44Q-18 -36 -16 -30L-8 -28Q-8 -34 4 -40Z" fill="#7dab8b"/><circle cx="-13" cy="-30" r="4.4" fill="#f4d0b0"/>
        <g class="tl-wave"><path d="M10 -44Q22 -40 24 -30L18 -26Q14 -34 6 -36Z" fill="#7dab8b"/><circle cx="22" cy="-27" r="4.4" fill="#f4d0b0"/></g>
      </g></g>
    </g>`;
  }

  function bridge(x, y, angle) {
    const rail = (side) => `<g transform="translate(${side * 52} 0)"><rect x="-5" y="-66" width="10" height="132" rx="5" fill="#8a5f3f"/><rect x="-2" y="-62" width="3.4" height="124" rx="1.7" fill="#c69a6c"/>${[-62, -22, 22, 62].map((at) => `<rect x="-8" y="${at - 9}" width="16" height="18" rx="5" fill="#6b4a36"/><circle cx="0" cy="${at - 9}" r="6" fill="#a9744a"/>`).join("")}</g>`;
    return `<g transform="translate(${x.toFixed(0)} ${y}) rotate(${angle.toFixed(1)})"><ellipse cx="14" cy="6" rx="66" ry="66" fill="#2f5b47" opacity=".16"/>
      ${repeat(9, (n) => { const bow = 4 - Math.abs(n - 4); return `<rect x="${-52 - bow}" y="${-62 + n * 13.8}" width="${104 + bow * 2}" height="12.4" rx="4" fill="${n % 2 ? "#b88a5e" : "#c99e70"}"/><circle cx="${-42 - bow}" cy="${-56 + n * 13.8}" r="1.6" fill="#6b4a36"/><circle cx="${42 + bow}" cy="${-56 + n * 13.8}" r="1.6" fill="#6b4a36"/>`; })}
      ${rail(-1)}${rail(1)}</g>`;
  }

  function shore(y) {
    const stones = [70, 160, 262, 340, 668, 742, 850, 930];
    return stones.map((x, n) => `<ellipse cx="${x}" cy="${y + (n % 2 ? -36 : 32)}" rx="${11 + (n % 3) * 4}" ry="${7 + (n % 2) * 2}" fill="#aaa393"/><ellipse cx="${x - 3}" cy="${y + (n % 2 ? -39 : 29)}" rx="${6 + (n % 3) * 2}" ry="3" fill="#cfc9b8"/>`).join("")
      + [110, 300, 700, 890].map((x, n) => `<g transform="translate(${x} ${y + (n % 2 ? -30 : 34)})"><g class="tl-reed">${[-9, 0, 8].map((at, k) => `<path d="M${at - 2} 0Q${at - 4} -18 ${at + 1} -${30 + k * 6}Q${at + 2} -16 ${at + 3} 0Z" fill="#5f8a4e"/>`).join("")}<rect x="-2" y="-40" width="5" height="13" rx="2.5" fill="#8a5f3f"/></g></g>`).join("");
  }

  function lily(x, y, frog) {
    return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="24" ry="10" fill="#6fa06a"/><path d="M0 0L22 -7L24 2Z" fill="#8fc3c6"/><ellipse cx="34" cy="9" rx="13" ry="6" fill="#7fae74"/><circle cx="-16" cy="-4" r="5" fill="#f2c9c4"/><circle cx="-16" cy="-4" r="2" fill="#f4cf7a"/>
      ${frog ? `<g class="tl-critter tl-frog" data-act="critter" data-kind="frog" role="button" tabindex="0" aria-label="Say hello to the frog"><ellipse cx="2" cy="-9" rx="14" ry="10" fill="#8bbf5a"/><ellipse cx="2" cy="-5" rx="9" ry="6" fill="#dcebb0"/><circle cx="-6" cy="-19" r="6" fill="#8bbf5a"/><circle cx="10" cy="-19" r="6" fill="#8bbf5a"/>${eye(-6, -20, 3.2)}${eye(10, -20, 3.2)}<ellipse cx="-7" cy="-9" rx="3" ry="2" fill="#e8928a" opacity=".6"/><ellipse cx="11" cy="-9" rx="3" ry="2" fill="#e8928a" opacity=".6"/></g>` : ""}</g>`;
  }

  function fish(x, y, index) {
    return `<g transform="translate(${x} ${y})"><g class="tl-fish" data-fish="${index}"><path d="M-16 0Q-4 -14 14 -4Q20 0 14 4Q-4 14 -16 0Z" fill="#f29a5c"/><path d="M-14 0L-28 -10L-24 0L-28 10Z" fill="#e8703a"/><path d="M-2 -7Q4 -16 10 -7Z" fill="#e8703a"/>${eye(9, -2, 2.6)}</g></g>`;
  }

  function falls(x, y) {
    return `<g transform="translate(${x} ${y})">
      <path d="M-82 -14Q-86 -78 -46 -104Q-12 -132 34 -112Q80 -96 80 -20Q40 -34 0 -30Q-44 -34 -82 -14Z" fill="#9b9587"/>
      <path d="M-70 -48Q-66 -92 -34 -106Q-4 -122 30 -106Q-30 -104 -44 -76Q-52 -58 -70 -48Z" fill="#c3bca9"/>
      <path d="M-24 -108Q4 -120 26 -108L30 -12Q4 -2 -28 -12Z" fill="#a9d6d5"/>
      <g class="tl-pour" fill="#eef8f2">${repeat(9, (n) => `<rect x="${-20 + (n % 3) * 18}" y="${-106 + Math.floor(n / 3) * 30}" width="6" height="18" rx="3" style="animation-delay:${-n * .23}s"/>`)}</g>
      ${[[-34, -8, 13], [-14, -2, 17], [10, -4, 16], [32, -9, 12]].map(([fx, fy, r], n) => `<circle class="tl-foam" cx="${fx}" cy="${fy}" r="${r}" fill="#f5fbf7" style="animation-delay:${-n * .3}s"/>`).join("")}
      <path d="M-104 14Q-102 -34 -66 -36Q-36 -30 -40 14Q-72 26 -104 14Z M46 14Q42 -28 74 -34Q104 -30 106 14Q76 26 46 14Z" fill="#aaa393"/><ellipse cx="-72" cy="-22" rx="18" ry="7" fill="#c3bca9"/><ellipse cx="76" cy="-20" rx="17" ry="7" fill="#c3bca9"/>
      <ellipse cx="-58" cy="-98" rx="24" ry="13" fill="#5f8d6d"/><ellipse cx="54" cy="-94" rx="28" ry="15" fill="#4c7d62"/>
    </g>`;
  }

  return { deer, rabbit, squirrel, duck, butterfly, mushrooms, camp, bridge, shore, lily, fish, falls };
})();
