export const emojis = ["🥰", "😂", "🥺", "👏", "✨"];

export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const shapes = {
  star: '<path d="M20 3l5 11.5 12.5 1.2-9.4 8.4 2.8 12.4L20 30l-10.9 6.5 2.8-12.4-9.4-8.4L15 14.5z"/>',
  spark: '<path d="M20 2C22 13 27 18 38 20C27 22 22 27 20 38C18 27 13 22 2 20C13 18 18 13 20 2z"/>',
  burst: '<path d="M20 2l4 8 8-4-1 9 9 2-7 6 6 7-9 1 2 9-8-4-4 8-4-8-8 4 2-9-9-1 6-7-7-6 9-2-1-9 8 4z"/>',
  heart: '<path d="M20 35C7 26 3 20 3 14c0-5 4-9 9-9 3 0 6 2 8 5 2-3 5-5 8-5 5 0 9 4 9 9 0 6-4 12-17 21z"/>',
  bow: '<path d="M17 17C9 8 3 8 3 15s4 12 14 6zM23 17c8-9 14-9 14-2s-4 12-14 6z"/><path d="M17 21L8 37l6-2 3 4 4-17zM23 21l9 16-6-2-3 4-4-17z"/><rect x="15.5" y="14.5" width="9" height="10" rx="4"/>',
  bloom: '<g><ellipse cx="20" cy="10" rx="7" ry="9"/><ellipse cx="20" cy="10" rx="7" ry="9" transform="rotate(72 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="9" transform="rotate(144 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="9" transform="rotate(216 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="9" transform="rotate(288 20 20)"/></g><circle class="dot" cx="20" cy="20" r="5"/>',
  cherry: '<path class="stem" d="M13 27C15 16 20 9 29 4M29 27C28 17 28 10 29 4"/><circle cx="12" cy="30" r="8"/><circle cx="29" cy="30" r="8"/><path class="leafy" d="M29 4c3-3 8-2 10 1-3 3-8 3-10-1z"/>',
  smile: '<circle cx="20" cy="20" r="17"/><path class="face-line" d="M13 15v3M27 15v3M11 24c4 8 14 8 18 0"/>',
  wing: '<path d="M19 19C14 4 2 3 3 13c1 7 7 9 15 8zM21 19C26 4 38 3 37 13c-1 7-7 9-15 8zM18 21c-9 0-14 5-11 11 4 6 10 1 12-8zM22 21c9 0 14 5 11 11-4 6-10 1-12-8z"/><rect class="dot" x="18.5" y="12" width="3" height="20" rx="1.5"/>'
};

export const swing = (node, frames, duration, easing = "cubic-bezier(.45,.05,.25,1)") => node.animate(frames, { duration, easing, fill: "both" }).finished;

export const rest = (node) => node.getAnimations().forEach((animation) => animation.cancel());
