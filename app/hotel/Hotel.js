"use client";

import Cora from "../components/Cora";
import Building from "./Building";
import { floors, hobbies, workFloor } from "./data";
import PreviewCard from "./PreviewCard";
import Sky from "./Sky";
import { useArrival } from "./useArrival";
import { useHotelControls } from "./useHotelControls";
import { usePreview } from "./usePreview";
import "./hotel.css";

const curtains = Object.assign({}, ...floors.map((floor) => floor.curtains), hobbies, workFloor);

export default function Hotel() {
  const { card, element, events, enter, active } = usePreview();
  const { muted, toggleSound, toggleTheme } = useHotelControls();
  useArrival();

  return (
    <>
      <Sky />
      <header className="top">
        <div className="controls">
          <button id="sound" type="button" onClick={toggleSound}>{muted ? "Sound off" : "Sound on"}</button>
          <button id="theme" type="button" onClick={toggleTheme}>
            <span className="day">Night</span>
            <span className="night">Day</span>
          </button>
        </div>
        <h1>Salsof Space</h1>
        <p id="hint">
          <span className="by-hover">Hover a window to peek in. Click to step inside.</span>
          <span className="by-tap">Tap a window to peek in. Tap again to step inside.</span>
        </p>
      </header>
      <Building active={active} events={events} />
      <PreviewCard ref={element} card={card} curtain={curtains[card.room]} onEnter={() => card.room && enter(card.room)} />
      <Cora greeting="Tap me, I can show you around!" still tucked={card.open} onVisit={enter} />
    </>
  );
}
