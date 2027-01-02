import { tone } from "./paint";

const shapes = {
  cup: (
    <>
      <path d="M16 12h48v6q0 30-24 34Q16 48 16 18z" fill={tone("#e2b85f")}/>
      <path d="M16 17H6q0 22 20 26l-3-8q-9-4-10-11h6zM64 17h10q0 22-20 26l3-8q9-4 10-11h-6z" fill={tone("#d4a853")}/>
      <rect x="13" y="8" width="54" height="9" rx="4" fill={tone("#f0d08a")}/>
      <rect x="35" y="50" width="10" height="18" fill={tone("#c4933f")}/>
      <ellipse cx="40" cy="68" rx="16" ry="5" fill={tone("#e2b85f")}/>
      <ellipse data-flat="" cx="28" cy="27" rx="4" ry="11" fill="#fff" opacity=".5" transform="rotate(12 28 27)"/>
      <path d="M40 21l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill={tone("#fff4d6")}/>
    </>
  ),
  star: (
    <>
      <path d="M40 4l10 21 23 3-17 16 4 23-20-11-20 11 4-23L7 28l23-3z" fill={tone("#e2b85f")}/>
      <path data-flat="" d="M40 4v52L20 67l4-23L7 28l23-3z" fill="#fff" opacity=".22"/>
      <circle cx="40" cy="37" r="9" fill={tone("#fff4d6")}/>
      <rect x="36" y="54" width="8" height="16" fill={tone("#c4933f")}/>
    </>
  ),
  crystal: (
    <>
      <path d="M40 4l20 22-8 44H28l-8-44z" fill={tone("#f4dfae")}/>
      <path data-flat="" d="M40 4L28 70l-8-44z" fill="#fff" opacity=".55"/>
      <path data-flat="" d="M40 4l20 22-8 44z" fill="#a8741f" opacity=".28"/>
      <circle cx="40" cy="30" r="7" fill={tone("#e2b85f")}/>
    </>
  ),
  medal: (
    <>
      <path d="M22 4h14l10 30H32zM58 4H44L34 34h14z" fill={tone("#a8324e")}/>
      <circle cx="40" cy="48" r="23" fill={tone("#e2b85f")}/>
      <circle cx="40" cy="48" r="16" fill={tone("#f0d08a")}/>
      <path d="M40 37l3.500 7 8 1-6 5.500 1.500 8-7-4-7 4 1.500-8-6-5.500 8-1z" fill={tone("#c4933f")}/>
      <ellipse data-flat="" cx="29" cy="40" rx="3" ry="8" fill="#fff" opacity=".55" transform="rotate(30 29 40)"/>
    </>
  )
};

export function Cup({ shape }) {
  return (
    <svg viewBox="0 0 80 100" aria-hidden="true">
      {shapes[shape]}
      <rect x="22" y="70" width="36" height="8" rx="3" fill={tone("#8e2b45")}/>
      <rect x="16" y="77" width="48" height="20" rx="5" fill={tone("#6d1b33")}/>
      <rect x="24" y="82" width="32" height="10" rx="3" fill={tone("#e9cf98")}/>
      <rect data-flat="" x="29" y="85" width="22" height="2" rx="1" fill="#6d1b33" opacity=".55"/>
      <rect data-flat="" x="19" y="79" width="42" height="2" rx="1" fill="#fff" opacity=".25"/>
    </svg>
  );
}

export function Certificate({ item }) {
  if (item.photo) return <img className="tr-cert" src={item.photo} alt={`Certificate of ${item.kind.toLowerCase()} from ${item.event}`} />;
  return (
    <svg className="tr-cert" viewBox="0 0 400 280" role="img" aria-label={`${item.id ? "Certificate" : "Sample certificate"} of ${item.kind.toLowerCase()} from ${item.event}`}>
      <rect data-flat="" width="400" height="280" rx="10" fill="#7a1f35"/>
      <rect x="10" y="10" width="380" height="260" rx="7" fill={tone("#e2b85f")}/>
      <rect data-flat="" x="16" y="16" width="368" height="248" rx="5" fill="#fff8ea"/>
      <g fill={tone("#e2b85f")}><circle cx="34" cy="34" r="9"/>
      <circle cx="366" cy="34" r="9"/>
      <circle cx="34" cy="246" r="9"/>
      <circle cx="366" cy="246" r="9"/></g>
      <g textAnchor="middle" fill="#6d1b33" fontFamily="Gaegu"><text x="200" y="56" fontSize="17" letterSpacing="4">CERTIFICATE OF</text>
      <text x="200" y="88" fontSize="30" fontFamily="Pinyon Script" fill="#8e2b45">{item.kind}</text>
      <text x="200" y="112" fontSize="14">proudly given to</text>
      <text x="200" y="156" fontSize="46" fontFamily="Pinyon Script">Salsa</text>
      <text x="200" y="184" fontSize="16">{item.line}</text>
      <text x="200" y="204" fontSize="18">{item.event}</text>
      <text x="112" y="240" fontSize="13">{item.date}</text>
      {!item.id && <text x="290" y="240" fontSize="13">Sample Committee</text>}
      <text x="200" y="260" fontSize={item.id ? 8 : 6}>{item.id ? "Drawn for Salsof Space, not the official certificate." : "Sample only. Not a real award. You found the tiny line, nice eyes!"}</text></g>
      <g><path d="M188 226l-8 28 12-5 8 9 8-9 12 5-8-28z" fill={tone("#8e2b45")}/>
      <circle cx="200" cy="228" r="16" fill={tone("#e2b85f")}/>
      <circle cx="200" cy="228" r="10" fill={tone("#f4dfae")}/></g>
      {!item.id && <g transform="rotate(-18 330 74)"><rect x="296" y="62" width="70" height="24" rx="6" fill={tone("#a8324e")}/>
      <text x="331" y="80" textAnchor="middle" fontFamily="Gaegu" fontSize="16" fill="#fff">SAMPLE</text></g>}
    </svg>
  );
}

export function Podium() {
  return (
    <svg className="tr-podium" viewBox="0 0 340 112" aria-hidden="true"><defs><linearGradient id="tr-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbeac0"/>
      <stop offset=".5" stopColor="#e2b85f"/>
      <stop offset="1" stopColor="#a8741f"/></linearGradient>
      <linearGradient id="tr-face" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a8324e"/>
      <stop offset="1" stopColor="#5c1429"/></linearGradient></defs>
      <rect x="4" y="44" width="112" height="68" rx="6" fill="url(#tr-face)"/>
      <rect x="224" y="60" width="112" height="52" rx="6" fill="url(#tr-face)"/>
      <rect x="108" y="14" width="124" height="98" rx="7" fill="url(#tr-face)"/>
      <rect x="0" y="38" width="120" height="14" rx="5" fill="url(#tr-gold)"/>
      <rect x="220" y="54" width="120" height="14" rx="5" fill="url(#tr-gold)"/>
      <rect x="102" y="6" width="136" height="16" rx="6" fill="url(#tr-gold)"/>
      <circle cx="170" cy="62" r="24" fill="url(#tr-gold)"/>
      <path d="M170 46l5 10 11 1.500-8 8 2 11-10-5.500-10 5.500 2-11-8-8 11-1.500z" fill={tone("#7a1f35")}/>
      <circle cx="60" cy="82" r="13" fill="url(#tr-gold)"/>
      <circle cx="280" cy="88" r="11" fill="url(#tr-gold)"/></svg>
  );
}
