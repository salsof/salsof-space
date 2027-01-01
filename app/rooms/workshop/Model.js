import { models } from "./models";

export default function Model({ shape }) {
  return (
    <svg viewBox="-90 -142 180 208" aria-hidden="true">
      <ellipse cy="22" rx="84" ry="44" fill="rgb(47 74 109 / .14)" />
      <path d="M-80 2V14A80 44 0 0 0 80 14V2Z" fill="#b98a5e" />
      <ellipse cy="2" rx="80" ry="44" fill="#e2bd90" />
      {models[shape]().map((part, index) => (
        <g key={index} className="ws-part" style={{ "--lift": index }}>{part}</g>
      ))}
      <g className="ws-dome">
        <path d="M-80 6V-60C-80-148 80-148 80-60V6C80 56-80 56-80 6Z" fill="rgb(255 255 255 / .34)" />
        <path d="M-66-20V-64C-66-94-48-112-30-119" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <circle cy="-131" r="7" fill="#d9b58c" />
      </g>
    </svg>
  );
}
