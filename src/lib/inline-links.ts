// Turns [texto](/caminho/) or [texto](https://...) inside blog paragraphs into
// links. Everything else is HTML-escaped, so post text stays plain text.
const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inlineLinks(text: string): string {
  return escapeHtml(text).replace(
    /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]+)\)/g,
    (_m, label: string, href: string) => `<a href="${href}">${label}</a>`,
  );
}
