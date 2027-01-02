import { focusOf, front, picture } from "./data";

export default function Glass({ room, curtain }) {
  return (
    <span className="glass">
      <img className="view" src={front(room)} alt="" style={{ objectPosition: `${focusOf(room)} 50%` }} />
      {curtain && <img className="curtain" src={picture(`curtain-${curtain}`)} alt="" />}
    </span>
  );
}
