export function lifecycle() {
  const timers = new Set();
  const intervals = new Set();
  const frames = new Set();
  const undo = [];
  let live = true;

  return {
    setTimeout(job, time, ...rest) {
      if (!live) return 0;
      const id = window.setTimeout(() => {
        timers.delete(id);
        job(...rest);
      }, time);
      timers.add(id);
      return id;
    },
    setInterval(job, time) {
      if (!live) return 0;
      const id = window.setInterval(job, time);
      intervals.add(id);
      return id;
    },
    requestAnimationFrame(job) {
      if (!live) return 0;
      const id = window.requestAnimationFrame((now) => {
        frames.delete(id);
        job(now);
      });
      frames.add(id);
      return id;
    },
    listen(target, type, job, options) {
      if (!target) return;
      target.addEventListener(type, job, options);
      undo.push(() => target.removeEventListener(type, job, options));
    },
    cleanup(job) {
      undo.push(job);
    },
    end() {
      live = false;
      timers.forEach((id) => window.clearTimeout(id));
      intervals.forEach((id) => window.clearInterval(id));
      frames.forEach((id) => window.cancelAnimationFrame(id));
      undo.forEach((job) => job());
    }
  };
}
