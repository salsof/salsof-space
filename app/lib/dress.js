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
