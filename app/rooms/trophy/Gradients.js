import { blend, gradientId, palette } from "./paint";

export default function Gradients() {
  return (
    <svg className="tr-defs" width="0" height="0" aria-hidden="true">
      <defs>
        {palette.map((hex) => (
          <linearGradient key={hex} id={gradientId(hex)} x1=".15" y1="0" x2=".85" y2="1">
            <stop offset="0" stopColor={blend(hex, "#ffffff", .42)} />
            <stop offset=".45" stopColor={hex} />
            <stop offset="1" stopColor={blend(hex, "#3a0815", .32)} />
          </linearGradient>
        ))}
      </defs>
    </svg>
  );
}
