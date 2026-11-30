// HTML snippet that other sites paste to embed one of our calculators.
// The credit link sits in the host page itself: a link inside the iframe would
// not count as a link from that site.
const RESIZER =
  "<script>window.addEventListener('message',function(e){if(e.origin!=='https://simplifycalculator.com'||!e.data||!e.data.scHeight)return;" +
  "document.querySelectorAll('iframe[data-simplifycalculator]').forEach(function(f){if(f.contentWindow===e.source)f.style.height=e.data.scHeight+'px';});});</script>";

export function embedSnippet(title: string, embedUrl: string, calcUrl: string, lang: 'en' | 'pt-BR'): string {
  const by = lang === 'pt-BR' ? `${title} por` : `${title} by`;
  return (
    `<iframe data-simplifycalculator src="${embedUrl}" title="${title}" width="100%" height="640" loading="lazy" style="border:0;max-width:760px;width:100%"></iframe>\n` +
    `<p style="font-size:13px;margin:4px 0 0">${by} <a href="${calcUrl}">SimplifyCalculator</a></p>\n` +
    RESIZER
  );
}
