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
