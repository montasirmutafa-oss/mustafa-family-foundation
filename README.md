# Mustafa Family Foundation website

The site at [montasirmutafa-oss.github.io/mustafa-family-foundation](https://montasirmutafa-oss.github.io/mustafa-family-foundation/), in English and Bangla (`bn/`). To move it to another address, change `url` in `src/config.mjs` and rebuild.

It is plain HTML, CSS and JavaScript. The finished pages are committed, so any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages) can serve this folder with no build command.

## Changing something

Don't edit the `.html` files. They are generated and will be overwritten. Edit the source, then run this (Node 18 or later, nothing to install):

```bash
node build.mjs
```

| To change | Edit |
| --- | --- |
| Email, phone, bKash number, social links, form delivery | `src/config.mjs` |
| bKash account name, registration number (shown once filled in) | `src/config.mjs` |
| More paragraphs about the founder | `founderBio` in `src/config.mjs` |
| Any wording, in either language | `src/pages.mjs`, where each line is `t('English', 'বাংলা')` |
| Header, footer, page metadata | `build.mjs` |
| Motifs | `src/motifs.mjs` |
| Colours, type, layout | `css/style.css` |

The build stops and explains if a link is broken, a translation is missing or placeholder text is left in.

## One-page version

`node build.mjs --hosted <folder>` writes the whole site as a single document plus its assets, for hosts that serve only one page. This is how the claude.ai preview is made.

## Receiving form messages

As supplied, the three forms (contact, donation notice, partnership) write the message out, then let the visitor send it by text message or email, or copy it. To have messages delivered directly:

1. Create a form at [Formspree](https://formspree.io), or any service that accepts JSON.
2. Paste its URL into `formEndpoint` in `src/config.mjs`.
3. Run `node build.mjs`, publish, and send yourself a test message.

Visitors then see "Sent" only when the service confirms it.

## Previewing

```bash
python3 -m http.server 8000
```

On Windows, `serve.ps1` does the same on port 8085.

## The design

The pattern is drawn from *nakshi kantha*, the quilts Bengali families sew from old saris. `js/kantha.js` sews it in the browser: rows of running stitch echo outward from each motif and text block, as they do in a real kantha. The lotus has 23 petals, for the 23rd anniversary the foundation was started to honour. It is not animated for visitors who ask for reduced motion.

`images/founder.webp` (and the cropped `founder-face.webp`) is `founder.png` with its orange backdrop changed to the brand gold. `images/share-*.jpg` are the previews shown when a link is shared.

Fonts are Alata and Anek Bangla, both under the SIL Open Font License (see `fonts/`).

## The story on the home page

`js/tale.js` pins one cloth to the screen and re-sews it as the visitor scrolls. The words and pictures are ordinary HTML in `src/pages.mjs` (`beats`), so they still show in order without JavaScript or on a phone turned sideways. `plan` in `js/tale.js` sets how long each part lasts. The globe's land points come from Natural Earth (public domain).
