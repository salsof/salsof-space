"use client";

import { useEffect, useRef, useState } from "react";
import { soften } from "../../lib/soften";
import { sound } from "../../lib/sound";
import { Podium } from "./art";
import CertificateViewer from "./CertificateViewer";
import { confetti } from "./confetti";
import { certificates, groups } from "./data";
import Gradients from "./Gradients";
import TrophyHall from "./TrophyHall";
import TrophyStory from "./TrophyStory";
import "./trophy.css";

const idle = "Tap a trophy for its story, or a certificate to look closer.";

export default function TrophyRoom() {
  const section = useRef(null);
  const timer = useRef(0);
  const [words, setWords] = useState(idle);
  const [cheers, setCheers] = useState(0);
  const [story, setStory] = useState(null);
  const [certificate, setCertificate] = useState(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => soften(section.current));
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer.current);
    };
  }, []);

  const speak = (text) => {
    clearTimeout(timer.current);
    setWords(text);
    timer.current = setTimeout(() => setWords(idle), 3200);
  };

  const applaud = () => {
    sound.clap();
    confetti(section.current);
    setCheers((count) => count + 1);
    speak(sound.muted() ? "Sound is off. Turn it on to hear the applause." : "Thank you, thank you!");
  };

  const cheering = cheers ? `tr-stage cheering${cheers % 2 ? "" : " again"}` : "tr-stage";

  return (
    <section id="trophy" aria-label="Trophy Room" ref={section}>
      <Gradients />
      <div className={cheering}>
        <span className="tr-beam one" aria-hidden="true" />
        <span className="tr-beam two" aria-hidden="true" />
        <span className="tr-drape" aria-hidden="true" />
        <span className="tr-drape right" aria-hidden="true" />
        <span className="tr-tie" aria-hidden="true" />
        <span className="tr-tie right" aria-hidden="true" />
        <span className="tr-valance" aria-hidden="true" />
        <p className="tr-sign">And the award goes to...</p>
        <span className="tr-floor" aria-hidden="true" />
        <div className="tr-winner" role="img" aria-label="Salsa holding a trophy on the podium with Cora">
          <Podium />
          <div className="tr-salsa"><img src="/demo/img/salsa-trophy.webp" alt="" /></div>
          <img className="tr-cora" src="/demo/img/cora-jump.webp" alt="" />
        </div>
        <button type="button" className="tr-cheer" onClick={applaud}>Applause</button>
      </div>
      <p className="tr-say" aria-live="polite">{words}</p>
      <TrophyHall groups={groups} certificates={certificates} onTrophy={setStory} onCertificate={setCertificate} />
      <p className="demo-note">Every trophy and certificate here is made up sample data.</p>
      <TrophyStory story={story} onClose={() => setStory(null)} />
      <CertificateViewer item={certificate} onClose={() => setCertificate(null)} />
    </section>
  );
}
