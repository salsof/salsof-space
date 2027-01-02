"use client";

import { useEffect, useRef, useState } from "react";
import Pages from "../../components/Pages";
import { soften } from "../../lib/soften";
import { month } from "../../lib/text";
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

const shelves = ["Business Case", "Academic", "Organization"];

const toCup = (item) => ({
  id: item.id,
  shape: item.shape || "cup",
  name: item.title,
  group: item.group || shelves[0],
  result: item.result || "",
  date: month(item.date),
  about: item.story || "",
  team: item.team || "",
  learned: item.learned || "",
  photo: item.photo || ""
});

const toPaper = (item) => ({
  id: item.id,
  kind: item.paper || "Achievement",
  event: item.title,
  line: item.result || "",
  date: month(item.date),
  photo: item.photo || ""
});

const arrange = (list) => shelves.map((label) => [label, list.filter((item) => item.group === label)]).filter(([, cups]) => cups.length);

export default function TrophyRoom({ items }) {
  const real = items.length > 0;
  const cups = real ? items.filter((item) => item.kind !== "Certificate").map(toCup) : groups.flatMap(([group, list]) => list.map((item) => ({ ...item, group })));
  const papers = real ? items.filter((item) => item.kind === "Certificate").map(toPaper) : certificates;
  const pages = Math.max(1, Math.ceil(cups.length / 9), Math.ceil(papers.length / 6));
  const wall = Array.from({ length: pages }, (_, at) => ({ cups: cups.slice(at * 9, at * 9 + 9), papers: papers.slice(at * 6, at * 6 + 6) }));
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
      <Pages list={wall} size={1}>
        {([page]) => <TrophyHall groups={arrange(page.cups)} certificates={page.papers} onTrophy={setStory} onCertificate={setCertificate} />}
      </Pages>
      {!real && <p className="demo-note">Every trophy and certificate here is made up sample data.</p>}
      <TrophyStory story={story} onClose={() => setStory(null)} />
      <CertificateViewer item={certificate} onClose={() => setCertificate(null)} />
    </section>
  );
}
