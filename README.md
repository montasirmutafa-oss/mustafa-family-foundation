# Mustafa Family Foundation — Website Documentation

Official production website for **Mustafa Family Foundation** ([mustafafamilyfoundation.com](https://mustafafamilyfoundation.com)).

The Mustafa Family Foundation was founded on **22 September 2023** by **Montasir Mustafa** to commemorate the **23rd wedding anniversary of Didarul Mustafa and Rokshan Ara Begum**. The website represents a family commitment to extending compassion beyond the home and creating positive, lasting impact through education, food assistance, winter relief, healthcare aid, and community empowerment initiatives across Bangladesh and beyond.

---

## 📁 Directory Structure

```
mustafa-family-foundation/
├── index.html            # Home page (Hero, Why We Exist, Timeline, Programs Preview, Impact, CTA)
├── about.html            # About Us (Mission, Vision, Core Values, 22 Sept 2023 Story, Founder Montasir Mustafa)
├── programs.html         # Our Programs (Filterable tabs for Education, Food, Winter, Healthcare, Relief)
├── get-involved.html     # Get Involved & Donate (Donation options, volunteer avenues, FAQ accordion)
├── partnerships.html     # Partnership & Funding Requests (16-field application form for NGOs/individuals)
├── contact.html          # Contact Us (Editable contact details & validated contact form)
├── css/
│   └── style.css         # Complete design system (Dark Green #112A12, Gold #EEBA2B, Alata & Inter fonts)
├── js/
│   └── main.js           # Navigation, sticky header, scroll reveal, counters, tabs, accordions, form validation
├── images/
│   ├── logo.png          # Foundation Logo asset (Primary brand emblem)
│   ├── founder.png       # Founder Montasir Mustafa portrait
│   ├── hero-bg.svg       # Hero background graphic
│   ├── anniversary.svg  # 23rd Wedding Anniversary graphic
│   ├── education.svg    # Educational Support illustration
│   ├── food-assistance.svg # Food Assistance illustration
│   ├── winter-support.svg  # Winter Relief illustration
│   ├── healthcare.svg   # Healthcare Aid illustration
│   ├── humanitarian.svg # Humanitarian Aid illustration
│   └── community.svg    # Community Initiatives illustration
├── assets/
│   └── favicon.svg       # SVG Favicon icon
└── README.md             # Maintainer documentation
```

---

## 🚀 Running Locally

Because this website uses clean, vanilla HTML5, CSS3, and JavaScript, no complex build tools or `node_modules` are required.

### Option 1: Python HTTP Server (Built-in)
```bash
python -m http.server 8000
```
Open [http://localhost:8000](http://localhost:8000) in your browser.

### Option 2: Node.js Serve
```bash
npx serve .
```

---

## 🖼️ Replacing Images & Logo

### Logo Replacement
- Replace `images/logo.png` with your high-resolution PNG or SVG logo.
- Header logo height is styled cleanly in `css/style.css` (`.brand-logo img`).

### Founder Photograph
- Replace `images/founder.png` with your updated portrait of **Montasir Mustafa**.

### Program & Section Photographs
Every section needing photos contains clear HTML comments for easy identification:
- `<!-- REPLACE: hero background image -->`
- `<!-- REPLACE: why we exist section image -->`
- `<!-- REPLACE: about section image -->`
- `<!-- REPLACE: founder portrait -->`
- `<!-- REPLACE: education program image -->`
- `<!-- REPLACE: food assistance program image -->`
- `<!-- REPLACE: winter clothing distribution image -->`
- `<!-- REPLACE: healthcare initiative image -->`
- `<!-- REPLACE: humanitarian program image -->`

---

## ✏️ Editing Contact & Social Information

Contact placeholders are structured uniformly in `index.html`, `about.html`, `programs.html`, `get-involved.html`, `partnerships.html`, and `contact.html`.

Search and replace the following exact string placeholders when real details become available:
- `[CONTACT EMAIL]` &rarr; e.g. `contact@mustafafamilyfoundation.com`
- `[PHONE NUMBER]` &rarr; e.g. `+880 1700-000000`
- `[ADDRESS]` &rarr; e.g. `Dhaka / Chattogram, Bangladesh`
- `[Social links to be added]` &rarr; Add URLs to Facebook, LinkedIn, YouTube, Instagram

---

## 📊 Updating Impact Statistics

Impact numbers on `index.html` use animated counters with HTML data attributes:

```html
<div class="impact-number"><span class="count-up" data-target="500">0</span>+</div>
<div class="impact-label">Families Supported</div>
```

Change `data-target="500"` to any number you wish to animate automatically as the visitor scrolls into view.

---

## 💳 Connecting the Donation Payment System

In `get-involved.html`, locate `<!-- REPLACE: donation/payment information -->`.

To connect mobile financial services or an online payment gateway:
1. Update bKash / Nagad merchant or personal numbers in the designated card box.
2. Update Bank Wire Transfer account numbers.
3. For SSLCommerz, Shurjopay, Stripe, or PayPal, embed their payment button script or redirect link directly inside the primary CTA button.

---

## 📩 Connecting Contact & Partnership Request Forms

Forms in `contact.html` and `partnerships.html` use frontend client-side validation built into `js/main.js`.

To connect them to a server backend without writing backend code:

### Option A: Formspree / Web3Forms
In `contact.html` and `partnerships.html`, set the form action:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option B: Netlify Forms
Add `netlify` to the form element:
```html
<form name="partnership-request" method="POST" data-netlify="true">
```

### Option C: Custom Node.js / PHP / Python Backend
In `js/main.js`, locate the `TODO: BACKEND / API INTEGRATION POINT` comment inside `initForms()` and replace the simulated `setTimeout` with a standard `fetch('/api/submit', { method: 'POST', body: data })` call.

---

## 🌐 Deploying to Production

This static website can be deployed instantly to any host:

### Vercel / Netlify / Cloudflare Pages
1. Push this repository to GitHub or GitLab.
2. Connect your repository to Vercel or Netlify.
3. Set root directory to `./` (No build command required).
4. Assign custom domain: `mustafafamilyfoundation.com`.

---

## 🛡️ License & Copyright

© 2026 Mustafa Family Foundation. All rights reserved.
