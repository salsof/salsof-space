"use client";

import { useEffect, useRef } from "react";
import { sound } from "../../lib/sound";
import { Certificate } from "./art";

const zoom = 2.4;

export default function CertificateViewer({ item, onClose }) {
  const dialog = useRef(null);
  const sheet = useRef(null);
  const lens = useRef(null);

  const magnify = (x, y) => {
    const width = sheet.current.clientWidth;
    const height = sheet.current.clientHeight;
    const px = Math.max(0, Math.min(width, x));
    const py = Math.max(0, Math.min(height, y));
    const half = lens.current.offsetWidth / 2;
    const copy = lens.current.firstElementChild;
    lens.current.style.translate = `${px - half}px ${py - half}px`;
    copy.style.width = `${width * zoom}px`;
    copy.style.translate = `${half - px * zoom}px ${half - py * zoom}px`;
  };

  const inspect = (event) => {
    const area = sheet.current.getBoundingClientRect();
    magnify(event.clientX - area.left, event.clientY - area.top);
  };

  const grab = (event) => {
    sheet.current.setPointerCapture(event.pointerId);
    inspect(event);
  };

  useEffect(() => {
    if (!item || dialog.current.open) return;
    dialog.current.showModal();
    magnify(sheet.current.clientWidth * .72, sheet.current.clientHeight * .7);
    sound.zoomIn();
  }, [item]);

  const close = () => dialog.current.close();

  return (
    <dialog className="tr-viewer" aria-label="Certificate with a magnifying glass" ref={dialog} onClose={onClose} onClick={(event) => event.target === dialog.current && close()}>
      <p className="tr-hint">Move the magnifying glass around.</p>
      <div className="tr-sheet" ref={sheet} onPointerMove={inspect} onPointerDown={grab}>
        <div className="tr-paper">{item && <Certificate item={item} />}</div>
        <div className="tr-lens" aria-hidden="true" ref={lens}>{item && <Certificate item={item} />}</div>
      </div>
      <button type="button" className="tr-close" onClick={close}>Put it back</button>
    </dialog>
  );
}
