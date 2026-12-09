/* Original flat illustrations. They stand in for product photos and carry the live personalisation. */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FONTS = ['Script,cursive', 'Classic,serif', 'Head,sans-serif'];
const txt = (s, x, y, size, max, fill, font = 0, extra = '') =>
  `<text class="fit" data-max="${max}" x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" font-family="${FONTS[font]}" direction="${/[؀-ۿ]/.test(s) ? 'rtl' : 'ltr'}" ${extra}>${esc(s)}</text>`;
const bloom = (x, y, r, c) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}"/><path d="M${-r*.6} 0a${r*.6} ${r*.6} 0 0 1 ${r*1.2} 0a${r*.45} ${r*.45} 0 0 1 ${-r*.9} 0a${r*.28} ${r*.28} 0 0 1 ${r*.55} 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="${r*.12}" stroke-linecap="round"/></g>`;
const heartPath = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 8C-14-2-9-14 0-7 9-14 14-2 0 8Z" fill="${c}"/>`;
const svg = (inner, bg) => `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="400" fill="${bg}"/>${inner}</svg>`;
const ART = {
  bouquet(o = {}) {
    const f = o.flower || '#EE3882', rb = o.ribbon || '#3DBABF';
    const pos = [[200,92,38],[138,122,34],[262,120,35],[170,160,36],[234,166,34],[108,172,26],[292,174,27],[200,206,30]];
    return svg(`<ellipse cx="200" cy="366" rx="105" ry="12" fill="#000" opacity=".07"/>
    <g fill="#5E9B72"><ellipse cx="105" cy="130" rx="16" ry="40" transform="rotate(-42 105 130)"/><ellipse cx="298" cy="128" rx="16" ry="42" transform="rotate(40 298 128)"/><ellipse cx="200" cy="55" rx="14" ry="32"/></g>
    ${pos.map((p, i) => bloom(p[0], p[1], p[2], i % 3 === 2 ? '#F9B9D2' : f)).join('')}
    <path d="M88 188Q200 250 312 188L225 364Q200 376 175 364Z" fill="#F4E7D6"/><path d="M88 188Q160 232 214 372Q190 374 175 364Z" fill="#E9D6BD"/>
    <path d="M178 283l-46 78 24-6 10 22 30-86zM222 283l46 78-24-6-10 22-30-86z" fill="${rb}"/>
    <rect x="84" y="252" width="232" height="46" rx="9" fill="${rb}"/>
    ${o.text ? txt(o.text, 200, 283, 27, 212, o.ink || '#fff', o.font) : `<circle cx="200" cy="275" r="17" fill="${rb}" stroke="#fff" stroke-width="3"/>`}`, o.bg || '#FFF0F6');
  },
  mug(o = {}) {
    const c = o.color || '#fff', ink = c === '#141117' ? '#fff' : '#141117';
    return svg(`<ellipse cx="195" cy="345" rx="130" ry="13" fill="#000" opacity=".08"/>
    <path d="M285 150h22c60 0 60 112-8 118h-18v-30h12c35-3 36-58 0-58h-8z" fill="${c}" stroke="#0002"/>
    <path d="M90 95h205v215q0 30-34 32H124q-34-2-34-32z" fill="${c}" stroke="#0002"/><ellipse cx="192.5" cy="95" rx="102.5" ry="14" fill="${c}" stroke="#0003"/><ellipse cx="192.5" cy="96" rx="88" ry="9" fill="#6b4a3a" opacity=".55"/>
    ${o.photo ? `<clipPath id="mc"><circle cx="192" cy="188" r="62"/></clipPath><image href="${o.photo}" x="130" y="126" width="124" height="124" preserveAspectRatio="xMidYMid slice" clip-path="url(#mc)"/>` : heartPath(192, 190, 3.8, '#EE3882')}
    ${txt(o.text || '', 192, 296, 40, 180, ink, o.font)}`, o.bg || '#E9F8F8');
  },
  shirt(o = {}) {
    const c = o.color || '#141117', ink = o.ink || (c === '#FFFFFF' ? '#141117' : '#fff');
    return svg(`<path d="M142 62l-90 40-28 78 52 20 18-32v182q0 8 8 8h196q8 0 8-8V168l18 32 52-20-28-78-90-40q-12 30-58 30t-58-30z" fill="${c}" stroke="#0002"/>
    ${o.photo ? `<image href="${o.photo}" x="145" y="140" width="110" height="110" preserveAspectRatio="xMidYMid meet"/>` : heartPath(200, 190, 3, '#EE3882')}
    ${txt(o.text || '', 200, 290, 42, 175, ink, o.font)}`, o.bg || '#F4F1F6');
  },
  teddy(o = {}) {
    const c = o.color || '#B98257', s = o.shirt || '#EE3882';
    return svg(`<ellipse cx="200" cy="366" rx="115" ry="12" fill="#000" opacity=".08"/>
    <g fill="${c}"><circle cx="130" cy="82" r="38"/><circle cx="270" cy="82" r="38"/><ellipse cx="108" cy="245" rx="32" ry="62" transform="rotate(35 108 245)"/><ellipse cx="292" cy="245" rx="32" ry="62" transform="rotate(-35 292 245)"/><ellipse cx="145" cy="332" rx="45" ry="38"/><ellipse cx="255" cy="332" rx="45" ry="38"/><ellipse cx="200" cy="260" rx="86" ry="92"/><circle cx="200" cy="142" r="90"/></g>
    <g fill="#F1D9BF"><circle cx="130" cy="82" r="19"/><circle cx="270" cy="82" r="19"/><ellipse cx="200" cy="170" rx="42" ry="34"/><circle cx="143" cy="336" r="22"/><circle cx="257" cy="336" r="22"/></g>
    <g fill="#2b1b12"><circle cx="168" cy="132" r="9"/><circle cx="232" cy="132" r="9"/><ellipse cx="200" cy="157" rx="14" ry="10"/></g><path d="M200 166v12m-16 2q16 14 32 0" fill="none" stroke="#2b1b12" stroke-width="4" stroke-linecap="round"/>
    <path d="M128 236q72 30 144 0l8 76q-80 30-160 0z" fill="${s}"/>
    ${txt(o.text || '', 200, 288, 34, 125, '#fff', o.font)}`, o.bg || '#FFF4E8');
  },
  box(o = {}) {
    const items = o.items || ['choco','flower','candle'], slots = [[112,168],[200,150],[288,168],[150,215],[250,215]];
    const icon = {
      choco: '<rect x="-30" y="-34" width="60" height="68" rx="6" fill="#6B3F2A"/><path d="M-30-11h60M-30 12h60M0-34v68" stroke="#8d5a40" stroke-width="3"/>',
      flower: bloom(-14,-12,22,'#EE3882') + bloom(18,0,19,'#F9B9D2') + bloom(-6,20,17,'#CF1C68'),
      candle: '<rect x="-22" y="-14" width="44" height="52" rx="7" fill="#F4E7D6"/><path d="M0-44q14 18 0 28q-14-10 0-28z" fill="#F7A928"/>',
      teddy: '<g fill="#B98257"><circle cx="-18" cy="-24" r="10"/><circle cx="18" cy="-24" r="10"/><circle r="28" cy="-5"/><ellipse cy="28" rx="22" ry="18"/></g><g fill="#2b1b12"><circle cx="-9" cy="-9" r="3"/><circle cx="9" cy="-9" r="3"/><circle cy="2" r="4"/></g>',
      mug: '<path d="M-24-22h40v48q0 8-8 8h-24q-8 0-8-8z" fill="#3DBABF"/><path d="M16-10h8q14 12 0 24h-8" fill="none" stroke="#3DBABF" stroke-width="7"/>'
    };
    return svg(`<ellipse cx="200" cy="365" rx="150" ry="12" fill="#000" opacity=".08"/><path d="M52 150L200 96l148 54-148 56z" fill="#9E0F4C"/>
    ${items.map((k, i) => `<g transform="translate(${slots[i % 5]})">${icon[k]}</g>`).join('')}
    <path d="M52 190l148 56v114L52 306z" fill="#EE3882"/><path d="M348 190l-148 56v114l148-54z" fill="#CF1C68"/><path d="M52 150v40l148 56 148-56v-40l-148 56z" fill="#F45C9A" opacity="${items.length ? .001 : 1}"/>
    <path d="M114 214l24 9v114l-24-9zM286 214l-24 9v114l24-9z" fill="#3DBABF"/>
    ${o.text ? `<g transform="rotate(-4 200 305)"><rect x="104" y="276" width="192" height="50" rx="8" fill="#fff" stroke="#0001"/>${txt(o.text, 200, 309, 26, 172, '#141117', o.font)}</g>` : ''}`, o.bg || '#FFF0F6');
  },
  wood(o = {}) {
    const k = [0.82, 0.92, 1][o.size ?? 1];
    return svg(`<ellipse cx="200" cy="352" rx="140" ry="12" fill="#000" opacity=".09"/>
    <g transform="translate(200 205) scale(${k}) translate(-200 -205)"><rect x="28" y="85" width="344" height="240" rx="22" fill="#9A6B3F"/><rect x="28" y="76" width="344" height="240" rx="22" fill="#D7AE7A"/>
    <g stroke="#B98A57" stroke-width="3" fill="none" opacity=".55"><path d="M30 118q90-22 170 0t170-8M30 160q70 20 160-2t180 12M30 228q100-18 180 4t160-6M30 278q80 14 150-6t190 8"/></g>
    <rect x="46" y="94" width="308" height="204" rx="12" fill="none" stroke="#6B4423" stroke-width="2.5"/>
    ${heartPath(200, 130, 1.6, '#6B4423')}${txt(o.text || '', 200, 212, 62, 275, '#4E2F17', o.font)}${txt(o.date || '', 200, 264, 25, 260, '#4E2F17', 2)}</g>`, o.bg || '#F6F1EA');
  }
};
ART.mark = (a, b) => `<svg viewBox="0 0 200 150" aria-hidden="true"><ellipse cx="100" cy="135" rx="70" ry="9" fill="#000" opacity=".07"/>${a}${b || ''}</svg>`;

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem('an_' + k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem('an_' + k, JSON.stringify(v)) } catch {} } };
const S = { lang: LS.get('lang', 'de'), cart: LS.get('cart', []), wish: LS.get('wish', []), user: LS.get('user', false), code: false, filter: { cat: 'all', who: 'all', occ: 'all', max: 60, sort: 'pop', q: '' }, o: {}, day: 0, discount: false };
/* L(german, english, arabic) */
const L = (d, e, a) => ({ de: d, en: e, ar: a })[S.lang];
const P3 = a => L(...a);
const money = n => '\u2066' + new Intl.NumberFormat(S.lang === 'en' ? 'en-IE' : 'de-DE', { style: 'currency', currency: 'EUR' }).format(n) + '\u2069';
const CATS = {
  bouquet: ['Blumensträuße', 'Bouquets', 'باقات الورد'], teddy: ['Teddys', 'Teddies', 'دباديب'], box: ['Geschenkboxen', 'Gift boxes', 'بوكسات الهدايا'],
  mug: ['Tassen', 'Mugs', 'أكواب'], shirt: ['Kleidung', 'Apparel', 'ملابس'], wood: ['Holzgravur', 'Wood engraving', 'نقش على الخشب']
};
const WHO = { her: ['Für sie', 'For her', 'لها'], him: ['Für ihn', 'For him', 'له'], kids: ['Für Kinder', 'For kids', 'للأطفال'], other: ['Für andere', 'For others', 'للآخرين'] };
const OCC = { bday: ['Geburtstag', 'Birthday', 'عيد ميلاد'], love: ['Liebe', 'Love', 'عيد الحب'], wedding: ['Hochzeit & Verlobung', 'Wedding & engagement', 'خطوبة وزفاف'], eid: ['Eid', 'Eid', 'العيد'], baby: ['Geburt', 'New baby', 'مولود جديد'] };
const PRODUCTS = [
  { id: 'rose', cat: 'bouquet', n: ['Rosenstrauß mit Namensband', 'Rose bouquet with name ribbon', 'باقة ورد بشريط مطبوع'], price: 29.99, old: 34.99, who: ['her', 'other'], occ: ['love', 'bday', 'wedding'], art: { text: 'Für Mama' } },
  { id: 'plaque', cat: 'wood', n: ['Holztafel mit Lasergravur', 'Laser-engraved wooden plaque', 'لوحة خشبية بنقش ليزر'], price: 24.99, who: ['her', 'him', 'other'], occ: ['wedding', 'love'], art: { text: 'Anna & Jonas', date: '14.02.2026' } },
  { id: 'mug', cat: 'mug', n: ['Fototasse mit Namen', 'Photo mug with name', 'كوب بصورة واسم'], price: 14.99, old: 21.99, who: ['her', 'him', 'other'], occ: ['bday', 'love'], art: { text: 'Lina' } },
  { id: 'teddy', cat: 'teddy', n: ['Teddy mit Namen', 'Teddy with name', 'دبدوب باسم'], price: 22.5, who: ['kids', 'her'], occ: ['baby', 'bday', 'love'], art: { text: 'Emil' } },
  { id: 'box', cat: 'box', n: ['Geschenkbox zum Selbstfüllen', 'Build-your-own gift box', 'بوكس هدايا على ذوقك'], price: 19.9, who: ['her', 'him', 'other'], occ: ['bday', 'eid', 'love'], art: { items: ['choco', 'flower', 'candle'], text: 'Eid Mubarak' } },
  { id: 'shirt', cat: 'shirt', n: ['T-Shirt mit Initiale', 'Initial T-shirt', 'تيشرت بالحرف الأول'], price: 18.99, who: ['him', 'her'], occ: ['bday', 'love'], art: { text: 'M' } },
  { id: 'peony', cat: 'bouquet', n: ['Strauß „Lächeln“', '“Smile” bouquet', 'باقة «ابتسامة»'], price: 34.5, who: ['her', 'other'], occ: ['bday', 'baby', 'eid'], art: { flower: '#7A4FD0', ribbon: '#EE3882', bg: '#F3EEFC' } },
  { id: 'kidshirt', cat: 'shirt', n: ['Kindershirt mit Namen', 'Kids’ name shirt', 'تيشرت أطفال بالاسم'], price: 15.99, who: ['kids'], occ: ['bday', 'baby', 'eid'], art: { color: '#3DBABF', text: 'Noor' } }
];
const byId = id => PRODUCTS.find(p => p.id === id);
const ICON = {
  search: '<path d="m21 21-4.3-4.3"/><circle cx="11" cy="11" r="7"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  heart: '<path d="M12 20S3 14.500 3 8.500C3 4 9 3 12 7c3-4 9-3 9 1.500C21 14.500 12 20 12 20z"/>', bag: '<path d="M5 8h14l-1.200 12H6.200zM9 8V6a3 3 0 0 1 6 0v2"/>',
  home: '<path d="m3 11 9-8 9 8M5 10v10h14V10"/>', grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>'
};
const ic = (n, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;
const artOf = (cat, o) => ART[cat](o);
const count = () => S.cart.reduce((a, i) => a + i.q, 0);
const subtotal = () => S.cart.reduce((a, i) => a + i.q * (i.price + (i.wrap ? 2.99 : 0)), 0);
const FREE = 49;
const shipping = () => subtotal() >= FREE || !S.cart.length ? 0 : 4.9;
const total = () => subtotal() * (S.discount ? .9 : 1) + shipping();
function save() { LS.set('cart', S.cart.map(i => ({ ...i, o: { ...i.o, photo: undefined } }))); LS.set('wish', S.wish); LS.set('user', S.user); LS.set('lang', S.lang); }

const card = p => `<article class="card">${p.old ? `<span class="tag"><bdi dir="ltr">−${Math.round((1 - p.price / p.old) * 100)}%</bdi></span>` : ''}
<button class="heart" data-wish="${p.id}" aria-pressed="${S.wish.includes(p.id)}" aria-label="${L('Merken', 'Save', 'حفظ')}">${ic('heart', 20)}</button>
<a class="img" href="#/p/${p.id}">${artOf(p.cat, p.art)}</a><div class="body"><a href="#/p/${p.id}"><b>${P3(p.n)}</b></a><span class="muted sm">${L('Personalisierbar', 'Personalisable', 'قابل للتخصيص')}</span>
<div class="row between" style="margin-top:auto"><span class="price">${money(p.price)}${p.old ? `<span class="old">${money(p.old)}</span>` : ''}</span><a class="btn mini" href="#/p/${p.id}">${L('Gestalten', 'Design', 'صمّم')}</a></div></div></article>`;
const grid = list => `<div class="grid">${list.map(card).join('')}</div>`;
const opts = (map, sel, all) => `<option value="all">${all}</option>` + Object.entries(map).map(([k, v]) => `<option value="${k}" ${sel === k ? 'selected' : ''}>${P3(v)}</option>`).join('');
const head = (t, href) => `<div class="row between" style="margin-bottom:16px"><h2>${t}</h2>${href ? `<a class="link" href="${href}">${L('Alle ansehen', 'View all', 'عرض الكل')}</a>` : ''}</div>`;
const empty = (art, t, s, href = '#/shop', b) => `<div class="wrap empty">${art}<h2>${t}</h2><p class="muted">${s}</p><a class="btn alt" href="${href}">${b || L('Weiter einkaufen', 'Continue shopping', 'مواصلة التسوق')}</a></div>`;

const PAGES = {};
PAGES.home = () => `
<div class="hero"><div class="wrap"><div class="stack">
<span class="pill p" style="align-self:flex-start">${L('Floristik & Geschenke', 'Flowers & gifts', 'هدية و ورد')}</span>
<h1>${L('Alles für ein <em>Lächeln</em>', 'Everything for a <em>smile</em>', 'كل شيء من أجل <em>ابتسامة</em>')}</h1>
<p class="muted">${L('Blumen und Geschenke mit Namen, Foto oder Gravur. Live ansehen, bevor Sie bestellen.', 'Flowers and gifts with a name, photo or engraving. See it live before you order.', 'ورد وهدايا بالاسم أو الصورة أو النقش. شاهدها مباشرة قبل أن تطلب.')}</p>
<div class="row"><a class="btn" href="#/p/rose">${L('Strauß gestalten', 'Design a bouquet', 'صمّم باقتك')}</a><a class="btn ghost" href="#/shop">${L('Alle Geschenke', 'All gifts', 'كل الهدايا')}</a></div></div>
<div class="art">${ART.bouquet({ text: L('Alles Liebe', 'With love', 'كل الحب'), bg: 'transparent' })}</div></div></div>
<div class="wrap"><form class="finder" id="finder">
<div><label for="fw">${L('Für wen?', 'For whom?', 'لمن الهدية؟')}</label><select id="fw">${opts(WHO, '', L('Alle', 'Anyone', 'الجميع'))}</select></div>
<div><label for="fo">${L('Anlass', 'Occasion', 'المناسبة')}</label><select id="fo">${opts(OCC, '', L('Jeder Anlass', 'Any occasion', 'أي مناسبة'))}</select></div>
<div><label for="fm">${L('Budget', 'Budget', 'الميزانية')}</label><select id="fm"><option value="60">${L('Egal', 'Any', 'أي سعر')}</option><option value="20">≤ ${money(20)}</option><option value="30">≤ ${money(30)}</option></select></div>
<button class="btn alt">${L('Geschenk finden', 'Find a gift', 'ابحث عن هدية')}</button></form></div>
<section class="wrap reveal">${head(L('Für wen suchen Sie?', 'Who are you shopping for?', 'لمن تبحث؟'))}<div class="tiles">
${[['her', '#FFE6F1', ART.teddy({ bg: 'none', color: '#C9906A', text: '♥' })], ['him', '#E3F5F6', ART.shirt({ bg: 'none', text: 'R' })], ['kids', '#FFF2DC', ART.teddy({ bg: 'none', shirt: '#3DBABF', text: 'Noor' })], ['other', '#F0EBFB', ART.box({ bg: 'none' })]].map(([k, c, a]) => `<a class="tile" style="background:${c}" href="#/shop" data-who="${k}">${a}<h3>${P3(WHO[k])}</h3></a>`).join('')}</div></section>
<section class="wrap reveal">${head(L('Beliebt gerade', 'Popular now', 'الأكثر طلباً'), '#/shop')}${grid(PRODUCTS.slice(0, 4))}</section>
<section class="wrap reveal"><div class="band">
${[[L('Gestalten', 'Design', 'صمّم'), L('Name, Farbe, Schrift, Foto wählen.', 'Pick name, colour, font, photo.', 'اختر الاسم واللون والخط والصورة.')], [L('Live ansehen', 'Preview live', 'شاهد مباشرة'), L('Die Vorschau ändert sich beim Tippen.', 'The preview changes as you type.', 'المعاينة تتغير مع الكتابة.')], [L('Liefertag wählen', 'Pick a delivery day', 'اختر يوم التوصيل'), L('Auch direkt an die beschenkte Person.', 'Also straight to the recipient.', 'ويمكن التوصيل لصاحب الهدية مباشرة.')]].map((s, i) => `<div><div class="n">${i + 1}</div><h3>${s[0]}</h3><p class="sm">${s[1]}</p></div>`).join('')}</div></section>
<section class="wrap reveal">${head(L('Neu zum Personalisieren', 'New to personalise', 'جديد للتخصيص'), '#/shop')}${grid(PRODUCTS.slice(4))}</section>
<section class="wrap reveal">${head(L('Kundenstimmen', 'Customer reviews', 'آراء العملاء'))}<div class="tiles" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">${[1, 2, 3].map(() => `<div class="box"><div style="color:var(--line);font-size:20px">★★★★★</div><p class="muted">${L('Platzhalter: hier erscheinen echte Bewertungen Ihrer Kunden.', 'Placeholder: real reviews from your customers appear here.', 'مكان مخصص: تظهر هنا تقييمات زبائنك الحقيقية.')}</p></div>`).join('')}</div></section>`;

PAGES.shop = () => {
  const f = S.filter, q = f.q.toLowerCase();
  let list = PRODUCTS.filter(p => (f.cat === 'all' || p.cat === f.cat) && (f.who === 'all' || p.who.includes(f.who)) && (f.occ === 'all' || p.occ.includes(f.occ)) && p.price <= f.max && (!q || [...p.n, ...CATS[p.cat]].join(' ').toLowerCase().includes(q)));
  if (f.sort !== 'pop') list = [...list].sort((a, b) => f.sort === 'up' ? a.price - b.price : b.price - a.price);
  return `<div class="wrap"><div class="crumbs"><a href="#/">${L('Start', 'Home', 'الرئيسية')}</a> / ${L('Geschenke', 'Gifts', 'الهدايا')}</div>
<section class="shop"><details class="filters" ${innerWidth > 980 || S.fopen ? 'open' : ''}><summary class="h">${L('Filter', 'Filters', 'الفلاتر')}</summary><div class="stack" style="padding-top:12px"><div class="row between"><button class="link sm" data-reset>${L('Zurücksetzen', 'Reset', 'إلغاء')}</button></div>
<label class="opt"><span class="l">${L('Für wen', 'For', 'لمن')}</span><select data-f="who">${opts(WHO, f.who, L('Alle', 'Anyone', 'الجميع'))}</select></label>
<label class="opt"><span class="l">${L('Anlass', 'Occasion', 'المناسبة')}</span><select data-f="occ">${opts(OCC, f.occ, L('Alle', 'All', 'الكل'))}</select></label>
<label class="opt"><span class="l">${L('Preis bis', 'Price up to', 'السعر حتى')} <output id="mx">${money(f.max)}</output></span><input type="range" min="15" max="60" step="5" value="${f.max}" data-f="max" style="accent-color:var(--pink)"></label></div></details>
<div class="stack"><div class="chips"><button class="chip" data-cat="all" aria-pressed="${f.cat === 'all'}">${L('Alle', 'All', 'الكل')}</button>${Object.entries(CATS).map(([k, v]) => `<button class="chip" data-cat="${k}" aria-pressed="${f.cat === k}">${P3(v)}</button>`).join('')}</div>
<div class="row between"><span class="muted">${L('Produkte', 'Products', 'المنتجات')}: ${list.length}</span><select data-f="sort" style="width:auto" aria-label="${L('Sortieren', 'Sort', 'ترتيب')}"><option value="pop">${L('Beliebteste', 'Most popular', 'الأكثر شعبية')}</option><option value="up" ${f.sort === 'up' ? 'selected' : ''}>${L('Preis aufsteigend', 'Price: low to high', 'السعر: من الأقل')}</option><option value="down" ${f.sort === 'down' ? 'selected' : ''}>${L('Preis absteigend', 'Price: high to low', 'السعر: من الأعلى')}</option></select></div>
${list.length ? grid(list) : `<div class="empty"><h3>${L('Nichts gefunden', 'No results', 'لا توجد نتائج')}</h3><button class="btn ghost" data-reset>${L('Filter zurücksetzen', 'Reset filters', 'إلغاء الفلاتر')}</button></div>`}</div></section></div>`;
};

/* ---------- product page ---------- */
const defaults = p => ({ text: p.art.text ?? '', date: p.art.date ?? '', font: 0, size: 1, color: p.art.color, flower: p.art.flower || '#EE3882', ribbon: p.art.ribbon || '#3DBABF', items: p.art.items && [...p.art.items], gsize: 'M', msg: '', photo: null, bg: p.art.bg });
const field = (label, inner, extra = '') => `<div class="opt"><span class="l"><span>${label}</span>${extra}</span>${inner}</div>`;
const swatches = (key, list, sel) => `<div class="chips">${list.map(([c, n]) => `<button class="sw" style="background:${c}" data-set="${key}" data-v="${c}" aria-pressed="${sel === c}" aria-label="${P3(n)}" title="${P3(n)}"></button>`).join('')}</div>`;
const textField = (o, label, max = 22) => field(label, `<input class="input" data-in="text" maxlength="${max}" value="${esc(o.text)}">`, `<span class="muted sm" id="cnt">${o.text.length}/${max}</span>`);
const fontField = o => field(L('Schrift', 'Font', 'الخط'), `<div class="chips">${[['Schreibschrift', 'Script', 'مخطوط'], ['Klassisch', 'Classic', 'كلاسيكي'], ['Modern', 'Modern', 'عصري']].map((n, i) => `<button class="chip" data-set="font" data-v="${i}" aria-pressed="${o.font === i}" style="font-family:${FONTS[i]};font-size:18px">${P3(n)}</button>`).join('')}</div>`);
const photoField = o => field(L('Ihr Foto', 'Your photo', 'صورتك'), `<label class="upload">${o.photo ? L('✓ Foto geladen – ändern', '✓ Photo added – change', '✓ تم رفع الصورة – تغيير') : L('Foto hochladen (JPG, PNG)', 'Upload photo (JPG, PNG)', 'ارفع صورة (JPG, PNG)')}<input type="file" accept="image/*" data-photo hidden></label>`);
const COLORS = { white: ['#FFFFFF', ['Weiß', 'White', 'أبيض']], black: ['#141117', ['Schwarz', 'Black', 'أسود']], pink: ['#EE3882', ['Pink', 'Pink', 'وردي']], teal: ['#3DBABF', ['Türkis', 'Teal', 'تركواز']], red: ['#C8102E', ['Rot', 'Red', 'أحمر']], purple: ['#7A4FD0', ['Violett', 'Purple', 'بنفسجي']], gold: ['#B8892B', ['Gold', 'Gold', 'ذهبي']], brown: ['#B98257', ['Braun', 'Brown', 'بني']], cream: ['#D9B98F', ['Creme', 'Cream', 'كريمي']] };
const C = (...k) => k.map(x => COLORS[x]);
const OPTIONS = {
  bouquet: o => field(L('Blumenfarbe', 'Flower colour', 'لون الورد'), swatches('flower', C('pink', 'red', 'purple', 'gold'), o.flower)) + field(L('Bandfarbe', 'Ribbon colour', 'لون الشريط'), swatches('ribbon', C('teal', 'pink', 'black', 'gold'), o.ribbon)) + textField(o, L('Text auf dem Band', 'Text on the ribbon', 'العبارة على الشريط')) + fontField(o),
  wood: o => textField(o, L('Namen oder Text', 'Names or text', 'الأسماء أو العبارة'), 26) + field(L('Datum', 'Date', 'التاريخ'), `<input class="input" data-in="date" maxlength="14" value="${esc(o.date)}">`) + fontField(o) + field(L('Größe', 'Size', 'الحجم'), `<div class="chips">${['20 cm', '30 cm', '40 cm'].map((n, i) => `<button class="chip" data-set="size" data-v="${i}" aria-pressed="${o.size === i}">${n}</button>`).join('')}</div>`),
  mug: o => field(L('Tassenfarbe', 'Mug colour', 'لون الكوب'), swatches('color', C('white', 'black', 'pink', 'teal'), o.color || '#FFFFFF')) + photoField(o) + textField(o, L('Name oder Text', 'Name or text', 'الاسم أو العبارة'), 18) + fontField(o),
  shirt: o => field(L('Farbe', 'Colour', 'اللون'), swatches('color', C('black', 'white', 'pink', 'teal'), o.color || '#141117')) + field(L('Größe', 'Size', 'المقاس'), `<div class="chips">${['S', 'M', 'L', 'XL'].map(n => `<button class="chip" data-set="gsize" data-v="${n}" aria-pressed="${o.gsize === n}">${n}</button>`).join('')}</div>`, `<button class="link sm" data-sizes>${L('Größentabelle', 'Size chart', 'جدول المقاسات')}</button>`) + textField(o, L('Initiale oder Name', 'Initial or name', 'الحرف أو الاسم'), 12) + fontField(o) + photoField(o),
  teddy: o => field(L('Teddyfarbe', 'Teddy colour', 'لون الدبدوب'), swatches('color', C('brown', 'cream', 'white'), o.color || '#B98257')) + textField(o, L('Name auf dem Shirt', 'Name on the shirt', 'الاسم على القميص'), 12) + fontField(o),
  box: o => field(L('Inhalt wählen', 'Choose contents', 'اختر محتويات البوكس'), `<div class="chips">${[['choco', ['Schokolade', 'Chocolate', 'شوكولاتة'], 0], ['flower', ['Blumen', 'Flowers', 'ورد'], 0], ['candle', ['Kerze', 'Candle', 'شمعة'], 0], ['teddy', ['Mini-Teddy', 'Mini teddy', 'دبدوب صغير'], 6], ['mug', ['Tasse', 'Mug', 'كوب'], 5]].map(([k, n, x]) => `<button class="chip" data-item="${k}" aria-pressed="${o.items.includes(k)}">${P3(n)}${x ? ` +${money(x)}` : ''}</button>`).join('')}</div>`) + textField(o, L('Aufschrift auf der Karte', 'Text on the card', 'العبارة على البطاقة')) + fontField(o)
};
const unit = (p, o) => p.price + (p.cat === 'box' ? (o.items.includes('teddy') ? 6 : 0) + (o.items.includes('mug') ? 5 : 0) : 0) + (p.cat === 'wood' ? [-4, 0, 7][o.size] : 0);
const days = () => { const a = [], d = new Date(); d.setDate(d.getDate() + 2); while (a.length < 7) { if (d.getDay()) a.push(new Date(d)); d.setDate(d.getDate() + 1); } return a; };
const fmtDay = (d, o) => new Intl.DateTimeFormat(S.lang === 'ar' ? 'ar-u-nu-latn' : S.lang, o).format(d);
PAGES.p = id => {
  const p = byId(id); if (!p) return PAGES.missing();
  const o = S.o[id] ||= defaults(p);
  return `<div class="wrap"><div class="crumbs"><a href="#/">${L('Start', 'Home', 'الرئيسية')}</a> / <a href="#/shop" data-catlink="${p.cat}">${P3(CATS[p.cat])}</a> / ${P3(p.n)}</div>
<section class="pdp"><div class="stage"><span class="live"><i></i>${L('Live-Vorschau', 'Live preview', 'معاينة مباشرة')}</span><div id="preview">${artOf(p.cat, o)}</div></div>
<div class="stack" style="gap:18px"><div class="row between"><h2>${P3(p.n)}</h2><button class="heart" style="position:static" data-wish="${id}" aria-pressed="${S.wish.includes(id)}" aria-label="${L('Merken', 'Save', 'حفظ')}">${ic('heart', 20)}</button></div>
<div class="price" style="font-size:28px"><span id="uprice">${money(unit(p, o))}</span>${p.old ? `<span class="old">${money(p.old)}</span>` : ''} <span class="muted sm" style="font-weight:400">${L('inkl. MwSt., zzgl. Versand', 'incl. VAT, plus shipping', 'شامل الضريبة، دون الشحن')}</span></div>
${OPTIONS[p.cat](o)}
${field(L('Persönliche Nachricht (optional)', 'Personal message (optional)', 'رسالة شخصية (اختياري)'), `<textarea class="input" data-in="msg" maxlength="200">${esc(o.msg)}</textarea>`)}
${field(L('Wunsch-Liefertag', 'Delivery day', 'يوم التوصيل'), `<div class="days">${days().map((d, i) => `<button data-day="${i}" aria-pressed="${S.day === i}">${fmtDay(d, { weekday: 'short' })}<b>${d.getDate()}</b>${fmtDay(d, { month: 'short' })}</button>`).join('')}</div>`)}
<button class="btn block" data-add="${id}">${ic('bag', 20)} ${L('In den Warenkorb', 'Add to cart', 'أضف إلى السلة')}</button>
<div class="note">${L('Unser Team erhält mit der Bestellung die Produktionsdatei (SVG, PNG oder PDF), nicht nur dieses Bild.', 'Our team receives the production file (SVG, PNG or PDF) with the order, not just this picture.', 'يصل فريقنا مع الطلب ملف الإنتاج (SVG أو PNG أو PDF)، وليس هذه الصورة فقط.')}</div>
<div><details><summary>${L('Beschreibung', 'Description', 'الوصف')}</summary><p class="muted">${L('Platzhalter für die Produktbeschreibung: Material, Maße und Pflege.', 'Placeholder for the product description: material, dimensions and care.', 'مكان وصف المنتج: المادة والقياسات والعناية.')}</p></details>
<details><summary>${L('Lieferung & Rückgabe', 'Delivery & returns', 'التوصيل والإرجاع')}</summary><p class="muted">${L('Personalisierte Artikel sind in der Regel vom Widerruf ausgeschlossen. Rechtstexte folgen.', 'Personalised items are usually excluded from withdrawal. Legal texts to follow.', 'المنتجات المخصصة مستثناة عادةً من الإرجاع. النصوص القانونية تضاف لاحقاً.')}</p></details></div></div></section>
<section>${head(L('Passt gut dazu', 'Goes well with it', 'يناسبه أيضاً'))}${grid(PRODUCTS.filter(x => x.id !== id).slice(0, 4))}</section></div>`;
};

/* ---------- cart, checkout, thanks ---------- */
const itemSummary = i => [i.o.text && `„${esc(i.o.text)}“`, i.o.date && esc(i.o.date), i.cat === 'shirt' && i.o.gsize, i.day && `${L('Lieferung', 'Delivery', 'التوصيل')}: ${i.day}`].filter(Boolean).join(' · ');
const lines = full => S.cart.map((i, n) => `<div class="line"><div class="img">${artOf(i.cat, i.o)}</div><div><b>${P3(byId(i.id).n)}</b><div class="muted sm" dir="auto">${itemSummary(i)}</div>
<div class="row" style="margin-top:6px"><span class="qty"><button data-q="${n}" data-d="-1" aria-label="-">−</button><span>${i.q}</span><button data-q="${n}" data-d="1" aria-label="+">+</button></span>
${full ? `<label class="row sm" style="gap:6px"><input type="checkbox" data-wrap="${n}" ${i.wrap ? 'checked' : ''}> ${L('Geschenkverpackung', 'Gift wrap', 'تغليف كهدية')} +${money(2.99)}</label>` : ''}</div></div>
<div style="text-align:end"><b>${money(i.q * (i.price + (i.wrap ? 2.99 : 0)))}</b><br><button class="link sm" data-rm="${n}">${L('Entfernen', 'Remove', 'حذف')}</button></div></div>`).join('');
const freeBar = () => `<div class="stack" style="gap:6px"><span class="sm">${subtotal() >= FREE ? L('🎉 Versand ist gratis', '🎉 Shipping is free', '🎉 الشحن مجاني') : L(`Noch ${money(FREE - subtotal())} bis zum Gratisversand`, `${money(FREE - subtotal())} to free shipping`, `باقي ${money(FREE - subtotal())} للشحن المجاني`)}</span><div class="meter"><i style="width:${Math.min(100, subtotal() / FREE * 100)}%"></i></div></div>`;
const sums = () => `<div class="row between"><span>${L('Zwischensumme', 'Subtotal', 'المجموع')}</span><span>${money(subtotal())}</span></div>${S.discount ? `<div class="row between" style="color:var(--teal-d)"><span>${L('Rabatt 10%', '10% off', 'خصم 10%')}</span><span>−${money(subtotal() * .1)}</span></div>` : ''}<div class="row between"><span>${L('Versand', 'Shipping', 'الشحن')}</span><span>${shipping() ? money(shipping()) : L('Gratis', 'Free', 'مجاني')}</span></div><div class="row between price"><span>${L('Gesamt', 'Total', 'الإجمالي')}</span><span>${money(total())}</span></div>`;
const noCart = () => empty(ART.mark('<path d="M45 55h110l-12 75H57z" fill="#FFD1E3"/><path d="M70 55q0-35 30-35t30 35" fill="none" stroke="#EE3882" stroke-width="7"/><circle cx="82" cy="88" r="5" fill="#141117"/><circle cx="118" cy="88" r="5" fill="#141117"/><path d="M82 112q18-14 36 0" fill="none" stroke="#141117" stroke-width="5" stroke-linecap="round"/>'), L('Ihr Warenkorb ist leer', 'Your cart is empty', 'سلتك فارغة'), L('Finden Sie etwas, das ein Lächeln bringt.', 'Find something that brings a smile.', 'اكتشف ما يرسم الابتسامة.'));
PAGES.cart = () => !S.cart.length ? noCart() : `<div class="wrap"><section><h2>${L('Warenkorb', 'Shopping cart', 'سلة المشتريات')}</h2></section><div class="two"><div>${freeBar()}${lines(true)}</div>
<div class="box stack"><div class="row" style="flex-wrap:nowrap"><input class="input" id="code" placeholder="${L('Rabattcode', 'Discount code', 'كود الخصم')}"><button class="btn mini dark" data-code>OK</button></div><span class="muted sm">${L('Testcode: LAECHELN', 'Test code: LAECHELN', 'كود تجريبي: LAECHELN')}</span>${sums()}<a class="btn block" href="#/checkout">${L('Zur Kasse', 'Checkout', 'إتمام الطلب')}</a></div></div></div>`;
const inp = (l, v = '') => `<input class="input" placeholder="${l}" aria-label="${l}" value="${v}">`;
PAGES.checkout = () => !S.cart.length ? noCart() : `<div class="wrap"><section class="stack"><h2>${L('Kasse', 'Checkout', 'الدفع')}</h2>
<div class="warn">${L('Diese Seite stellt Shopify bereit. Angepasst werden Logo, Farben und Schriften; der Aufbau ist von Shopify vorgegeben.', 'Shopify provides this page. Logo, colours and fonts are customised; the layout is set by Shopify.', 'هذه الصفحة من Shopify. نخصص الشعار والألوان والخطوط، أما ترتيبها فيحدده Shopify.')}</div></section>
<form class="two" id="pay"><div class="stack"><div class="box stack"><h3>${L('Kontakt', 'Contact', 'معلومات المرسل')}</h3>${inp(L('E-Mail', 'Email', 'البريد الإلكتروني'))}</div>
<div class="box stack"><h3>${L('Lieferadresse (auch an die beschenkte Person)', 'Delivery address (can be the recipient)', 'عنوان التوصيل (يمكن أن يكون لمستلم الهدية)')}</h3><div class="form2">${inp(L('Vorname', 'First name', 'الاسم'))}${inp(L('Nachname', 'Last name', 'الكنية'))}${inp(L('Straße und Nr.', 'Street and no.', 'الشارع والرقم'))}${inp(L('PLZ', 'Postcode', 'الرمز البريدي'))}${inp(L('Stadt', 'City', 'المدينة'))}${inp(L('Land', 'Country', 'البلد'), L('Deutschland', 'Germany', 'ألمانيا'))}</div></div>
<div class="box stack"><h3>${L('Zahlung', 'Payment', 'طريقة الدفع')}</h3>${['PayPal', 'Klarna', 'Visa / Mastercard', 'Apple Pay / Google Pay'].map((m, i) => `<label class="radio"><input type="radio" name="m" ${i ? '' : 'checked'}> ${m}</label>`).join('')}<span class="muted sm">${L('Vorschau: es werden keine Daten gesendet.', 'Preview: no data is sent.', 'معاينة فقط: لا يتم إرسال أي بيانات.')}</span></div></div>
<div class="box stack">${lines(false)}${sums()}<button class="btn block">${L('Zahlungspflichtig bestellen', 'Place order', 'تأكيد الطلب')}</button></div></form></div>`;
PAGES.thanks = () => empty(ART.mark('<circle cx="100" cy="68" r="55" fill="#E9F8F8"/><path d="M72 70l20 20 38-42" fill="none" stroke="#3DBABF" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>', heartPath(160, 30, 2, '#EE3882')), L('Danke für Ihre Bestellung!', 'Thank you for your order!', 'شكراً لتسوقك من متجرنا!'), L('Bestellnummer #1049 (Beispiel). Die Bestätigung kommt per E-Mail.', 'Order #1049 (sample). Confirmation arrives by email.', 'رقم الطلب #1049 (مثال). يصلك التأكيد بالبريد.'), '#/account/orders', L('Bestellung ansehen', 'View order', 'عرض الطلب'));

/* ---------- account ---------- */
PAGES.login = () => `<div class="wrap" style="max-width:460px"><section><div class="box stack"><h2>${L('Anmelden', 'Sign in', 'تسجيل الدخول')}</h2><p class="muted">${S.code ? L('Geben Sie den 6-stelligen Code aus der E-Mail ein. (Vorschau: beliebige Zahl)', 'Enter the 6-digit code from the email. (Preview: any number)', 'أدخل الرمز المكوّن من 6 أرقام. (للمعاينة: أي رقم)') : L('Ohne Passwort: Sie erhalten einen Code per E-Mail. Neue Kunden bekommen so automatisch ein Konto.', 'No password: you get a code by email. New customers get an account the same way.', 'بدون كلمة مرور: يصلك رمز على بريدك، وينشأ حسابك تلقائياً.')}</p>
<form id="login" class="stack">${S.code ? '<input class="input" inputmode="numeric" maxlength="6" required placeholder="••••••" style="text-align:center;letter-spacing:8px" aria-label="Code">' : `<input class="input" type="email" required placeholder="name@example.com" aria-label="E-Mail">`}<button class="btn block">${S.code ? L('Anmelden', 'Sign in', 'دخول') : L('Code senden', 'Send code', 'أرسل الرمز')}</button></form></div></section></div>`;
const ORDERS = [['1049', 'plaque', 24.99, 1], ['1031', 'rose', 29.99, 3], ['1012', 'mug', 14.99, 3]];
const STEPS = [['Bestellt', 'Ordered', 'تم الطلب'], ['In Arbeit', 'In production', 'قيد التنفيذ'], ['Unterwegs', 'On the way', 'في الطريق'], ['Geliefert', 'Delivered', 'تم التوصيل']];
const account = (tab, body) => `<div class="wrap"><section class="stack"><h2>${L('Mein Konto', 'My account', 'حسابي')}</h2><div class="chips">${[['orders', L('Bestellungen', 'My orders', 'قائمة طلباتي')], ['wishlist', L('Wunschliste', 'Wishlist', 'قائمة رغباتي')], ['addresses', L('Adressen', 'Addresses', 'العناوين')]].map(([k, n]) => `<a class="chip" href="#/account/${k}" aria-pressed="${tab === k}">${n}</a>`).join('')}<button class="chip" data-logout>${L('Abmelden', 'Sign out', 'خروج')}</button></div>${body}</section></div>`;
const wishBody = () => { const l = PRODUCTS.filter(p => S.wish.includes(p.id)); return l.length ? grid(l) : empty(ART.mark(heartPath(100, 70, 5.500, '#FFD1E3'), heartPath(100, 70, 3, '#EE3882')), L('Ihre Wunschliste ist leer', 'Your wishlist is empty', 'قائمة رغباتك فارغة'), L('Tippen Sie auf das Herz bei einem Produkt.', 'Tap the heart on any product.', 'اضغط على القلب في أي منتج.')); };
PAGES.wishlist = () => S.user ? account('wishlist', wishBody()) : `<div class="wrap"><section><h2>${L('Wunschliste', 'Wishlist', 'قائمة رغباتك')}</h2></section>${wishBody()}</div>`;
PAGES.account = (tab = 'orders') => {
  if (!S.user) return PAGES.login();
  if (tab === 'wishlist') return PAGES.wishlist();
  if (tab === 'addresses') return account(tab, `<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">${[L('Lieferadresse', 'Shipping address', 'عنوان الشحن'), L('Rechnungsadresse', 'Billing address', 'عنوان الفواتير')].map(t => `<div class="box stack"><h3>${t}</h3><p class="muted">Max Mustermann<br>Musterstraße 1<br>12345 Musterstadt</p><button class="btn ghost mini" data-demo>${L('Bearbeiten', 'Edit', 'تعديل')}</button></div>`).join('')}</div>`);
  return account('orders', `<div class="stack">${ORDERS.map(([n, id, pr, st]) => { const p = byId(id); return `<div class="box stack"><div class="row between"><b>#${n} · ${P3(p.n)}</b><span class="pill ${st < 3 ? 'p' : ''}">${P3(STEPS[st])}</span></div><div class="meter"><i style="width:${(st + 1) * 25}%"></i></div><div class="row between"><span class="muted">${money(pr)}</span><a class="btn ghost mini" href="#/p/${id}">${L('Erneut bestellen', 'Order again', 'اطلب مجدداً')}</a></div></div>`; }).join('')}</div>`);
};
PAGES.business = () => `<div class="hero"><div class="wrap"><div class="stack"><h1>${L('Firmengeschenke', 'Corporate gifts', 'هدايا الشركات')}</h1><p class="muted">${L('Tassen, Shirts und Boxen mit Ihrem Logo. Senden Sie eine Anfrage, wir melden uns mit einem Angebot.', 'Mugs, shirts and boxes with your logo. Send a request and we reply with a quote.', 'أكواب وملابس وبوكسات بشعار شركتك. أرسل طلبك ونرد عليك بعرض سعر.')}</p></div><div class="art">${ART.mug({ text: L('Ihr Logo', 'Your logo', 'شعارك'), bg: 'transparent' })}</div></div></div>
<section class="wrap" style="max-width:640px"><form class="box stack" id="biz">${inp(L('Firma', 'Company', 'اسم الشركة'))}${inp(L('E-Mail', 'Email', 'البريد الإلكتروني'))}${inp(L('Stückzahl', 'Quantity', 'الكمية'))}<textarea class="input" placeholder="${L('Was brauchen Sie?', 'What do you need?', 'ماذا تحتاج؟')}"></textarea><button class="btn">${L('Anfrage senden', 'Send request', 'إرسال الطلب')}</button></form></section>`;
PAGES.missing = () => empty(ART.mark('<text x="100" y="100" text-anchor="middle" font-size="84" font-family="Head,sans-serif" fill="#EE3882">404</text>'), L('Hoppla, Seite nicht gefunden', 'Oops, page not found', 'عذراً، الصفحة غير موجودة'), L('Der Link ist vielleicht veraltet.', 'The link may be outdated.', 'ربما الرابط قديم.'), '#/', L('Zur Startseite', 'Back to home', 'العودة للرئيسية'));
/* review sheet: every screen on one page, for sign-off */
PAGES.screens = () => `<div class="wrap" style="max-width:760px"><section class="stack"><h2>${L('Alle Seiten zur Abnahme', 'All screens for approval', 'كل الصفحات للموافقة')}</h2><table>${[
  ['#/', ['Startseite', 'Home', 'الرئيسية']], ['#/shop', ['Shop mit Filtern', 'Shop with filters', 'المتجر مع الفلاتر']], ...PRODUCTS.slice(0, 6).map(p => [`#/p/${p.id}`, p.n]),
  ['#/cart', ['Warenkorb', 'Cart', 'سلة المشتريات']], ['#/checkout', ['Kasse (Shopify)', 'Checkout (Shopify)', 'الدفع (Shopify)']], ['#/thanks', ['Bestellbestätigung', 'Order confirmation', 'تأكيد الطلب']], ['#/login', ['Anmeldung', 'Sign in', 'تسجيل الدخول']], ['#/account/orders', ['Meine Bestellungen', 'My orders', 'طلباتي']], ['#/account/addresses', ['Adressen', 'Addresses', 'العناوين']], ['#/wishlist', ['Wunschliste', 'Wishlist', 'قائمة الرغبات']], ['#/business', ['Firmengeschenke', 'Corporate gifts', 'هدايا الشركات']], ['#/404', ['Seite 404', '404 page', 'صفحة 404']]
].map(([h, n], i) => `<tr><td>${i + 1}</td><td><a class="link" href="${h}">${P3(n)}</a></td></tr>`).join('')}<tr><td>+</td><td><a class="link" href="admin.html">${L('Team-Dashboard (Arabisch)', 'Team dashboard (Arabic)', 'لوحة الفريق (عربي)')}</a></td></tr></table></section></div>`;

const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); };
const route = () => location.hash.replace(/^#\/?/, '').split('/');
function chrome() {
  const r = route(), n = count();
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  const badge = n ? `<span class="badge" id="badge">${n}</span>` : '';
  $('#chrome-top').style.display = 'contents';
  $('#chrome-top').innerHTML = `<div class="demo">${L('Designvorschau · Preise und Texte sind Beispiele', 'Design preview · prices and texts are samples', 'معاينة تصميم · الأسعار والنصوص أمثلة')}<a href="#/screens">${L('Alle Seiten', 'All screens', 'كل الصفحات')}</a></div>
<div class="top">${L(`Gratisversand ab <b>${money(FREE)}</b> · Wunsch-Liefertag wählbar`, `Free shipping from <b>${money(FREE)}</b> · choose your delivery day`, `شحن مجاني من <b>${money(FREE)}</b> · اختر يوم التوصيل`)}</div>
<header><div class="wrap bar"><a class="logo" href="#/"><img src="${window.LOGO || 'assets/logo-light.webp'}" width="156" height="49" alt="Adam &amp; Neuetalia"></a>
<form class="search" id="search" role="search">${ic('search', 18)}<input id="q" value="${esc(S.filter.q)}" placeholder="${L('Geschenk suchen…', 'Search gifts…', 'ابحث عن هدية…')}" aria-label="${L('Suche', 'Search', 'بحث')}"></form>
<select class="lang" id="lang" aria-label="Language">${[['de', 'DE'], ['en', 'EN'], ['ar', 'عربي']].map(([k, v]) => `<option value="${k}" ${S.lang === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
<a class="icon hide-m" href="#/account/orders" aria-label="${L('Konto', 'Account', 'الحساب')}">${ic('user')}</a><a class="icon hide-m" href="#/wishlist" aria-label="${L('Wunschliste', 'Wishlist', 'الرغبات')}">${ic('heart')}</a>
<button class="icon" data-cart aria-label="${L('Warenkorb', 'Cart', 'السلة')}">${ic('bag')}${badge}</button></div>
<nav class="main"><div class="wrap"><a href="#/shop" data-catlink="all" class="${r[0] === 'shop' && S.filter.cat === 'all' ? 'on' : ''}">${L('Fertige Geschenke', 'Ready gifts', 'هدايا جاهزة')}</a>${Object.entries(CATS).map(([k, v]) => `<a href="#/shop" data-catlink="${k}" class="${r[0] === 'shop' && S.filter.cat === k ? 'on' : ''}">${P3(v)}</a>`).join('')}<a href="#/business" class="${r[0] === 'business' ? 'on' : ''}">${L('Firmengeschenke', 'Corporate gifts', 'هدايا الشركات')}</a></div></nav></header>`;
  $('#chrome-bottom').innerHTML = `<footer><div class="wrap"><div><b class="h">Adam &amp; Neuetalia</b>${L('Floristik & Geschenke. Alles für ein Lächeln.', 'Flowers & gifts. Everything for a smile.', 'هدية و ورد. كل شيء من أجل ابتسامة.')}</div>
<div><b>${L('Shop', 'Shop', 'المتجر')}</b><a href="#/shop">${L('Alle Geschenke', 'All gifts', 'كل الهدايا')}</a><a href="#/business">${L('Firmengeschenke', 'Corporate gifts', 'هدايا الشركات')}</a></div>
<div><b>${L('Konto', 'Account', 'الحساب')}</b><a href="#/account/orders">${L('Bestellungen', 'Orders', 'الطلبات')}</a><a href="#/wishlist">${L('Wunschliste', 'Wishlist', 'الرغبات')}</a></div>
<div><b>${L('Rechtliches', 'Legal', 'قانوني')}</b>${['Impressum', 'Datenschutz', 'AGB', 'Widerruf'].map(x => `<a href="#/" data-demo>${x}</a>`).join('')}</div></div></footer>
<nav class="tabs">${[['#/', 'home', L('Start', 'Home', 'الرئيسية')], ['#/shop', 'grid', L('Shop', 'Shop', 'المتجر')], ['#/wishlist', 'heart', L('Merkliste', 'Saved', 'رغباتي')], ['#/account/orders', 'user', L('Konto', 'Account', 'حسابي')]].map(([h, i, t]) => `<a href="${h}">${ic(i, 20)}${t}</a>`).join('')}</nav>`;
}
function fit(root = document) { $$('text.fit', root).forEach(t => { const max = +t.dataset.max, w = t.getComputedTextLength(); t.dataset.size ||= t.getAttribute('font-size'); if (w > max) t.setAttribute('font-size', t.dataset.size * max / w); }); }
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '80px' });
function render(nav) {
  const [name, arg] = route(), page = name === '' ? 'home' : PAGES[name] ? name : 'missing';
  const y = scrollY;
  chrome();
  const app = $('#app'); app.innerHTML = PAGES[page](arg);
  if (nav) { app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter'); scrollTo({ top: 0, behavior: 'instant' }); $$('.reveal', app).forEach(e => io.observe(e)); }
  else { $$('.reveal', app).forEach(e => e.classList.add('in')); scrollTo({ top: y, behavior: 'instant' }); }
  fit(); document.fonts.ready.then(() => fit());
}
function preview() { const [, id] = route(), p = byId(id); if (!p) return; $('#preview').innerHTML = artOf(p.cat, S.o[id]); fit($('#preview')); document.fonts.ready.then(() => fit($('#preview'))); $('#uprice').textContent = money(unit(p, S.o[id])); }
function overlay(on) { $('#scrim').classList.toggle('on', on); if (!on) { $('#drawer').classList.remove('on'); $('#modal').innerHTML = ''; } }
function drawer() {
  const more = PRODUCTS.filter(p => !S.cart.some(i => i.id === p.id)).slice(0, 3);
  $('#drawer').innerHTML = `<div class="row between" style="border-bottom:1px solid var(--line)"><h3>${L('Warenkorb', 'Cart', 'سلة المشتريات')} (${count()})</h3><button data-close aria-label="${L('Schließen', 'Close', 'إغلاق')}">${ic('x')}</button></div>
<div class="scroll">${S.cart.length ? freeBar() + lines(false) + `<h3 style="margin:16px 0 8px">${L('Noch etwas dazu?', 'Add something more?', 'أضف المزيد؟')}</h3><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${more.map(p => `<a href="#/p/${p.id}" class="sm" style="text-align:center"><div style="border-radius:12px;overflow:hidden">${artOf(p.cat, p.art)}</div>${money(p.price)}</a>`).join('')}</div>` : noCart()}</div>
${S.cart.length ? `<div class="stack" style="border-top:1px solid var(--line);gap:8px"><div class="row between price"><span>${L('Gesamt', 'Total', 'الإجمالي')}</span><span>${money(total())}</span></div><a class="btn block" href="#/checkout">${L('Zur Kasse', 'Checkout', 'إتمام الطلب')}</a><a class="btn ghost block" href="#/cart">${L('Warenkorb ansehen', 'View cart', 'عرض السلة')}</a></div>` : ''}`;
  fit($('#drawer'));
}
const openCart = () => { drawer(); $('#drawer').classList.add('on'); overlay(true); };
const cartChanged = () => { save(); render(); if ($('#drawer').classList.contains('on')) drawer(); };
function sizeChart() {
  $('#modal').innerHTML = `<div class="modal" role="dialog" aria-modal="true"><div class="row between"><h3>${L('Größentabelle (cm, Beispiel)', 'Size chart (cm, sample)', 'جدول المقاسات (سم، مثال)')}</h3><button data-close aria-label="x">${ic('x')}</button></div><table><tr><th></th><th>S</th><th>M</th><th>L</th><th>XL</th></tr><tr><td>${L('Breite', 'Width', 'العرض')}</td><td>48</td><td>52</td><td>56</td><td>60</td></tr><tr><td>${L('Länge', 'Length', 'الطول')}</td><td>68</td><td>71</td><td>74</td><td>77</td></tr></table></div>`;
  overlay(true);
}
document.addEventListener('click', e => {
  const t = e.target.closest('button,a,#scrim'); if (!t) return;
  const d = t.dataset, [, id] = route();
  if (t.id === 'scrim' || 'close' in d) overlay(false);
  else if ('cart' in d) openCart();
  else if ('demo' in d) { e.preventDefault(); toast(L('Folgt im echten Shop', 'Comes in the live store', 'يتوفر في المتجر الفعلي')); }
  else if (d.wish) { S.wish = S.wish.includes(d.wish) ? S.wish.filter(x => x !== d.wish) : [...S.wish, d.wish]; save(); if (route()[0] === 'wishlist' || route()[1] === 'wishlist') render(); else $$(`[data-wish="${d.wish}"]`).forEach(b => b.setAttribute('aria-pressed', S.wish.includes(d.wish))); }
  else if (d.catlink || d.who) { Object.assign(S.filter, { cat: d.catlink || 'all', who: d.who || 'all', occ: 'all', max: 60, q: '' }); if (location.hash === '#/shop') render(); }
  else if (d.cat) { S.filter.cat = d.cat; render(); }
  else if ('reset' in d) { Object.assign(S.filter, { cat: 'all', who: 'all', occ: 'all', max: 60, q: '' }); render(); }
  else if (d.set) { const v = ['font', 'size'].includes(d.set) ? +d.v : d.v; S.o[id][d.set] = v; $$(`[data-set="${d.set}"]`).forEach(b => b.setAttribute('aria-pressed', b === t)); preview(); }
  else if (d.item) { const it = S.o[id].items, i = it.indexOf(d.item); i < 0 ? it.push(d.item) : it.splice(i, 1); t.setAttribute('aria-pressed', i < 0); preview(); }
  else if (d.day) { S.day = +d.day; $$('[data-day]').forEach(b => b.setAttribute('aria-pressed', b === t)); }
  else if ('sizes' in d) sizeChart();
  else if (d.add) { const p = byId(d.add), o = structuredClone(S.o[d.add]); S.cart.push({ id: p.id, cat: p.cat, o, price: unit(p, o), q: 1, wrap: false, day: fmtDay(days()[S.day], { day: 'numeric', month: 'short' }) }); save(); chrome(); $('#badge').classList.add('pop'); openCart(); }
  else if (d.q) { const i = S.cart[+d.q]; i.q = Math.max(1, i.q + +d.d); cartChanged(); }
  else if (d.rm) { S.cart.splice(+d.rm, 1); cartChanged(); }
  else if ('code' in d) { S.discount = $('#code').value.trim().toUpperCase() === 'LAECHELN'; render(); toast(S.discount ? L('Rabatt aktiviert', 'Discount applied', 'تم تطبيق الخصم') : L('Code ungültig', 'Invalid code', 'الكود غير صحيح')); }
  else if ('logout' in d) { S.user = false; S.code = false; save(); location.hash = '#/'; }
});
document.addEventListener('input', e => {
  const k = e.target.dataset.in, [, id] = route();
  if (k) { S.o[id][k] = e.target.value; if (k === 'text') $('#cnt').textContent = `${e.target.value.length}/${e.target.maxLength}`; if (k !== 'msg') preview(); }
  if (e.target.dataset.f === 'max') $('#mx').textContent = money(+e.target.value);
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'lang') { S.lang = t.value; save(); S.o = {}; overlay(false); render(); }
  else if (t.dataset.f) { S.filter[t.dataset.f] = t.dataset.f === 'max' ? +t.value : t.value; render(); }
  else if (t.dataset.wrap) { S.cart[+t.dataset.wrap].wrap = t.checked; cartChanged(); }
  else if ('photo' in t.dataset && t.files[0]) {
    const [, id] = route(), img = new Image(), url = URL.createObjectURL(t.files[0]);
    img.onload = () => { const k = Math.min(1, 600 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); S.o[id].photo = c.toDataURL('image/png'); URL.revokeObjectURL(url); render(); };
    img.onerror = () => toast(L('Bild konnte nicht gelesen werden', 'Could not read the image', 'تعذرت قراءة الصورة'));
    img.src = url;
  }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target.id;
  if (f === 'search') { Object.assign(S.filter, { q: $('#q').value.trim(), cat: 'all', who: 'all', occ: 'all', max: 60 }); location.hash === '#/shop' ? render() : location.hash = '#/shop'; }
  if (f === 'finder') { Object.assign(S.filter, { who: $('#fw').value, occ: $('#fo').value, max: +$('#fm').value, cat: 'all', q: '' }); location.hash = '#/shop'; }
  if (f === 'login') { if (!S.code) { S.code = true; render(); } else { S.user = true; S.code = false; save(); location.hash === '#/login' ? location.hash = '#/account/orders' : render(); } }
  if (f === 'pay') { S.cart = []; S.discount = false; save(); location.hash = '#/thanks'; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (let i = 0; i < 28; i++) { const s = document.createElement('span'); s.className = 'confetti'; s.textContent = '♥'; s.style.cssText = `left:${Math.random() * 100}vw;animation-delay:${Math.random()}s;color:${i % 2 ? '#3DBABF' : '#EE3882'}`; document.body.append(s); setTimeout(() => s.remove(), 3800); } }
  if (f === 'biz') { e.target.reset(); toast(L('Vorschau: Anfrage nicht gesendet', 'Preview: request not sent', 'معاينة: لم يتم الإرسال')); }
});
document.addEventListener('toggle', e => { if (e.target.classList?.contains('filters')) S.fopen = e.target.open; }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') overlay(false); });
addEventListener('hashchange', () => { overlay(false); render(true); });
render(true);
