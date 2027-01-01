const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

/**
 * WordPress HTML to plain text, for metadata and JSON-LD.
 * @param {string | null | undefined} html
 */
export function plainText(html) {
  return (html ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (match, dec, hex, name) => {
      if (name) return ENTITIES[/** @type {keyof typeof ENTITIES} */ (name)] ?? match;
      const code = dec ? Number(dec) : parseInt(hex, 16);
      return code <= 0x10ffff ? String.fromCodePoint(code) : "";
    })
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * First real paragraph (skips "Click here to view" lines), cut at a word near 155 characters.
 * @param {string | null | undefined} html
 */
export function summary(html) {
  const paragraphs = [...(html ?? "").matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => plainText(m[1]));
  const text = paragraphs.find((p) => p.length > 60) ?? plainText(html);
  return text.length <= 160 ? text : text.slice(0, 156).replace(/\s+\S*$/, "") + "…";
}
