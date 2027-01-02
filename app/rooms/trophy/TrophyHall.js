"use client";

import { useEffect, useRef } from "react";
import { Certificate, Cup } from "./art";

export default function TrophyHall({ groups, certificates, onTrophy, onCertificate }) {
  const hall = useRef(null);

  const aim = (x, y) => {
    hall.current.style.setProperty("--x", `${x}px`);
    hall.current.style.setProperty("--y", `${y}px`);
  };

  const aimAt = (element) => {
    const area = hall.current.getBoundingClientRect();
    const spot = element.getBoundingClientRect();
    aim(spot.left + spot.width / 2 - area.left, spot.top + spot.height / 2 - area.top);
  };

  const follow = (event) => {
    const area = hall.current.getBoundingClientRect();
    aim(event.clientX - area.left, event.clientY - area.top);
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const first = hall.current.querySelector(".tr-cup, .tr-frame");
      if (first) aimAt(first);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="tr-hall" ref={hall} onPointerMove={follow} onPointerDown={follow} onFocus={(event) => aimAt(event.target)}>
      {groups.length > 0 && <h3>Trophy shelves</h3>}
      <div className="tr-shelves">
        {groups.map(([label, list]) => (
          <div className="tr-shelf" key={label}>
            <h4>{label}</h4>
            <div className="tr-row">
              {list.map((item) => (
                <button type="button" className="tr-cup" key={item.id || item.name} onClick={() => onTrophy({ ...item, group: label })}>
                  <Cup shape={item.shape} />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {certificates.length > 0 && <h3 className="tr-second">Certificate wall</h3>}
      <div className="tr-certs">
        {certificates.map((item) => (
          <button type="button" className="tr-frame" key={item.id || item.event} aria-label={`Look closer at the certificate of ${item.kind.toLowerCase()}`} onClick={() => onCertificate(item)}>
            <Certificate item={item} />
          </button>
        ))}
      </div>
    </div>
  );
}
