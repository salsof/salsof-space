"use client";

import { useLayoutEffect, useRef } from "react";
import { sound } from "../../lib/sound";
import Drawer from "./Drawer";
import { pullOut, putBack } from "./motion";
import Yearbook from "./Yearbook";

export default function StudyDialog({ shelf, view, onClose }) {
  const dialog = useRef(null);
  const run = useRef(0);

  useLayoutEffect(() => {
    const node = dialog.current;
    if (!view) {
      if (node.open) node.close();
      return;
    }
    const { source } = view;
    run.current += 1;
    source.classList.add("pulled");
    if (!node.open) node.showModal();
    node.scrollTop = 0;
    const motion = pullOut(node.querySelector(".st-open, .st-year"), source);
    node.querySelector(".st-close").focus({ preventScroll: true });
    sound.pop();
    return () => {
      motion.cancel();
      node.classList.remove("leaving");
      source.classList.remove("pulled");
    };
  }, [view]);

  const dismiss = async () => {
    const node = dialog.current;
    if (!node.open || node.classList.contains("leaving")) return;
    const mine = run.current;
    const { source } = view;
    node.classList.add("leaving");
    sound.zoomOut();
    await putBack(node.querySelector(".st-open, .st-year"), source).finished.catch(() => {});
    node.classList.remove("leaving");
    if (mine !== run.current) return;
    node.close();
    onClose();
    source.focus({ preventScroll: true });
  };

  return (
    <dialog
      className="st-dialog"
      aria-labelledby="st-title"
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClose={() => !dialog.current.open && view && onClose()}
      onClick={(event) => (event.target === dialog.current || event.target.closest(".st-close")) && dismiss()}
    >
      {view && (view.term === null ? <Yearbook key={view.id} stages={shelf.stages} /> : <Drawer key={view.id} term={view.term} terms={shelf.terms} real={shelf.real} />)}
    </dialog>
  );
}
