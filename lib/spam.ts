// URLs, www. addresses, or domain/path links. Plain email addresses and bare domains don't match.
const LINK = /(?:https?:\/\/|www\.)\S+|\b(?:[a-z0-9-]+\.)+[a-z]{2,}\/\S*/gi;

export function containsLink(...values: unknown[]): boolean {
  return values.some((v) => typeof v === 'string' && v.search(LINK) !== -1);
}

/** Make links unclickable, even for mail apps that auto-link plain text. */
export function defangLinks(text: string): string {
  return text.replace(LINK, (url) => url.replace(/^http/i, 'hxxp').replace(/\./g, '[.]'));
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
