// Turns a CSS declaration string ("color: red; margin-top: 4px") into a React
// style object. The page logic builds its state-dependent styles as strings.
const cache = new Map();

function camel(prop) {
  if (prop.startsWith("--")) return prop;
  const name = prop
    .replace(/^-/, "")
    .replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  return /^(webkit|moz)/.test(name)
    ? name[0].toUpperCase() + name.slice(1)
    : name;
}

export function sx(css) {
  if (!css) return undefined;
  const hit = cache.get(css);
  if (hit) return hit;
  const out = {};
  let depth = 0;
  let cur = "";
  const push = () => {
    const i = cur.indexOf(":");
    if (i > 0) out[camel(cur.slice(0, i).trim())] = cur.slice(i + 1).trim();
    cur = "";
  };
  for (const ch of css) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === ";" && depth === 0) push();
    else cur += ch;
  }
  push();
  cache.set(css, out);
  return out;
}
