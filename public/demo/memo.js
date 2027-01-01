function kept(name, store) {
  try {
    (JSON.parse(sessionStorage.getItem(name)) || []).forEach((item) => {
      if (store instanceof Set) store.add(item);
      else store.set(item[0], Array.isArray(item[1]) ? new Set(item[1]) : item[1]);
    });
  } catch {}
  addEventListener("pagehide", () => {
    const items = store instanceof Set ? [...store] : [...store].map(([key, value]) => [key, value instanceof Set ? [...value] : value]);
    try {
      sessionStorage.setItem(name, JSON.stringify(items));
    } catch {}
  });
  return store;
}
