export function pristine(...nodes) {
  const saved = nodes.map((node) => node.innerHTML);
  return () => nodes.forEach((node, at) => (node.innerHTML = saved[at]));
}
