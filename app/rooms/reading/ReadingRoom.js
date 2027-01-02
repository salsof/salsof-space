"use client";

import { useEffect, useRef } from "react";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { count, month } from "../../lib/text";
import { watchSoft } from "../../lib/soften";
import { createAttic } from "./attic";
import { createGlasshouse } from "./glasshouse";
import * as shelfArt from "./atticArt";
import * as nookArt from "./nookArt";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "./writer.css";
import "./reading.css";

const stages = {
  nook: [{ selector: ".rn-scene", pieces: pieces.scene }],
  attic: [
    { selector: ".wr-cushions", pieces: pieces.cushions },
    { selector: ".wr-corner", pieces: pieces.lamp }
  ]
};

const sampleNow = { title: "The Lantern Month", note: "Sample novel. Sipping chamomile with this one.", page: 128, pages: 320 };

const shelve = (items) => {
  if (!items.length) return { now: sampleNow, books: nookArt.books, wishes: nookArt.wishes, written: shelfArt.books, desk: shelfArt.desk, real: false };
  const of = (kind) => items.filter((item) => item.kind === kind);
  const look = (list, index) => list[index % list.length];
  const current = of("Reading now")[0];
  return {
    real: true,
    now: current ? { title: current.title, note: [current.author, current.story].filter(Boolean).join(". "), page: count(current.page), pages: count(current.pages) } : null,
    books: of("Finished").map((item, index) => ({ title: item.title, kind: item.author || "Finished", rating: count(item.rating), tone: look(nookArt.books, index).tone, learned: item.story || "", tea: item.tea || "" })),
    wishes: of("Wishlist").map((item, index) => ({ title: item.title, why: item.story || item.author || "", tone: look(nookArt.wishes, index).tone })),
    written: of("My writing").map((item, index) => ({ ...look(shelfArt.books, index), title: item.title, date: month(item.date), text: item.story || "" })),
    desk: of("Still on my desk").map((item) => [item.title, item.story || ""])
  };
};

export default function ReadingRoom({ items }) {
  const nook = useRef(null);
  const attic = useRef(null);

  useEffect(() => {
    const restore = pristine(nook.current, attic.current);
    const life = lifecycle();
    const shelves = shelve(items);
    const writer = createAttic(life, { books: shelves.written, desk: shelves.desk });
    const reader = createGlasshouse(life, { books: shelves.books, wishes: shelves.wishes, real: shelves.real });
    writer.open("reading");
    reader.open("reading");
    const unsoft = [watchSoft(nook.current), watchSoft(attic.current)];
    const undress = [watchDress(nook.current, stages.nook), watchDress(attic.current, stages.attic)];
    return () => {
      life.end();
      unsoft.forEach((stop) => stop());
      undress.forEach((stop) => stop());
      restore();
    };
  }, [items]);

  const { now, real, wishes } = shelve(items);
  return <Markup nook={nook} attic={attic} now={now} real={real} wishing={wishes.length > 0} />;
}
