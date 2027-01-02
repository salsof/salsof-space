export function swap(list, next) {
  const old = list.splice(0, list.length, ...next);
  return () => list.splice(0, list.length, ...old);
}
