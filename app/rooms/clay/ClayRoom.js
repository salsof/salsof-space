import Journal from "./Journal";
import Studio from "./Studio";
import "./clay.css";

export default function ClayRoom({ items }) {
  return (
    <>
      <Studio items={items} />
      <Journal items={items} />
    </>
  );
}
