const colors = ["#e2b85f", "#f4dfae", "#a8324e", "#fff8ea", "#d9849a"];

export function confetti(host, amount = 90) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.createElement("span");
  layer.className = "tr-burst";
  layer.setAttribute("aria-hidden", "true");
  host.append(layer);
  const flights = Array.from({ length: amount }, (_, index) => {
    const piece = document.createElement("i");
    const side = index % 2 ? 1 : -1;
    const startX = innerWidth / 2 + side * innerWidth * .32;
    const startY = innerHeight * .78;
    const peakX = startX - side * (40 + Math.random() * innerWidth * .42);
    const peakY = innerHeight * (.04 + Math.random() * .42);
    piece.style.background = colors[index % colors.length];
    piece.style.borderRadius = index % 3 === 0 ? "50%" : "2px";
    layer.append(piece);
    return piece.animate([
      { transform: `translate(${startX}px, ${startY}px) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${peakX}px, ${peakY}px) rotate(${side * 360}deg)`, opacity: 1, offset: .42 },
      { transform: `translate(${peakX - side * 50}px, ${peakY + innerHeight * .55}px) rotate(${side * 900}deg)`, opacity: 0 }
    ], { duration: 1900 + Math.random() * 1100, delay: Math.random() * 220, easing: "cubic-bezier(.2, .7, .4, 1)", fill: "both" }).finished;
  });
  Promise.allSettled(flights).then(() => layer.remove());
}
