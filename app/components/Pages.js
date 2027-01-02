"use client";

import { Fragment, useState } from "react";
import { sound } from "../lib/sound";
import "./pages.css";

export default function Pages({ list, size, children }) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(list.length / size));
  const at = Math.min(page, pages - 1);

  const turn = (step) => {
    sound.click();
    setPage((at + step + pages) % pages);
  };

  return (
    <>
      <Fragment key={at}>{children(list.slice(at * size, (at + 1) * size))}</Fragment>
      {pages > 1 && (
        <nav className="pages" aria-label="More in this room">
          <button type="button" onClick={() => turn(-1)}>Previous</button>
          <span aria-live="polite">{`${at + 1} of ${pages}`}</span>
          <button type="button" onClick={() => turn(1)}>Next</button>
        </nav>
      )}
    </>
  );
}
