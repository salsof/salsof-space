import { rooms } from "../lib/rooms";
import { floors, hobbies, picture, workFloor } from "./data";
import Spot from "./Spot";

export default function Building({ active, events }) {
  const windows = (curtains, base) => Object.entries(curtains).map(([room, curtain]) => (
    <Spot key={room} room={room} curtain={curtain} base={base} active={active} events={events} />
  ));

  return (
    <main className="hotel">
      <button className={active === "rooftop" ? "rooftop spot active" : "rooftop spot"} type="button" data-room="rooftop" aria-label={rooms.rooftop.name} {...events("rooftop")}>
        <img src={picture("roofline-peek")} alt="Rooftop garden" />
      </button>
      <div className="roof" aria-hidden="true" />
      <div className="wall">
        {floors.map(({ className, curtains }) => (
          <section key={className} className={className}>{windows(curtains, "balcony")}</section>
        ))}
        <section className="hobby">
          <h2>Hobby Floor</h2>
          <div className="floor five">{windows(hobbies, "balcony")}</div>
        </section>
        <section className="floor three">{windows(workFloor, "flowerbox")}</section>
        <section className="floor ground">
          <div className="shop">
            <img className="awning" src={picture("awning")} alt="" />
            <Spot room="cafe" kind="shopfront" active={active} events={events} />
          </div>
          <Spot room="lobby" kind="door" active={active} events={events} />
          <Spot room="staff" kind="staff" active={active} events={events} />
        </section>
      </div>
      <img className="tree left" src={picture("tree")} alt="" />
      <img className="tree right" src={picture("tree")} alt="" />
    </main>
  );
}
