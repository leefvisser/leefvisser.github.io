// Levi Visser, things I make 2027. Plain JavaScript, no build step.

const EMAIL = 'hello@leefvisser.com';

// socials, rechtsboven in de header. Vervang '#' door je echte links; een nieuwe erbij = een regel erbij (plus een icoon in ICONS).
const SOCIALS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/levivisser/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/leefvisser/' }
];
const ICONS = {
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8" cy="8" r="1.25" fill="currentColor"/><path d="M8 11v6M12 17v-6M12 13.6c0-1.6 1-2.6 2.4-2.6S16.6 12 16.6 13.6V17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/></svg>'
};

// D · the name is the logo: big, in each project's own typeface. Chip, and one line on what it is to me. No status text.
const ALL_CARDS = [
  { id: 'funda', status: 'in progress', skin: 'funda', pill: 'product', title: 'Funda', logo: 'assets/cards/funda-logo.svg', straight: true, // Funda brand guide: 'Roteer het logo niet', so this card never tilts
    label: 'Product design at Funda', line: 'where I spend most of my week',
    nl: { label: 'Product design bij Funda', line: "waar ik het grootste deel van m'n week ben" }, href: '#funda', x: 64, y: 40, tx: 64, ty: 40, r: 0 },
  { id: 'kijkenbij', status: 'in progress', skin: 'kijkenbij', pill: 'website', title: 'Kijken bij<br><i>Machteld</i>', mark: 'assets/cards/kijkenbij-beeldmerk.png',
    label: 'Kijken bij Machteld, website', line: "my best friend's glasses shop for kids",
    nl: { line: "de kinderbrillenwinkel van m'n beste vriendin" }, href: '#kijkenbij', page: 'kijken-bij', /* its own page since 15 Dec */ x: 938, y: 64, tx: 956, ty: 40, r: 3,
    hidden: true }, // off the table (14 Dec) until Machteld says yes; remove `hidden` to put it back
  { id: 'kantine', status: 'sketch', skin: 'kantine', pill: 'website', title: 'Nieuwe<br>Kantine', logo: 'assets/cards/nieuwe-kantine-logo.png',
    label: 'Nieuwe Kantine, website, not started yet', line: "my friends' vegan restaurant, aka my Thursday nights",
    nl: { label: 'Nieuwe Kantine, website, nog niet begonnen', line: "het vegan restaurant van vrienden, oftewel m'n donderdagavond" }, href: '#kantine', page: 'nieuwe-kantine', /* its own page since 15 Dec */ x: 92, y: 612, tx: 64, ty: 600, r: 1.5,
    three: { x: 510, y: 612, tx: 510, ty: 600 },  // while Hopeloos op zoek is hidden: centred at the bottom instead of alone in a corner
    hidden: true }, // off the table (14 Dec) until Amy and Jeremy say yes; remove `hidden` to put it back
  { id: 'hoz', status: 'in progress', skin: 'hoz', pill: 'writing', title: 'Hopeloos<br>op zoek',
    label: 'Hopeloos op zoek, writing on Instagram', line: 'where I write things down instead of saying them · Instagram ↗',
    nl: { label: 'Hopeloos op zoek, schrijven op Instagram', line: 'waar ik dingen opschrijf in plaats van ze te zeggen · Instagram ↗' }, hoz: true, href: 'https://www.instagram.com/hopeloosopzoek/', external: true, x: 930, y: 596, tx: 956, ty: 600, r: -1.5,
    hidden: true } // off the table until the first post on Friday 18 Dec; remove `hidden` to put it back
];
// With three cards on the table a card can carry `three` for a better spot; once all four are back it uses its normal one.
const CARDS = ALL_CARDS.filter((c) => !c.hidden).map((c, _, list) => (list.length === 3 && c.three ? { ...c, ...c.three } : c));

// Things on the table that aren't projects (15 Dec, from annakurilets.com). Each one keeps the spot of a hidden card warm:
// it lies there only while that card is `hidden`, so once the card comes back, the thing quietly leaves the table.
// Desktop only. Draggable like the cards, no click.
const THINGS = [
  { id: 'ticket', keeps: 'kijkenbij', x: 990, y: 92, tx: 990, ty: 70, r: -5, w: 228,
    svg: (nl) => `<svg viewBox="-4 -6 228 112" aria-hidden="true"><path d="M10 6 H210 a4 4 0 0 1 4 4 V40 a10 10 0 0 0 0 20 V90 a4 4 0 0 1 -4 4 H10 a4 4 0 0 1 -4 -4 V60 a10 10 0 0 0 0 -20 V10 a4 4 0 0 1 4 -4 Z" fill="#C9B8FF" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><line x1="168" y1="14" x2="168" y2="86" stroke="#17130F" stroke-opacity=".5" stroke-width="2" stroke-dasharray="3 5"/><text x="24" y="34" font-family="'Inter Tight',sans-serif" font-weight="700" font-size="11" letter-spacing="2" fill="#17130F">ADMIT ONE</text><text x="24" y="62" font-family="'EB Garamond',Georgia,serif" font-style="italic" font-size="22" fill="#17130F">${nl ? 'Rij F, stoel 12' : 'Row F, seat 12'}</text><text x="24" y="80" font-family="'Inter Tight',sans-serif" font-size="11" fill="#17130F">${nl ? 'zing mee, sorry' : 'will sing along, sorry'}</text><text transform="translate(193 50) rotate(-90)" text-anchor="middle" font-family="'Inter Tight',sans-serif" font-weight="700" font-size="12" letter-spacing="2" fill="#17130F">ACT II</text></svg>` },
  { id: 'battery', keeps: 'hoz', x: 1010, y: 650, tx: 1010, ty: 640, r: 4, w: 170,
    // the battery from the opening, charged and put down
    svg: () => BATTERY_SVG.replace('width="8" fill="#FF5A1F"', 'width="130" fill="#A7E3B2"').replace('>3%<', '>100%<') }
].filter((th) => !CARDS.some((c) => c.id === th.keeps));



const STICKER = [
  'mostly\n0 or 100',
  'today:\n100',
  'currently:\n0',
  'ok, 37\nmaybe',
  'this sticker\nhas a\ndecision log',
  'sticker\nv12',
  'no stake-\nholders\nwere harmed',
  'still in\nprogress\n(obviously)',
  'shelved\ncounts',
  'made with\ntoo much\ncoffee',
  'please do\nnot tidy\nme',
  'stop\nclicking',
  'fine.\nyou win.\n100',
  'back to\n0'
];

// sticker colours, one per tap
const STICKER_COLORS = [
  ['#FFD23F', '#17130F'], ['#2337FF', '#FBF7F0'], ['#FF5A1F', '#17130F'],
  ['#C9B8FF', '#17130F'], ['#A7E3B2', '#17130F'], ['#FFB4C8', '#17130F']
];

// ---------- language: English lives in the HTML, Dutch lives here ----------
// Add a translation: give the element data-i18n="key" in the HTML and put the key below.
const NL = {
  'title.home': 'Levi Visser, dingen die ik maak',
  'title.about': 'Over mij, Levi Visser',
  'title.kijken-bij': 'Kijken bij Machteld, Levi Visser',
  'title.nieuwe-kantine': 'Nieuwe Kantine, Levi Visser',
  'desc.kijken-bij': 'Een afspraak maken kon prima. Uitvinden wáár, dat was het lastige. Een website voor de kinderbrillenwinkel van mijn beste vriendin.',
  'desc.nieuwe-kantine': 'Hun site is helemaal hen. Je moet er alleen naar zoeken. Een voorstel voor de website van een vegan kantine in Arnhem.',
  'back.table': 'Terug naar tafel',
  'desc': 'Levi Visser, product designer bij Funda. Dingen voor vrienden, dingen voor mezelf, en dingen die eigenlijk klein zouden blijven.',
  'desc.about': 'Over Levi, of gewoon Leef: product designer bij Funda, thuis achter de piano, en hoe ik hier terecht ben gekomen.',
  'nick': 'of gewoon Leef',
  'intro.small': 'Ik ben Levi, product designer bij Funda. Daar ontwerp ik voor anderen,|dit maak ik daarbuiten:',
  'intro.big': 'dingen voor vrienden,|dingen voor mezelf, en dingen|die *eigenlijk* klein zouden blijven.',
  'projects': 'Projecten',
  'swipe': 'tik om te openen · swipe →',
  'open.cue': 'open',
  'byday': 'Overdag product designer bij Funda',
  'drag': 'Klik op een kaart om hem te openen, of schuif ze rond. Ik ruim later wel op (niet)',
  'nav': 'Menu',
  'nav.home': 'Home',
  'nav.about': 'Over mij',
  'nav.hi': 'Hoi zeggen',
  'copied': 'gekopieerd. koffietje?',
  'copy': 'kopiëren',
  'tidy': 'Opruimen',
  'mess': 'Toch maar rommelig',
  'tidy.sticker': 'vooruit,\nnu 100',
  'photo.alt': 'Levi in een spijkerjasje',
  'photo.tag': 'dat ben ik.\nhoi.',
  'photo.tickle': 'HOU OP, DAT KIETELT',
  'about.h1': 'Hoi, ik ben Levi.<br><span>Of gewoon <span class="serif-i">Leef</span>.</span>',
  'about.lede': "Overdag ben ik product designer bij Funda, en daar zit ik echt op m'n plek. Daarnaast maak ik websites voor mensen die ik leuk vind, schrijf ik korte stukjes op Instagram en bouw ik veel te veel systemen voor m'n eigen zijprojecten.",
  'fact.1': 'Ik ben meestal 0 of 100. Of iets doet me niks, of ik duik er helemaal in. Nog voor ik één woord heb geschreven, staat het hele systeem al.',
  'fact.2': 'Ik begon in graphic design en ben langzaam richting product design gegroeid. Blijkt dat ik het leuk vind als iets niet alleen mooi is, maar ook echt werkt.',
  'fact.3': "Ik speel piano sinds m'n tienerjaren. En voor een goede musical zeg ik nooit nee.",
  'route.h': 'Hoe ik hier terechtkwam',
  'route.sub': 'print → digitaal → systemen → product · 9 jaar',
  'route.years': '2017 → nu · 9 jaar',
  'step.2017': '2017 · print',
  'step.2019': '2019 · digitaal',
  'step.2021': '2021 · systemen',
  'step.2024': '2024 · product',
  'step.2017.p': 'Begonnen als stagiair, gebleven als designer. Vakbladen in print en online, dus ik leerde grids, deadlines en dat een typfout voor altijd is.',
  'step.2019.p': 'Mijn eerste bureaubaan. Veel klanten, veel schermen, en het moment dat ik doorhad dat ik het systeem bouwen leuker vond dan die ene pagina.',
  'step.2021.p': 'Design systems voor grote merken. 30+ componenten voor Maandag, gedocumenteerd in Zeroheight, en ergens onderweg was Funda een van de klanten.',
  'step.2024.p': 'Van klant naar in-house. Nu ontwerp ik voor Team Insights, en ik kan het niet laten om te sleutelen aan hoe we als designteam werken.',
  'cta': 'Koffie doen, of samen iets maken?',
  'keys.h': 'Speel maar wat.',
  'keys.p': 'Klik, tik, of gebruik A\u00a0t/m\u00a0; op je toetsenbord.',
  'keys.aria': 'Speelbare piano',
  'keys.try': 'probeer maar',
  'cover.home': 'Home',
  'cover.home.k': 'terug op tafel',
  'cover.about': 'Over mij',
  'cover.about.k': 'een beetje over mij',
  'cover.open.k': 'dingen die ik maak, 2027'
};

const STICKER_NL = [
  'meestal\n0 of 100',
  'vandaag:\n100',
  'nu even:\n0',
  'oké, 37\nmisschien',
  'deze sticker\nheeft een\nbesluitenlog',
  'sticker\nv12',
  'geen stake-\nholders\ngewond',
  'nog mee\nbezig\n(natuurlijk)',
  'geparkeerd\ntelt ook',
  'gemaakt met\nveel te veel\nkoffie',
  'niet\nopruimen\nhè',
  'ja hallo,\nstop eens\nmet klikken',
  'vooruit.\njij wint.\n100',
  'terug\nnaar 0'
];
const PILL_NL = { writing: 'schrijven' };
const STATUS_NL = { 'in progress': 'mee bezig', 'sketch': 'schets', 'done': 'af', 'loading': 'laden' };

let LANG = 'en';
const ORIG = new Map();   // the English from the HTML, per element
const langHooks = [];     // parts that redraw themselves on a switch
const t = (key, en) => (LANG === 'nl' && NL[key] != null ? NL[key] : en);

function startLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'nl') return q;
  try { const v = localStorage.getItem('lang'); if (v === 'en' || v === 'nl') return v; } catch (e) {}
  return 'en';
}

function snapshot() {
  $$('[data-i18n], [data-i18n-attr]').forEach((el) => {
    const o = {};
    if (el.dataset.i18n) {
      o.text = el.hasAttribute('data-lines') ? el.dataset.lines
        : el.hasAttribute('data-i18n-html') ? el.innerHTML : el.textContent.trim();
    }
    (el.dataset.i18nAttr || '').split(';').filter(Boolean).forEach((pair) => {
      const a = pair.split(':')[0];
      o[a] = el.getAttribute(a);
    });
    ORIG.set(el, o);
  });
}

function applyText() {
  ORIG.forEach((o, el) => {
    if (el.dataset.i18n) {
      const v = t(el.dataset.i18n, o.text);
      if (el.hasAttribute('data-words')) {
        if (el.hasAttribute('data-lines')) el.dataset.lines = v;
        else el.dataset.text = v.replace(/\|/g, ' ');
      } else if (el.hasAttribute('data-i18n-html')) el.innerHTML = v;
      else el.textContent = v;
    }
    (el.dataset.i18nAttr || '').split(';').filter(Boolean).forEach((pair) => {
      const [a, key] = pair.split(':');
      el.setAttribute(a, t(key, o[a]));
    });
  });
}

function setLang(l) {
  LANG = l;
  document.documentElement.lang = l;
  try { localStorage.setItem('lang', l); } catch (e) {}
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  // links between pages carry the choice too (handy when localStorage is off)
  $$('a[href]').forEach((a) => {
    const h = a.getAttribute('href');
    if (!pageOf(h)) return;
    a.setAttribute('href', h.split('?')[0] + (l === 'nl' ? '?lang=nl' : ''));
  });
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    if (l === 'nl') url.searchParams.set('lang', 'nl'); else url.searchParams.delete('lang');
    try { history.replaceState(null, '', url); } catch (e) {}
  }
}

function langSwitch() {
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang === LANG) return;
    setLang(b.dataset.lang);
    applyText();
    $$('[data-burst]').forEach((el) => { el.style.clipPath = burst(16, 44); });
    $$('[data-words]').forEach(wordsIn);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(selections); else selections();
    langHooks.forEach((f) => f());
  }));
}

// scalloped sticker edge
function burst(points = 18, inner = 45) {
  const p = [];
  for (let i = 0; i < points * 2; i++) {
    const a = (Math.PI * i) / points;
    const r = i % 2 ? inner : 50;
    p.push(`${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`);
  }
  return `polygon(${p.join(',')})`;
}

const GRAIN = '<span class="grain" aria-hidden="true"></span>'; // {id} kept for old calls

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// 'open' cue on every card with a page (14 Dec): Ugo didn't see you could click a card. External cards (Instagram) already say ↗ in their line.
function cardHTML(c, uid) {
  const tx = LANG === 'nl' && c.nl ? { ...c, ...c.nl } : c;
  const cls = ['card', c.straight ? 'straight' : '', 'skin-' + c.skin, 's-' + c.status.replace(' ', '-'), c.hoz ? 'ethereal' : ''].join(' ');
  // status is not shown on the card (Levi, 12 Dec); it still sets the look via the s-<status> class
  const ext = c.external ? ' target="_blank" rel="noopener"' : '';
  return `<a class="${cls}" href="${c.page ? pageHref(c.page) : c.href}" data-id="${c.id}"${ext} draggable="false" aria-label="${tx.label}${tx.line ? '. ' + tx.line.replace(' · Instagram ↗', '') : ''}">
    ${c.hoz ? GRAIN : ''}
    <div class="meta"><span class="pill">${LANG === 'nl' ? (PILL_NL[c.pill] || c.pill) : c.pill}</span><span class="meta-r">${c.external ? '' : `<span class="open-cue" aria-hidden="true">${t('open.cue', 'open')}<svg viewBox="0 0 16 16"><path d="M4 8h8M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`}${c.mark ? `<img class="mark" src="${c.mark}" alt="" draggable="false">` : ''}</span></div>
    <div aria-hidden="true">${c.logo ? `<img class="logo" src="${c.logo}" alt="" draggable="false">` : `<div class="ttl">${tx.title}</div>`}${tx.line ? `<div class="line">${tx.line}</div>` : ''}</div>
  </a>`;
}

// ---------- clock ----------
function clock() {
  const el = $('.clock');
  if (!el) return;
  const tick = () => {
    const now = new Date();
    const time = now.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Amsterdam' });
    const nl = LANG === 'nl';
    el.innerHTML = `${time} in Amsterdam<span class="clock-line"> · ${nowLine(now, nl)}</span>`;
  };
  tick();
  setInterval(tick, 15000);
  langHooks.push(tick);
}

// what I'm probably doing right now (15 Dec, from dayeon.design: the live clock, but about me). Amsterdam time.
const NOW_LINES = [
  // [days (0 = Sunday), from hour, until hour, EN, NL]; first match wins
  [[0, 1, 2, 3, 4, 5, 6], 0, 7, 'asleep (hopefully)', 'slaap (hopelijk)'],
  [[0, 1, 2, 3, 4, 5, 6], 23, 24, 'should be asleep by now', 'zou eigenlijk moeten slapen'],
  [[1, 2, 3, 4, 5], 7, 9, 'coffee first', 'eerst koffie'],
  [[1, 2, 3, 4, 5], 9, 18, 'probably in Figma', 'waarschijnlijk in Figma'],
  [[4], 18, 23, 'probably eating', 'waarschijnlijk aan het eten'],
  [[0, 6], 7, 18, 'probably at the piano', 'waarschijnlijk achter de piano'],
  [[0, 1, 2, 3, 4, 5, 6], 0, 24, 'probably making something', 'waarschijnlijk iets aan het maken']
];
function nowLine(date, nl) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(date);
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.find((x) => x.type === 'weekday').value);
  const hour = parseInt(parts.find((x) => x.type === 'hour').value, 10);
  const row = NOW_LINES.find(([days, from, until]) => days.includes(day) && hour >= from && hour < until);
  return nl ? row[4] : row[3];
}

// ---------- words: split into spans with a small stagger ----------
function wordsIn(p) {
    const start = parseInt(p.dataset.start || '0', 10);
    const step = parseInt(p.dataset.step || '15', 10);
    if (!p.dataset.lines && p.dataset.text == null) p.dataset.text = p.textContent.trim();
    const lines = p.dataset.lines ? p.dataset.lines.split('|') : [p.dataset.text];
    p.textContent = '';
    let i = 0;
    lines.forEach((line) => {
      const wrap = document.createElement('span');
      if (p.dataset.lines) wrap.className = 'line';
      line.trim().split(' ').forEach((w) => {
        const s = document.createElement('span');
        const serif = /^\*.*\*[.,]?$/.test(w);
        s.className = 'word' + (serif ? ' serif-i' : '');
        s.textContent = serif ? w.replace(/\*/g, '') : w;
        s.style.animationDelay = (start + i * step) + 'ms';
        wrap.appendChild(s);
        // a real space, so selecting and copying reads as one sentence
        wrap.appendChild(document.createTextNode(' '));
        i++;
      });
      p.appendChild(wrap);
    });
}
function words() { $$('[data-words]').forEach(wordsIn); }

// ---------- stickers drawn in code (inline, so they use the site's fonts) ----------
const COFFEE_SVG = `<svg viewBox="0 0 160 170" aria-hidden="true"><g fill="#fff" stroke="#fff" stroke-width="14" stroke-linejoin="round"><rect x="34" y="18" width="92" height="18" rx="6"/><path d="M42 36 L118 36 L108 150 Q107 156 100 156 L60 156 Q53 156 52 150 Z"/></g><path d="M42 36 L118 36 L108 150 Q107 156 100 156 L60 156 Q53 156 52 150 Z" fill="#fff" stroke="#17130F" stroke-width="4" stroke-linejoin="round"/><rect x="34" y="18" width="92" height="18" rx="6" fill="#17130F"/><path d="M45 70 L115 70 L111.5 110 L48.5 110 Z" fill="#FF5A1F"/></svg>`;
const BATTERY_SVG = `<svg viewBox="0 0 200 110" aria-hidden="true"><rect x="14" y="20" width="150" height="70" rx="14" fill="#fff" stroke="#fff" stroke-width="16"/><rect x="164" y="42" width="14" height="26" rx="4" fill="#fff" stroke="#fff" stroke-width="12"/><rect x="14" y="20" width="150" height="70" rx="14" fill="#fff" stroke="#17130F" stroke-width="5"/><rect x="164" y="42" width="14" height="26" rx="4" fill="#17130F"/><rect class="lvl" x="24" y="30" height="50" rx="7" width="8" fill="#FF5A1F"/><text class="pct" x="89" y="63" text-anchor="middle" font-family="'Inter Tight',sans-serif" font-weight="700" font-size="22" fill="#17130F">3%</text></svg>`;

// ---------- socials ----------
function socials() {
  $$('.socials').forEach((el) => {
    el.innerHTML = SOCIALS.map((x) => `<a class="social" href="${x.href}" target="_blank" rel="noopener" aria-label="${x.label}" title="${x.label}">${ICONS[x.id] || x.label}</a>`).join('');
  });
}

// ---------- say hi: copy e-mail + toast + coffee cup ----------
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(() => fallback());
  return Promise.resolve(fallback());
  function fallback() {
    const t = document.createElement('textarea');
    t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (e) {}
    t.remove();
  }
}
function sayHi() {
  let timer;
  const dock = $('.dock');
  const tag = document.createElement('span');
  tag.className = 'hi-tag';
  tag.innerHTML = COFFEE_SVG;
  if (dock) dock.appendChild(tag);
  $$('[data-sayhi]').forEach((b) => b.addEventListener('click', () => {
    copyText(EMAIL);
    // just copy, no surprise mail app (on any device)
    const toast = $('.toast');
    toast.classList.add('on');
    tag.classList.add('on');
    $$('[data-hilabel]').forEach((l) => { l.textContent = t('copied', 'copied. coffee?'); });
    clearTimeout(timer);
    timer = setTimeout(() => {
      toast.classList.remove('on');
      tag.classList.remove('on');
      label();
    }, 2200);
  }));
  const label = () => $$('[data-hilabel]').forEach((l) => { l.textContent = EMAIL + ' · ' + t('copy', 'copy'); });
  label();
  langHooks.push(label);
}


// ---------- motion: one curve, cubic-bezier(.2,.7,.2,1) ----------
const REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function ease(x) {
  if (x <= 0) return 0; if (x >= 1) return 1;
  const bx = (u) => 3 * u * (1 - u) * (1 - u) * 0.2 + 3 * u * u * (1 - u) * 0.2 + u * u * u;
  const by = (u) => 3 * u * (1 - u) * (1 - u) * 0.7 + 3 * u * u * (1 - u) + u * u * u;
  let lo = 0, hi = 1, u = x;
  for (let k = 0; k < 18; k++) { u = (lo + hi) / 2; if (bx(u) < x) lo = u; else hi = u; }
  return by(u);
}
const seg = (t, from, dur) => Math.min(1, Math.max(0, (t - from) / dur));
const lerp = (a, b, k) => a + (b - a) * k;
const isDesktop = () => window.innerWidth >= 900;
const stageScale = () => Math.max(0.6, Math.min(1, (window.innerWidth - 16) / 1280, (window.innerHeight - 80 - 100) / 860));

// How does this page start? 'first' = opening (first visit this session),
// 'arrive' = we came here through a page transition, 'none' = just the normal load-in.
let ARRIVE = null;
const START = (() => {
  if (REDUCED) return 'none';
  let seen = false;
  try {
    ARRIVE = JSON.parse(sessionStorage.getItem('arrive') || 'null');
    sessionStorage.removeItem('arrive');
    seen = sessionStorage.getItem('seen') === '1';
    sessionStorage.setItem('seen', '1');
  } catch (e) { return 'none'; }
  if (ARRIVE && Date.now() - ARRIVE.at < 4000) return 'arrive';
  ARRIVE = null;
  if (!seen && document.body.classList.contains('home') && isDesktop()) return 'first';
  return 'none';
})();
// hold every load-in animation until the opening or transition lets go
if (START !== 'none') document.body.classList.add('hold');
// between pages the header and dock stay put, only the content changes
if (START === 'arrive') document.querySelectorAll('.bar, .top').forEach((el) => el.classList.remove('fade'));
function release(barDelay = 120) {
  const bar = $('.bar');
  if (bar) bar.style.animationDelay = barDelay + 'ms';
  const st = $('.sticker-pos');
  if (st) st.style.animationDelay = '250ms';
  document.body.classList.remove('hold');
}

// the card that covers the table between pages
function coverCard(key) {
  const c = document.createElement('div');
  c.className = 'cover';
  const title = { home: t('cover.home', 'Home'), about: t('cover.about', 'About') }[key] || 'Levi Visser';
  const kind = { home: t('cover.home.k', 'back on the table'), about: t('cover.about.k', 'a little about me') }[key] || '';
  c.innerHTML = `<div class="card k-cover"><div class="meta"><span></span></div><div><div class="ttl">${title}</div><div class="kind">${kind}</div></div></div>`;
  c.style.setProperty('--cs', stageScale());
  document.body.appendChild(c);
  return c;
}

// arriving: the cover card is already there and lifts off while the page comes in
function arrive() {
  if (START !== 'arrive') return;
  const c = coverCard(ARRIVE.to);
  const t0 = performance.now();
  const home = document.body.classList.contains('home') && isDesktop();
  if (home) tableAnim && tableAnim('arrive');
  else setTimeout(() => release(40), 80);
  const frame = (now) => {
    const t = now - t0;
    const l = ease(seg(t, home ? 60 : 40, 320));
    c.style.transform = `translate(-50%, calc(-50% - ${(12 * l).toFixed(2)}px)) scale(${(1 - 0.03 * l).toFixed(3)})`;
    c.style.opacity = 1 - l;
    if (l < 1) requestAnimationFrame(frame); else c.remove();
  };
  requestAnimationFrame(frame);
}

// leaving: gather the table (home) or fade the page (about), lay the cover card on top, go
// a link to the page you're already on: no reload. Scrolled down? Glide back to the top (14 Dec, Dennis)
function samePage() {
  const here = document.body.classList.contains('home') ? 'home' : (document.body.dataset.page || 'about');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const href = a.getAttribute('href');
    if (href.includes('#') || pageOf(href) !== here) return;
    e.preventDefault();
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
  });
}
samePage();

function transitions() {
  if (REDUCED) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const href = a.getAttribute('href');
    const to = pageOf(href);
    if (!to || a.getAttribute('aria-current') === 'page') return;
    if (document.body.classList.contains('leaving')) { e.preventDefault(); return; }
    e.preventDefault();
    document.body.classList.add('leaving');
    const home = document.body.classList.contains('home') && isDesktop();
    if (home && tableGather) tableGather();
    const c = coverCard(to);
    c.style.opacity = 0;
    c.style.transform = 'translate(-50%, calc(-50% + 12px)) scale(.98)';
    setTimeout(() => {
      c.style.transition = 'transform .2s var(--ease), opacity .12s var(--ease)';
      c.style.opacity = 1;
      c.style.transform = 'translate(-50%, -50%)';
    }, home ? 40 : 20);
    try { sessionStorage.setItem('arrive', JSON.stringify({ to, at: Date.now() })); } catch (err) {}
    setTimeout(() => { location.href = href; }, home ? 280 : 220);
  });
  // back button: the browser may show this page from memory, so tidy up the leaving state
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    document.body.classList.remove('leaving', 'hold');
    $$('.cover').forEach((c) => c.remove());
    if (tableReset) tableReset();
  });
}
let tableAnim = null, tableGather = null, tableReset = null;

// ---------- desktop table ----------
function table() {
  const stage = $('.stage');
  if (!stage) return;

  // the table always fits between the header and the bottom bar
  const fit = () => document.documentElement.style.setProperty('--s',
    Math.max(0.6, Math.min(1, (window.innerWidth - 16) / 1280, (window.innerHeight - 80 - 100) / 860)));
  fit();
  window.addEventListener('resize', fit);

  let tidy = false, top = 10;
  const pos = {};
  const moved = {};

  CARDS.forEach((c, i) => {
    pos[c.id] = { x: c.x, y: c.y, r: c.r };
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.dataset.id = c.id;
    slot.style.transitionDelay = (i * 30) + 'ms';
    const dealCls = START === 'none' ? 'deal' : '';
    slot.innerHTML = `<div class="${dealCls}" style="animation-delay:${150 + i * 50}ms;--fr:${c.straight ? 0 : (i % 2 ? 2 : -2)}deg"><div class="tilt">${cardHTML(c, 'd' + i)}</div></div>`;
    stage.appendChild(slot);
    drag(slot, c);
  });
  const thingHTML = (th) => `<div class="thing" style="width:${th.w}px">${th.svg(LANG === 'nl')}</div>`;
  THINGS.forEach((th) => {
    pos[th.id] = { x: th.x, y: th.y, r: th.r };
    const slot = document.createElement('div');
    slot.className = 'slot thing-slot';
    slot.dataset.id = th.id;
    slot.innerHTML = `<div class="thing-in"><div class="tilt">${thingHTML(th)}</div></div>`;
    stage.appendChild(slot);
    drag(slot, th);
  });

  function place(c) {
    const slot = $(`.slot[data-id="${c.id}"]`, stage);
    const useTidy = tidy && !moved[c.id];
    const p = useTidy ? { x: c.tx, y: c.ty, r: 0 } : pos[c.id];
    if (c.straight) p.r = 0;
    slot.style.transform = `translate(${p.x}px, ${p.y}px)`;
    $('.tilt', slot).style.transform = slot.classList.contains('dragging') ? 'scale(1.03)' : `rotate(${p.r}deg)`;
  }
  const placeAll = () => [...CARDS, ...THINGS].forEach(place);
  placeAll();

  // ---- opening and page transitions on the table ----
  // every card position is a function of time t: phases overlap, nothing waits
  const slots = CARDS.map((c) => $(`.slot[data-id="${c.id}"]`, stage));
  const CX = 510, CY = 320;
  const baseX = [-3, 3, -3, 3], baseR = [-2, 1.5, -1, 2];
  const fanX = [-30, 30, -16, 16], fanR = [-4, 4, -2.5, 2.5];
  const setCard = (el, x, y, r, s = 1, op = 1) => {
    el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
    $('.tilt', el).style.transform = `rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`;
    el.style.opacity = op;
  };
  tableAnim = (mode) => {
    const first = mode === 'first';
    let topCard = null;
    if (first) {
      topCard = document.createElement('div');
      topCard.className = 'slot top-card';
      topCard.innerHTML = `<div class="tilt"><div class="card k-cover"><div class="meta"><span></span></div><div><div class="ttl">Levi Visser</div><div class="kind">${t('cover.open.k', 'things I make, 2027')}</div></div></div><div class="batt-open">${BATTERY_SVG}</div></div>`;
      stage.appendChild(topCard);
    }
    const T = first
      ? { riffle: 220, status: 750, deal: 820, lift: 950, release: 1000, end: 2000 }
      : { riffle: null, status: 0, deal: 0, lift: 60, release: 100, end: 750 };
    slots.forEach((el) => { el.style.transition = 'none'; $('.tilt', el).style.transition = 'none'; });
    let released = false;
    const t0 = performance.now();
    const frame = (now) => {
      const tt = now - t0;
      const enter = first ? ease(seg(tt, 0, 400)) : 1;
      CARDS.forEach((c, k) => {
        const i = k + 1;
        let x = CX + baseX[k], y = CY + (1 - enter) * 14, r = baseR[k];
        if (first) {
          const q = seg(tt, T.riffle + i * 40, 500);
          const bump = Math.sin(Math.PI * (0.5 - 0.5 * Math.cos(Math.PI * q)));
          x += fanX[k] * bump; r = lerp(r, fanR[k], bump);
        }
        const d = first ? ease(seg(tt, T.deal + k * 90, 850)) : ease(seg(tt, T.deal + k * 45, 560));
        setCard(slots[k], lerp(x, c.x, d), lerp(y, c.y, d), c.straight ? 0 : lerp(r, c.r, d), 1, first ? seg(tt, 150, 250) : 1);
      });
      if (topCard) {
        const q = seg(tt, T.riffle, 500);
        const bump = Math.sin(Math.PI * (0.5 - 0.5 * Math.cos(Math.PI * q)));
        const l = ease(seg(tt, T.lift, 450));
        setCard(topCard, CX, CY + (1 - enter) * 14 - 5 * bump - 12 * l, 0, 1 - 0.03 * l, seg(tt, 0, 220) * (1 - l));
        topCard.classList.toggle('done', tt >= T.status);
        // the battery charges from 3% to 100% while the deck is shuffled
        const b = ease(seg(tt, 150, T.status - 150));
        const lvl = $('.batt-open .lvl', topCard);
        lvl.setAttribute('width', (8 + 122 * b).toFixed(1));
        lvl.setAttribute('fill', b >= 1 ? '#A7E3B2' : '#FF5A1F');
        $('.batt-open .pct', topCard).textContent = Math.round(3 + 97 * b) + '%';
      }
      if (!released && tt >= T.release) { released = true; release(first ? 100 : 60); }
      if (tt < T.end) requestAnimationFrame(frame);
      else {
        if (topCard) topCard.remove();
        slots.forEach((el) => { el.style.transition = ''; el.style.opacity = ''; $('.tilt', el).style.transition = ''; });
        placeAll();
      }
    };
    // first frame right away, so the cards never flash in their final spot
    frame(t0);
    requestAnimationFrame(frame);
  };
  tableGather = () => {
    slots.forEach((el, k) => {
      el.style.transition = `transform .25s var(--ease) ${k * 20}ms`;
      $('.tilt', el).style.transition = `transform .25s var(--ease) ${k * 20}ms`;
      setCard(el, CX + baseX[k], CY, baseR[k]);
    });
  };
  tableReset = () => { slots.forEach((el) => { el.style.transition = ''; el.style.opacity = ''; $('.tilt', el).style.transition = ''; }); placeAll(); };
  // wait for the fonts (max 500ms) so the text doesn't jump while the cards are moving
  if (START === 'first') {
    slots.forEach((el) => { el.style.opacity = 0; });
    const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([ready, new Promise((r) => setTimeout(r, 500))]).then(() => tableAnim('first'));
  }

  function drag(slot, c) {
    let start = null, didMove = false;
    slot.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const s = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s')) || 1;
      const cur = tidy && !moved[c.id] ? { x: c.tx, y: c.ty } : pos[c.id];
      start = { x: e.clientX, y: e.clientY, ox: cur.x, oy: cur.y, s };
      didMove = false;
      slot.setPointerCapture(e.pointerId);
      slot.style.zIndex = ++top;
    });
    let trail = [], fly = 0;
    slot.addEventListener('pointerdown', () => { cancelAnimationFrame(fly); trail = []; slot.classList.remove('flying'); });
    slot.addEventListener('pointermove', (e) => {
      if (!start) return;
      const dx = (e.clientX - start.x) / start.s, dy = (e.clientY - start.y) / start.s;
      trail.push({ x: dx, y: dy, t: performance.now() });
      if (trail.length > 6) trail.shift();
      if (!didMove && Math.abs(dx) + Math.abs(dy) > 6) { didMove = true; slot.classList.add('dragging'); moved[c.id] = true; }
      if (!didMove) return;
      pos[c.id] = { x: start.ox + dx, y: start.oy + dy, r: 0 };
      place(c);
    });
    const end = () => {
      if (!start) return;
      start = null;
      if (didMove) {
        slot.classList.remove('dragging');
        // throw: keep the speed of the last ~80ms, then let friction take over
        const now = performance.now();
        const recent = trail.filter((p) => now - p.t < 90);
        let vx = 0, vy = 0;
        if (recent.length > 1) {
          const a = recent[0], b = recent[recent.length - 1], dt = Math.max(16, b.t - a.t);
          vx = (b.x - a.x) / dt; vy = (b.y - a.y) / dt;
        }
        const speed = Math.hypot(vx, vy);
        const land = () => {
          pos[c.id].r = c.straight ? 0 : Math.round(Math.max(-4, Math.min(4, (Math.random() * 4 - 2) * (1 + Math.min(speed, 1)))) * 10) / 10;
          place(c);
        };
        if (REDUCED || speed < 0.25) { land(); return; }
        slot.classList.add('flying');
        let last = now;
        const step = (t2) => {
          const dt = Math.min(40, t2 - last); last = t2;
          const p = pos[c.id];
          p.x += vx * dt; p.y += vy * dt;
          const f = Math.pow(0.92, dt / 16.67);
          vx *= f; vy *= f;
          // the table has edges: stop there, with a tiny bounce
          if (p.x < -20) { p.x = -20; vx = -vx * 0.25; } if (p.x > 1280 - 240) { p.x = 1280 - 240; vx = -vx * 0.25; }
          if (p.y < -10) { p.y = -10; vy = -vy * 0.25; } if (p.y > 860 - 200) { p.y = 860 - 200; vy = -vy * 0.25; }
          p.r = 0;
          slot.style.transform = `translate(${p.x}px, ${p.y}px)`;
          if (Math.hypot(vx, vy) > 0.02) fly = requestAnimationFrame(step);
          else { slot.classList.remove('flying'); land(); }
        };
        fly = requestAnimationFrame(step);
      }
    };
    slot.addEventListener('pointerup', end);
    slot.addEventListener('pointercancel', end);
    // a drag is not a click
    slot.addEventListener('click', (e) => { if (didMove) { e.preventDefault(); didMove = false; } });
  }

  // tidy up
  const tidyBtn = $('[data-tidy]');
  const sticker = $('.sticker');
  let si = 0;
  sticker.style.clipPath = burst();
  const stickerText = () => {
    const list = LANG === 'nl' ? STICKER_NL : STICKER;
    sticker.textContent = tidy ? t('tidy.sticker', 'ok fine,\n100 now') : list[si % list.length];
    const [bg, fg] = STICKER_COLORS[si % STICKER_COLORS.length];
    sticker.style.background = bg;
    sticker.style.color = fg;
  };
  const tidyLabel = () => { if (tidyBtn) tidyBtn.textContent = tidy ? t('mess', 'Mess it up again') : t('tidy', 'Tidy up'); };
  stickerText();
  tidyLabel();
  langHooks.push(() => {
    CARDS.forEach((c, i) => { $(`.slot[data-id="${c.id}"] .tilt`, stage).innerHTML = cardHTML(c, 'd' + i); });
    THINGS.forEach((th) => { $(`.slot[data-id="${th.id}"] .tilt`, stage).innerHTML = thingHTML(th); });
    tidyLabel();
    stickerText();
  });
  if (tidyBtn) tidyBtn.addEventListener('click', () => {
    tidy = !tidy;
    Object.keys(moved).forEach((k) => delete moved[k]);
    tidyLabel();
    placeAll();
    stickerText();
  });

  // sticker: every tap a new line and a small turn
  sticker.addEventListener('click', () => {
    si++;
    tidy = false;
    tidyLabel();
    placeAll();
    stickerText();
    const r = Math.round(Math.random() * 32 - 16);
    sticker.style.transform = `rotate(${r}deg) scale(1.07)`;
    setTimeout(() => { sticker.style.transform = `rotate(${r}deg)`; }, 160);
  });
}

// ---------- mobile deck ----------
function deck() {
  const el = $('.deck');
  if (!el) return;
  const order = ['funda', 'hoz', 'kijkenbij', 'kantine']; // Funda, Hopeloos op zoek, Kijken Bij, Nieuwe Kantine (hidden cards drop out)
  const list = order.map((id) => CARDS.find((c) => c.id === id)).filter(Boolean);
  const n = list.length;
  const rots = [0, 1.5, -1.2, 0.8];
  let idx = 0;
  const pager = $('.pager .pos');
  // one card: nothing to swipe, so no '(1/1) · swipe →' (15 Dec). Comes back by itself once there are two.
  if (n < 2 && $('.pager')) $('.pager').style.display = 'none';

  // up to four slots, back to front (one per card, so nothing shows twice)
  const depth = Math.min(4, n);
  const slots = Array.from({ length: depth }, (_, i) => depth - 1 - i).map((d) => {
    const s = document.createElement('div');
    s.className = 'slot';
    s.dataset.depth = d;
    s.style.zIndex = 10 - d;
    el.appendChild(s);
    return s;
  });

  function render(first) {
    slots.forEach((s) => {
      const d = +s.dataset.depth;
      const c = list[(idx + d) % n];
      s.innerHTML = `<div class="${first ? 'drop' : ''}" style="animation-delay:${450 + (3 - d) * 80}ms">${cardHTML(c, 'm' + d)}</div>`;
      s.style.transition = 'none';
      s.style.transform = `translateY(${d * 12}px) scale(${1 - d * 0.04}) rotate(${c.straight ? 0 : rots[d]}deg)`;
    });
    if (pager) pager.textContent = `( ${idx + 1} / ${n} )`;
  }
  render(true);
  langHooks.push(() => render(false));

  const topSlot = slots[slots.length - 1];
  let start = null, dx = 0;
  topSlot.addEventListener('pointerdown', (e) => {
    start = e.clientX; dx = 0;
    topSlot.setPointerCapture(e.pointerId);
    topSlot.style.transition = 'none';
  });
  topSlot.addEventListener('pointermove', (e) => {
    if (start === null) return;
    dx = e.clientX - start;
    topSlot.style.transform = `translateX(${dx}px) rotate(${list[idx].straight ? 0 : dx / 40}deg)`;
  });
  const end = () => {
    if (start === null) return;
    start = null;
    topSlot.style.transition = 'transform .32s cubic-bezier(.4,0,.8,.6)';
    if (Math.abs(dx) > 80) {
      const dir = dx > 0 ? 1 : -1;
      topSlot.style.transform = `translateX(${dir * 460}px) rotate(${list[idx].straight ? 0 : dir * 10}deg)`;
      setTimeout(() => { idx = (idx + 1) % n; render(false); }, 300);
    } else {
      topSlot.style.transition = 'transform .4s cubic-bezier(.2,.7,.2,1)';
      topSlot.style.transform = 'none';
    }
  };
  topSlot.addEventListener('pointerup', end);
  topSlot.addEventListener('pointercancel', end);
  topSlot.addEventListener('click', (e) => { if (Math.abs(dx) > 4) e.preventDefault(); });
}

// a Figma-style selection box around the one serif word, with its real size

// ---------- open cards: a card unfolds on the table (13 Dec) ----------
// Nothing leaves the table: the rest dims, the card you picked up grows into a page. Esc, the cross or a click next to it puts it back.
// #funda, #kijkenbij and #kantine open straight away, so a link can land on an open card.
// 'since' = the year I started on it, shown above the text with the status. Hopeloos op zoek has no page, its card still goes to Instagram.
const PAGES = {
  funda: {
    since: 2024,
    case: true, // editorial layout (13 Dec): wide panel, text and pictures take turns. Still no cases, just more room.
    blocks: [
      { lede: "This is where I spend most of my week.", nl: "Hier ben ik het grootste deel van m'n week." },
      { p: "I'm a product designer in Team Insights, where we turn a lot of housing data into stuff people can actually use.",
        nl: "Ik ben product designer in Team Insights, waar we heel veel woningdata omzetten in dingen waar mensen echt iets aan hebben." },
      { figs: 'one', images: [
        { src: 'assets/pages/funda-team-insights-wide.jpg', alt: 'Team Insights in a lobby full of plants', nlAlt: 'Team Insights in een lobby vol planten', cap: 'Team Insights', nlCap: 'Team Insights' }
      ] },
      { h: "A role that didn't exist yet", nlh: 'Een rol die nog niet bestond',
        p: "I came in through a four-month consultancy and somehow never left. Along the way my manager at the time and I shaped a role that didn't exist yet: hands-on design plus design ops.",
        nl: "Ik kwam binnen via een consultancy van vier maanden en ben eigenlijk nooit meer weggegaan. Onderweg hebben mijn manager van toen en ik een rol bedacht die nog niet bestond: hands-on design plus design ops." },
      { split: { src: 'assets/pages/funda-product-design-team.jpg?v=2', alt: 'Photobooth strip from the Funda Christmas party 2026 with the product design team', nlAlt: 'Fotostrip van het Funda-kerstfeest 2026 met het product design-team', cap: 'The product design team, Christmas 2026', nlCap: 'Het product design-team, kerst 2026' },
        h: 'Somewhere between teams', nlh: 'Ergens tussen teams in',
        p: "So next to my team work I look after the design system, make workflows a bit less painful and try to get product, dev, marketing and brand on the same page. Very satisfying for someone who likes building systems a bit too much.",
        nl: "Dus naast mijn teamwerk zorg ik voor het design system, maak ik workflows wat minder pijnlijk en probeer ik product, dev, marketing en brand op één lijn te krijgen. Heerlijk voor iemand die iets te graag systemen bouwt." },
      { h: 'Rather watch than read?', nlh: 'Liever kijken dan lezen?',
        p: "One video about rolling out Funda's refreshed look in lots of small steps, and a short interview for Funda's Mission Monday series.",
        nl: "Eén video over hoe we de vernieuwde look van Funda in heel veel kleine stapjes hebben uitgerold, en een kort interview voor Funda's Mission Monday-serie." },
      // Both videos live on LinkedIn (Funda's posts). Poster + link until Funda shares the original files; then swap for a real <video>.
      { videos: [
        { href: 'https://www.linkedin.com/feed/update/urn:li:activity:7404506763120562176/', poster: 'assets/pages/funda-video-poster.jpg', shape: 'wide',
          cap: 'Small steps ↗', nlCap: 'Kleine stapjes ↗', alt: "Video about rolling out Funda's refreshed visual identity, on LinkedIn", nlAlt: 'Video over de uitrol van de vernieuwde visuele identiteit van Funda, op LinkedIn' },
        { href: 'https://www.linkedin.com/feed/update/urn:li:activity:7424020647560925184/', poster: 'assets/pages/funda-mission-monday-poster.jpg?v=2', shape: 'tall',
          cap: 'Mission Monday ↗', nlCap: 'Mission Monday ↗', alt: "Interview with Levi for Funda's Mission Monday series, on LinkedIn", nlAlt: 'Interview met Levi voor de Mission Monday-serie van Funda, op LinkedIn' }
      ] },
      { h: 'No cases yet', nlh: 'Nog geen cases', note: true,
        p: "Not because I'm being mysterious, I just want to do them properly. Later.",
        nl: 'Niet omdat ik mysterieus doe, ik wil ze gewoon goed doen. Later.' }
    ],
    link: { href: 'https://www.funda.nl', label: 'funda.nl ↗' }
  },
  kijkenbij: {
    since: 2026,
    body: [
      "My best friend Machteld took over a glasses shop for kids in Arnhem this autumn. She knows everything about eyes, I know a bit about websites. So: deal.",
      "I do the brand, the website and the marketing, she decides. Designing for a one-woman shop is a whole different game than Funda: everything has to work for someone who's an optician and an entrepreneur at the same time.",
      "Logo and colours are still in progress, like most things here."
    ],
    nl: [
      "Mijn beste vriendin Machteld nam dit najaar een kinderbrillenwinkel in Arnhem over. Zij weet alles van ogen, ik een beetje van websites. Dus: deal.",
      "Ik doe het merk, de website en de marketing, zij beslist. Ontwerpen voor een eenvrouwszaak is echt iets anders dan Funda: alles moet werken voor iemand die opticien én ondernemer is.",
      "Logo en kleuren zijn nog in de maak, zoals de meeste dingen hier."
    ],
    figs: 'duo',
    images: [
      { src: 'assets/pages/kijkenbij-afspraak-desktop.jpg', alt: 'Booking an appointment on the Kijken bij Machteld website: pick a day and a time', nlAlt: 'Een afspraak maken op de website van Kijken bij Machteld: kies een dag en een tijd', cap: 'Booking an appointment', nlCap: 'Een afspraak maken' },
      { src: 'assets/pages/kijkenbij-afspraak-mobiel.jpg', alt: 'The same booking step on a phone', nlAlt: 'Dezelfde stap op een telefoon', cap: 'and on your phone', nlCap: 'en op je telefoon' }
    ],
    link: { href: 'https://kijken-bij.nl', label: 'kijken-bij.nl ↗' }
  },
  kantine: {
    since: 2026,
    body: [
      "A small vegan canteen in Arnhem, run by friends of mine. Different menu every week, made for sharing. Also known as my Thursday nights.",
      "Their current site has everything, you just have to dig for it. So I sketched them a new one: the menu is the homepage, booking is one button, and the people behind it get to be up front.",
      "Not live, not even close. Just a proposal for now. To be continued over the next glass of wine."
    ],
    nl: [
      "Een kleine vegan kantine in Arnhem, van vrienden van me. Elke week een ander menu, om te delen. Ook wel bekend als m'n donderdagavond.",
      "Hun huidige site heeft alles, je moet er alleen naar zoeken. Dus ik schetste een nieuwe: het menu is de homepage, reserveren is één knop, en de mensen erachter staan vooraan.",
      "Niet live, nog lang niet. Voor nu een voorstel. Wordt vervolgd bij het volgende wijntje."
    ],
    figs: 'trio',
    images: [
      { src: 'assets/pages/kantine-letters.jpg', alt: 'Type for the new site: this week’s theme in big red capitals, the dishes underneath', nlAlt: 'Letters voor de nieuwe site: het thema van de week in grote rode kapitalen, de gerechten eronder', cap: 'This week’s theme gets the big letters', nlCap: 'Het thema van de week krijgt de grote letters' },
      { src: 'assets/pages/kantine-kleur.jpg', alt: 'Colours: forest green, tomato, cream and white', nlAlt: 'Kleuren: bosgroen, tomaat, crème en wit', cap: 'Their colours, plus one new one', nlCap: 'Hun kleuren, plus één nieuwe' },
      { src: 'assets/pages/kantine-reserveren.jpg', alt: 'Booking on a phone: one button at the bottom of the screen', nlAlt: 'Reserveren op een telefoon: één knop onderin het scherm', cap: 'Booking is one button', nlCap: 'Reserveren is één knop' }
    ]
  }
};
Object.assign(NL, { 'close': 'Sluiten', 'open.hint': 'Esc of klik ernaast om terug te leggen' });

// ---------- Kijken Bij as a real case (13 Dec): problem, three decisions, before/after ----------
// Blocks: lede, p, list, h (a decision, with a number), figs, route (the before/after drawings), note.
// "Before" is redrawn as a wireframe from the archived site (Jul/Aug 2026): no name of the previous owner, no photos.
const ROUTE_TXT = {
  en: { before: 'Before', after: 'After', splash: 'Splash', page: 'Booking page', choose: 'choose first', b1: 'Afspraak maken', b2: 'Website',
    three: '3 buttons, 3 different texts', read: 'read this first', planner: 'the planner, all the way down', side: 'and next to it: phone, WhatsApp, email',
    pages: ['Splash', 'Home', 'Menu'], one: 'one button, everywhere', steps: ['Appointment', 'Day & time', 'Your details', 'Done'], help: 'App me · Bel me', helpk: 'help, inside the flow' },
  nl: { before: 'Voor', after: 'Na', splash: 'Splash', page: 'Afspraakpagina', choose: 'eerst kiezen', b1: 'Afspraak maken', b2: 'Website',
    three: '3 knoppen, 3 teksten', read: 'eerst dit lezen', planner: 'de planner, helemaal onderaan', side: 'en ernaast: bellen, WhatsApp, mail',
    pages: ['Splash', 'Home', 'Menu'], one: 'één knop, overal', steps: ['Afspraak', 'Dag en tijd', 'Je gegevens', 'Klaar'], help: 'App me · Bel me', helpk: 'hulp, ín de flow' }
};

function routeSVG() {
  const T = ROUTE_TXT[LANG] || ROUTE_TXT.en;
  const btn = (x, y, w, label, cls = '') => `<rect class="r-btn ${cls}" x="${x}" y="${y}" width="${w}" height="16" rx="8"/><text class="r-t r-small" x="${x + w / 2}" y="${y + 11.5}" text-anchor="middle">${label}</text>`;
  const lines = (x, y, n, w) => Array.from({ length: n }, (_, i) => `<rect class="r-line" x="${x}" y="${y + i * 9}" width="${i === n - 1 ? w * .6 : w}" height="3" rx="1.5"/>`).join('');
  const mark = (x, y, n) => `<circle class="r-mark" cx="${x}" cy="${y}" r="7"/><text class="r-markt" x="${x}" y="${y + 3.5}" text-anchor="middle">${n}</text>`;
  const before = `
  <svg class="route" viewBox="0 0 440 340" role="img" aria-label="${T.before}: ${T.choose}, ${T.three}, ${T.planner}">
    <text class="r-k" x="0" y="12">${T.before}</text>
    <!-- splash -->
    <rect class="r-screen" x="0" y="28" width="168" height="200" rx="8"/>
    <text class="r-t r-small r-dim" x="10" y="44">${T.splash}</text>
    <circle class="r-fill" cx="84" cy="88" r="26"/>
    ${lines(44, 124, 2, 80)}
    ${btn(34, 150, 100, T.b1, 'hot')}
    ${btn(34, 174, 100, T.b2)}
    ${mark(152, 166, 1)}
    <text class="r-t r-lbl" x="0" y="248">① ${T.choose}</text>
    <path class="r-arrow" d="M134 158 C 170 158, 176 70, 196 70" marker-end="url(#ah)"/>
    <!-- booking page -->
    <rect class="r-screen" x="200" y="28" width="240" height="248" rx="8"/>
    <rect class="r-bar" x="200" y="28" width="240" height="30" rx="8"/>
    <circle class="r-fill" cx="220" cy="43" r="9"/>
    ${btn(256, 35, 90, 'AFSPRAAK MAKEN', 'hot')}
    ${btn(352, 35, 80, 'Afspraak maken', 'hot')}
    ${mark(301, 66, 2)}${mark(392, 66, 2)}
    ${lines(214, 82, 7, 130)}
    <text class="r-t r-small r-dim" x="350" y="98">${T.read}</text>
    ${btn(236, 152, 92, 'Maak de afspraak', 'hot')}
    ${mark(338, 160, 2)}
    <rect class="r-planner" x="214" y="214" width="212" height="48" rx="6"/>
    <text class="r-t r-small r-dim" x="320" y="242" text-anchor="middle">${T.planner}</text>
    ${mark(426, 210, 3)}
    <text class="r-t r-lbl" x="200" y="296">② ${T.three}</text>
    <text class="r-t r-lbl" x="200" y="314">③ ${T.planner}</text>
    <text class="r-t r-lbl r-dim" x="200" y="334">${T.side}</text>
    <defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z" class="r-head"/></marker></defs>
  </svg>`;
  const after = `
  <svg class="route" viewBox="0 0 440 340" role="img" aria-label="${T.after}: ${T.one}, ${T.steps.join(', ')}, ${T.helpk}">
    <text class="r-k" x="0" y="12">${T.after}</text>
    ${T.pages.map((p, i) => `
      <rect class="r-screen" x="0" y="${28 + i * 62}" width="150" height="50" rx="8"/>
      <text class="r-t r-small r-dim" x="10" y="${44 + i * 62}">${p}</text>
      ${btn(36, 58 + i * 62 - 6, 104, 'Maak een afspraak →', 'on')}
      <path class="r-arrow on" d="M150 ${60 + i * 62} C 180 ${60 + i * 62}, 182 122, 206 122" marker-end="url(#ah2)"/>`).join('')}
    <text class="r-t r-lbl" x="0" y="230">${T.one}</text>
    <!-- one flow -->
    <rect class="r-screen" x="210" y="70" width="230" height="104" rx="8"/>
    ${T.steps.map((s, i) => `
      <circle class="r-step ${i < 2 ? 'done' : ''}" cx="${236 + i * 60}" cy="104" r="8"/>
      ${i < 3 ? `<rect class="r-link ${i < 1 ? 'done' : ''}" x="${244 + i * 60}" y="103" width="44" height="2"/>` : ''}
      <text class="r-t r-small" x="${236 + i * 60}" y="130" text-anchor="middle">${s}</text>`).join('')}
    <rect class="r-line" x="226" y="148" width="120" height="3" rx="1.5"/>
    <!-- help -->
    <path class="r-arrow on" d="M296 174 L296 212"/>
    ${btn(250, 214, 92, T.help, 'on')}
    <text class="r-t r-lbl" x="210" y="258">${T.helpk}</text>
    <defs><marker id="ah2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z" class="r-head on"/></marker></defs>
  </svg>`;
  return `<div class="op-route">${before}${after}</div>`;
}

Object.assign(PAGES.kijkenbij, {
  case: true,
  blocks: [
    { lede: 'Booking an appointment was possible. Finding where to do that was the hard part.', nl: 'Een afspraak maken kon prima. Uitvinden wáár, dat was het lastige.' },
    { list: [
      ['Every page had its own way in. The splash asked you to choose between “appointment” and “website” before you’d seen anything.', 'Elke pagina had z’n eigen ingang. De splash liet je kiezen tussen “afspraak” en “website” voordat je iets had gezien.'],
      ['The booking page had three buttons with three different texts. The planner itself was all the way down, under a block of instructions.', 'De afspraakpagina had drie knoppen met drie verschillende teksten. De planner zelf stond helemaal onderaan, onder een blok uitleg.'],
      ['Next to it: phone, WhatsApp and email. All fine, but nobody knew which one to use.', 'En ernaast: bellen, WhatsApp en mail. Allemaal prima, maar niemand wist welke je moest kiezen.']
    ] },
    { p: 'And all of it had to stay doable for one person who’s an optician and an entrepreneur at the same time. That was the real brief.', nl: 'En alles moest te doen blijven voor één persoon die opticien én ondernemer is. Dat was eigenlijk de echte opdracht.' },
    { route: true },
    { p: 'My best friend Machteld took over the shop this autumn. I do the brand, the website and the marketing. She knows everything about eyes, talks to every customer and makes the calls.', nl: 'Mijn beste vriendin Machteld nam de winkel dit najaar over. Ik doe het merk, de website en de marketing. Zij weet alles van ogen, spreekt elke klant en hakt de knopen door.' },
    { h: 'One way in', nlh: 'Eén ingang', n: 1,
      p: 'Same button, same words, on every page. The splash, the homepage and the menu all lead to the same flow. Sounds obvious. It wasn’t there.',
      nl: 'Dezelfde knop, dezelfde woorden, op elke pagina. De splash, de homepage en het menu leiden allemaal naar dezelfde flow. Klinkt logisch. Het was er niet.' },
    { figs: 'one', images: [{ src: 'assets/pages/kijkenbij-header.jpg', alt: 'The header of the new site with one button: Maak een afspraak', nlAlt: 'De header van de nieuwe site met één knop: Maak een afspraak', cap: 'One button in the header, on every page', nlCap: 'Eén knop in de header, op elke pagina' }] },
    { h: 'The booking tool joins the shop', nlh: 'De afsprakentool hoort erbij', n: 2,
      p: 'The booking plugin used to look like a different website. Now it’s in the shop’s own colours and type, in four clear steps, with the calendar right there instead of at the bottom.',
      nl: 'De afsprakenplugin leek eerst een andere website. Nu zit hij in de eigen kleuren en letters, in vier duidelijke stappen, met de kalender meteen in beeld in plaats van onderaan.' },
    { figs: 'duo', images: [
      { src: 'assets/pages/kijkenbij-afspraak-desktop.jpg', alt: 'Step 2 of booking: pick a day in the calendar and a time next to it', nlAlt: 'Stap 2 van een afspraak: kies een dag in de kalender en een tijd ernaast', cap: 'Four steps, calendar first', nlCap: 'Vier stappen, kalender voorop' },
      { src: 'assets/pages/kijkenbij-afspraak-mobiel.jpg', alt: 'The same step on a phone', nlAlt: 'Dezelfde stap op een telefoon', cap: 'and on your phone', nlCap: 'en op je telefoon' }] },
    { h: 'Help moves into the flow', nlh: 'Hulp verhuist naar de flow', n: 3,
      p: 'Phone, WhatsApp and email didn’t disappear. They moved next to the booking, for whoever isn’t sure which appointment they need. Plus a short “what to expect”, so nobody has to read a manual first.',
      nl: 'Bellen, WhatsApp en mail zijn niet weg. Ze staan nu naast de afspraak, voor wie twijfelt welke afspraak ze nodig hebben. Plus een kort “wat kun je verwachten”, zodat niemand eerst een handleiding hoeft te lezen.' },
    { figs: 'side', images: [{ src: 'assets/pages/kijkenbij-hulp.jpg', alt: 'Next to the booking: buttons to app or call, and a short list of what to expect', nlAlt: 'Naast de afspraak: knoppen om te appen of te bellen, en een korte lijst met wat je kunt verwachten', cap: 'App me, Bel me, and what to expect', nlCap: 'App me, Bel me, en wat je kunt verwachten' }] },
    { h: 'Still open', nlh: 'Nog open', note: true,
      p: 'Logo, colours and type are still in progress, like most things here. And Google once rejected one of our ads because it thought an optician was a social casino. Probably the wallpaper.',
      nl: 'Logo, kleuren en letters zijn nog in de maak, zoals de meeste dingen hier. En Google keurde een keer een advertentie af omdat het dacht dat een opticien een social casino was. Waarschijnlijk het behang.' }
  ]
});


// ---------- Nieuwe Kantine as a case (13 Dec) ----------
// "Before" redrawn from the findings in the design direction (p.2), not screenshots of their site (those carry Mike Witjes' photos).
// "After" = screenshots of Prototype A, only the parts without photos.
const ROUTE_TXT_K = {
  en: { before: 'Before', after: 'After', home: 'Home', menu: 'Menu', phone: 'Phone', intro: 'a long intro', nomenu: 'no menu on the homepage', menulate: 'the menu comes after an intro', popup: 'booking covers half the screen', spread: 'the rules, spread over pages', pages: ['Groups', 'Contact', 'About us'],
    week: 'THIS WEEK', theme: 'SPAANS', res: 'Reserveer een tafel', resm: 'Reserveer', menub: 'Menu', a1: 'the menu ís the homepage', a2: 'one button, always there', a3: 'all the rules in one place', rules: ['Booking', 'Groups', 'Allergies', 'Always in', 'Catering'] },
  nl: { before: 'Voor', after: 'Na', home: 'Home', menu: 'Menu', phone: 'Telefoon', intro: 'een lange intro', nomenu: 'geen menu op de homepage', menulate: 'het menu komt na een intro', popup: 'reserveren bedekt het halve scherm', spread: 'de regels, verspreid over pagina’s', pages: ['Groepen', 'Contact', 'Over ons'],
    week: 'DEZE WEEK', theme: 'SPAANS', res: 'Reserveer een tafel', resm: 'Reserveer', menub: 'Menu', a1: 'het menu ís de homepage', a2: 'één knop, altijd in beeld', a3: 'alle regels op één plek', rules: ['Reserveren', 'Groepen', 'Allergieën', 'Altijd erin', 'Catering'] }
};
function routeKantine() {
  const T = ROUTE_TXT_K[LANG] || ROUTE_TXT_K.en;
  const btn = (x, y, w, label, cls = '') => `<rect class="r-btn ${cls}" x="${x}" y="${y}" width="${w}" height="16" rx="3"/><text class="r-t r-small" x="${x + w / 2}" y="${y + 11.5}" text-anchor="middle">${label}</text>`;
  const lines = (x, y, n, w, step = 9) => Array.from({ length: n }, (_, i) => `<rect class="r-line" x="${x}" y="${y + i * step}" width="${i === n - 1 ? w * .6 : w}" height="3" rx="1.5"/>`).join('');
  const mark = (x, y, n) => `<circle class="r-mark" cx="${x}" cy="${y}" r="7"/><text class="r-markt" x="${x}" y="${y + 3.5}" text-anchor="middle">${n}</text>`;
  const bar = (x, y, w) => `<rect class="r-bar" x="${x}" y="${y}" width="${w}" height="20" rx="6"/><rect class="r-fill" x="${x + w / 2 - 16}" y="${y + 6}" width="32" height="8" rx="2"/>`;
  const before = `
  <svg class="route" viewBox="0 0 440 340" role="img" aria-label="${T.before}: ${T.nomenu}, ${T.menulate}, ${T.popup}, ${T.spread}">
    <text class="r-k" x="0" y="12">${T.before}</text>
    <rect class="r-screen" x="0" y="28" width="130" height="190" rx="6"/>${bar(0, 28, 130)}
    <text class="r-t r-small r-dim" x="8" y="62">${T.home}</text>
    ${lines(12, 72, 8, 104)}
    <rect class="r-fill" x="12" y="148" width="106" height="54" rx="3"/>
    ${mark(124, 70, 1)}
    <rect class="r-screen" x="148" y="28" width="130" height="190" rx="6"/>${bar(148, 28, 130)}
    <text class="r-t r-small r-dim" x="156" y="62">${T.menu}</text>
    ${lines(160, 72, 9, 104)}
    <text class="r-t r-small r-dim" x="160" y="164">${T.intro} …</text>
    <rect class="r-planner" x="160" y="176" width="106" height="32" rx="3"/>${lines(168, 186, 2, 70, 9)}
    ${mark(272, 176, 2)}
    <rect class="r-screen" x="300" y="28" width="96" height="190" rx="12"/>${bar(300, 28, 96)}
    ${lines(310, 60, 5, 76)}
    <rect class="r-popup" x="304" y="112" width="88" height="100" rx="6"/>
    ${lines(314, 124, 4, 60)}
    ${mark(396, 112, 3)}
    ${T.pages.map((p, i) => `<rect class="r-screen" x="${i * 82}" y="236" width="72" height="34" rx="5"/><text class="r-t r-small r-dim" x="${i * 82 + 8}" y="250">${p}</text><rect class="r-line" x="${i * 82 + 8}" y="257" width="${30 + i * 8}" height="3" rx="1.5" style="fill: var(--r-hot)"/>`).join('')}
    ${mark(244, 236, 4)}
    <text class="r-t r-lbl" x="0" y="296">① ${T.nomenu}   ② ${T.menulate}</text>
    <text class="r-t r-lbl" x="0" y="314">③ ${T.popup}</text>
    <text class="r-t r-lbl" x="0" y="332">④ ${T.spread}</text>
  </svg>`;
  const after = `
  <svg class="route" viewBox="0 0 440 340" role="img" aria-label="${T.after}: ${T.a1}, ${T.a2}, ${T.a3}">
    <text class="r-k" x="0" y="12">${T.after}</text>
    <rect class="r-screen" x="0" y="28" width="250" height="190" rx="6"/>
    <rect class="r-bar" x="0" y="28" width="250" height="22" rx="6"/><rect class="r-fill" x="109" y="35" width="32" height="8" rx="2"/>
    ${btn(170, 31, 74, T.res, 'on')}
    <rect class="r-big" x="40" y="66" width="170" height="5" rx="2.5" style="opacity:.55"/><rect class="r-big" x="60" y="76" width="130" height="5" rx="2.5" style="opacity:.55"/>
    <text class="r-t r-small r-dim" x="125" y="104" text-anchor="middle">${T.week}</text>
    <text class="r-t r-hott" x="125" y="128" text-anchor="middle" style="font-size:22px; letter-spacing:.04em; font-weight:400">${T.theme}</text>
    ${[0, 1, 2].map((i) => `<rect class="r-line" x="${85 - i * 4}" y="${144 + i * 16}" width="${80 + i * 8}" height="3" rx="1.5"/>`).join('')}
    <rect class="r-btn" x="92" y="194" width="66" height="14" rx="2"/>
    <text class="r-t r-lbl" x="0" y="238">${T.a1}</text>
    <rect class="r-screen" x="290" y="28" width="104" height="190" rx="12"/>
    <rect class="r-bar" x="290" y="28" width="104" height="20" rx="12"/>
    <text class="r-t r-small r-dim" x="342" y="68" text-anchor="middle">${T.week}</text>
    <text class="r-t r-hott" x="342" y="88" text-anchor="middle" style="font-size:16px; font-weight:400">${T.theme}</text>
    ${lines(304, 100, 6, 76, 10)}
    ${btn(296, 194, 46, T.resm, 'on')}${btn(346, 194, 42, T.menub)}
    <text class="r-t r-lbl" x="290" y="238">${T.a2}</text>
    <rect class="r-screen" x="0" y="258" width="440" height="50" rx="6"/>
    ${T.rules.map((r, i) => `<text class="r-t r-small" x="${12 + i * 86}" y="276" style="font-weight:600; letter-spacing:.06em">${r.toUpperCase()}</text>${lines(12 + i * 86, 284, 2, 66, 7)}`).join('')}
    <text class="r-t r-lbl" x="0" y="328">${T.a3}</text>
  </svg>`;
  return `<div class="op-route">${before}${after}</div>`;
}

Object.assign(PAGES.kantine, {
  case: true,
  blocks: [
    { lede: 'Their site is completely them. You just have to dig for it.', nl: 'Hun site is helemaal hen. Je moet er alleen naar zoeken.' },
    { list: [
      ['The menu, which changes every week and is the whole point, isn’t on the homepage. On the menu page it only shows up after a long intro.', 'Het menu, dat elke week wisselt en eigenlijk de hele reden is, staat niet op de homepage. Op de menupagina komt het pas na een lange intro.'],
      ['Booking pops up by itself and covers half the screen on your phone.', 'Reserveren springt vanzelf open en bedekt op je telefoon het halve scherm.'],
      ['The practical stuff, like groups and allergies, is spread across pages. And their personality only lives on the About page.', 'Praktische dingen, zoals groepen en allergieën, staan verspreid over pagina’s. En hun persoonlijkheid zit alleen op Over ons.']
    ] },
    { p: 'And whatever I made, they have to keep it running themselves, in Wix, without code, with a new menu every single week.', nl: 'En wat ik ook maak, ze moeten het zelf bijhouden, in Wix, zonder code, met elke week een nieuw menu.' },
    { route: true },
    { p: 'It’s a small vegan canteen in Arnhem, run by friends of mine. Different menu every week, made for sharing. Also known as my Thursday nights. I made the proposal: the direction, five agreements every screen has to meet, and a clickable prototype. They decide.', nl: 'Het is een kleine vegan kantine in Arnhem, van vrienden van me. Elke week een ander menu, om te delen. Ook wel bekend als m’n donderdagavond. Ik maakte het voorstel: de richting, vijf afspraken waar elk scherm aan voldoet, en een klikbaar prototype. Zij beslissen.' },
    { h: 'The menu ís the homepage', nlh: 'Het menu ís de homepage', n: 1,
      p: 'One sentence that says what the place is, and then straight to this week. As text, not a PDF, so they can change it in a minute and you can read it on your phone.',
      nl: 'Eén zin die zegt wat het is, en dan meteen deze week. Als tekst, geen pdf, zodat zij het in een minuut aanpassen en jij het op je telefoon kunt lezen.' },
    { figs: 'one', images: [{ src: 'assets/pages/kantine-home.jpg', alt: 'Top of the new homepage: one red sentence about the canteen, with a Reserveer een tafel button in the header', nlAlt: 'Bovenkant van de nieuwe homepage: één rode zin over de kantine, met een knop Reserveer een tafel in de header', cap: 'One sentence, then the menu', nlCap: 'Eén zin, dan het menu' }] },
    { figs: 'duo-r', images: [
      { src: 'assets/pages/kantine-weekmenu.jpg', alt: 'This week’s menu on the homepage: theme Spaans and three dishes with prices', nlAlt: 'Het weekmenu op de homepage: thema Spaans en drie gerechten met prijzen', cap: 'This week, right there', nlCap: 'Deze week, meteen in beeld' },
      { src: 'assets/pages/kantine-mobiel-menu.jpg', alt: 'The same menu on a phone, with Reserveer and Menu fixed at the bottom', nlAlt: 'Hetzelfde menu op een telefoon, met Reserveer en Menu vast onderin', cap: 'and on your phone', nlCap: 'en op je telefoon' }] },
    { h: 'Booking is one button', nlh: 'Reserveren is één knop', n: 2,
      p: 'Always in the same place: top right on a laptop, at the bottom of your phone. I first wanted the pop-up gone. They want to keep their booking tool, which is fair. So a fixed button opens it, instead of it jumping up by itself. Still checking if their booking tool can do that.',
      nl: 'Altijd op dezelfde plek: rechtsboven op je laptop, onderin op je telefoon. Ik wilde eerst van de pop-up af. Zij willen hun reserveringstool houden, en dat is eerlijk. Dus nu opent een vaste knop hem, in plaats van dat hij vanzelf opspringt. Nog uitzoeken of hun tool dat kan.' },
    { h: 'All the rules in one place', nlh: 'Alle regels op één plek', n: 3,
      p: 'Groups, allergies, catering, what’s always in the food. Short, scannable, in their own words, at the bottom of every page. No more hunting through three pages before you book.',
      nl: 'Groepen, allergieën, catering, wat er altijd in zit. Kort, scanbaar, in hun eigen woorden, onderaan elke pagina. Niet meer drie pagina’s doorzoeken voordat je reserveert.' },
    { figs: 'one', images: [{ src: 'assets/pages/kantine-reserveren-regels.jpg', alt: 'Booking block with two buttons, and below it the house rules in five short columns', nlAlt: 'Reserveerblok met twee knoppen, en daaronder de huisregels in vijf korte kolommen', cap: 'Booking, then the house rules', nlCap: 'Reserveren, dan de huisregels' }] },
    { h: 'Still open', nlh: 'Nog open', note: true,
      p: 'Not live, not even close. Still to figure out: Wix Editor or Studio, who builds it, and which day the new menu goes online. To be continued over the next glass of wine.',
      nl: 'Niet live, nog lang niet. Nog uitzoeken: Wix Editor of Studio, wie het bouwt, en op welke dag het nieuwe menu online gaat. Wordt vervolgd bij het volgende wijntje.' }
  ]
});

// what an open card looks like inside: used by the card on the table and by a case's own page (15 Dec)
function panelParts(c, p, id, asPage = false) {
    const tx = LANG === 'nl' && c.nl ? { ...c, ...c.nl } : c;
    const nl = LANG === 'nl';
    const figHTML = (b) => `<div class="op-figs ${b.figs}">${b.images.map((im) => `<figure><img src="${im.src}" alt="${nl ? im.nlAlt : im.alt}" loading="lazy" draggable="false"><figcaption>${nl ? im.nlCap : im.cap}</figcaption></figure>`).join('')}</div>`;
    // a poster that opens the video elsewhere (Funda card, 13 Dec). Play button only, no autoplay.
    const videosHTML = (items) => `<div class="op-videos">${items.map((v) => videoHTML(v, nl)).join('')}</div>`;
    // picture and text side by side (Funda, 13 Dec); stacks on a phone
    const splitHTML = (b) => `<div class="op-split"><figure><img src="${b.split.src}" alt="${nl ? b.split.nlAlt : b.split.alt}" loading="lazy" draggable="false"><figcaption>${nl ? b.split.nlCap : b.split.cap}</figcaption></figure><div>${b.h ? `<h3 class="op-h">${nl ? b.nlh : b.h}</h3>` : ''}<p>${nl ? b.nl : b.p}</p></div></div>`;
    const videoHTML = (v, nl) => `<a class="op-video ${v.shape || 'wide'}${v.poster ? '' : ' no-poster'}" href="${v.href}" target="_blank" rel="noopener" aria-label="${nl ? v.nlAlt : v.alt}">${v.poster ? `<img src="${v.poster}" alt="" loading="lazy" draggable="false">` : ''}<span class="op-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span><span class="op-vcap">${nl ? v.nlCap : v.cap}</span></a>`;
    const body = p.blocks ? p.blocks.map((b) => {
      if (b.lede) return `<p class="op-lede">${nl ? b.nl : b.lede}</p>`;
      if (b.list) return `<ul class="op-list">${b.list.map(([en, n]) => `<li>${nl ? n : en}</li>`).join('')}</ul>`;
      if (b.route) return id === 'kantine' ? routeKantine() : routeSVG();
      if (b.figs) return figHTML(b);
      if (b.videos) return videosHTML(b.videos);
      if (b.split) return splitHTML(b);
      if (b.h) return `<h3 class="op-h${b.note ? ' op-still' : ''}">${b.n ? `<span class="op-n">${b.n}</span>` : ''}${nl ? b.nlh : b.h}</h3><p>${nl ? b.nl : b.p}</p>`;
      return `<p>${nl ? b.nl : b.p}</p>`;
    }).join('') : (nl ? p.nl : p.body).map((s) => `<p>${s}</p>`).join('');
    const status = LANG === 'nl' ? (STATUS_NL[c.status] || c.status) : c.status;
    const figs = p.images && !p.blocks ? `<div class="op-figs ${p.figs}">${p.images.map((im) => `<figure><img src="${im.src}" alt="${LANG === 'nl' ? im.nlAlt : im.alt}" loading="lazy" draggable="false"><figcaption>${LANG === 'nl' ? im.nlCap : im.cap}</figcaption></figure>`).join('')}</div>` : '';
    const link = p.link ? `<a class="op-link" href="${p.link.href}" target="_blank" rel="noopener">${p.link.label}</a>` : '';
    const cls = `open-panel skin-${c.skin} s-${c.status.replace(' ', '-')}${p.case ? ' is-case' : ''}`;
    return { cls, label: tx.label, html: `
      <button class="op-close" type="button" aria-label="${t('close', 'Close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
      <header class="op-head">
        <div class="meta"><span class="pill">${LANG === 'nl' ? (PILL_NL[c.pill] || c.pill) : c.pill}</span>${c.mark ? `<img class="mark" src="${c.mark}" alt="" draggable="false">` : ''}</div>
        <div>${c.logo ? (asPage ? `<h1 class="op-logo-h"><img class="logo" src="${c.logo}" alt="${tx.label}" draggable="false"></h1>` : `<img class="logo" src="${c.logo}" alt="${tx.label}" draggable="false">`) : `<${asPage ? 'h1' : 'h2'} class="ttl">${tx.title}</${asPage ? 'h1' : 'h2'}>`}<p class="line">${tx.line}</p></div>
      </header>
      <div class="op-body">
        <p class="op-num">${LANG === 'nl' ? 'sinds' : 'since'} ${p.since} · ${status}</p>
        ${body}${figs}${link}
      </div>` };
}

function openCards() {
  const layer = document.createElement('div');
  layer.className = 'open-layer';
  layer.hidden = true;
  layer.innerHTML = '<div class="open-dim"></div><div class="op-shadow" aria-hidden="true"></div><div class="open-panel" role="dialog" aria-modal="true" tabindex="-1"></div>';
  document.body.appendChild(layer);
  const dim = $('.open-dim', layer), panel = $('.open-panel', layer), shadow = $('.op-shadow', layer);
  // the shadow lives on its own layer behind the panel (14 Dec): the panel's clip-path during the unfold
  // would cut a shadow on the panel itself away, and then it popped in at the end
  const syncShadow = () => Object.assign(shadow.style, { left: panel.style.left, top: panel.style.top, width: panel.offsetWidth + 'px', height: panel.offsetHeight + 'px' });
  if (window.ResizeObserver) new ResizeObserver(() => { if (current && !busy) syncShadow(); }).observe(panel);
  let current = null, lastFocus = null, pushed = false, busy = false;

  const card = (id) => CARDS.find((c) => c.id === id);
  // the card on screen right now (table on desktop, stack on mobile)
  const onScreen = (id) => $$(`a.card[data-id="${id}"]`).find((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
  const hideSrc = (id, on) => { const a = onScreen(id); if (a) a.style.visibility = on ? 'hidden' : ''; };

  function render(id) {
    const c = card(id), parts = panelParts(c, PAGES[id], id);
    shadow.className = `op-shadow sh-${c.skin}`;
    panel.className = parts.cls;
    panel.setAttribute('aria-label', parts.label);
    panel.innerHTML = parts.html;
    $('.op-close', panel).addEventListener('click', () => close());
  }

  // where the panel ends up
  function target() {
    const vw = innerWidth, vh = innerHeight, m = vw < 900, big = current && PAGES[current].case;
    if (m) {
      // phone: a sheet that comes up from the card and fills the screen, flush with the bottom.
      // Short pages (Funda) don't float in the middle any more, the card colour just carries on
      const top = 10, w = vw, h = vh - top;
      Object.assign(panel.style, { width: w + 'px', height: h + 'px', maxHeight: h + 'px', left: '0px', top: top + 'px' });
      return { left: 0, top, w, h };
    }
    // a case gets (almost) the whole screen, a short card stays a card
    const w = Math.min(big ? 1040 : 760, vw - 64);
    panel.style.width = w + 'px';
    panel.style.height = '';
    panel.style.maxHeight = (big ? vh - 48 : vh - 150) + 'px';
    const h = panel.offsetHeight;
    const left = (vw - w) / 2;
    const top = big ? 24 : Math.max(24, (vh - 110 - h) / 2);
    panel.style.left = left + 'px';
    panel.style.top = top + 'px';
    return { left, top, w, h };
  }

  // the card's own box and turn, so the panel can start (and end) exactly there
  function from(id) {
    const a = onScreen(id);
    if (!a) return null;
    const box = a.getBoundingClientRect();
    const tf = getComputedStyle(a.closest('.slot')).transform;
    let r = 0;
    if (tf && tf !== 'none') { const mm = tf.match(/matrix\(([^)]+)\)/); if (mm) { const [aa, bb] = mm[1].split(',').map(Number); r = Math.atan2(bb, aa) * 180 / Math.PI; } }
    if (card(id).straight) r = 0;
    // unrotated size of the card, centred on its on-screen box
    const w = a.offsetWidth, h = a.offsetHeight;
    return { cx: box.left + box.width / 2, cy: box.top + box.height / 2, w, h, r };
  }

  function frames(f, to) {
    const s = f.w / to.w;
    const x = f.cx - (to.w * s) / 2 - to.left, y = f.cy - (f.h) / 2 - to.top;
    const clipB = Math.max(0, to.h - f.h / s);
    return [
      { transform: `translate(${x}px, ${y}px) scale(${s}) rotate(${f.r}deg)`, clipPath: `inset(0 0 ${clipB}px 0 round ${6 / s}px)` },
      { transform: 'none', clipPath: 'inset(0 0 0 0 round 12px)' }
    ];
  }

  function shadowFrames(f, to) {
    const s = f.w / to.w;
    const x = f.cx - (to.w * s) / 2 - to.left, y = f.cy - (f.h) / 2 - to.top;
    const h0 = Math.min(to.h, f.h / s);
    const r1 = getComputedStyle(shadow).borderRadius;
    return [
      { transform: `translate(${x}px, ${y}px) scale(${s}) rotate(${f.r}deg)`, height: h0 + 'px', borderRadius: (6 / s) + 'px' },
      { transform: 'none', height: to.h + 'px', borderRadius: r1 }
    ];
  }

  function open(id, opts = {}) {
    if (!PAGES[id] || !card(id) || busy) return; // a hidden card's page doesn't open either, not even via #kijkenbij
    if (current) { hideSrc(current, false); }
    current = id;
    lastFocus = document.activeElement;
    render(id);
    layer.hidden = false;
    panel.style.visibility = 'hidden';
    const to = target();
    syncShadow();
    panel.style.visibility = '';
    document.documentElement.classList.add('card-open');
    requestAnimationFrame(() => layer.classList.add('on'));
    const f = !opts.instant && !REDUCED ? from(id) : null;
    hideSrc(id, true);
    if (f) {
      busy = true;
      const inner = $$('.op-head, .op-body, .op-close', panel);
      inner.forEach((el) => el.animate([{ opacity: 0 }, { opacity: 0, offset: .25 }, { opacity: 1 }], { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)' }));
      shadow.animate(shadowFrames(f, to), { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)' });
      const an = panel.animate(frames(f, to), { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)' });
      an.onfinish = an.oncancel = () => { busy = false; if (opts.go) leave(id); };
    } else {
      if (!REDUCED) [panel, shadow].forEach((el) => el.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.7,.2,1)' }));
      if (opts.go) leave(id, REDUCED ? 0 : 300);
    }
    panel.focus({ preventScroll: true });
    panel.scrollTop = 0;
    if (opts.push !== false && !opts.go) {
      try { history.pushState({ card: id }, '', '#' + id); pushed = true; } catch (e) {}
    }
  }

  // a case has its own page (15 Dec): the card unfolds on the table first, then we go there.
  // Home remembers the open card (#kijkenbij + caseBack), so coming back folds it up onto the table again.
  function leave(id, wait = 0) {
    busy = true;
    try { sessionStorage.setItem('caseBack', id); } catch (e) {}
    try { history.replaceState(null, '', location.pathname + location.search + '#' + id); } catch (e) {}
    setTimeout(() => { location.href = pageHref(card(id).page) + (LANG === 'nl' ? '?lang=nl' : ''); }, wait);
  }

  function close(opts = {}) {
    if (!current || busy) return;
    const id = current;
    const done = () => {
      layer.hidden = true;
      layer.classList.remove('on');
      document.documentElement.classList.remove('card-open');
      hideSrc(id, false);
      current = null; busy = false;
      const tgt = onScreen(id) || lastFocus;
      if (tgt && tgt.focus) tgt.focus({ preventScroll: true });
    };
    layer.classList.remove('on');
    hideSrc(id, true);
    const f = !REDUCED ? from(id) : null;
    if (f) {
      busy = true;
      const to = { left: parseFloat(panel.style.left), top: parseFloat(panel.style.top), w: panel.offsetWidth, h: panel.offsetHeight };
      panel.scrollTop = 0;
      $$('.op-head, .op-body, .op-close', panel).forEach((el) => el.animate([{ opacity: 1 }, { opacity: 0, offset: .6 }, { opacity: 0 }], { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' }));
      const sh = shadow.animate(shadowFrames(f, to).reverse(), { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' });
      const an = panel.animate(frames(f, to).reverse(), { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' });
      an.onfinish = () => { an.cancel(); sh.cancel(); done(); };
    } else done();
    if (opts.fromHistory) { pushed = false; return; }
    if (pushed) { pushed = false; try { history.back(); } catch (e) {} }
    else { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  }

  // a click on a card (a drag or a swipe is not a click: those cancel it first)
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const slot = e.target.closest('.stage .slot, .deck .slot');
    const a = slot ? $('a.card', slot) : e.target.closest('a.card');
    if (!a) return;
    if (!PAGES[a.dataset.id]) {
      // a link card (Hopeloos op zoek): the slot grabs the pointer for dragging, so the click lands on the slot, not the link. Follow it by hand.
      if (a.target === '_blank' && !e.target.closest('a.card')) { e.preventDefault(); window.open(a.href, '_blank', 'noopener'); }
      return;
    }
    e.preventDefault();
    open(a.dataset.id, { go: !!card(a.dataset.id).page });
  });
  dim.addEventListener('click', () => close());
  // phone: pull the sheet down from the top to put the card back
  let pull = null;
  panel.addEventListener('touchstart', (e) => { if (innerWidth < 900 && panel.scrollTop <= 0 && !busy) pull = { y: e.touches[0].clientY, d: 0 }; }, { passive: true });
  panel.addEventListener('touchmove', (e) => {
    if (!pull) return;
    pull.d = Math.max(0, e.touches[0].clientY - pull.y);
    if (pull.d > 0 && panel.scrollTop <= 0) panel.style.transform = shadow.style.transform = `translateY(${pull.d * .6}px)`;
  }, { passive: true });
  panel.addEventListener('touchend', () => {
    if (!pull) return;
    const d = pull.d; pull = null;
    panel.style.transition = shadow.style.transition = 'transform .3s cubic-bezier(.2,.7,.2,1)';
    panel.style.transform = shadow.style.transform = '';
    setTimeout(() => { panel.style.transition = shadow.style.transition = ''; }, 320);
    if (d > 90) close();
  });
  layer.addEventListener('click', (e) => { if (e.target === layer) close(); });
  document.addEventListener('keydown', (e) => {
    if (!current) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') { // keep focus inside the open card
      const f = $$('button, a[href]', panel);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('popstate', () => {
    const id = location.hash.slice(1);
    const own = ALL_CARDS.find((x) => x.id === id && x.page);
    if (own && id !== current) { location.replace(pageHref(own.page) + location.search); return; }
    if (PAGES[id] && id !== current) open(id, { push: false });
    else if (!PAGES[id] && current) close({ fromHistory: true });
  });
  window.addEventListener('resize', () => { if (current && !busy) { target(); syncShadow(); } });
  langHooks.push(() => { if (current) { render(current); target(); syncShadow(); hideSrc(current, true); } });

  // landing on #funda: the card is already open, the table is around it.
  // #kijkenbij and #kantine: back from their own page, the card lies open and folds back onto the table.
  // An old link to #kijkenbij (from before 15 Dec) goes straight to the page.
  const start = location.hash.slice(1);
  let back = null;
  if (document.body.classList.contains('home')) { // only the table reads it: a case page has to leave it for the way back
    try { back = sessionStorage.getItem('caseBack'); sessionStorage.removeItem('caseBack'); } catch (e) {}
  }
  const own = ALL_CARDS.find((x) => x.id === start && x.page);
  if (own && back !== start) location.replace(pageHref(own.page) + location.search);
  else if (own) setTimeout(() => { open(start, { instant: true, push: false }); setTimeout(() => close(), 120); }, 60);
  else if (PAGES[start]) setTimeout(() => open(start, { instant: true, push: false }), 60);
  // back button and the browser kept this page in memory: the card is still open, put it back
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted || !current) return;
    try { sessionStorage.removeItem('caseBack'); } catch (err) {}
    busy = false;
    setTimeout(() => close(), 60);
  });
}

// ---------- a case's own page (15 Dec): kijken-bij.html and nieuwe-kantine.html ----------
// The same open card, but as a page you can share, bookmark and find. The cross puts it back on the table.
function casePage() {
  const main = $('main.case');
  if (!main) return;
  const id = main.dataset.case;
  const c = ALL_CARDS.find((x) => x.id === id), p = PAGES[id];
  if (!c || !p) return;
  const art = document.createElement('article');
  main.appendChild(art);
  const draw = () => {
    const parts = panelParts(c, p, id, true);
    art.className = parts.cls + ' as-page';
    art.innerHTML = parts.html;
    const x = $('.op-close', art);
    x.setAttribute('aria-label', t('back.table', 'Back to the table'));
    x.addEventListener('click', back);
  };
  // came from the table: go back in history, so home finds its open card and folds it up
  function back() {
    let ref = null;
    try { ref = new URL(document.referrer); } catch (e) {}
    const last = ref ? (ref.pathname.endsWith('/') ? '/' : ref.pathname.split('/').pop()) : '';
    const fromTable = ref && ref.origin === location.origin && pageOf(last) === 'home';
    try { sessionStorage.setItem('caseBack', id); } catch (e) {}
    if (fromTable && history.length > 1) history.back();
    else location.href = pageHref('home') + (LANG === 'nl' ? '?lang=nl' : '') + '#' + id;
  }
  draw();
  langHooks.push(draw);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') back(); });

  // arriving from the table: the card was at the top of the screen, it settles onto the page under the header
  let ref = null;
  try { ref = new URL(document.referrer); } catch (e) {}
  if (!REDUCED && ref && ref.origin === location.origin && !ref.pathname.includes(c.page)) {
    const fromTop = innerWidth < 900 ? 10 : 24;
    const dy = fromTop - (art.getBoundingClientRect().top + window.scrollY);
    if (dy < 0) art.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)' });
  }
}

function selections() {
  return; // selection box switched off everywhere (Levi, 12 Dec). Remove this line to bring it back.
  $$('[data-select] .serif-i').forEach((w) => {
    if (w.querySelector('.sel-box')) return;
    w.classList.add('sel');
    const box = document.createElement('span');
    box.className = 'sel-box';
    box.style.animationDelay = (w.closest('[data-select]').dataset.select || '1.1s');
    box.innerHTML = '<i></i><i></i><i></i><i></i><b></b><span class="me sel-me"><img src="assets/stickers/cursor.svg" alt=""><span>Leef</span></span>';
    w.appendChild(box);
    const r = box.getBoundingClientRect();
    const s = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s')) || 1;
    const inStage = !!w.closest('.stage');
    const W = Math.round(r.width / (inStage ? s : 1)), H = Math.round(r.height / (inStage ? s : 1));
    const label = $('b', box);
    label.textContent = W + ' × ' + H;
    // the box is dragged open from the top-left corner, the size counts along
    box.style.setProperty('--w', (r.width / (inStage ? s : 1)) + 'px');
    box.style.setProperty('--h', (r.height / (inStage ? s : 1)) + 'px');
    box.classList.add('drag-open');
    $('.sel-me', box).style.animationDelay = (parseFloat(box.style.animationDelay) || 1.1) + 1.4 + 's';
    if (REDUCED) return;
    box.addEventListener('animationstart', (e) => {
      if (e.animationName !== 'selopen') return;
      const t0 = performance.now();
      const tick = (now) => {
        const k = ease(seg(now - t0, 0, 600));
        label.textContent = Math.round(W * k) + ' × ' + Math.round(H * k);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  });
}


// ---------- piano (about): Web Audio, no samples ----------
function piano() {
  const root = document.querySelector('[data-piano]');
  if (!root) return;
  // C4 to E5, drawn like one of the stickers: thick round ink line, cream fill.
  // Letters follow the usual laptop layout: white keys on the home row, black keys one row up.
  const LETTERS = ['a', 'w', 's', 'e', 'd', 'f', 't', 'g', 'y', 'h', 'u', 'j', 'k', 'o', 'l', 'p', ';'];
  const COLORS = ['var(--yellow)', 'var(--orange)'];
  const WHITE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16];           // semitones from C4
  const BLACK = [[1, 0], [3, 1], [6, 3], [8, 4], [10, 5], [13, 7], [15, 8]]; // [semitone, after white #]
  const W = 340, H = 170, X = 8, Y = 10, KW = (W - 2 * X) / WHITE.length, KH = H - 2 * Y;
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('class', 'piano-svg');
  const el = (tag, attrs, cls) => { const n = document.createElementNS(NS, tag); for (const a in attrs) n.setAttribute(a, attrs[a]); if (cls) n.setAttribute('class', cls); svg.appendChild(n); return n; };
  const byNote = {};
  WHITE.forEach((st, i) => { const k = el('rect', { x: X + i * KW, y: Y, width: KW, height: KH, rx: i === 0 || i === WHITE.length - 1 ? 12 : 0 }, 'k k-w'); k.dataset.note = st; byNote[st] = k; });
  // dividers, each a touch off-vertical so it feels drawn
  for (let i = 1; i < WHITE.length; i++) { const x = X + i * KW; el('path', { d: `M${x} ${Y + 2} L${x + (i % 2 ? 1 : -1)} ${Y + KH - 2}` }, 'ink'); }
  BLACK.forEach(([st, after]) => { const k = el('rect', { x: X + (after + 1) * KW - 9, y: Y, width: 18, height: KH * .57, rx: 4 }, 'k k-b'); k.dataset.note = st; byNote[st] = k; });
  el('rect', { x: X, y: Y, width: W - 2 * X, height: KH, rx: 14 }, 'ink outline');
  root.appendChild(svg);

  let ctx = null, master = null, n = 0;
  const audio = () => {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = .55;
      const comp = ctx.createDynamicsCompressor();
      master.connect(comp); comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };
  const sound = (i) => {
    const c = audio(); if (!c) return;
    const f = 261.63 * Math.pow(2, i / 12), t = c.currentTime;
    const env = c.createGain(), lp = c.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(3200, t); lp.frequency.exponentialRampToValueAtTime(700, t + 1.6);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(.35, t + .006);
    env.gain.exponentialRampToValueAtTime(.12, t + .3);
    env.gain.exponentialRampToValueAtTime(.0001, t + 2.4);
    lp.connect(env); env.connect(master);
    [[1, 'triangle', .9, 0], [2, 'sine', .3, 3], [3, 'sine', .1, -4], [1, 'sine', .4, 2]].forEach(([m, type, g, det]) => {
      const o = c.createOscillator(), og = c.createGain();
      o.type = type; o.frequency.value = f * m; o.detune.value = det; og.gain.value = g;
      o.connect(og); og.connect(lp); o.start(t); o.stop(t + 2.5);
    });
  };
  const wrap = root.closest('.piano-wrap') || root.parentElement;
  const down = (i) => {
    const k = byNote[i]; if (!k) return;
    sound(i);
    const col = COLORS[n++ % COLORS.length];
    k.style.setProperty('--hit', col);
    k.classList.add('on');
    wrap.classList.add('played');
    if (REDUCED) return;
    // a little note floats up from the key
    const r = k.getBoundingClientRect(), w = wrap.getBoundingClientRect();
    const note = document.createElement('span');
    note.className = 'note'; note.textContent = n % 2 ? '\u266A' : '\u266B';
    note.style.left = (r.left - w.left + r.width / 2) + 'px';
    note.style.color = col;
    note.style.setProperty('--r', (Math.random() * 16 - 8).toFixed(1) + 'deg');
    wrap.appendChild(note);
    note.addEventListener('animationend', () => note.remove());
  };
  const up = (i) => { const k = byNote[i]; if (k) k.classList.remove('on'); };

  // pointer: tap, click, or drag across for a glissando
  let held = null, active = false;
  const keyAt = (x, y) => { const el = document.elementFromPoint(x, y); const k = el && el.closest('[data-note]'); return k && root.contains(k) ? +k.dataset.note : null; };
  root.addEventListener('pointerdown', (e) => {
    const i = keyAt(e.clientX, e.clientY); if (i == null) return;
    e.preventDefault(); active = true; held = i; down(i);
    try { root.setPointerCapture(e.pointerId); } catch (_) {}
  });
  root.addEventListener('pointermove', (e) => {
    if (!active) return;
    const i = keyAt(e.clientX, e.clientY);
    if (i !== held) { if (held != null) up(held); held = i; if (i != null) down(i); }
  });
  const stop = () => { active = false; if (held != null) up(held); held = null; };
  root.addEventListener('pointerup', stop);
  root.addEventListener('pointercancel', stop);
  root.addEventListener('lostpointercapture', stop);

  // laptop keyboard
  document.addEventListener('keydown', (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
    const i = LETTERS.indexOf(e.key.toLowerCase());
    if (i >= 0) { e.preventDefault(); down(i); }
  });
  document.addEventListener('keyup', (e) => { const i = LETTERS.indexOf(e.key.toLowerCase()); if (i >= 0) up(i); });
}

// online: no "index.html" or ".html" anywhere (leefvisser.com/ and leefvisser.com/about).
// The HTML links are already clean (/ and /about). Locally (file:// or python http.server)
// those don't work, so there localLinks() turns them back into index.html and about.html.
const WEB = /^https?:$/.test(location.protocol) && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
// which page a link goes to: 'home', 'about' or null (works for both link styles)
function pageOf(h) {
  const p = (h || '').split(/[?#]/)[0];
  if (p === '/' || p === 'index.html' || p === './') return 'home';
  const m = p.match(/^\/?(about|kijken-bij|nieuwe-kantine)(\.html)?$/);
  return m ? m[1] : null;
}
// a page's address: clean online (/kijken-bij), a file locally (kijken-bij.html)
const pageHref = (to) => (to === 'home' ? (WEB ? '/' : 'index.html') : (WEB ? '/' + to : to + '.html'));
function localLinks() {
  if (WEB) return;
  $$('a[href]').forEach((a) => {
    const h = a.getAttribute('href');
    const to = pageOf(h);
    if (to) a.setAttribute('href', pageHref(to) + h.replace(/^[^?#]*/, ''));
  });
}
function tidyAddress() {
  if (!WEB) return;
  const p = location.pathname.replace(/\/index\.html$/, '/').replace(/\/(about|kijken-bij|nieuwe-kantine)\.html$/, '/$1');
  if (p === location.pathname) return;
  try { history.replaceState(history.state, '', p + location.search + location.hash); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  tidyAddress();
  localLinks();
  snapshot();
  setLang(startLang());
  applyText();
  langSwitch();
  document.querySelectorAll('[data-burst]').forEach((el) => { el.style.clipPath = burst(16, 44); });
  words();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(selections); else selections();
  clock();
  socials();
  sayHi();
  table();
  deck();
  openCards();
  casePage();
  transitions();
  arrive();
  piano();
});

// tickle (13 Dec): a mouse shows the bubble while it's over the photo, a tap shows it for 1.2s.
// Done with pointer events instead of CSS :hover, because :hover sticks after a tap on phones.
(() => {
  const ph = document.querySelector('.about .photo');
  if (!ph) return;
  let tm;
  const on = () => { clearTimeout(tm); ph.classList.add('tickled'); };
  const off = () => { clearTimeout(tm); ph.classList.remove('tickled'); };
  ph.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') on(); });
  ph.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') off(); });
  ph.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'mouse') return;
    ph.classList.remove('tickled'); void ph.offsetWidth; on();
    tm = setTimeout(off, 1200);
  });
})();
