import { ar, en } from '@/content';
import { siteConfig, telHref } from '@/lib/config';
import { appColor } from '@/lib/web-app';

export const dynamic = 'force-static';

const phone = siteConfig.contact.emergency || siteConfig.contact.phone;

const block = (t: typeof en) => `
  <section lang="${t.lang}" dir="${t.dir}">
    <h1>${t.app.offlineTitle}</h1>
    <p>${t.app.offlineText}</p>
    <div class="actions">
      <button type="button" onclick="location.reload()">${t.app.retry}</button>
      <a href="${telHref(phone)}">${t.app.call} <span dir="ltr">${phone}</span></a>
    </div>
  </section>`;

/**
 * Shown by the service worker (public/sw.js) when there is no connection and the page asked for was never visited.
 * Self-contained, in both languages, with nothing to download but the app icon it keeps.
 */
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${appColor}">
<title>${en.app.offlineTitle} | Nextron</title>
<style>
  * { box-sizing: border-box; margin: 0; }
  body { min-height: 100svh; display: grid; place-items: center; padding: 2rem 1.25rem; color: #edf2f9; font: 16px/1.55 system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif;
    background: radial-gradient(60rem 40rem at 50% 20%, #17408f, transparent 60%), ${appColor}; }
  main { width: min(100%, 26rem); text-align: center; }
  img { width: 6rem; height: 6rem; border-radius: 1.4rem; box-shadow: 0 0 3rem rgba(255, 162, 31, .25); }
  section { margin-top: 2rem; }
  section + section { padding-top: 2rem; border-top: 1px solid #2a4a87; }
  h1 { font-size: 1.5rem; line-height: 1.25; }
  p { margin-top: .5rem; color: #b4c4df; }
  .actions { margin-top: 1.25rem; display: flex; flex-wrap: wrap; gap: .75rem; justify-content: center; }
  button, a { min-height: 2.75rem; padding: .625rem 1.25rem; border-radius: .5rem; font: inherit; font-weight: 600; text-decoration: none; cursor: pointer; }
  button { border: 0; background: #ffa21f; color: #0b1628; }
  a { border: 1px solid #7390c2; color: #edf2f9; }
</style>
</head>
<body>
<main>
  <img src="/icons/icon-192.png" alt="Nextron" width="96" height="96">
  ${block(en)}
  ${block(ar)}
</main>
<script>addEventListener('online', () => location.reload());</script>
</body>
</html>`;

export const GET = () =>
  new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } });
