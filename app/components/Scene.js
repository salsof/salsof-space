import "./scene.css";

export default function Scene({ image, alt, children }) {
  return (
    <div id="scene">
      <img id="room-image" src={`/demo/img/${image}.webp`} alt={alt} />
      {children}
    </div>
  );
}
