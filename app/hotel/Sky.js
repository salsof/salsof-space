import { picture } from "./data";

const floats = [
  ["day a", "balloon-a"],
  ["day b", "balloon-b"],
  ["night a", "lantern"],
  ["night b", "lantern"],
  ["night c", "lantern"]
];

export default function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      {floats.map(([name, image]) => (
        <img key={name} className={`float ${name}`} src={picture(image)} alt="" />
      ))}
      <div className="stars night" />
    </div>
  );
}
