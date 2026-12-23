// Builds the English pages in this folder and the Bangla pages in bn/.
// Needs Node 18 or later and nothing else:  node build.mjs
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import config from './src/config.mjs';
import { M_PATH, mark, motif } from './src/motifs.mjs';
import { pages, uiText } from './src/pages.mjs';

const now = new Date();
const since = now.getFullYear() - 2023 - (now < new Date(now.getFullYear(), 8, 22) ? 1 : 0);
const c = { ...config, since, socials: Object.entries(config.social).filter(([, u]) => u) };
const files = Object.keys(pages);
// Browsers keep style and script files for a while. A mark that changes with the file's
// contents stops a new page from being shown with an old copy of its design.
const fresh = (f) => `${f}?v=${createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 8)}`;
const address = (lang, file) => `${c.url}/${lang === 'bn' ? 'bn/' : ''}${file === 'index.html' ? '' : file}`;

// Every page hands the reader on to the next part of the story.
const onward = (file, t) => {
  const [next, art, colour, text] = {
    'index.html': ['founder.html', 'two', 'gold', t('Meet the son who started it', 'যিনি শুরু করলেন, তাঁকে জানুন')],
    'founder.html': ['about.html', 'home', 'forest', t('What the family believes', 'পরিবারটি যা বিশ্বাস করে')],
    'about.html': ['programs.html', 'education', 'gold', t('What we do about it', 'আমরা যা করি')],
    'programs.html': ['get-involved.html', 'lotus', 'blue', t('Where you come in', 'আপনি যেখানে যুক্ত হতে পারেন')],
    'get-involved.html': ['contact.html', 'food', 'red', t('Come and talk to us', 'আসুন, কথা বলি')],
    'partnerships.html': ['contact.html', 'food', 'red', t('Come and talk to us', 'আসুন, কথা বলি')],
    'gift.html': ['index.html', 'lotus', 'forest', t('The anniversary that started it all', 'যে বিবাহবার্ষিকী থেকে সব শুরু')],
    'contact.html': ['index.html', 'home', 'forest', t('Go back to where it began', 'ফিরে যান গল্পের শুরুতে')],
  }[file];
  return `<a class="onward cloth c-${colour}${colour === 'gold' ? '' : ' on-dark'}" href="${next}" data-cloth><canvas aria-hidden="true"></canvas><span class="wrap"><span data-flat="14"><span class="lead">${t('The story continues', 'গল্প এগিয়ে চলে')}</span><strong>${text}</strong></span>${motif(art)}</span></a>`;
};

function render(file, lang, hosted) {
  const t = (en, bn) => {
    if (!en || !bn) throw new Error(`Missing translation in ${file}: ${en || bn}`);
    return lang === 'bn' ? bn : en;
  };
  const page = pages[file](t, c);
  const up = lang === 'bn' ? '../' : '';
  const name = t('Mustafa Family Foundation', 'মোস্তফা ফ্যামিলি ফাউন্ডেশন');
  const full = file === 'index.html' ? page.title : `${page.title} | ${name}`;
  const nav = [
    ['index.html', t('Our story', 'আমাদের গল্প')], ['founder.html', t('Founder', 'প্রতিষ্ঠাতা')], ['about.html', t('About', 'পরিচিতি')],
    ['programs.html', t('Programs', 'কার্যক্রম')], ['get-involved.html', t('Take part', 'যুক্ত হোন')], ['partnerships.html', t('Partnerships', 'অংশীদারত্ব')],
    ['contact.html', t('Contact', 'যোগাযোগ')],
  ];
  const brand = `<a class="brand" href="index.html">${mark()}<span>${t('Mustafa Family<br>Foundation', 'মোস্তফা ফ্যামিলি<br>ফাউন্ডেশন')}</span></a>`;
  const other = lang === 'bn' ? `<a class="lang" lang="en" hreflang="en" href="../${file}">English</a>` : `<a class="lang" lang="bn" hreflang="bn" href="bn/${file}">বাংলা</a>`;
  const org = {
    '@context': 'https://schema.org', '@type': 'NGO', name: 'Mustafa Family Foundation', alternateName: 'মোস্তফা ফ্যামিলি ফাউন্ডেশন',
    url: c.url, logo: `${c.url}/images/logo.png`, foundingDate: '2023-09-22', founder: { '@type': 'Person', name: 'Montasir Mustafa' },
    email: c.email, telephone: c.phoneIntl, address: { '@type': 'PostalAddress', addressLocality: 'Chattogram', addressCountry: 'BD' },
    ...(c.socials.length && { sameAs: c.socials.map(([, u]) => u) }),
  };
  const body = page.body.replaceAll('src="images/', `src="${up}images/`);

  const inner = `<a class="skip" href="#main">${t('Skip to content', 'মূল অংশে যান')}</a>
<header class="head"><div class="wrap">
  ${brand}
  ${other}
  <button class="menu" type="button" aria-expanded="false" aria-controls="nav">${t('Menu', 'মেনু')}</button>
  <nav class="nav" id="nav" aria-label="${t('Main', 'প্রধান')}">
    ${nav.map(([h, l]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${l}</a>`).join('\n    ')}
  </nav>
</div><i class="thread" aria-hidden="true"></i></header>
<main id="main" tabindex="-1">${body}
${onward(file, t)}
</main>
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div>${brand}<p class="measure">${t('Started on 22 September 2023 in honour of Didarul Mustafa and Rokshan Ara Begum.', '২০২৩ সালের ২২ সেপ্টেম্বর দিদারুল মোস্তফা ও রোকশান আরা বেগমের সম্মানে যাত্রা শুরু।')}</p></div>
    <div><h2>${t('Foundation', 'ফাউন্ডেশন')}</h2><ul>${nav.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}<li><a href="gift.html">${t('Anniversary card', 'বার্ষিকীর কার্ড')}</a></li></ul></div>
    <div><h2>${t('Programs', 'কার্যক্রম')}</h2><ul>${[['education', t('Education', 'শিক্ষা')], ['food-assistance', t('Food', 'খাদ্য')], ['winter-support', t('Winter', 'শীত')], ['healthcare', t('Healthcare', 'স্বাস্থ্য')], ['law', t('Law', 'আইন')], ['humanitarian', t('Emergencies', 'দুর্যোগ')], ['community', t('Community', 'সমাজ')]].map(([h, l]) => `<li><a href="programs.html#${h}">${l}</a></li>`).join('')}</ul></div>
    <div><h2>${t('Contact', 'যোগাযোগ')}</h2><ul><li><a href="mailto:${c.email}">${c.email}</a></li><li><a href="tel:${c.phoneIntl}">${c.phone}</a></li><li>${t('Chattogram, Bangladesh', 'চট্টগ্রাম, বাংলাদেশ')}</li>${c.socials.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul></div>
  </div>
  <p class="foot-end">${c.registration ? `${c.registration}<br>` : ''}© ${t(now.getFullYear(), String(now.getFullYear()).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]))} ${name}</p>
</div></footer>
<script type="application/json" id="ui-text">${JSON.stringify(uiText(t, c)).replaceAll('<', '\\u003c')}</script>`;
  if (hosted) return { title: full, inner };

  return `<!DOCTYPE html>
<!-- Built by build.mjs. Edit src/pages.mjs or src/config.mjs, not this file. -->
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${full}</title>
<meta name="description" content="${page.desc}">
<link rel="canonical" href="${address(lang, file)}">
<link rel="alternate" hreflang="en" href="${address('en', file)}">
<link rel="alternate" hreflang="bn" href="${address('bn', file)}">
<link rel="alternate" hreflang="x-default" href="${address('en', file)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${name}">
<meta property="og:url" content="${address(lang, file)}">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.desc}">
<meta property="og:locale" content="${t('en_GB', 'bn_BD')}">
<meta property="og:image" content="${c.url}/images/share-${lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#112a12">
<link rel="icon" type="image/svg+xml" href="${up}assets/favicon.svg">
<link rel="apple-touch-icon" href="${up}assets/apple-touch-icon.png">
<link rel="preload" as="font" type="font/woff2" crossorigin href="${up}fonts/${t('alata', 'anek-bengali')}.woff2">
<link rel="stylesheet" href="${up}${fresh('css/style.css')}">
<script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">${JSON.stringify(org)}</script>
</head>
<body data-email="${c.email}" data-phone="${c.phoneIntl}" data-endpoint="${c.formEndpoint}">
${inner}
<script src="${up}${fresh('js/main.js')}" defer></script>
${body.includes('data-cloth') ? `<script src="${up}${fresh('js/kantha.js')}" defer></script>\n` : ''}${file === 'index.html' ? `<script src="${up}${fresh('js/tale.js')}" defer></script>\n` : ''}${file === 'gift.html' ? `<script src="${up}${fresh('js/card.js')}" defer></script>\n` : ''}</body>
</html>
`;
}

// node build.mjs --hosted <folder> writes the whole site as one page, for hosts that
// serve a single document. The same content, with js/hosted.js switching between pages.
const at = process.argv.indexOf('--hosted');
if (at > 0) {
  const dir = process.argv[at + 1];
  const views = ['en', 'bn'].flatMap((lang) => files.map((file) => {
    const v = render(file, lang, true);
    const id = (lang === 'bn' ? 'bn-' : '') + (file === 'index.html' ? 'home' : file.replace('.html', ''));
    return `<template id="view-${id}" data-title="${v.title}" data-lang="${lang}">${v.inner.replaceAll('src="../', 'src="')}</template>`;
  }));
  for (const d of ['css', 'js', 'fonts', 'images']) mkdirSync(`${dir}/${d}`, { recursive: true });
  for (const f of ['css/style.css', 'js/main.js', 'js/kantha.js', 'js/card.js', 'js/tale.js', 'js/hosted.js', 'fonts/alata.woff2', 'fonts/anek-latin.woff2', 'fonts/anek-bengali.woff2', 'images/founder.webp', 'images/founder-face.webp', 'images/founder-cut.webp']) copyFileSync(f, `${dir}/${f}`);
  writeFileSync(`${dir}/index.html`, `<!DOCTYPE html>
<html lang="en" data-hosted="1">
<head>
<meta charset="utf-8">
<title>Mustafa Family Foundation</title>
<meta name="claude:search" content="Website of the Mustafa Family Foundation, a family-run nonprofit in Chattogram, Bangladesh, in English and Bangla. Visitors read about its programs, meet the founder, write a message or funding proposal, and make a stitched anniversary card. It looks like a nakshi kantha quilt in green and gold.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#112a12">
<link rel="stylesheet" href="css/style.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body data-email="${c.email}" data-phone="${c.phoneIntl}" data-endpoint="${c.formEndpoint}">
<div id="site"></div>
${views.join('\n')}
<script src="js/main.js"></script>
<script src="js/kantha.js"></script>
<script src="js/card.js"></script>
<script src="js/tale.js"></script>
<script src="js/hosted.js"></script>
</body>
</html>
`);
  console.log(`hosted site written to ${dir}`);
  process.exit(0);
}

mkdirSync('bn', { recursive: true });
const out = {};
for (const file of files) {
  out[file] = render(file, 'en');
  out[`bn/${file}`] = render(file, 'bn');
}
// The 404 page can appear at any depth, so its links start from the site's own folder.
const base = new URL(c.url).pathname.replace(/\/$/, '');
out['404.html'] = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found | Mustafa Family Foundation</title><meta name="robots" content="noindex"><link rel="icon" href="${base}/assets/favicon.svg"><link rel="stylesheet" href="${base}/${fresh('css/style.css')}"></head>
<body><main class="wrap band stack"><a class="brand" href="${base}/">${mark()}<span>Mustafa Family<br>Foundation</span></a><h1>We can’t find that page</h1><p class="lead">It may have moved. Try the <a href="${base}/">home page</a> or <a href="${base}/contact.html">contact us</a>.</p><p class="lead" lang="bn">পাতাটি খুঁজে পাওয়া যায়নি। <a href="${base}/bn/">মূল পাতায় ফিরে যান</a>।</p></main></body></html>
`;
out['assets/favicon.svg'] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#112A12"/><path transform="translate(82 106) scale(.449)" fill="#EEBA2B" d="${M_PATH}"/></svg>\n`;
out['robots.txt'] = `User-agent: *\nAllow: /\n\nSitemap: ${c.url}/sitemap.xml\n`;
out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${files.flatMap((f) => ['en', 'bn'].map((l) => `<url><loc>${address(l, f)}</loc><xhtml:link rel="alternate" hreflang="en" href="${address('en', f)}"/><xhtml:link rel="alternate" hreflang="bn" href="${address('bn', f)}"/></url>`)).join('\n')}
</urlset>
`;

// Refuse to publish a broken link, a missing file, a duplicate id or a leftover placeholder.
const problems = [];
for (const [file, html] of Object.entries(out)) {
  if (!html.startsWith('<!DOCTYPE')) continue;
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => problems.push(`${file}: duplicate id ${x}`));
  if (/\[[A-Z][A-Z ]+\]|to be added|coming soon|undefined/i.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) problems.push(`${file}: placeholder text`);
  for (const [, ref] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(ref)) continue;
    const url = new URL(base && ref.startsWith(`${base}/`) ? ref.slice(base.length) : ref, `http://x/${file}`);
    const path = decodeURI(url.pathname).slice(1).replace(/(^|\/)$/, '$1index.html');
    if (!out[path] && !existsSync(path)) problems.push(`${file}: missing ${ref}`);
    else if (url.hash && !(out[path] || '').includes(`id="${url.hash.slice(1)}"`)) problems.push(`${file}: no target for ${ref}`);
  }
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
for (const [file, text] of Object.entries(out)) {
  if (!existsSync(file) || readFileSync(file, 'utf8') !== text) { writeFileSync(file, text); console.log('wrote', file); }
}
console.log(`${files.length * 2} pages checked`);
