// Builds the English pages in this folder and the Bangla pages in bn/.
// Needs Node 18 or later and nothing else:  node build.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import config from './src/config.mjs';
import { M_PATH, mark } from './src/motifs.mjs';
import { pages, uiText } from './src/pages.mjs';

const now = new Date();
const since = now.getFullYear() - 2023 - (now < new Date(now.getFullYear(), 8, 22) ? 1 : 0);
const c = { ...config, since, socials: Object.entries(config.social).filter(([, u]) => u) };
const files = Object.keys(pages);
const address = (lang, file) => `${c.url}/${lang === 'bn' ? 'bn/' : ''}${file === 'index.html' ? '' : file}`;

function render(file, lang) {
  const t = (en, bn) => {
    if (!en || !bn) throw new Error(`Missing translation in ${file}: ${en || bn}`);
    return lang === 'bn' ? bn : en;
  };
  const page = pages[file](t, c);
  const up = lang === 'bn' ? '../' : '';
  const name = t('Mustafa Family Foundation', 'মোস্তফা ফ্যামিলি ফাউন্ডেশন');
  const full = file === 'index.html' ? page.title : `${page.title} | ${name}`;
  const nav = [
    ['about.html', t('About', 'পরিচিতি')], ['programs.html', t('Programs', 'কার্যক্রম')],
    ['get-involved.html', t('Get involved', 'যুক্ত হোন')], ['partnerships.html', t('Partnerships', 'অংশীদারত্ব')],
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
<link rel="stylesheet" href="${up}css/style.css">
<script type="application/ld+json">${JSON.stringify(org)}</script>
</head>
<body data-email="${c.email}" data-endpoint="${c.formEndpoint}">
<a class="skip" href="#main">${t('Skip to content', 'মূল অংশে যান')}</a>
<header class="head"><div class="wrap">
  ${brand}
  <button class="menu" type="button" aria-expanded="false" aria-controls="nav">${t('Menu', 'মেনু')}</button>
  <nav class="nav" id="nav" aria-label="${t('Main', 'প্রধান')}">
    ${nav.map(([h, l]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${l}</a>`).join('\n    ')}
    ${other}
    <a class="btn gold" href="get-involved.html#donate">${t('Donate', 'দান করুন')}</a>
  </nav>
</div></header>
<main id="main" tabindex="-1">${body}
</main>
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div>${brand}<p class="measure">${t('Started on 22 September 2023 in honour of Didarul Mustafa and Rokshan Ara Begum.', '২০২৩ সালের ২২ সেপ্টেম্বর দিদারুল মোস্তফা ও রোকশান আরা বেগমের সম্মানে যাত্রা শুরু।')}</p></div>
    <div><h2>${t('Foundation', 'ফাউন্ডেশন')}</h2><ul>${nav.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
    <div><h2>${t('Programs', 'কার্যক্রম')}</h2><ul>${[['education', t('Education', 'শিক্ষা')], ['food-assistance', t('Food', 'খাদ্য')], ['winter-support', t('Winter', 'শীত')], ['healthcare', t('Healthcare', 'স্বাস্থ্য')], ['humanitarian', t('Emergencies', 'দুর্যোগ')], ['community', t('Community', 'সমাজ')]].map(([h, l]) => `<li><a href="programs.html#${h}">${l}</a></li>`).join('')}</ul></div>
    <div><h2>${t('Contact', 'যোগাযোগ')}</h2><ul><li><a href="mailto:${c.email}">${c.email}</a></li><li><a href="tel:${c.phoneIntl}">${c.phone}</a></li><li>${t('Chattogram, Bangladesh', 'চট্টগ্রাম, বাংলাদেশ')}</li>${c.socials.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul></div>
  </div>
  <p class="foot-end">© ${t(now.getFullYear(), String(now.getFullYear()).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]))} ${name}</p>
</div></footer>
<script type="application/json" id="ui-text">${JSON.stringify(uiText(t, c)).replaceAll('<', '\\u003c')}</script>
<script src="${up}js/main.js" defer></script>
${body.includes('data-cloth') ? `<script src="${up}js/kantha.js" defer></script>\n` : ''}</body>
</html>
`;
}

mkdirSync('bn', { recursive: true });
const out = {};
for (const file of files) {
  out[file] = render(file, 'en');
  out[`bn/${file}`] = render(file, 'bn');
}
out['404.html'] = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found | Mustafa Family Foundation</title><meta name="robots" content="noindex"><link rel="icon" href="/assets/favicon.svg"><link rel="stylesheet" href="/css/style.css"></head>
<body><main class="wrap band stack"><a class="brand" href="/">${mark()}<span>Mustafa Family<br>Foundation</span></a><h1>We can’t find that page</h1><p class="lead">It may have moved. Try the <a href="/">home page</a> or <a href="/contact.html">contact us</a>.</p><p class="lead" lang="bn">পাতাটি খুঁজে পাওয়া যায়নি। <a href="/bn/">মূল পাতায় ফিরে যান</a>।</p></main></body></html>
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
    const url = new URL(ref, `http://x/${file}`);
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
