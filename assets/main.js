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
