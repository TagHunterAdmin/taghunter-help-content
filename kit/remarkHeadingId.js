/**
 * remark plugin: explicit heading ids.
 *
 *   ### Reuse cards {#launch.reuse-cards}
 *
 * Strips the trailing `{#id}` from the heading text and sets it as the heading's
 * HTML id (via mdast `data.hProperties.id`, also mirrored to `data.id`).
 *
 * Shared verbatim by the Node generator and the apps' react-markdown so a topic id
 * resolves to the SAME anchor everywhere. No external dependency.
 */
const ID_RE = /\s*\{#([^}]+)\}\s*$/;

export default function remarkHeadingId() {
  return (tree) => {
    visit(tree, 'heading', (node) => {
      const last = node.children && node.children[node.children.length - 1];
      if (!last || last.type !== 'text') return;
      const m = last.value.match(ID_RE);
      if (!m) return;
      last.value = last.value.replace(ID_RE, '');
      const id = m[1].trim();
      node.data = node.data || {};
      node.data.id = id;
      node.data.hProperties = { ...(node.data.hProperties || {}), id };
    });
  };
}

// Tiny local heading visitor so this file needs no deps (works in Node + browser bundles).
function visit(tree, type, fn) {
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (node.type === type) fn(node);
    if (Array.isArray(node.children)) node.children.forEach(walk);
  };
  walk(tree);
}
