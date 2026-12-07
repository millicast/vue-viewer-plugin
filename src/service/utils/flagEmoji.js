const FLAG_EMOJI_REGEX = /[\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF]/g;
const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);

export const sourceFlagEmojiToPng = (sourceName) =>
  escapeHtml(sourceName).replace(FLAG_EMOJI_REGEX, (emoji) => {
    const flagCode = Array.from(emoji, (char) =>
      String.fromCharCode(char.codePointAt(0) - 127397).toLowerCase()
    ).join('');
    return ` <img src="https://flagcdn.com/20x15/${flagCode}.png" alt="FlagEmoji">`;
  });
