// All page content. Every string is written t('English', 'বাংলা').
import { motif } from './motifs.mjs';

const programs = (t) => [
  {
    id: 'education', cloth: 'gold', art: 'education', give: 'education',
    name: t('Education', 'শিক্ষা'),
    title: t('School support and scholarships', 'শিক্ষা সহায়তা ও বৃত্তি'),
    short: t('Tuition, exam fees, books and uniforms that keep students in school.', 'টিউশন ও পরীক্ষার ফি, বই আর পোশাক, যাতে পড়াশোনা থেমে না যায়।'),
    long: t('When money runs short, school is often the first thing a family gives up. We cover the costs that would otherwise push a capable student out of the classroom.', 'টাকার টান পড়লে অনেক পরিবারে সবার আগে বন্ধ হয় পড়াশোনা। যে খরচের কারণে একজন সম্ভাবনাময় শিক্ষার্থী স্কুল ছাড়তে বাধ্য হয়, আমরা সেই খরচ বহন করি।'),
    what: t('Tuition grants, exam fees, textbooks, uniforms and learning materials', 'টিউশন অনুদান, পরীক্ষার ফি, পাঠ্যবই, স্কুলের পোশাক ও শিক্ষা উপকরণ'),
    who: t('Primary, secondary and vocational students in under-resourced areas', 'সুবিধাবঞ্চিত এলাকার প্রাথমিক, মাধ্যমিক ও কারিগরি শিক্ষার্থী'),
    cta: t('Donate to education', 'শিক্ষায় দান করুন'),
  },
  {
    id: 'food-assistance', cloth: 'red', art: 'food', give: 'food',
    name: t('Food', 'খাদ্য'),
    title: t('Food assistance', 'খাদ্য সহায়তা'),
    short: t('Ration packs of staple food for families who are running short.', 'যেসব পরিবারে খাবারের টানাটানি, তাদের জন্য নিত্যপ্রয়োজনীয় খাদ্যের প্যাকেট।'),
    long: t('No family should go to bed hungry. We deliver packs of nutritious staples to households that cannot count on their next meal.', 'কোনো পরিবারকেই যেন না খেয়ে ঘুমাতে না হয়। যাদের পরের বেলার খাবারের নিশ্চয়তা নেই, তাদের ঘরে আমরা পুষ্টিকর খাদ্যসামগ্রী পৌঁছে দিই।'),
    what: t('Monthly dry ration packs, staple food supplies and seasonal food distributions', 'মাসিক শুকনো খাবারের প্যাকেট, নিত্যপ্রয়োজনীয় খাদ্যসামগ্রী ও মৌসুমি খাদ্য বিতরণ'),
    who: t('Low-income families, older people, widows and daily wage earners', 'স্বল্প আয়ের পরিবার, প্রবীণ, বিধবা নারী ও দিনমজুর'),
    cta: t('Donate to food assistance', 'খাদ্য সহায়তায় দান করুন'),
  },
  {
    id: 'winter-support', cloth: 'leaf', art: 'winter', give: 'winter',
    name: t('Winter', 'শীত'),
    title: t('Winter clothing and blankets', 'শীতবস্ত্র ও কম্বল'),
    short: t('Blankets, jackets and sweaters for people facing the cold without them.', 'শীতে যাদের গরম কাপড় নেই, তাদের জন্য কম্বল, জ্যাকেট ও সোয়েটার।'),
    long: t('Winter is dangerous for people in rural areas and people without homes when they have no warm clothing. Each season we hand out what they need to get through it.', 'গরম কাপড় না থাকলে গ্রামাঞ্চলের ও গৃহহীন মানুষের জন্য শীত বিপজ্জনক হয়ে ওঠে। প্রতি মৌসুমে আমরা তাদের হাতে শীত পার করার প্রয়োজনীয় জিনিস তুলে দিই।'),
    what: t('Heavy fleece blankets, winter jackets, sweaters and other warm layers', 'ভারী কম্বল, শীতের জ্যাকেট, সোয়েটার ও অন্যান্য গরম কাপড়'),
    who: t('Infants, young children, older people and people without homes', 'নবজাতক, শিশু, প্রবীণ ও গৃহহীন মানুষ'),
    cta: t('Donate to winter relief', 'শীতার্তদের জন্য দান করুন'),
  },
  {
    id: 'healthcare', cloth: 'blue', art: 'healthcare', give: 'healthcare',
    name: t('Healthcare', 'স্বাস্থ্য'),
    title: t('Medical bills and medicine', 'চিকিৎসা ব্যয় ও ওষুধ'),
    short: t('Help with urgent treatment, tests and prescriptions.', 'জরুরি চিকিৎসা, পরীক্ষা-নিরীক্ষা ও ওষুধের খরচে সহায়তা।'),
    long: t('One hospital bill can push a family into poverty. We help with the cost, and the arrangements, of urgent treatment.', 'হাসপাতালের একটি বিলই একটি পরিবারকে দারিদ্র্যের দিকে ঠেলে দিতে পারে। জরুরি চিকিৎসার খরচ ও ব্যবস্থাপনায় আমরা পাশে থাকি।'),
    what: t('Emergency medical bills, prescription medicine and diagnostic tests', 'জরুরি চিকিৎসার বিল, প্রেসক্রিপশনের ওষুধ ও রোগ নির্ণয়ের পরীক্ষা'),
    who: t('People with a sudden illness or injury and no medical cover', 'হঠাৎ অসুস্থ বা আহত মানুষ, যাদের চিকিৎসা খরচের কোনো ব্যবস্থা নেই'),
    cta: t('Donate to healthcare', 'চিকিৎসা সহায়তায় দান করুন'),
  },
  {
    id: 'humanitarian', cloth: 'forest', art: 'humanitarian', give: 'humanitarian',
    name: t('Emergencies', 'দুর্যোগ'),
    title: t('Emergency relief', 'জরুরি ত্রাণ'),
    short: t('Clean water, hygiene kits and shelter after floods and storms.', 'বন্যা ও ঝড়ের পর বিশুদ্ধ পানি, স্বাস্থ্যসুরক্ষা সামগ্রী ও আশ্রয়।'),
    long: t('When a flood or storm hits, the first days matter most. We send relief packs that cover safety, shelter and the basics of survival.', 'বন্যা বা ঝড়ের পর প্রথম কয়েকটা দিনই সবচেয়ে গুরুত্বপূর্ণ। নিরাপত্তা, আশ্রয় ও বেঁচে থাকার জরুরি সামগ্রী নিয়ে আমরা ত্রাণ পাঠাই।'),
    what: t('Hygiene kits, temporary shelter and clean drinking water', 'স্বাস্থ্যসুরক্ষা সামগ্রী, অস্থায়ী আশ্রয় ও বিশুদ্ধ খাবার পানি'),
    who: t('Communities hit by monsoon floods, storms and other emergencies', 'বর্ষার বন্যা, ঝড় ও অন্যান্য দুর্যোগে ক্ষতিগ্রস্ত মানুষ'),
    cta: t('Donate to emergency relief', 'জরুরি ত্রাণে দান করুন'),
  },
  {
    id: 'community', cloth: 'gold', art: 'community',
    name: t('Community', 'সমাজ'),
    title: t('Community projects', 'সামাজিক উদ্যোগ'),
    short: t('Tube wells and skills workshops, built with local partners.', 'স্থানীয় সহযোগীদের সঙ্গে নলকূপ স্থাপন ও দক্ষতা প্রশিক্ষণ।'),
    long: t('Some needs are best met by the people who live with them. We work with local leaders and social enterprises on projects that a community can carry on by itself.', 'কিছু সমস্যার সবচেয়ে ভালো সমাধান জানেন সেখানকার মানুষই। স্থানীয় নেতৃত্ব ও সামাজিক উদ্যোগের সঙ্গে আমরা এমন কাজ করি, যা এলাকার মানুষ নিজেরাই চালিয়ে নিতে পারেন।'),
    what: t('Clean-water tube wells, vocational workshops and local development', 'বিশুদ্ধ পানির নলকূপ, কারিগরি প্রশিক্ষণ ও স্থানীয় উন্নয়ন'),
    who: t('Rural villages and community centres', 'গ্রাম ও কমিউনিটি সেন্টার'),
    cta: t('Propose a project', 'প্রকল্প প্রস্তাব করুন'),
  },
];

// How to give, and who is asking. Account details appear once they are in config.mjs.
const steps = (t, c) => `<ol class="steps">
  <li>${t(`In the bKash app${c.bkashOption ? `, tap <strong>${c.bkashOption}</strong>, then` : ''} enter <strong>${c.bkash}</strong>.${c.bkashOption === 'Send Money' ? ' It is a personal account, so Payment will not work.' : ''}`, `বিকাশ অ্যাপে ${c.bkashOption ? `<strong>${c.bkashOption === 'Send Money' ? 'সেন্ড মানি' : 'পেমেন্ট'}</strong> চাপুন, তারপর ` : ''}<strong>${c.bkash}</strong> নম্বরটি দিন।${c.bkashOption === 'Send Money' ? ' এটি পার্সোনাল অ্যাকাউন্ট, তাই পেমেন্ট অপশনে কাজ হবে না।' : ''}`)}</li>
  ${c.bkashName ? `<li>${t(`Check that the account name is <strong>${c.bkashName}</strong>.`, `অ্যাকাউন্টের নাম <strong>${c.bkashName}</strong> কি না, মিলিয়ে নিন।`)}</li>` : ''}
  <li>${t('Enter the amount and confirm. Never share your PIN or a one-time code with anyone, including us.', 'টাকার পরিমাণ দিয়ে নিশ্চিত করুন। পিন বা ওটিপি কাউকে বলবেন না, আমাদেরও না।')}</li>
  <li>${t('Keep the transaction ID and tell us which program it is for.', 'লেনদেন নম্বরটি (TrxID) রেখে দিন, আর কোন কার্যক্রমের জন্য দিলেন আমাদের জানান।')}</li>
</ol>`;
const vouch = (t, c) => `<div class="vouch">
  <img src="images/founder-face.webp" width="320" height="320" alt="">
  <div><p><strong>${t('Montasir Mustafa', 'মোনতাসির মোস্তফা')}</strong><br>${t('Founder and Managing Director', 'প্রতিষ্ঠাতা ও ব্যবস্থাপনা পরিচালক')}</p>
  <p>${t(`This is also our phone number. If you would like to check before you give, <a href="tel:${c.phoneIntl}">call ${c.phone}</a> and ask.`, `এটি আমাদের ফোন নম্বরও। দানের আগে যাচাই করতে চাইলে <a href="tel:${c.phoneIntl}">${c.phone}</a> নম্বরে ফোন করে জেনে নিন।`)}</p></div>
</div>`;
const needHelp = (t, c) => `<section class="need" id="need-help"><div class="wrap split">
  <div class="stack"><h2>${t('Do you need help?', 'আপনার কি সাহায্য দরকার?')}</h2>
    <p class="lead">${t('Call us, or ask someone to call for you.', 'আমাদের ফোন করুন, কিংবা কাউকে দিয়ে ফোন করান।')}</p>
    <div class="actions"><a class="btn call" href="tel:${c.phoneIntl}">${t(`Call ${c.phone}`, `ফোন করুন ${c.phone}`)}</a><a href="contact.html?subject=Need-Help#contact-form">${t('Write to us instead', 'লিখে জানান')}</a></div></div>
  <div class="stack"><p>${t('It helps to have these ready:', 'এই তথ্যগুলো হাতের কাছে রাখলে সুবিধা হবে:')}</p>
    <ul class="ready"><li>${t('who needs help, and where they are', 'কার সাহায্য দরকার, তিনি কোথায় আছেন')}</li><li>${t('what has happened and what is needed', 'কী হয়েছে, কী প্রয়োজন')}</li><li>${t('a phone number we can call back', 'যে নম্বরে আমরা ফোন করতে পারব')}</li></ul>
    <p>${t('We can’t help in every case. If someone’s life is in danger, call <a href="tel:999">999</a> first.', 'সব ক্ষেত্রে আমরা সাহায্য করতে পারি না। কারও জীবন ঝুঁকিতে থাকলে আগে <a href="tel:999">৯৯৯</a> নম্বরে ফোন করুন।')}</p></div>
</div></section>`;

const cloth = '<canvas aria-hidden="true"></canvas>';
const title = (colour, art, h1, lead) => `
<section class="title cloth c-${colour}${colour === 'gold' || colour === 'leaf' ? '' : ' on-dark'}" data-cloth>${cloth}
  <div class="wrap">
    <div class="stack" data-flat="14"><h1>${h1}</h1><p class="lead">${lead}</p></div>
    ${motif(art)}
  </div>
</section>`;

const field = (t, o) => {
  const { id, name, label, type = 'text', half, required = true, hint, err, options, auto, rows, mode, kind, either } = o;
  const attrs = `id="${id}" name="${name}" data-label="${label}"${required ? ' required' : ''}${auto ? ` autocomplete="${auto}"` : ''}${mode ? ` inputmode="${mode}"` : ''}${kind ? ` data-kind="${kind}"` : ''} aria-describedby="${hint ? `${id}-hint ` : ''}${id}-err"`;
  const optional = required || either ? '' : ` <small>${t('(optional)', '(ঐচ্ছিক)')}</small>`;
  const control = options
    ? `<select ${attrs}>${options.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>`
    : rows ? `<textarea ${attrs} rows="${rows}"></textarea>` : `<input type="${type}" ${attrs}>`;
  return `<div class="field${half ? ' half' : ''}"><label for="${id}">${label}${optional}</label>${hint ? `<p class="hint" id="${id}-hint">${hint}</p>` : ''}${control}<span class="err" id="${id}-err" data-msg="${err || ''}"></span></div>`;
};
const formEnd = (t, c, label) => `
<div><button class="btn" type="submit">${c.formEndpoint ? label : t('Continue', 'এগিয়ে যান')}</button></div>
${c.formEndpoint ? '' : `<p class="hint">${t('Next, choose text message or email to send it.', 'এরপর এসএমএস বা ইমেইল, যেভাবে পাঠাতে চান বেছে নিন।')}</p>`}
<div class="result" tabindex="-1" role="status" hidden></div>`;
const choose = (t) => ['', t('Choose one', 'একটি বেছে নিন')];

export const pages = {
  'index.html': (t, c) => {
    const list = programs(t);
    return {
      title: t('Mustafa Family Foundation: help for families in Bangladesh', 'মোস্তফা ফ্যামিলি ফাউন্ডেশন: বাংলাদেশের পরিবারগুলোর পাশে'),
      desc: t('A family-run nonprofit in Chattogram helping families in Bangladesh with school costs, food, winter clothing, medical bills and emergency relief.', 'চট্টগ্রামভিত্তিক পারিবারিক অলাভজনক সংগঠন। শিক্ষা, খাদ্য, শীতবস্ত্র, চিকিৎসা ও জরুরি ত্রাণ নিয়ে বাংলাদেশের পরিবারগুলোর পাশে।'),
      body: `
<section class="hero cloth c-forest on-dark" data-cloth="intro">${cloth}
  <div class="wrap">
    <div class="text stack" data-flat="18">
      <h1>${t('Help for families in Bangladesh, begun as an anniversary gift', 'বিপদে-আপদে পরিবারগুলোর পাশে')}</h1>
      <p class="lead measure">${t('In 2023 Montasir Mustafa marked his parents’ 23rd wedding anniversary by starting a foundation. It helps with school, food, warm clothing, medical bills and emergency relief.', '২০২৩ সালে বাবা-মায়ের ২৩তম বিবাহবার্ষিকীতে মোনতাসির মোস্তফা এই ফাউন্ডেশন শুরু করেন। শিক্ষা, খাদ্য, শীতবস্ত্র, চিকিৎসা ও জরুরি ত্রাণ নিয়ে আমরা বাংলাদেশের পরিবারগুলোর পাশে আছি।')}</p>
      <div class="actions"><a class="btn gold" href="get-involved.html#donate">${t('Donate', 'দান করুন')}</a><a href="#need-help">${t('I need help', 'আমার সাহায্য দরকার')}</a></div>
    </div>
    ${motif('lotus')}
  </div>
</section>

<section class="pay leaf" aria-labelledby="give">
  <div class="cloth c-gold" data-cloth>${cloth}
    <div data-flat="16"><h2 id="give" class="lead" style="font-family:var(--text);font-weight:600">${t('Donate by bKash', 'বিকাশে দান করুন')}</h2><span class="number">${c.bkash}</span></div>
    <button class="btn" type="button" data-copy="${c.bkash}" data-flat="8">${t('Copy number', 'নম্বর কপি করুন')}</button>
  </div>
  <div class="stack" style="align-self:center">
    <p class="lead">${t('All of it goes to the programs. The founding family pays the running costs.', 'পুরোটাই যায় কার্যক্রমে। পরিচালন ব্যয় বহন করে প্রতিষ্ঠাতা পরিবার।')}</p>
    ${vouch(t, c)}
    <p><a href="get-involved.html#donate">${t('How to donate, step by step', 'কীভাবে দান করবেন, ধাপে ধাপে')}</a></p>
  </div>
</section>

<section class="band" aria-labelledby="work">
  <div class="wrap intro">
    <h2 id="work">${t('Where the help goes', 'সহায়তা যেখানে পৌঁছায়')}</h2>
    <p class="lead">${t('Some of it is needed tonight: a meal, a blanket, a hospital bill. Some of it takes years, like seeing a student through school.', 'কিছু সহায়তা দরকার আজ রাতেই: এক বেলার খাবার, একটি কম্বল, হাসপাতালের বিল। আবার কিছু কাজে লাগে বছরের পর বছর, যেমন একজন শিক্ষার্থীর পড়াশোনা শেষ করানো।')}</p>
  </div>
  <div class="quilt">
    ${list.map((p) => `<a class="patch cloth c-${p.cloth}" data-cloth href="programs.html#${p.id}">${cloth}${motif(p.art)}<div class="patch-text" data-flat="10"><h3>${p.title}</h3><p>${p.short}</p></div></a>`).join('\n    ')}
  </div>
</section>

${needHelp(t, c)}

<section class="wrap band" aria-labelledby="story">
  <div class="split">
    <h2 id="story">${t('Twenty-three years, then a gift', 'তেইশ বছর, তারপর একটি উপহার')}</h2>
    <div class="stack">
      <p class="lead">${t('Didarul Mustafa and Rokshan Ara Begum reached their 23rd wedding anniversary on 22 September 2023. Instead of a party, the family started something that would last longer than an evening.', '২০২৩ সালের ২২ সেপ্টেম্বর ছিল দিদারুল মোস্তফা ও রোকশান আরা বেগমের ২৩তম বিবাহবার্ষিকী। অনুষ্ঠানের বদলে পরিবারটি এমন কিছু শুরু করে, যা এক সন্ধ্যার চেয়ে অনেক বেশি দিন টিকে থাকবে।')}</p>
      <p><a href="about.html#founding-story">${t('Read the founding story', 'শুরুর গল্প পড়ুন')}</a></p>
    </div>
  </div>
  <ol class="years" aria-hidden="true">${'<li></li>'.repeat(23)}<li class="gift">${motif('lotus')}</li>${'<li class="since"></li>'.repeat(c.since)}</ol>
  <div class="years-key"><p>${t('One stitch for each of 23 years of marriage', 'দাম্পত্যের ২৩ বছরের প্রতিটির জন্য একটি ফোঁড়')}</p><p>${t('One for each year of the foundation', 'ফাউন্ডেশনের প্রতি বছরের জন্য একটি')}</p></div>
</section>

<section class="gift cloth c-blue on-dark" data-cloth>${cloth}<div class="wrap">
  <div class="stack" data-flat="16"><h2>${t('Celebrating an anniversary?', 'সামনে বিবাহবার্ষিকী?')}</h2><p class="lead">${t('Stitch a card with a petal for every year, and give in their honour.', 'প্রতি বছরের জন্য একটি পাপড়ি দিয়ে কার্ড বানান, আর তাঁদের সম্মানে দান করুন।')}</p><p><a class="btn gold" href="gift.html">${t('Make a card', 'কার্ড বানান')}</a></p></div>
  ${motif('lotus')}
</div></section>

<section class="band"><div class="wrap ways" style="margin-top:0">
  <div><h2>${t('Volunteer', 'স্বেচ্ছাসেবক হোন')}</h2><p class="measure" style="margin-top:.8rem">${t('Help hand out winter clothing and food, or join a community survey.', 'শীতবস্ত্র ও খাবার বিতরণে হাত লাগান, কিংবা মাঠপর্যায়ের জরিপে অংশ নিন।')}</p><a href="contact.html?subject=Volunteer">${t('Offer your time', 'সময় দিতে চাই')}</a></div>
  <div><h2>${t('Work with us', 'একসঙ্গে কাজ করুন')}</h2><p class="measure" style="margin-top:.8rem">${t('NGOs, community groups and individuals can apply for funding or a joint project.', 'এনজিও, সামাজিক সংগঠন বা ব্যক্তি, সবাই তহবিল বা যৌথ প্রকল্পের জন্য আবেদন করতে পারেন।')}</p><a href="partnerships.html">${t('Send a proposal', 'প্রস্তাব পাঠান')}</a></div>
</div></section>`,
    };
  },

  'about.html': (t) => ({
    title: t('About us', 'আমাদের সম্পর্কে'),
    desc: t('How the Mustafa Family Foundation began on 22 September 2023, who runs it, and what it stands for.', '২০২৩ সালের ২২ সেপ্টেম্বর কীভাবে মোস্তফা ফ্যামিলি ফাউন্ডেশনের শুরু, কারা এটি চালান এবং কী তাদের আদর্শ।'),
    body: `${title('forest', 'lotus', t('A family looking after other families', 'এক পরিবার, আরও অনেক পরিবারের পাশে'), t('We are a nonprofit, non-governmental organisation based in Chattogram, working in Bangladesh.', 'আমরা চট্টগ্রামভিত্তিক একটি অলাভজনক বেসরকারি সংগঠন। কাজ করি বাংলাদেশের মানুষের জন্য।'))}
<section class="band" id="founding-story"><div class="wrap split">
  <h2>${t('How it began', 'যেভাবে শুরু')}</h2>
  <div class="stack">
    <p class="lead">${t('On 22 September 2023, Didarul Mustafa and Rokshan Ara Begum had been married for 23 years. Their son Montasir started the foundation that day in their honour.', '২০২৩ সালের ২২ সেপ্টেম্বর দিদারুল মোস্তফা ও রোকশান আরা বেগমের বিয়ের ২৩ বছর পূর্ণ হয়। সেদিনই তাঁদের সম্মানে ছেলে মোনতাসির এই ফাউন্ডেশন শুরু করেন।')}</p>
    <p>${t('The family could have held a celebration. They chose a lasting commitment to people in hardship instead, out of gratitude for what they had.', 'পরিবারটি চাইলে বড় করে উদ্‌যাপন করতে পারত। কিন্তু নিজেদের প্রাপ্তির প্রতি কৃতজ্ঞতা থেকে তারা বেছে নেয় কষ্টে থাকা মানুষের পাশে দাঁড়ানোর স্থায়ী অঙ্গীকার।')}</p>
    <p>${t('The stitching across this site comes from the nakshi kantha, the quilt Bengali families sew from old saris and give to the people they love. The lotus above has 23 petals.', 'এই ওয়েবসাইটজুড়ে যে সেলাই দেখছেন, তা এসেছে নকশি কাঁথা থেকে। পুরোনো শাড়ি দিয়ে বাংলার পরিবারগুলো এই কাঁথা সেলাই করে প্রিয়জনকে উপহার দেয়। ওপরের পদ্মটির পাপড়ি ২৩টি।')}</p>
  </div>
</div></section>
<section class="band leaf"><div class="wrap split">
  <div class="stack"><h2>${t('Our mission', 'আমাদের লক্ষ্য')}</h2><p class="lead">${t('To make a lasting difference in underprivileged communities through education, food, winter clothing, healthcare, emergency relief and community projects.', 'শিক্ষা, খাদ্য, শীতবস্ত্র, চিকিৎসা, জরুরি ত্রাণ ও সামাজিক উদ্যোগের মাধ্যমে সুবিধাবঞ্চিত মানুষের জীবনে স্থায়ী পরিবর্তন আনা।')}</p></div>
  <div class="stack"><h2>${t('Our vision', 'আমাদের স্বপ্ন')}</h2><p class="lead">${t('A future where everyone, whatever their background, can live with dignity, learn, stay healthy and build a better life for their family.', 'এমন এক ভবিষ্যৎ, যেখানে যেকোনো অবস্থার মানুষ মর্যাদা নিয়ে বাঁচতে, শিখতে, সুস্থ থাকতে এবং পরিবারের জন্য ভালো জীবন গড়তে পারে।')}</p></div>
</div></section>
<section class="band"><div class="wrap split">
  <img class="portrait" src="images/founder.webp" width="640" height="640" loading="lazy" alt="${t('Montasir Mustafa, smiling, with arms folded', 'হাসিমুখে হাত ভাঁজ করে দাঁড়িয়ে মোনতাসির মোস্তফা')}">
  <div class="stack">
    <h2>${t('Montasir Mustafa', 'মোনতাসির মোস্তফা')}</h2>
    <p>${t('Founder and Managing Director', 'প্রতিষ্ঠাতা ও ব্যবস্থাপনা পরিচালক')}</p>
    <blockquote>${t('“We believe that real gratitude is expressed through action. By building a family foundation, we aim to ensure that privilege is shared, hardship is eased, and opportunities are opened for children and families who need them most.”', '“আমরা বিশ্বাস করি, সত্যিকারের কৃতজ্ঞতা প্রকাশ পায় কাজের মধ্য দিয়ে। এই পারিবারিক ফাউন্ডেশনের মাধ্যমে আমরা চাই সুযোগ-সুবিধা ভাগাভাগি হোক, কষ্ট কমুক, আর যাদের সবচেয়ে বেশি প্রয়োজন সেই শিশু ও পরিবারগুলোর জন্য সুযোগের দুয়ার খুলুক।”')}</blockquote>
    <p>${t('Montasir sets the foundation’s direction and leads its work with partners and communities.', 'মোনতাসির ফাউন্ডেশনের দিকনির্দেশনা দেন এবং সহযোগী সংগঠন ও স্থানীয় মানুষের সঙ্গে কাজের নেতৃত্ব দেন।')}</p>
  </div>
</div></section>
<section class="band leaf"><div class="wrap">
  <h2>${t('What we hold ourselves to', 'যে মূল্যবোধ আমরা মেনে চলি')}</h2>
  <dl class="values">
    ${[
      [t('Compassion', 'সহমর্মিতা'), t('We start from what a person is going through.', 'একজন মানুষ কীসের মধ্য দিয়ে যাচ্ছেন, সেখান থেকেই আমাদের কাজ শুরু।')],
      [t('Dignity', 'মর্যাদা'), t('Help is given with respect, never in a way that costs someone their self-worth.', 'সহায়তা দিই সম্মানের সঙ্গে, কারও আত্মমর্যাদায় আঘাত না করে।')],
      [t('Opportunity', 'সুযোগ'), t('We back the schooling and healthcare that let people stand on their own.', 'যে শিক্ষা ও চিকিৎসা মানুষকে নিজের পায়ে দাঁড়াতে সাহায্য করে, আমরা তার পাশে থাকি।')],
      [t('Collaboration', 'সহযোগিতা'), t('We work with NGOs, local leaders and social enterprises to reach further.', 'আরও বেশি মানুষের কাছে পৌঁছাতে আমরা এনজিও, স্থানীয় নেতৃত্ব ও সামাজিক উদ্যোগের সঙ্গে কাজ করি।')],
      [t('Sustainability', 'স্থায়িত্ব'), t('Where we can, we choose projects that keep working after the first relief.', 'সম্ভব হলে এমন কাজ বেছে নিই, যার সুফল প্রথম সহায়তার পরও থেকে যায়।')],
      [t('Transparency', 'স্বচ্ছতা'), t('We keep receipts and records for what we spend.', 'আমরা যা খরচ করি, তার রসিদ ও হিসাব সংরক্ষণ করি।')],
    ].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('\n    ')}
  </dl>
</div></section>`,
  }),

  'programs.html': (t, c) => ({
    title: t('Programs', 'কার্যক্রম'),
    desc: t('What the foundation provides and who it is for: education, food, winter clothing, healthcare, emergency relief and community projects.', 'ফাউন্ডেশন কী দেয় এবং কাদের জন্য: শিক্ষা, খাদ্য, শীতবস্ত্র, চিকিৎসা, জরুরি ত্রাণ ও সামাজিক উদ্যোগ।'),
    body: `<div class="wrap" style="padding-block:clamp(3rem,6vw,5rem) 1.5rem">
  <h1>${t('Six ways we help', 'ছয়ভাবে আমরা পাশে থাকি')}</h1>
  <p class="lead measure" style="margin-top:1.2rem">${t('What each program provides, and who it is for.', 'কোন কার্যক্রমে কী দেওয়া হয়, আর তা কাদের জন্য।')}</p>
  <nav class="jump" aria-label="${t('Programs on this page', 'এই পাতার কার্যক্রম')}">${programs(t).map((p) => `<a href="#${p.id}">${p.name}</a>`).join('')}</nav>
</div>
${programs(t).map((p) => `<section class="program" id="${p.id}">
  <div class="cloth c-${p.cloth}" data-cloth>${cloth}${motif(p.art)}</div>
  <div class="body stack"><h2>${p.title}</h2><p class="lead">${p.long}</p>
    <dl class="facts"><div><dt>${t('What we provide', 'আমরা যা দিই')}</dt><dd>${p.what}</dd></div><div><dt>${t('Who it is for', 'যাদের জন্য')}</dt><dd>${p.who}</dd></div></dl>
    <p><a class="btn" href="${p.give ? `get-involved.html?program=${p.give}#donate` : 'partnerships.html'}">${p.cta}</a></p>
    ${p.give ? `<p class="ask">${t('Need this help yourself?', 'এই সহায়তা আপনার দরকার?')} <a href="tel:${c.phoneIntl}">${t(`Call ${c.phone}`, `ফোন করুন ${c.phone}`)}</a> ${t('or', 'অথবা')} <a href="contact.html?subject=Need-Help#contact-form">${t('write to us', 'লিখে জানান')}</a></p>` : ''}
  </div>
</section>`).join('\n')}
${needHelp(t, c)}`,
  }),

  'get-involved.html': (t, c) => ({
    title: t('Donate and get involved', 'দান করুন ও যুক্ত হোন'),
    desc: t('Donate to the Mustafa Family Foundation by bKash or bank transfer, sponsor a student, or volunteer.', 'বিকাশ বা ব্যাংকের মাধ্যমে মোস্তফা ফ্যামিলি ফাউন্ডেশনে দান করুন, একজন শিক্ষার্থীর দায়িত্ব নিন, কিংবা স্বেচ্ছাসেবক হোন।'),
    body: `
<section id="donate">
  <div class="cloth c-gold" data-cloth>${cloth}
    <div class="wrap bkash" style="padding-block:clamp(3rem,7vw,6rem)">
      <div class="stack" data-flat="16"><h1>${t('Donate by bKash', 'বিকাশে দান করুন')}</h1><span class="number">${c.bkash}</span></div>
      <button class="btn" type="button" data-copy="${c.bkash}" data-flat="8">${t('Copy number', 'নম্বর কপি করুন')}</button>
    </div>
  </div>
  <div class="wrap split band">
    <div class="stack"><h2>${t('How to send it', 'যেভাবে পাঠাবেন')}</h2>${steps(t, c)}</div>
    <div class="stack"><h2>${t('Who you are giving to', 'কাকে দিচ্ছেন')}</h2>
      ${vouch(t, c)}
      <p>${t('All of your donation goes to the programs, because the founding family pays the running costs. We keep photographs, receipts and recipient records for every distribution and scholarship payment.', 'আপনার দানের পুরোটাই যায় কার্যক্রমে, কারণ পরিচালন ব্যয় বহন করে প্রতিষ্ঠাতা পরিবার। প্রতিটি বিতরণ ও বৃত্তি প্রদানের ছবি, রসিদ ও গ্রহীতার তালিকা আমরা সংরক্ষণ করি।')}</p>
      ${c.registration ? `<p>${c.registration}</p>` : ''}</div>
  </div>
  <div class="wrap split" style="padding-bottom:var(--band)">
    <div class="stack"><h2>${t('After you send it', 'দানের কথা আমাদের জানান')}</h2>
      <p class="measure">${t('After you send your donation, let us know which program it is for and give us the transaction ID so we can match it.', 'টাকা পাঠানোর পর জানান কোন কার্যক্রমের জন্য দিলেন, সঙ্গে লেনদেন নম্বরটি (TrxID) দিন, যাতে আমরা মিলিয়ে নিতে পারি।')}</p>
      <h3 style="margin-top:2.5rem">${t('Bank transfer, or giving from abroad', 'ব্যাংক ট্রান্সফার বা বিদেশ থেকে দান')}</h3>
      <p class="measure">${t(`Email <a href="mailto:${c.email}?subject=Bank%20transfer">${c.email}</a> and we will send you the account details. We can’t take cards online yet.`, `<a href="mailto:${c.email}?subject=Bank%20transfer">${c.email}</a> ঠিকানায় ইমেইল করুন, আমরা অ্যাকাউন্টের তথ্য পাঠিয়ে দেব। অনলাইনে কার্ডে দান নেওয়ার ব্যবস্থা এখনো চালু হয়নি।`)}</p>
    </div>
    <form class="form" id="donation-form" data-form data-subject="${t('Donation sent', 'দান পাঠানো হয়েছে')}" action="mailto:${c.email}" method="post" enctype="text/plain" novalidate>
      ${field(t, { id: 'd-program', name: 'program', label: t('What is it for?', 'কোন কাজের জন্য?'), options: [['any', t('Wherever it is needed most', 'যেখানে সবচেয়ে বেশি প্রয়োজন')], ...programs(t).filter((p) => p.give).map((p) => [p.give, p.title])] })}
      ${field(t, { id: 'd-amount', name: 'amount', half: 1, mode: 'numeric', kind: 'amount', label: t('Amount (BDT)', 'পরিমাণ (টাকা)'), err: t('Enter the amount in numbers, like 500.', 'সংখ্যায় লিখুন, যেমন ৫০০।') })}
      ${field(t, { id: 'd-trx', name: 'transaction_id', half: 1, label: t('bKash transaction ID', 'বিকাশ লেনদেন নম্বর (TrxID)'), err: t('Enter the transaction ID from your bKash message.', 'বিকাশের মেসেজে থাকা লেনদেন নম্বরটি লিখুন।') })}
      ${field(t, { id: 'd-name', name: 'name', required: false, auto: 'name', label: t('Your name', 'আপনার নাম'), hint: t('Leave this blank to give anonymously.', 'নাম প্রকাশ না করতে চাইলে খালি রাখুন।') })}
      ${field(t, { id: 'd-honour', name: 'honour', required: false, label: t('In honour of', 'কার সম্মানে') })}
      ${formEnd(t, c, t('Tell us about your donation', 'দানের কথা জানান'))}
    </form>
  </div>
</section>
<section class="band leaf"><div class="wrap">
  <h2>${t('Other ways to help', 'সহায়তার অন্যান্য উপায়')}</h2>
  <div class="ways">
    <div><h3>${t('Sponsor a student', 'একজন শিক্ষার্থীর দায়িত্ব নিন')}</h3><p>${t('Cover one student’s tuition, books and uniform for a year.', 'একজন শিক্ষার্থীর এক বছরের টিউশন ফি, বই ও পোশাকের খরচ দিন।')}</p><a href="contact.html?subject=Scholarship-Sponsorship">${t('Ask about sponsorship', 'বিস্তারিত জানতে চাই')}</a></div>
    <div><h3>${t('Give for an anniversary', 'বিবাহবার্ষিকীতে দান')}</h3><p>${t('Donate in someone’s honour and make them a stitched card.', 'কারও সম্মানে দান করুন, সঙ্গে বানিয়ে দিন একটি নকশি কার্ড।')}</p><a href="gift.html">${t('Make a card', 'কার্ড বানান')}</a></div>
    <div><h3>${t('Volunteer', 'স্বেচ্ছাসেবক হোন')}</h3><p>${t('Help hand out winter clothing and food, or join a community survey.', 'শীতবস্ত্র ও খাবার বিতরণে হাত লাগান, কিংবা মাঠপর্যায়ের জরিপে অংশ নিন।')}</p><a href="contact.html?subject=Volunteer">${t('Offer your time', 'সময় দিতে চাই')}</a></div>
    <div><h3>${t('Partner with us', 'আমাদের সহযোগী হোন')}</h3><p>${t('NGOs, social enterprises and community groups can apply for funding or a joint project.', 'এনজিও, সামাজিক উদ্যোগ ও সংগঠন তহবিল বা যৌথ প্রকল্পের জন্য আবেদন করতে পারে।')}</p><a href="partnerships.html">${t('Send a proposal', 'প্রস্তাব পাঠান')}</a></div>
  </div>
</div></section>
<section class="band"><div class="wrap split">
  <h2>${t('Questions people ask', 'সাধারণ জিজ্ঞাসা')}</h2>
  <div>${[
    [t('How is my donation used?', 'আমার দান কীভাবে ব্যয় হয়?'), t('All of it is spent on the programs: textbooks, food, blankets and medical bills. The founding family pays the administrative costs personally.', 'পুরোটাই খরচ হয় কার্যক্রমে: পাঠ্যবই, খাবার, কম্বল ও চিকিৎসা বিলে। প্রশাসনিক খরচ প্রতিষ্ঠাতা পরিবার নিজেরাই বহন করে।')],
    [t('Can I donate from outside Bangladesh?', 'বাংলাদেশের বাইরে থেকে কি দান করা যায়?'), t('Yes. Email us and we will send you the details for an international transfer.', 'হ্যাঁ। আমাদের ইমেইল করুন, আন্তর্জাতিক ট্রান্সফারের তথ্য পাঠিয়ে দেব।')],
    [t('When do you need volunteers?', 'কখন স্বেচ্ছাসেবক দরকার হয়?'), t('We call for volunteers ahead of seasonal drives such as blanket distributions and flood relief. You can write to us at any time.', 'কম্বল বিতরণ বা বন্যার ত্রাণের মতো মৌসুমি কার্যক্রমের আগে আমরা স্বেচ্ছাসেবক আহ্বান করি। আপনি যেকোনো সময় আমাদের লিখতে পারেন।')],
    [t('Who can ask for funding?', 'কারা তহবিলের জন্য আবেদন করতে পারেন?'), t('Registered NGOs, social enterprises, community groups and individuals whose project fits one of our programs.', 'নিবন্ধিত এনজিও, সামাজিক উদ্যোগ, সামাজিক সংগঠন ও ব্যক্তি, যাঁদের প্রকল্প আমাদের কোনো কার্যক্রমের সঙ্গে মেলে।')],
  ].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>`,
  }),

  'gift.html': (t, c) => ({
    title: t('Make an anniversary card', 'বিবাহবার্ষিকীর কার্ড বানান'),
    desc: t('Make a stitched anniversary card with one petal for every year, and mark the day with a donation.', 'প্রতি বছরের জন্য একটি পাপড়ি দিয়ে বিবাহবার্ষিকীর নকশি কার্ড বানান, আর দিনটি উদ্‌যাপন করুন দান দিয়ে।'),
    body: `<section class="band maker"><div class="wrap split">
  <div>
    <h1>${t('Do what our family did', 'আমাদের পরিবারের মতোই করুন')}</h1>
    <p class="lead" style="margin-block:1.1rem 2rem">${t('This foundation was an anniversary gift. Mark someone’s day with a donation, and stitch them a card with one red petal for every year.', 'এই ফাউন্ডেশন ছিল একটি বিবাহবার্ষিকীর উপহার। আপনিও কারও বিশেষ দিনে দান করুন, আর বানিয়ে দিন একটি নকশি কার্ড, যেখানে প্রতি বছরের জন্য একটি লাল পাপড়ি।')}</p>
    <form class="form" id="card-form">
      ${field(t, { id: 'card-names', name: 'names', label: t('Who is it for?', 'কাদের জন্য?'), err: t('Add their names first.', 'আগে তাঁদের নাম লিখুন।') })}
      ${field(t, { id: 'card-years', name: 'years', half: 1, mode: 'numeric', label: t('Years together', 'একসঙ্গে কত বছর'), err: t('Enter a number from 1 to 100.', '১ থেকে ১০০-এর মধ্যে একটি সংখ্যা লিখুন।') })}
      ${field(t, { id: 'card-from', name: 'from', half: 1, required: false, label: t('From', 'কার পক্ষ থেকে') })}
      <fieldset><legend>${t('Cloth', 'কাপড়ের রং')}</legend><div class="swatches">${[['forest', t('Green', 'সবুজ')], ['blue', t('Blue', 'নীল')], ['gold', t('Gold', 'সোনালি')], ['leaf', t('Pale green', 'হালকা সবুজ')]].map(([v, l], i) => `<label class="c-${v}"><input type="radio" name="cloth" value="${v}"${i ? '' : ' checked'}><span>${l}</span></label>`).join('')}</div></fieldset>
    </form>
  </div>
  <div class="maker-out">
    <div class="card cloth c-forest" data-cloth="intro" data-years="${t('{n} years together', 'একসঙ্গে {n} বছর')}" data-year="${t('One year together', 'একসঙ্গে এক বছর')}" data-from="${t('With love from {x}', 'ভালোবাসাসহ, {x}')}">${cloth}
      <svg class="motif" viewBox="0 0 120 120" aria-hidden="true" data-seed></svg>
      <div class="card-text" data-flat="10"><p class="card-names"></p><p class="card-years"></p><p class="card-from"></p></div>
      <p class="card-sign" data-flat="4">${t('Mustafa Family Foundation', 'মোস্তফা ফ্যামিলি ফাউন্ডেশন')}</p>
    </div>
    <div class="actions" style="margin-top:1.5rem"><a class="btn gold" id="card-give" href="get-involved.html#donate">${t('Donate in their honour', 'তাঁদের সম্মানে দান করুন')}</a><button class="btn" type="button" id="card-save" hidden>${t('Save the card', 'কার্ডটি সেভ করুন')}</button></div>
    <noscript><p>${t('Turn on JavaScript to make a card.', 'কার্ড বানাতে জাভাস্ক্রিপ্ট চালু করুন।')}</p></noscript>
    <p class="hint" id="card-note" role="status" style="margin-top:1rem" data-example="${t('This one marks the anniversary that began the foundation. Add names and years to make yours.', 'এই কার্ডটি সেই বিবাহবার্ষিকীর, যেদিন ফাউন্ডেশনের শুরু। নাম আর বছর লিখে আপনারটি বানান।')}" data-shot="${t('To keep the card, take a screenshot.', 'কার্ডটি রাখতে স্ক্রিনশট নিন।')}" data-saved="${t('Card saved.', 'কার্ড সেভ হয়েছে।')}" data-failed="${t('The card wasn’t saved. Take a screenshot instead.', 'কার্ডটি সেভ হয়নি। বদলে স্ক্রিনশট নিয়ে রাখুন।')}"></p>
  </div>
</div></section>`,
  }),

  'partnerships.html': (t, c) => ({
    title: t('Partnerships and funding', 'অংশীদারত্ব ও তহবিল'),
    desc: t('Apply to the Mustafa Family Foundation for funding, supplies, volunteers or a joint project.', 'তহবিল, সামগ্রী, স্বেচ্ছাসেবক বা যৌথ প্রকল্পের জন্য মোস্তফা ফ্যামিলি ফাউন্ডেশনে আবেদন করুন।'),
    body: `${title('blue', 'community', t('Bring us a project', 'আপনার প্রকল্পের কথা জানান'), t('NGOs, social enterprises, community groups and individuals can apply for funding, supplies, volunteers or a joint project.', 'এনজিও, সামাজিক উদ্যোগ, সংগঠন ও ব্যক্তি, সবাই তহবিল, সামগ্রী, স্বেচ্ছাসেবক বা যৌথ প্রকল্পের জন্য আবেদন করতে পারেন।'))}
<section class="band"><div class="wrap split apply">
  <div class="stack measure"><h2>${t('Before you apply', 'আবেদনের আগে')}</h2>
    <p>${t('Your project should fit one of our areas: education, food, healthcare, winter clothing, emergency relief or community development. You will need an outline of the work, who it will reach and what it will cost.', 'আপনার প্রকল্পটি আমাদের কোনো একটি ক্ষেত্রের সঙ্গে মিলতে হবে: শিক্ষা, খাদ্য, স্বাস্থ্য, শীতবস্ত্র, জরুরি ত্রাণ বা সামাজিক উন্নয়ন। কাজের রূপরেখা, কারা উপকৃত হবেন এবং কত খরচ হবে, এই তথ্যগুলো হাতে রাখুন।')}</p>
    <p>${t('What you type is kept in this tab until you close it.', 'আপনি যা লিখবেন, ট্যাবটি বন্ধ না করা পর্যন্ত তা এখানে থাকবে।')}</p></div>
  <form class="form" id="partnership-form" data-form data-subject="${t('Partnership proposal', 'অংশীদারত্বের প্রস্তাব')}" action="mailto:${c.email}" method="post" enctype="text/plain" novalidate>
    <fieldset><legend>${t('About you', 'আপনার সম্পর্কে')}</legend>
      ${field(t, { id: 'applicant-name', name: 'applicant_name', half: 1, auto: 'name', label: t('Full name', 'পুরো নাম'), err: t('Enter your full name.', 'আপনার পুরো নাম লিখুন।') })}
      ${field(t, { id: 'org-name', name: 'organization_name', half: 1, auto: 'organization', label: t('Organisation or initiative', 'সংগঠন বা উদ্যোগের নাম'), err: t('Enter the name of your organisation or initiative.', 'সংগঠন বা উদ্যোগের নাম লিখুন।') })}
      ${field(t, { id: 'email', name: 'email', type: 'email', half: 1, auto: 'email', label: t('Email', 'ইমেইল'), err: t('Enter an email address, like name@example.org.', 'একটি ইমেইল ঠিকানা লিখুন, যেমন name@example.org।') })}
      ${field(t, { id: 'phone', name: 'phone', type: 'tel', half: 1, auto: 'tel', label: t('Phone', 'ফোন'), err: t('Enter a phone number we can reach you on.', 'যে নম্বরে আপনাকে পাওয়া যাবে তা লিখুন।') })}
      ${field(t, { id: 'org-type', name: 'organization_type', half: 1, label: t('Type of organisation', 'সংগঠনের ধরন'), err: t('Choose the type of organisation.', 'সংগঠনের ধরন বেছে নিন।'), options: [choose(t), ['NGO', t('Registered NGO', 'নিবন্ধিত এনজিও')], ['Social Enterprise', t('Social enterprise', 'সামাজিক উদ্যোগ')], ['Community Organization', t('Community group or club', 'সামাজিক সংগঠন বা ক্লাব')], ['Individual', t('Individual', 'ব্যক্তি')], ['Other', t('Other', 'অন্যান্য')]] })}
      ${field(t, { id: 'location', name: 'location', half: 1, label: t('District where you work', 'যে জেলায় কাজ করেন'), err: t('Enter the district where you work.', 'কোন জেলায় কাজ করেন তা লিখুন।') })}
      ${field(t, { id: 'website', name: 'website', required: false, mode: 'url', label: t('Website or social media page', 'ওয়েবসাইট বা সোশ্যাল মিডিয়া পেজ') })}
    </fieldset>
    <fieldset><legend>${t('About the project', 'প্রকল্প সম্পর্কে')}</legend>
      ${field(t, { id: 'project-title', name: 'project_title', half: 1, label: t('Project name', 'প্রকল্পের নাম'), err: t('Give the project a name.', 'প্রকল্পের একটি নাম দিন।') })}
      ${field(t, { id: 'request-type', name: 'request_type', half: 1, label: t('What you are asking for', 'কী ধরনের সহায়তা চান'), err: t('Choose what you are asking for.', 'কী ধরনের সহায়তা চান বেছে নিন।'), options: [choose(t), ['Financial Funding', t('Funding', 'অর্থ সহায়তা')], ['Joint Program Execution', t('A joint project', 'যৌথ প্রকল্প')], ['Supply Distribution', t('Supplies: food, winter or medical', 'সামগ্রী: খাদ্য, শীতবস্ত্র বা চিকিৎসা')], ['Volunteer Support', t('Volunteers', 'স্বেচ্ছাসেবক')], ['Other', t('Something else', 'অন্য কিছু')]] })}
      ${field(t, { id: 'problem-addressed', name: 'problem_addressed', rows: 4, label: t('What problem does it address?', 'এটি কোন সমস্যার সমাধান করবে?'), err: t('Describe the problem.', 'সমস্যাটি সম্পর্কে লিখুন।') })}
      ${field(t, { id: 'project-desc', name: 'project_description', rows: 5, label: t('What will you do?', 'আপনারা কী করবেন?'), hint: t('The main activities and goals.', 'মূল কাজ ও উদ্দেশ্য।'), err: t('Describe what you will do.', 'আপনারা কী করবেন তা লিখুন।') })}
      ${field(t, { id: 'beneficiaries', name: 'target_beneficiaries', half: 1, label: t('Who will benefit?', 'কারা উপকৃত হবেন?'), hint: t('For example, 150 primary school students', 'যেমন, ১৫০ জন প্রাথমিক শিক্ষার্থী'), err: t('Say who will benefit, and roughly how many.', 'কারা এবং আনুমানিক কতজন উপকৃত হবেন তা লিখুন।') })}
      ${field(t, { id: 'estimated-budget', name: 'estimated_budget', half: 1, label: t('Budget or supplies needed', 'বাজেট বা প্রয়োজনীয় সামগ্রী'), hint: t('For example, BDT 50,000 or 100 blankets', 'যেমন, ৫০,০০০ টাকা বা ১০০টি কম্বল'), err: t('Enter a budget or the supplies you need.', 'বাজেট বা প্রয়োজনীয় সামগ্রীর কথা লিখুন।') })}
      ${field(t, { id: 'expected-impact', name: 'expected_impact', rows: 4, label: t('What will change, and by when?', 'কী পরিবর্তন আসবে, কত দিনে?'), err: t('Describe the result you expect and the dates.', 'প্রত্যাশিত ফল ও সময়সীমা লিখুন।') })}
      ${field(t, { id: 'additional-info', name: 'additional_info', required: false, mode: 'url', label: t('Link to a proposal or documents', 'প্রস্তাব বা নথির লিংক') })}
      <div class="field check"><label><input type="checkbox" id="consent" name="consent" value="yes" required aria-describedby="consent-err"><span>${t('The information I have given is true and accurate.', 'আমার দেওয়া তথ্য সত্য ও সঠিক।')}</span></label><span class="err" id="consent-err" data-msg="${t('Tick the box to confirm.', 'নিশ্চিত করতে বক্সে টিক দিন।')}"></span></div>
    </fieldset>
    ${formEnd(t, c, t('Send proposal', 'প্রস্তাব পাঠান'))}
  </form>
</div></section>`,
  }),

  'contact.html': (t, c) => ({
    title: t('Contact', 'যোগাযোগ'),
    desc: t('Email, call or write to the Mustafa Family Foundation in Chattogram, Bangladesh.', 'চট্টগ্রামের মোস্তফা ফ্যামিলি ফাউন্ডেশনে ইমেইল করুন, ফোন করুন বা লিখুন।'),
    body: `${title('red', 'food', t('Talk to us', 'আমাদের সঙ্গে কথা বলুন'), t('Ask about a program or a donation, offer your time, or tell us about someone who needs help.', 'কোনো কার্যক্রম বা দান সম্পর্কে জানতে চান, সময় দিতে চান, কিংবা কারও সহায়তা দরকার? আমাদের জানান।'))}
<section class="band"><div class="wrap split">
  <dl class="contact">
    <dt style="margin-top:0">${t('Phone', 'ফোন')}</dt><dd class="big"><a href="tel:${c.phoneIntl}">${c.phone}</a></dd>
    <dt>${t('Email', 'ইমেইল')}</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd>
    <dt>${t('Calling from abroad', 'বিদেশ থেকে')}</dt><dd><a href="tel:${c.phoneIntl}">${c.phoneIntl.replace(/^(\+880)(\d{4})/, '$1 $2 ')}</a></dd>
    <dt>${t('Where we are', 'ঠিকানা')}</dt><dd>${t('Chattogram, Bangladesh', 'চট্টগ্রাম, বাংলাদেশ')}</dd>
    ${c.socials.length ? `<dt>${t('Follow us', 'আমাদের অনুসরণ করুন')}</dt>${c.socials.map(([n, u]) => `<dd><a href="${u}">${n}</a></dd>`).join('')}` : ''}
  </dl>
  <form class="form" id="contact-form" data-either="contact-phone contact-email" data-form data-subject="${t('Message from the website', 'ওয়েবসাইট থেকে বার্তা')}" action="mailto:${c.email}" method="post" enctype="text/plain" novalidate>
    <h2>${t('Write a message', 'বার্তা লিখুন')}</h2>
    ${field(t, { id: 'contact-name', name: 'name', auto: 'name', label: t('Your name', 'আপনার নাম'), err: t('Enter your name.', 'আপনার নাম লিখুন।') })}
    ${field(t, { id: 'contact-phone', name: 'phone', type: 'tel', half: 1, required: false, either: 1, auto: 'tel', label: t('Your phone', 'আপনার ফোন'), err: t('Enter a phone number or an email, so we can reply.', 'উত্তর দেওয়ার জন্য ফোন নম্বর বা ইমেইল, যেকোনো একটি দিন।') })}
    ${field(t, { id: 'contact-email', name: 'email', type: 'email', half: 1, required: false, either: 1, auto: 'email', label: t('Or your email', 'অথবা ইমেইল'), err: t('Enter an email address, like name@example.com.', 'একটি ইমেইল ঠিকানা লিখুন, যেমন name@example.com।') })}
    ${field(t, { id: 'contact-subject', name: 'subject', label: t('What is it about?', 'কী বিষয়ে?'), options: [['General', t('A general question', 'সাধারণ জিজ্ঞাসা')], ['Donation', t('A donation', 'দান')], ['Volunteer', t('Volunteering', 'স্বেচ্ছাসেবা')], ['Scholarship-Sponsorship', t('Sponsoring a student', 'শিক্ষার্থীর দায়িত্ব নেওয়া')], ['Need-Help', t('Someone who needs help', 'কারও সহায়তা দরকার')]] })}
    ${field(t, { id: 'contact-message', name: 'message', rows: 6, label: t('Message', 'বার্তা'), err: t('Write your message.', 'আপনার বার্তা লিখুন।') })}
    ${formEnd(t, c, t('Send message', 'বার্তা পাঠান'))}
  </form>
</div></section>`,
  }),
};

export const uiText = (t, c) => ({
  menu: t('Menu', 'মেনু'), close: t('Close', 'বন্ধ'),
  copied: t('Copied', 'কপি হয়েছে'), copyFailed: t('Couldn’t copy', 'কপি হয়নি'),
  copyMessage: t('Copy message', 'বার্তা কপি করুন'), yourMessage: t('Your message', 'আপনার বার্তা'),
  sending: t('Sending', 'পাঠানো হচ্ছে'),
  sent: t('Sent. Thank you, we have your message.', 'পাঠানো হয়েছে। ধন্যবাদ, আপনার বার্তা আমরা পেয়েছি।'),
  sendFailed: t(`That didn’t send. Copy your message and email it to ${c.email}.`, `বার্তাটি পাঠানো যায়নি। এটি কপি করে ${c.email} ঠিকানায় ইমেইল করুন।`),
  ready: t('Your message is ready but not sent yet. How would you like to send it?', 'বার্তাটি তৈরি, তবে এখনো পাঠানো হয়নি। কীভাবে পাঠাতে চান?'),
  bySms: t('Text message', 'এসএমএস'), byEmail: t('Email', 'ইমেইল'),
  noApp: t(`Nothing opened? Copy the message and send it to ${c.phone} or ${c.email}.`, `কিছু না খুললে বার্তাটি কপি করে ${c.phone} নম্বরে বা ${c.email} ঠিকানায় পাঠান।`),
  selected: t('Number selected', 'নম্বর সিলেক্ট হয়েছে'),
  pasteIt: t('Your message is long, so we copied it for you. Paste it into the email.', 'বার্তাটি দীর্ঘ, তাই আপনার জন্য কপি করে রাখা হয়েছে। ইমেইলে পেস্ট করুন।'),
});
