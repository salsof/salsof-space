"use client";

import { useEffect, useRef } from "react";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { watchSoft } from "../../lib/soften";
import { month } from "../../lib/text";
import { createDarkroom } from "./darkroom";
import { photos } from "./darkArt";
import { createGallery } from "./gallery";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "./gallery.css";
import "./darkroom.css";

const stages = [{ selector: ".dk-scene", pieces: pieces.hall }];

const shelves = ["Campus days", "Organization life", "Competitions", "Little trips"];

const spots = [...photos];

const chunk = (list, size) => Array.from({ length: Math.ceil(list.length / size) }, (_, at) => list.slice(at * size, at * size + size));

const develop = (items) => {
  if (!items.length) return { moments: null, walls: null };
  const pictured = items.filter((item) => item.photo).sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const moments = shelves.flatMap((name) => chunk(pictured.filter((item) => item.kind === name), 4).map((group, at) => {
    const months = group.map((item) => month(item.date)).filter(Boolean);
    const when = [...new Set([months[0], months[months.length - 1]])].filter(Boolean).join(" to ");
    return { key: `${name}-${at}`, title: at ? `${name} ${at + 1}` : name, when, where: "", company: "", mood: "", story: "", photos: group.map((item) => [item.title, item.date || "", item.photo]) };
  }));
  const wall = pictured.filter((item) => item.kind === "Gallery wall");
  const walls = chunk(wall, spots.length).map((group) => group.map((item, at) => ({ ...spots[at], title: item.title, line: item.story || "", src: item.photo })));
  return { moments, walls };
};

export default function MemoryRoom({ items }) {
  const hall = useRef(null);
  const albums = useRef(null);

  useEffect(() => {
    const restore = pristine(hall.current, albums.current);
    const life = lifecycle();
    const { moments, walls } = develop(items);
    const gallery = createGallery(life, moments);
    const darkroom = createDarkroom(life, walls);
    gallery.open("memory");
    darkroom.open("memory");
    const unsoft = [watchSoft(hall.current), watchSoft(albums.current)];
    const undress = watchDress(hall.current, stages);
    return () => {
      life.end();
      unsoft.forEach((stop) => stop());
      undress();
      restore();
    };
  }, [items]);

  const { moments } = develop(items);
  return <Markup hall={hall} albums={albums} real={items.length > 0} cover={moments?.[0]?.photos[0][2]} />;
}
