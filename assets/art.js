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
