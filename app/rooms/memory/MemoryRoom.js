"use client";

import { useEffect, useRef } from "react";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { watchSoft } from "../../lib/soften";
import { createDarkroom } from "./darkroom";
import { createGallery } from "./gallery";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "./gallery.css";
import "./darkroom.css";

const stages = [{ selector: ".dk-scene", pieces: pieces.hall }];

export default function MemoryRoom() {
  const hall = useRef(null);
  const albums = useRef(null);

  useEffect(() => {
    const restore = pristine(hall.current, albums.current);
    const life = lifecycle();
    const gallery = createGallery(life);
    const darkroom = createDarkroom(life);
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
  }, []);

  return <Markup hall={hall} albums={albums} />;
}
