// Which emoji the cards draw: the device's own (the default) or the OpenMoji set bundled with the integration.
// The choice is kept on each device, like the theme. The font is only downloaded once OpenMoji is chosen.
//
// Cards that set a font of their own start its list with var(--ksh-emoji-font, ksh-device-emoji); the variable is
// inherited by everything inside, and a family name that does not exist is skipped by the browser.
import { OPENMOJI_RANGE } from './openmoji-range.generated.js';

const KEY = 'ksh_hub_emoji';
const FAMILY = 'KSH OpenMoji';
// this file is built into www/ or www/chunks/; the font is in www/fonts/
const FONT_URL = `${new URL('.', import.meta.url).href.replace(/chunks\/$/, '')}fonts/openmoji-17.0.0-color.woff2`;

let face = null;

export function emojiStyle() {
  try { return localStorage.getItem(KEY) === 'openmoji' ? 'openmoji' : 'device'; } catch { return 'device'; }
}

export function saveEmojiStyle(style) {
  try { localStorage.setItem(KEY, style); } catch { /* private mode: lasts until the page is closed */ }
}

/** Makes the emoji font known to the page (harmless to call again). */
export function loadOpenMoji() {
  if (face || !window.FontFace || !document.fonts) return face;
  face = new FontFace(FAMILY, `url("${FONT_URL}")`, { unicodeRange: OPENMOJI_RANGE });
  document.fonts.add(face);
  return face;
}

export function applyEmojiStyle(el, style = emojiStyle()) {
  if (style === 'openmoji') {
    loadOpenMoji();
    el.style.setProperty('--ksh-emoji-font', `'${FAMILY}'`);
  } else el.style.removeProperty('--ksh-emoji-font');
}
