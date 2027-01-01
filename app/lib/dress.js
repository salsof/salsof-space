const space = "http://www.w3.org/2000/svg";

function overlay(piece) {
  const image = document.createElementNS(space, "image");
  const [x, y, width, height] = piece.box;
  image.setAttribute("href", `/demo/img/solid/${piece.file}.webp`);
  image.setAttribute("x", x);
  image.setAttribute("y", y);
  image.setAttribute("width", width);
  image.setAttribute("height", height);
  image.setAttribute("preserveAspectRatio", "none");
  image.setAttribute("aria-hidden", "true");
  image.classList.add("c3");
  return image;
}

export function dress(svg, pieces) {
  if (!svg || svg.querySelector("image.c3")) return;
  const found = pieces.map((piece) => [piece, svg.querySelector(`:scope ${piece.path}`)]);
  found.forEach(([piece, anchor]) => {
    if (!anchor) return;
    const holder = document.createElementNS(space, "g");
    const back = new DOMMatrix(piece.matrix).inverse();
    holder.setAttribute("transform", `matrix(${back.a} ${back.b} ${back.c} ${back.d} ${back.e} ${back.f})`);
    holder.setAttribute("class", "c3-holder");
    const image = overlay(piece);
    if (piece.mode === "after" && piece.cls) {
      image.classList.add(...piece.cls.split(/\s+/).filter(Boolean));
      image.setAttribute("style", piece.style);
    }
    holder.append(image);
    if (piece.mode === "inside") anchor.append(holder);
    else anchor.after(holder);
  });
}

export function watchDress(root, stages) {
  let timer = 0;
  let later = 0;
  const run = () => stages.forEach(({ selector, pieces, query, want }) => {
    if (query && matchMedia(query).matches !== want) return;
    dress(root.querySelector(selector), pieces);
  });
  const watcher = new MutationObserver((records) => {
    if (!records.some((record) => record.addedNodes.length)) return;
    clearTimeout(timer);
    timer = setTimeout(run, 120);
  });
  const queries = [...new Set(stages.map((stage) => stage.query).filter(Boolean))].map((query) => matchMedia(query));
  const redo = () => {
    clearTimeout(later);
    later = setTimeout(() => {
      stages.filter((stage) => stage.query).forEach((stage) => root.querySelectorAll(`${stage.selector} .c3-holder`).forEach((holder) => holder.remove()));
      run();
    }, 300);
  };
  run();
  watcher.observe(root, { childList: true, subtree: true });
  queries.forEach((query) => query.addEventListener("change", redo));
  return () => {
    clearTimeout(timer);
    clearTimeout(later);
    watcher.disconnect();
    queries.forEach((query) => query.removeEventListener("change", redo));
  };
}
