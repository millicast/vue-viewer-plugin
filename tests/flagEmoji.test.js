import { describe, expect, it } from 'vitest';
import { sourceFlagEmojiToPng } from '../src/service/utils/flagEmoji';

describe('sourceFlagEmojiToPng', () => {
  it('escapes source names before rendering flag emoji images', () => {
    const output = sourceFlagEmojiToPng('🇫🇷<img src=x onerror=alert(1)>');

    expect(output).toContain('&lt;img src=x onerror=alert(1)&gt;');

    const container = document.createElement('div');
    container.innerHTML = output;

    const images = container.querySelectorAll('img');
    expect(images).toHaveLength(1);
    expect(images[0].getAttribute('src')).toBe(
      'https://flagcdn.com/20x15/fr.png'
    );
    expect(container.querySelector('[onerror]')).toBeNull();
  });

  it('escapes HTML-sensitive characters in source names', () => {
    const output = sourceFlagEmojiToPng('🇫🇷"a" & \'b\'');

    expect(output).toContain('&quot;a&quot; &amp; &#39;b&#39;');
  });

  it('replaces multiple flags in source names', () => {
    const output = sourceFlagEmojiToPng('🇺🇸 vs 🇬🇧');
    const container = document.createElement('div');
    container.innerHTML = output;

    expect(
      Array.from(container.querySelectorAll('img'), (image) =>
        image.getAttribute('src')
      )
    ).toEqual([
      'https://flagcdn.com/20x15/us.png',
      'https://flagcdn.com/20x15/gb.png',
    ]);
  });

  it('preserves source name text around flags', () => {
    const output = sourceFlagEmojiToPng('Main 🇫🇷');
    const container = document.createElement('div');
    container.innerHTML = output;

    expect(container.textContent).toContain('Main ');
    expect(container.querySelector('img')?.getAttribute('src')).toBe(
      'https://flagcdn.com/20x15/fr.png'
    );
  });
});
