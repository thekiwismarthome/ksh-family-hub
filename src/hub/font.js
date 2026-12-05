// The hub's typeface: Inter 4.1 (SIL Open Font License), bundled with the integration so it looks the same on every
// device and needs no internet. The files hold Latin letters, numbers and common symbols; anything else (Greek,
// Cyrillic, emoji, ...) falls through to the next fonts in the list.
//
// A font face added to the page is only downloaded once some text actually uses it.
import { unsafeCSS } from 'lit';

const FAMILY = 'Inter';
// this file is built into www/ or www/chunks/; the fonts are in www/fonts/
const FONTS = `${new URL('.', import.meta.url).href.replace(/chunks\/$/, '')}fonts/`;
const RANGE = 'U+0000-00FF, U+0100-024F, U+0259, U+02B0-02FF, U+0300-036F, U+1E00-1EFF, U+2000-206F, U+2070-209F, '
  + 'U+20A0-20CF, U+2100-214F, U+2150-218F, U+2190-21FF, U+2200-22FF, U+2300-23FF, U+25A0-25FF, U+FB00-FB06, U+FEFF, U+FFFD';

/** The font list for text. Cards put var(--ksh-emoji-font, ksh-device-emoji) in front of it (see emoji-style.js). */
export const FONT_STACK = `${FAMILY}, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
export const fontStack = unsafeCSS(FONT_STACK);

let added = false;

/** Makes Inter known to the page (harmless to call again). */
export function loadInter() {
  if (added || typeof window === 'undefined' || !window.FontFace || !document.fonts) return;
  added = true;
  for (const [file, style] of [['inter-4.1-latin.woff2', 'normal'], ['inter-4.1-latin-italic.woff2', 'italic']]) {
    document.fonts.add(new FontFace(FAMILY, `url("${FONTS}${file}") format("woff2")`,
      { weight: '100 900', style, display: 'swap', unicodeRange: RANGE }));
  }
}
