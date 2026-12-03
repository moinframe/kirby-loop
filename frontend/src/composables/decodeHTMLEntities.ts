const namedEntities: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' '
};

/**
 * Comments are stored with htmlspecialchars(ENT_QUOTES), which the Panel needs
 * because it renders them via v-html. PHP emits decimal entities (`&#039;`),
 * so numeric entities have to be decoded generically, not from a fixed list.
 */
export function decodeHTMLEntities(text: string): string {
  return text.replace(/&(?:#(\d+)|#x([\da-f]+)|([a-z]+));/gi, (entity, dec, hex, name) => {
    if (name !== undefined) {
      return namedEntities[name.toLowerCase()] ?? entity;
    }

    const codePoint = dec !== undefined ? Number.parseInt(dec, 10) : Number.parseInt(hex, 16);
    return codePoint > 0 && codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : entity;
  });
}
