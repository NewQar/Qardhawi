/* Animated stories for each experience and education card.
   Each scene is a 1600 x 900 HTML stage with phone and laptop mockups, scaled to fit.
   Cards show the cover scene; "Play the story" opens the player with every scene and its caption.
   The screens are illustrations: apart from figures taken from the CV, numbers and names on them are made up. */
(function () {
  'use strict';

  // ---------- small helpers ----------
  const T = t => `--t:${t}s`;
  const ICON = {
    wallet: 'M3 7h15a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l12-4v4M16 13h2', send: 'M21 4L3 11l7 2 2 7z',
    qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2', card: 'M3 6h18v12H3zM3 10h18M6 15h4',
    bill: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6', car: 'M4 16v-4l2-5h12l2 5v4zM4 16v2M20 16v2M7 13h2M15 13h2',
    gift: 'M4 10h16v10H4zM3 7h18v3H3zM12 7v13', plane: 'M21 4L3 11l7 2 2 7z', food: 'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 2-2 7 0 8v10',
    grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', check: 'M5 12l5 5 9-10', alert: 'M12 3l10 18H2zM12 10v5M12 18v.5',
    bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', chart: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6',
    people: 'M9 11a4 4 0 1 0 0-.01M2 20c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 1 0 0-.01M17 14c3 0 5 2 5 5', doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',
    heart: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z', health: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
    mountain: 'M2 20l7-11 4 6 3-4 6 9z', home: 'M3 11l9-8 9 8v10H3zM9 21v-6h6v6', star: 'M12 3l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6L3 10l6-1z',
    code: 'M8 7l-5 5 5 5M16 7l5 5-5 5', cap: 'M2 9l10-5 10 5-10 5zM6 11v5c0 2 12 2 12 0v-5', flag: 'M5 21V4M5 4h12l-2 4 2 4H5',
    pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 7a3 3 0 1 0 0 .01', chat: 'M4 5h16v11H9l-5 4z', clock: 'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',
    mask: 'M4 9c4-3 12-3 16 0v4c-3 6-13 6-16 0zM8 11h8M8 14h8', up: 'M6 15l6-6 6 6', db: 'M4 6c0-3 16-3 16 0v12c0 3-16 3-16 0zM4 6c0 3 16 3 16 0M4 12c0 3 16 3 16 0',
    moon: 'M15 3a9 9 0 1 0 6 13 7 7 0 0 1-6-13z', play: 'M7 4l13 8-13 8z', layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5', brush: 'M20 3L9 14M8 15c-4 0-5 4-6 7 4-1 7-2 7-6z',
    globe: 'M12 3a9 9 0 1 0 .01 0M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', shop: 'M4 9l2-5h12l2 5zM5 9v11h14V9M10 20v-5h4v5',
    trophy: 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8'
  };
  const ic = (n, c = 'currentColor', s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
  const at = (x, y, extra = '') => `left:${x}px;top:${y}px;${extra}`;
  const SB = `<div class="sb"><span>10:24</span><span><i></i></span></div>`;

  const shell = (o, inner, dur) => `<div class="dev" style="${at(o.x, o.y, `scale:${o.s || 1};z-index:${o.z || 1}`)}"><div class="tilt tilt-in" style="--rot:${o.rot || 'none'};${T(o.t || 0)}"><div class="bob" style="${T(o.t || 0)}${dur ? `;animation-duration:${dur}s` : ''}">${inner}</div></div></div>`;
  const phone = (inner, o = {}) => shell(o, `<div class="phone${o.dark ? ' dark' : ''}"><div class="island"></div><div class="scr">${SB}${inner}</div></div>`);
  const laptop = (inner, o = {}) => shell(o, `<div class="lap"><div class="lid"><div class="scr2${o.dark ? ' dark' : ''}">${inner}</div></div><div class="base"></div></div>`, 8);
  const win = (url, body) => `<div class="ui"><div class="wbar"><b></b><b></b><b></b><span>${url}</span></div><div style="flex:1;display:flex;min-height:0;position:relative">${body}</div></div>`;
  const hd = (kick, big, t = .2, o = {}) => `<div class="hd in-l" style="${at(o.x || 110, o.y || 300, `width:${o.w || 440}px`)};${T(t)}"><p class="hk">${kick}</p><h3 class="${o.big ? '' : 's'}">${big}</h3>${o.sub ? `<p class="sub">${o.sub}</p>` : ''}</div>`;
  const badge = (icon, title, small, x, y, t, o = {}) => `<div class="badge ${o.cls || 'in-z'}" style="${at(x, y)};${T(t)}"><span class="bi" style="background:${o.bg || '#EEF1FE'};color:${o.c || '#3550E8'}">${ic(icon, 'currentColor', 24)}</span><span>${title}${small ? `<small>${small}</small>` : ''}</span></div>`;
  const cur = (x0, y0, x1, y1, t, d = 1.2) => `<div class="cur" style="--x0:${x0}px;--y0:${y0}px;--x1:${x1}px;--y1:${y1}px;${T(t)};--d:${d}s"><svg viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/></svg></div><div class="tap" style="${at(x1 + 5, y1 + 5)};${T(t + d)}"></div>`;
  const lines = (n, t, w = [100, 92, 80, 96, 70], gap = 10) => Array.from({ length: n }, (_, i) => `<div class="ln wipe-s" style="width:${w[i % w.length]}%;margin-bottom:${gap}px;${T(t + i * .12)};--d:.6s"></div>`).join('');
  const cnt = (to, t, pre = '', suf = '') => `<span data-to="${to}" data-t="${t}" data-pre="${pre}" data-suf="${suf}">${pre}${Number(to).toLocaleString('en-US')}${suf}</span>`;
  const crop = (x, y, w, h, W, H) => { const k = W / w; return `width:${W}px;height:${H}px;background-size:${(1080 * k).toFixed(1)}px auto;background-position:${(-x * k).toFixed(1)}px ${(-y * k).toFixed(1)}px`; };
  const ART = { fif: [20, 195, 330, 455], mds: [340, 180, 590, 250], cod: [355, 430, 345, 200], kppim: [720, 410, 360, 450], award: [40, 655, 430, 250], putera: [470, 635, 250, 250], culture: [0, 0, 205, 195], tri: [430, 880, 430, 200] };
  const art = (k, W, H, extra = '') => { const [x, y, w, h] = ART[k], s = Math.max(W / w, H / h); return `<div class="feedimg" style="width:${W}px;height:${H}px;background-size:${(1080 * s).toFixed(1)}px auto;background-position:${(-(x + w / 2) * s + W / 2).toFixed(1)}px ${(-(y + h / 2) * s + H / 2).toFixed(1)}px;${extra}"></div>`; };
  const spark = (pts, color, t, w = 3, d = 1.6) => `<svg viewBox="0 0 100 40" preserveAspectRatio="none" style="width:100%;height:100%;overflow:visible"><path class="draw" pathLength="1" d="${pts}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" style="${T(t)};--d:${d}s"/></svg>`;
  const barsG = (hs, t, color = '#3550E8', hi = -1) => `<div style="display:flex;align-items:flex-end;gap:10px;height:100%">${hs.map((h, i) => `<div class="grow" style="flex:1;height:${h}%;border-radius:6px 6px 2px 2px;background:${i === hi ? '#FFB020' : color};${T(t + i * .1)}"></div>`).join('')}</div>`;
  const bubble = (m, me, t, c = '#3550E8') => `<div class="in-up" style="display:flex;justify-content:${me ? 'flex-end' : 'flex-start'};margin-bottom:10px;${T(t)}"><div style="max-width:80%;padding:10px 14px;border-radius:18px;font-size:14px;line-height:1.35;background:${me ? c : '#fff'};color:${me ? '#fff' : '#161A2E'};box-shadow:0 4px 12px rgba(20,25,60,.06)">${m}</div></div>`;
  const ecg = 'M0 20H14L17 20 19 12 21 28 24 2 27 36 29 20H44L47 20 49 12 51 28 54 2 57 36 59 20H74L77 20 79 12 81 28 84 2 87 36 89 20H100';
  const OK = { bg: '#E3F7EE', c: '#14935F' }, RED = { bg: '#FDE8E6', c: '#D13A2E' };

  const walletScreen = t => `<div style="padding:6px 18px 0">
    <div class="mu" style="font-size:14px">Good morning</div><div class="t1" style="margin-bottom:14px">Wallet</div>
    <div class="in-up" style="${T(t)};border-radius:22px;padding:18px;color:#fff;background:linear-gradient(135deg,#3550E8,#7b5cff);box-shadow:0 14px 30px rgba(53,80,232,.35)">
      <div style="font-size:13px;opacity:.85">Balance</div><div style="font:800 28px/1.2 Unbounded,sans-serif;margin:4px 0 14px">RM 1,250.00</div>
      <div style="display:flex;gap:8px">${['Pay', 'Transfer', 'Top up'].map(l => `<div style="flex:1;text-align:center;padding:9px 0;border-radius:12px;background:rgba(255,255,255,.18);font-size:13px;font-weight:600">${l}</div>`).join('')}</div></div>
    <div class="t3" style="margin:18px 0 10px">Recent</div>
    ${[['Coffee shop', '− RM 9.80', 'food'], ['Parking', '− RM 3.00', 'car'], ['Salary advance', '+ RM 300.00', 'wallet'], ['Electricity bill', '− RM 86.40', 'bill']].map((r, i) => `<div class="crd in-up" style="display:flex;align-items:center;gap:12px;margin-bottom:8px;padding:10px 12px;${T(t + .3 + i * .12)}"><span class="ic" style="width:36px;height:36px;border-radius:11px;background:#EEF1FE;color:#3550E8">${ic(r[2], 'currentColor', 18)}</span><span style="flex:1;font-size:14px;font-weight:600">${r[0]}</span><span style="font-size:13px;font-weight:600;color:${r[1][0] === '+' ? '#14935F' : '#161A2E'}">${r[1]}</span></div>`).join('')}</div>`;

  // ---------- the stories ----------
  const STORIES = {
    ea: { kind: 'tech', label: 'Experience · Kiple, Green Packet', title: 'Senior Associate, Enterprise Architect', cover: 2, scenes: [
      { cap: 'It starts with a client: a government tender or a private project, often worth over RM10 million.', html: () =>
        hd('Tenders &amp; proposals', 'From brief to blueprint') +
        laptop(win('Technical proposal', `
          <div class="side" style="width:220px"><div class="t3" style="color:#161A2E;padding:4px 12px 10px">Sections</div>
          ${['Executive summary', 'Requirements', 'Solution architecture', 'Implementation plan', 'Commercials'].map((s, i) => `<div class="${i === 2 ? 'on' : ''}" style="display:flex;justify-content:space-between;align-items:center">${s}<span class="in-z" style="${T(1 + i * .35)}">${i < 3 ? ic('check', '#14935F', 16) : ''}</span></div>`).join('')}</div>
          <div class="main" style="padding:26px 40px;background:#EDEFF5"><div class="crd" style="flex:1;padding:30px 36px">
            <div class="mu mono">Section 3</div><div class="t1" style="font-size:28px;margin:6px 0 18px">Solution architecture</div>
            ${lines(4, .9)}
            <div class="row" style="margin-top:18px">${['Mobile app', 'API gateway', 'Core platform'].map((b, i) => `<div class="in-up" style="flex:1;border:2px solid #3550E8;border-radius:12px;padding:16px;text-align:center;font-weight:600;color:#3550E8;${T(1.6 + i * .2)}">${b}</div>`).join('')}</div>
            <div style="margin-top:18px">${lines(2, 2.2)}</div></div></div>`), { x: 560, y: 160, s: .88, rot: 'rotateY(-12deg) rotateX(4deg)', t: .1 }) +
        badge('doc', `Tender value ${cnt(10, 1.8, 'RM', 'M+')}`, 'Government and private', 1140, 690, 1.8) },

      { cap: 'I turn what they need into a plan our engineers can actually build.', html: () =>
        laptop(win('Solution design', `<div class="main" style="position:relative;padding:0;background:#0F1222;background-image:radial-gradient(#2a3052 1.2px,transparent 1.2px);background-size:22px 22px">
          <svg viewBox="0 0 900 510" style="position:absolute;inset:0;width:100%;height:100%"><g fill="none" stroke="#7d8cff" stroke-width="2.5">
            ${['M220 125H330', 'M480 125H545V245H600', 'M480 125H545V385H600', 'M405 165V330', 'M480 375H545'].map((d, i) => `<path class="draw" pathLength="1" d="${d}" style="${T(1.2 + i * .2)}"/>`).join('')}</g></svg>
          ${[['Mobile app', 70, 90, '#3550E8', 'iOS · Android'], ['API gateway', 330, 90, '#3550E8', 'REST'], ['Core platform', 330, 330, '#7b5cff', 'Services'], ['Payments', 600, 210, '#14935F', 'Gateway'], ['Data', 600, 350, '#E8A317', 'Reports']].map(([n, x, y, c, s], i) => `<div class="in-z" style="position:absolute;${at(x, y)};width:150px;padding:14px;border-radius:14px;background:#171B30;border:2px solid ${c};color:#fff;font-weight:600;font-size:15px;text-align:center;${T(.5 + i * .18)}">${n}<div class="mu mono" style="margin-top:4px;font-size:11px">${s}</div></div>`).join('')}
          ${cur(760, 470, 672, 240, 2.6)}</div>`), { x: 70, y: 150, s: .92, rot: 'rotateY(12deg) rotateX(4deg)', dark: true, t: .1 }) +
        hd('Solution architecture', 'Plans engineers can build', .6, { x: 1130, y: 320, w: 420 }) },

      { cap: 'I help design how our products work: superapps, e-wallets, earned wage access, Visa cards, payment gateways, licence plate recognition and smart homes.', html: () =>
        hd('Products I help design', 'One platform, many products', .2, { x: 90, y: 300, w: 380 }) +
        phone(`<div style="padding:4px 18px"><div class="mu" style="font-size:14px">Hi, Aisyah</div><div class="t1" style="margin-bottom:16px">What do you need?</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px 8px">${[['Pay', 'qr'], ['Transfer', 'send'], ['Parking', 'car'], ['Bills', 'bill'], ['Rewards', 'gift'], ['Travel', 'plane'], ['Food', 'food'], ['More', 'grid']].map(([l, i], k) => `<div class="in-z" style="text-align:center;font-size:11px;font-weight:600;${T(.8 + k * .07)}"><div class="ic" style="margin:0 auto 6px;background:${['#EEF1FE', '#E3F7EE', '#FFF4D6', '#FDE8E6'][k % 4]};color:${['#3550E8', '#14935F', '#9A6A00', '#D13A2E'][k % 4]}">${ic(i)}</div>${l}</div>`).join('')}</div>
          <div class="crd in-up" style="margin-top:20px;padding:16px;${T(1.5)};background:linear-gradient(135deg,#FFF4D6,#fff)"><div class="t3">Earned wage access</div><div class="mu">Get part of your salary early</div></div></div>`, { x: 470, y: 115, s: .88, rot: 'rotateY(24deg)', t: .3 }) +
        phone(walletScreen(.9), { x: 680, y: 95, z: 3, t: .1 }) +
        phone(`<div style="padding:4px 18px"><div class="t1" style="margin-bottom:16px">Your new card</div>
          <div class="in-z" style="${T(1)};height:180px;border-radius:20px;padding:18px;color:#fff;background:linear-gradient(135deg,#161A2E,#3550E8 60%,#7b5cff);box-shadow:0 16px 30px rgba(20,25,60,.35);position:relative">
            <div style="width:40px;height:30px;border-radius:6px;background:linear-gradient(135deg,#f6d77a,#c9a23b)"></div>
            <div class="mono" style="position:absolute;left:18px;bottom:44px;font-size:17px;letter-spacing:.12em">•••• 4021</div>
            <div style="position:absolute;left:18px;bottom:18px;font-size:12px;opacity:.85">Debit card</div><div style="position:absolute;right:18px;bottom:16px;font:800 18px Unbounded,sans-serif">VISA</div></div>
          <div class="in-up" style="${T(1.6)};margin-top:22px;text-align:center"><div class="ic" style="margin:0 auto 10px;background:#E3F7EE;border-radius:50%">${ic('check', '#14935F')}</div><div class="t2">Card is ready</div><div class="mu">Add it to your wallet to start paying</div></div>
          <div class="vbtn in-up" style="margin-top:20px;${T(1.9)}">Add to wallet</div></div>`, { x: 890, y: 115, s: .88, rot: 'rotateY(-24deg)', t: .5 }) +
        ['Payment gateways', 'Licence plate recognition', 'Smart home', 'White-label platforms'].map((c, i) => `<div class="badge in-r" style="${at(1230, 250 + i * 92)};${T(1.4 + i * .2)};padding:12px 18px;font-size:16px"><span class="bi" style="width:34px;height:34px">${ic(['card', 'car', 'home', 'layers'][i], 'currentColor', 18)}</span>${c}</div>`).join('') },

      { cap: 'As product owner of Kiplework, I keep HR, payroll and the e-wallet working as one product.', html: () =>
        laptop(win('Kiplework · Admin', `<div class="side"><div class="vlogo">Kiplework</div>${['Dashboard', 'Employees', 'Payroll', 'Leave', 'E-wallet'].map((s, i) => `<div class="${i === 0 ? 'on' : ''}">${s}</div>`).join('')}</div>
          <div class="main"><div class="t1">Good morning, HR team</div>
          <div class="row">${[['Payroll run', 'Ready', 'g'], ['Wallet top-ups', 'Synced', ''], ['Leave requests', 'Up to date', 'y']].map(([a, b, c], i) => `<div class="crd in-up" style="flex:1;${T(.8 + i * .15)}"><div class="mu">${a}</div><div style="margin-top:8px"><span class="chip ${c}">${b}</span></div></div>`).join('')}</div>
          <div class="crd in-up" style="flex:1;${T(1.3)}"><div class="t3" style="margin-bottom:12px">Employees</div>
          ${['Payroll', 'E-wallet', 'Leave', 'Payroll'].map((d, i) => `<div class="fade" style="display:flex;align-items:center;gap:12px;padding:9px 0;border-top:${i ? '1px solid #EEF0F6' : '0'};${T(1.5 + i * .15)}"><div class="av" style="width:30px;height:30px;background:linear-gradient(135deg,${['#8fa0ff,#3550E8', '#ffb4a8,#D13A2E', '#9ee6c9,#14935F', '#ffe08a,#E8A317'][i]})"></div><div style="flex:1"><div class="ln" style="width:${[46, 38, 52, 42][i]}%"></div></div><span class="chip">${d}</span></div>`).join('')}</div></div>`), { x: 40, y: 175, s: .84, rot: 'rotateY(10deg) rotateX(4deg)', t: .1 }) +
        phone(`<div class="notif in-dn" style="top:60px;${T(3.2)}"><span class="ic" style="width:36px;height:36px;border-radius:10px;background:#3550E8;color:#fff">${ic('wallet', 'currentColor', 18)}</span><span><b>Kiplework</b>Salary advance approved and sent to your wallet</span></div>
          <div style="padding:4px 18px"><div class="mu" style="font-size:14px">Kiplework</div><div class="t1" style="margin-bottom:16px">Salary advance</div>
          <div class="crd" style="padding:18px"><div class="mu">Available this month</div><div class="kpi" style="margin:6px 0 14px">RM 600</div>
          <div style="height:10px;border-radius:5px;background:#EEF0F6"><div class="growx" style="height:100%;width:50%;border-radius:5px;background:#3550E8;${T(1.2)}"></div></div>
          <div style="display:flex;justify-content:space-between;margin-top:8px" class="mu"><span>Request RM 300</span><span>50%</span></div></div>
          <div class="vbtn" style="margin-top:18px">Request advance</div>
          <div class="crd" style="margin-top:14px;display:flex;gap:10px;align-items:center"><span class="ic" style="width:34px;height:34px;background:#E3F7EE;color:#14935F;border-radius:10px">${ic('clock', 'currentColor', 18)}</span><span class="mu">Paid straight into your Kiplework wallet</span></div></div>
          <div class="tap" style="${at(150, 340)};${T(2.6)}"></div>`, { x: 1100, y: 130, rot: 'rotateY(-16deg)', z: 3, t: .5 }) +
        badge('star', 'Product owner', 'Kiplework', 700, 70, 1.6, { cls: 'in-dn' }) },

      { cap: 'I also lead product innovation: taking what we already have into tourism, food and beverage, healthcare and HR.', dur: 9.2, html: () =>
        hd('Product innovation', 'New markets', .2, { big: true, y: 330 }) +
        phone(`<div style="height:calc(100% - 56px);overflow:hidden"><div class="swipe4" style="--d:8s;${T(.8)}">
          <div style="padding:4px 18px"><div class="mu">Tourism</div><div class="t1" style="margin-bottom:14px">Sky ride ticket</div><div class="crd" style="padding:18px;text-align:center"><div style="height:110px;border-radius:14px;margin-bottom:14px;background:linear-gradient(160deg,#7fb2ff,#3550E8);display:grid;place-items:center">${ic('mountain', '#fff', 48)}</div>${ic('qr', '#161A2E', 120)}<div class="mu" style="margin-top:6px">Valid today · 2 adults</div></div><div class="vbtn" style="margin-top:14px">Pay with wallet</div></div>
          <div style="padding:4px 18px"><div class="mu">Food &amp; beverage</div><div class="t1" style="margin-bottom:14px">Order ahead</div>${['Nasi lemak', 'Iced latte', 'Roti canai', 'Teh tarik'].map((f, i) => `<div class="crd" style="display:flex;align-items:center;gap:12px;margin-bottom:9px"><div style="width:44px;height:44px;border-radius:12px;background:${['#FFE1C7', '#E8DCCB', '#FFF0C2', '#F3D9C4'][i]}"></div><div style="flex:1"><div class="t3">${f}</div><div class="mu">RM ${['8.50', '9.00', '2.50', '2.80'][i]}</div></div><div class="ic" style="width:30px;height:30px;border-radius:9px;background:#3550E8;color:#fff;font-weight:700">+</div></div>`).join('')}<div class="vbtn">View cart · 2 items</div></div>
          <div style="padding:4px 18px"><div class="mu">Healthcare</div><div class="t1" style="margin-bottom:14px">Clinic queue</div><div class="crd" style="padding:22px;text-align:center"><div class="mu">Your number</div><div style="font:800 56px Unbounded,sans-serif;color:#3550E8;margin:6px 0">A27</div><span class="chip y">3 people ahead</span></div><div class="crd" style="margin-top:12px;display:flex;gap:12px;align-items:center"><span class="ic" style="background:#FDE8E6;color:#D13A2E">${ic('health')}</span><span class="mu">Pay your bill in the app when you're done</span></div></div>
          <div style="padding:4px 18px"><div class="mu">HR</div><div class="t1" style="margin-bottom:14px">Payslip ready</div><div class="crd" style="padding:18px"><div class="mu">Net pay</div><div class="kpi" style="margin:6px 0 12px">RM •••••</div><div class="ln" style="margin-bottom:10px"></div><div class="ln" style="width:80%;margin-bottom:10px"></div><div class="ln" style="width:60%"></div></div><div class="vbtn" style="margin-top:14px">Download payslip</div><div class="vbtn alt" style="margin-top:10px">Move to wallet</div></div>
          </div></div>`, { x: 640, y: 110, t: .1 }) +
        ['Tourism', 'Food &amp; beverage', 'Healthcare', 'HR'].map((m, i) => `<div class="badge in-r" style="${at(1090, 230 + i * 100)};${T(.9 + i * 2)};font-size:20px"><span class="bi">${ic(['mountain', 'food', 'health', 'people'][i])}</span>${m}</div>`).join('') }
    ] },

    ops: { kind: 'tech', label: 'Experience · Kiple, Green Packet', title: 'Associate, Application Back-End Support', cover: 1, scenes: [
      { cap: 'Our platforms serve more than 12,000 merchants and 350,000 users.', html: () =>
        hd('Back-end support', 'Platforms people rely on', .2, { y: 320 }) +
        laptop(win('Platform monitor', `<div class="main" style="gap:12px">
          <div class="row">${[['Merchants', cnt(12000, .9, '', '+')], ['Users', cnt(350000, 1.1)], ['Status', '<span class="chip g" style="font-size:15px">● Healthy</span>']].map(([a, b], i) => `<div class="crd in-up" style="flex:1;${T(.6 + i * .15)}"><div class="mu">${a}</div><div class="kpi" style="margin-top:8px">${b}</div></div>`).join('')}</div>
          <div class="row" style="flex:1;min-height:0"><div class="crd in-up" style="flex:1.4;${T(1)};display:flex;flex-direction:column"><div class="t3">Transactions per minute</div><div style="flex:1;padding:14px 0 0">${spark('M0 32 C10 30 15 24 25 26 S40 14 50 18 65 8 75 12 90 6 100 9', '#3550E8', 1.3)}</div></div>
          <div class="crd in-up" style="flex:1;${T(1.2)};overflow:hidden"><div class="t3" style="margin-bottom:10px">Live</div><div class="scrolly" style="--dy:-180px;--d:7s;${T(1.6)}">${Array.from({ length: 10 }, (_, i) => `<div style="display:flex;justify-content:space-between;padding:8px 0;border-top:1px solid #EEF0F6;font-size:13px"><span>${['QR payment', 'Transfer', 'Bill payment', 'Top up', 'Parking'][i % 5]}</span><span class="chip g" style="padding:3px 8px">OK</span></div>`).join('')}</div></div></div></div>`), { x: 520, y: 160, s: .9, rot: 'rotateY(-12deg) rotateX(4deg)', t: .1 }) },

      { cap: 'More than RM50 million moves through them every month.', html: () =>
        `<div class="hd in-l" style="${at(100, 250)};${T(.2)}"><p class="hk">Every month</p><h3 style="font-size:150px;line-height:1">${cnt(50, .5, 'RM', 'M+')}</h3><p class="sub">in transactions through the platforms I support</p></div>` +
        phone(`<div style="padding:4px 18px;text-align:center"><div class="mu" style="font-size:14px">Pay merchant</div><div class="t2" style="margin:4px 0 18px">Kedai Kopi Seri</div>
          <div style="width:190px;height:190px;margin:0 auto;border-radius:20px;border:3px solid #3550E8;display:grid;place-items:center;position:relative;overflow:hidden">${ic('qr', '#161A2E', 120)}<div class="scrolly" style="position:absolute;left:0;right:0;top:0;height:3px;background:#3550E8;box-shadow:0 0 12px #3550E8;--dy:186px;--d:1.4s;${T(.6)}"></div></div>
          <div class="kpi" style="margin:22px 0 4px">RM 18.50</div><div class="mu">from your wallet</div><div class="vbtn" style="margin-top:22px">Pay now</div></div><div class="tap" style="${at(150, 455)};${T(1.8)}"></div>`, { x: 860, y: 110, rot: 'rotateY(-10deg)', t: .1 }) +
        phone(`<div style="padding:60px 18px;text-align:center"><div class="in-z" style="${T(2.4)};width:110px;height:110px;margin:0 auto;border-radius:50%;background:#14935F;display:grid;place-items:center;box-shadow:0 0 0 14px #E3F7EE">${ic('check', '#fff', 56)}</div><div class="t1 in-up" style="margin-top:30px;${T(2.6)}">Payment successful</div><div class="mu in-up" style="${T(2.7)}">RM 18.50 to Kedai Kopi Seri</div>
          <div class="crd in-up" style="margin-top:26px;text-align:left;${T(2.9)}">${lines(3, 3)}</div></div>`, { x: 1210, y: 170, s: .84, rot: 'rotateY(-22deg)', t: .9 }) },

      { cap: 'When something breaks, day or night or on a weekend, I get the call.', night: true, html: () =>
        phone(`<div style="text-align:center;padding-top:20px"><div style="font-size:16px;opacity:.8">Saturday</div><div style="font:600 84px/1 'Space Grotesk',sans-serif;letter-spacing:-.03em">2:14</div></div>
          <div class="notif in-dn" style="top:220px;${T(1)}"><span class="ic pulse" style="width:36px;height:36px;border-radius:10px;background:#D13A2E;color:#fff;${T(1.6)}">${ic('alert', 'currentColor', 18)}</span><span><b>Alert · Payments</b>Error rate on the payment API is rising</span></div>
          <div class="notif in-dn" style="top:300px;${T(1.8)};background:rgba(255,255,255,.82)"><span class="ic" style="width:36px;height:36px;border-radius:10px;background:#161A2E;color:#fff">${ic('bell', 'currentColor', 18)}</span><span><b>On call</b>You've been paged</span></div>`, { x: 260, y: 110, dark: true, rot: 'rotateY(14deg)', t: .1 }) +
        laptop(win('Incident · payment API', `<div class="main"><div class="row" style="align-items:center"><div class="t1">Error rate</div><span class="chip r pulse" style="${T(2.2)}">Incident open</span></div>
          <div class="crd" style="flex:1;padding:22px">${spark('M0 36 L20 35 L40 36 L55 34 L62 30 L70 10 L78 4 L90 8 L100 6', '#ff6b5b', .8, 4, 1.8)}</div>
          <div class="row">${['payment-api', 'wallet-svc', 'gateway'].map((s, i) => `<div class="crd fade" style="flex:1;${T(1.4 + i * .2)}"><div class="mono mu">${s}</div><span class="chip ${i ? 'g' : 'r'}" style="margin-top:8px">${i ? 'OK' : 'Errors'}</span></div>`).join('')}</div></div>`), { x: 700, y: 250, s: .74, rot: 'rotateY(-14deg) rotateX(4deg)', dark: true, t: .5 }) +
        `<div class="hd in-l" style="${at(720, 110)};${T(.4)}"><p class="hk">Nights, weekends, incidents</p><h3 class="s">I'm on call</h3></div>` },

      { cap: 'I trace the API, query the database and get everything running again.', dur: 8, html: () =>
        laptop(win('API client · SQL console', `<div class="main" style="flex-direction:row;gap:14px;padding:18px">
          <div class="col" style="flex:1"><div class="crd" style="display:flex;gap:10px;align-items:center;padding:10px"><span class="chip g">GET</span><span class="mono" style="font-size:13px;flex:1">/v1/transactions?status=failed</span><span class="vbtn" style="height:34px;padding:0 14px;font-size:13px">Send</span></div>
          <div class="crd mono" style="flex:1;background:#0F1222;color:#cfd5ff;font-size:13px;line-height:1.7"><div class="fade" style="${T(1.8)}"><span style="color:#5be0a8">200 OK</span> · 182 ms</div>${['{', '  "id": "txn_8f2c",', '  "status": "failed",', '  "reason": "timeout",', '  "retry": true', '}'].map((l, i) => `<div class="wipe-s" style="white-space:pre;${T(2 + i * .12)};--d:.4s">${l}</div>`).join('')}</div></div>
          <div class="col" style="flex:1"><div class="crd mono" style="background:#0F1222;color:#E8EBF7;font-size:13px;line-height:1.7"><div class="wipe" style="--n:28;--d:1.2s;${T(2.9)};white-space:nowrap"><span style="color:#7d8cff">SELECT</span> * <span style="color:#7d8cff">FROM</span> transactions</div><div class="wipe" style="--n:28;--d:1.2s;${T(4)};white-space:nowrap"><span style="color:#7d8cff">WHERE</span> status = <span style="color:#ffcf6b">'failed'</span>;</div></div>
          <div class="crd in-up" style="${T(5.1)}"><div class="t3">1 row · retried</div><div class="mu">Payment completed</div></div>
          <div class="crd in-up" style="${T(5.6)};background:#E3F7EE;display:flex;gap:10px;align-items:center">${ic('check', '#14935F')}<span class="t3" style="color:#14935F">All systems normal</span></div></div>
          ${cur(700, 380, 395, 34, .6)}</div>`), { x: 150, y: 130, s: .96, rot: 'rotateX(6deg)', t: .1 }) +
        badge('check', 'Back to normal', 'Fixed and checked', 1200, 700, 5.8, OK) }
    ] },

    kh: { kind: 'tech', label: 'Experience · Khazanah Nasional Berhad', title: 'Intern, Digital & Technology Department', cover: 0, scenes: [
      { cap: "At Khazanah Nasional, Malaysia's national investment fund, I helped the Digital & Technology department with data analysis projects.", html: () =>
        hd('Khazanah Nasional · Internship', 'Data, made clear', .2, { y: 320 }) +
        laptop(win('Analysis.xlsx', `<div class="main" style="flex-direction:row;padding:0">
          <div style="flex:1.1;display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:34px;font-size:12px;border-right:1px solid #E4E7F0;background:#fff;position:relative">${Array.from({ length: 70 }, (_, i) => `<div style="border:1px solid #EEF0F6;padding:12px 8px;color:#161A2E;font-weight:600">${i < 5 ? ['Area', 'Q1', 'Q2', 'Q3', 'Q4'][i] : `<div class="ln" style="height:7px;width:${i % 5 === 0 ? 70 : 30 + (i * 37) % 60}%;background:${i % 5 === 0 ? '#E3E6F2' : '#D7DCEE'}"></div>`}</div>`).join('')}
          <div class="fade" style="position:absolute;left:20%;top:34px;width:80%;height:170px;border:2px solid #3550E8;background:rgba(53,80,232,.08);${T(1.4)}"></div>${cur(420, 380, 360, 190, .8)}</div>
          <div class="col" style="flex:1;padding:20px"><div class="t2">Quarterly view</div><div class="crd" style="flex:1;margin-top:6px">${barsG([40, 58, 50, 72, 66, 84], 2.2, '#3550E8', 5)}</div><div class="crd in-up" style="${T(3)}"><div class="t3" style="margin-bottom:8px">Key point</div>${lines(2, 3.2)}</div></div></div>`), { x: 530, y: 150, s: .9, rot: 'rotateY(-12deg) rotateX(4deg)', t: .1 }) },

      { cap: 'And with research on how organisations take up digital technology.', html: () =>
        laptop(win('Digital adoption study', `<div class="main" style="flex-direction:row;gap:16px">
          <div class="crd" style="flex:1.3;display:flex;flex-direction:column"><div class="t2">Adoption over time</div><div class="mu">Illustration</div><div style="flex:1;padding:20px 6px 6px">${spark('M0 38 C30 38 40 34 50 20 S70 2 100 2', '#3550E8', .9, 4, 2)}</div></div>
          <div class="crd" style="flex:1"><div class="t2" style="margin-bottom:16px">Where organisations go digital</div>${['Cloud', 'Digital payments', 'Automation', 'Data and AI'].map((l, i) => `<div style="margin-bottom:16px"><div class="mu" style="margin-bottom:6px">${l}</div><div style="height:12px;border-radius:6px;background:#EEF0F6"><div class="growx" style="height:100%;width:${[78, 66, 52, 40][i]}%;border-radius:6px;background:${i ? '#8fa0ff' : '#3550E8'};${T(1.3 + i * .2)}"></div></div></div>`).join('')}</div></div>`), { x: 60, y: 150, s: .9, rot: 'rotateY(12deg) rotateX(4deg)', t: .1 }) +
        hd('Research', 'How organisations go digital', .6, { x: 1120, y: 320, w: 430 }) }
    ] },

    lec: { kind: 'tech', label: 'Experience · UiTM', title: 'Assistant Lecturer & Research Assistant', cover: 1, scenes: [
      { cap: "I put together lecture and research material for lecturers teaching master's students.", html: () =>
        hd("UiTM · Master's programme", 'Lectures, prepared', .2, { y: 320 }) +
        laptop(win('Slides · Week 5', `<div style="width:170px;background:#E9EBF3;padding:14px;display:flex;flex-direction:column;gap:10px">${Array.from({ length: 5 }, (_, i) => `<div class="in-l" style="height:76px;border-radius:6px;background:#fff;border:2px solid ${i === 1 ? '#3550E8' : 'transparent'};padding:8px;${T(.5 + i * .15)}"><div class="ln" style="width:70%;margin-bottom:6px"></div><div class="ln" style="width:50%;height:6px"></div></div>`).join('')}</div>
          <div class="main" style="background:#DDE0EA;align-items:center;justify-content:center"><div class="crd in-z" style="width:600px;height:340px;padding:34px 40px;${T(1)}"><div class="mono mu">Week 5</div><div style="font:800 32px Unbounded,sans-serif;margin:8px 0 22px">Research methods</div>
          <div class="row"><div style="flex:1">${lines(4, 1.6, [96, 80, 88, 60])}</div><div class="crd" style="width:200px;height:150px;padding:12px">${barsG([40, 70, 55, 85], 2.2)}</div></div></div></div>`), { x: 530, y: 150, s: .9, rot: 'rotateY(-12deg) rotateX(4deg)', t: .1 }) },

      { cap: 'And I ran data analysis that went into their publications.', html: () =>
        laptop(win('Analysis', `<div class="main"><div class="row" style="align-items:center"><div class="t1">Regression</div><span class="chip">Sample data</span></div>
          <div class="crd" style="flex:1;position:relative">${Array.from({ length: 26 }, (_, i) => { const x = 6 + i * 3.5, y = 80 - i * 2.6 + ((i * 47) % 19) - 9; return `<div class="in-z" style="position:absolute;left:${x}%;top:${y}%;width:12px;height:12px;border-radius:50%;background:#8fa0ff;${T(.6 + i * .04)}"></div>`; }).join('')}
          <div style="position:absolute;inset:24px">${spark('M2 36 L98 4', '#3550E8', 1.9, 4)}</div></div></div>`), { x: 40, y: 160, s: .84, rot: 'rotateY(12deg) rotateX(4deg)', t: .1 }) +
        shell({ x: 1060, y: 110, rot: 'rotateY(-14deg)', t: 2.3 }, `<div style="width:400px;height:560px;background:#fff;border-radius:6px;padding:34px 32px;color:#161A2E;box-shadow:0 40px 70px -10px rgba(4,6,30,.5)">
          <div class="mono mu" style="font-size:11px">JOURNAL ARTICLE</div><div style="font:700 21px/1.25 'Space Grotesk',sans-serif;margin:8px 0 14px">Findings, backed by the data</div>${lines(3, 2.8, [100, 94, 70], 8)}
          <div style="height:150px;border:1px solid #E4E7F0;border-radius:6px;margin:14px 0;padding:12px">${spark('M2 36 L98 4', '#3550E8', 3.2, 3)}</div><div class="mono mu" style="font-size:11px;margin-bottom:10px">Figure 2</div>${lines(4, 3.4, [100, 96, 90, 60], 8)}</div>`) +
        badge('check', 'Published', 'With my analysis', 1160, 700, 3.8, OK) }
    ] },

    art: { kind: 'art', label: 'Experience · Freelance', title: 'Freelance Multimedia Designer', cover: 1, scenes: [
      { cap: "Since 2018 I've designed posters that make events stand out.", html: () =>
        hd('Since 2018', 'Posters that stand out', .2, { y: 320 }) +
        laptop(win('Poster', `<div class="side" style="width:180px;background:#1B1F33;border-color:#252A44"><div class="t3" style="color:#fff;padding:4px 12px 8px">Layers</div>${['Title', 'Date', 'QR code', 'Photo', 'Background'].map((l, i) => `<div class="in-l" style="color:#cfd5ff;background:${i === 0 ? '#2a3052' : 'transparent'};${T(.6 + i * .12)}">${l}</div>`).join('')}</div>
          <div class="main" style="background:#2A2E44;align-items:center;justify-content:center;position:relative">
            <div class="in-z" style="${T(.9)};border-radius:4px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,.4)">${art('fif', 300, 414)}</div>
            <div style="position:absolute;right:20px;top:20px;display:flex;flex-direction:column;gap:8px">${['#8E3BFF', '#FF4FD8', '#141235', '#7CF2FF'].map((c, i) => `<div class="in-z" style="width:30px;height:30px;border-radius:8px;background:${c};${T(1.4 + i * .1)}"></div>`).join('')}</div>${cur(80, 420, 330, 120, 1.6)}</div>`), { x: 530, y: 150, s: .9, rot: 'rotateY(-12deg) rotateX(4deg)', dark: true, t: .1 }) },

      { cap: 'My work goes out into the world, on feeds, screens and walls.', html: () =>
        hd('Freelance design', 'My work, out in the world', .2, { x: 90, y: 300, w: 400 }) +
        phone(`<div style="position:absolute;inset:0">${art('mds', 306, 652)}</div><div style="position:absolute;top:60px;left:14px;right:14px;display:flex;gap:4px">${[0, 1, 2].map(i => `<div style="flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.4)"><div class="growx" style="height:100%;background:#fff;--d:2s;${T(.6 + i * 2)}"></div></div>`).join('')}</div>`, { x: 540, y: 120, s: .9, rot: 'rotateY(16deg)', t: .4, dark: true }) +
        phone(`<div style="padding:0 16px;display:flex;justify-content:space-between;align-items:center"><div class="t1">Feed</div>${ic('heart', '#D13A2E')}</div>
          <div style="height:570px;overflow:hidden;margin-top:8px"><div class="scrolly" style="--dy:-760px;--d:7s;${T(1)}">${['putera', 'kppim', 'award', 'cod', 'tri'].map(k => `<div style="padding:10px 16px"><div style="display:flex;gap:10px;align-items:center;margin-bottom:8px"><div class="av" style="width:30px;height:30px"></div><div class="ln" style="width:40%"></div></div>${art(k, 274, ['putera', 'kppim'].includes(k) ? 274 : 160)}<div style="display:flex;gap:12px;margin-top:8px;color:#161A2E">${ic('heart', '#D13A2E', 20)}${ic('chat', 'currentColor', 20)}${ic('send', 'currentColor', 20)}</div></div>`).join('')}</div></div>`, { x: 860, y: 90, rot: 'rotateY(-14deg)', z: 3, t: .1 }) +
        badge('heart', 'Posters, videos, interviews', 'For companies and people', 1180, 700, 2, RED) },

      { cap: "I shoot videos and run interviews that tell people's stories.", html: () =>
        laptop(win('Edit · Interview', `<div class="main" style="background:#1B1F33;gap:12px">
          <div style="flex:1;border-radius:8px;position:relative;overflow:hidden;background:linear-gradient(135deg,#3a2a5a,#c8352a)">
            <svg viewBox="0 0 400 220" style="position:absolute;left:50%;bottom:0;width:420px;margin-left:-210px"><circle cx="200" cy="90" r="46" fill="#1b1f33" opacity=".85"/><path d="M90 230c10-70 60-96 110-96s100 26 110 96z" fill="#1b1f33" opacity=".85"/></svg>
            <div style="position:absolute;left:18px;top:14px;display:flex;align-items:center;gap:8px;color:#fff;font:600 13px 'Space Mono',monospace"><span class="blink" style="width:12px;height:12px;border-radius:50%;background:#ff4b4b"></span>REC</div>
            <div class="wipe-s" style="position:absolute;left:24px;bottom:24px;padding:10px 16px;background:#fff;border-left:6px solid #c8352a;color:#161A2E;${T(1.2)};--d:.8s"><div class="t3">Interview</div><div class="mu">Event highlight</div></div></div>
          <div style="height:120px;border-radius:8px;background:#141729;padding:12px;position:relative">${[['#7b5cff', [0, 30, 55]], ['#c8352a', [8, 40, 70]], ['#14935F', [0, 62]]].map(([c, xs], r) => `<div style="position:relative;height:28px;margin-bottom:6px">${xs.map((x, i) => `<div class="growx" style="position:absolute;left:${x}%;width:${r === 2 ? 30 : 22}%;height:100%;border-radius:5px;background:${c};${T(.5 + r * .2 + i * .1)};--d:.6s"></div>`).join('')}</div>`).join('')}<div class="playhead" style="--d:7s;${T(1)}"></div></div></div>`), { x: 60, y: 150, s: .9, rot: 'rotateY(12deg) rotateX(4deg)', dark: true, t: .1 }) +
        hd('Video &amp; interviews', 'Stories on screen', .6, { x: 1130, y: 330, w: 420 }) },

      { cap: 'All to grow the image of the companies and people I work with.', html: () =>
        hd('The goal', 'Grow the brand', .2, { big: true, y: 330 }) +
        phone(`<div style="padding:4px 18px"><div style="display:flex;gap:14px;align-items:center"><div class="av" style="width:64px;height:64px;background:linear-gradient(135deg,#ff9a62,#c8352a)"></div><div><div class="t2">Client page</div><div class="mu">Brand profile</div></div></div>
          <div class="crd" style="margin-top:16px;height:150px;display:flex;flex-direction:column"><div style="display:flex;justify-content:space-between"><span class="t3">Reach</span><span class="chip g">${ic('up', 'currentColor', 14)} Growing</span></div><div style="flex:1;padding-top:10px">${spark('M0 36 C20 34 30 30 45 24 S70 10 100 3', '#c8352a', .9, 4)}</div></div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:14px">${['culture', 'fif', 'putera', 'kppim', 'mds', 'award'].map((k, i) => `<div class="in-z" style="${T(1.4 + i * .1)}">${art(k, 88, 88, 'border-radius:6px')}</div>`).join('')}</div></div>`, { x: 680, y: 110, t: .1 }) +
        [['people', 'New followers'], ['send', 'More shares'], ['chat', 'More enquiries']].map(([i, l], k) => `<div class="badge in-r" style="${at(1100, 260 + k * 110)};${T(1.6 + k * .3)}"><span class="bi" style="background:#E3F7EE;color:#14935F">${ic(i)}</span>${l}${ic('up', '#14935F')}</div>`).join('') }
    ] },

    jp: { kind: 'art', label: 'Experience · UKM, Bangi', title: 'Japanese Translator & Typographer', cover: 1, scenes: [
      { cap: 'Lectures came in from a university in Japan.', html: () =>
        hd('From Japan', 'Lectures in Japanese', .2, { y: 320 }) +
        laptop(win('Lecture video', `<div class="main" style="background:#111;padding:0;position:relative">
          <div style="position:absolute;inset:0 0 54px;background:#F4F1EA;display:grid;place-items:center;color:#161A2E"><div style="text-align:center"><div class="jp in-up" style="font-size:52px;${T(.8)}">情報システムの基礎</div><div class="mono mu in-up" style="margin-top:12px;${T(1.1)}">第1回</div></div></div>
          <div class="wipe-s" style="position:absolute;left:50%;bottom:76px;transform:translateX(-50%);padding:8px 18px;background:rgba(0,0,0,.75);color:#fff;font:700 22px 'Zen Old Mincho',serif;white-space:nowrap;${T(1.6)};--d:1s">データの構造と流れ</div>
          <div style="position:absolute;left:0;right:0;bottom:0;height:54px;background:#1b1b1f;display:flex;align-items:center;gap:14px;padding:0 18px;color:#fff">${ic('play', '#fff', 18)}<div style="flex:1;height:5px;border-radius:3px;background:#444"><div class="growx" style="height:100%;width:100%;border-radius:3px;background:#ff4b4b;--d:7s;${T(.6)}"></div></div><span class="mono" style="font-size:12px">45:00</span></div></div>`), { x: 530, y: 150, s: .9, rot: 'rotateY(-12deg) rotateX(4deg)', t: .1 }) },

      { cap: 'I translated them into Malay and English.', dur: 7.5, html: () =>
        laptop(win('Translation', `<div class="main" style="flex-direction:row;gap:12px">${[['日本語', ['情報システムの基礎', 'データの構造と流れ'], true], ['Bahasa Melayu', ['Asas sistem maklumat', 'Struktur dan aliran data']], ['English', ['Fundamentals of information systems', 'Structure and flow of data']]].map(([h, ls, src], c) => `<div class="crd" style="flex:1;display:flex;flex-direction:column;gap:12px"><div class="t3" style="color:${src ? '#c8352a' : '#3550E8'}">${h}</div>${ls.map((l, r) => `<div style="padding:12px;border-radius:10px;background:${src ? '#FBF1EF' : '#F4F5FA'};font-size:${src ? 18 : 15}px;${src ? "font-family:'Zen Old Mincho';font-weight:700" : ''};min-height:64px"><div class="${src ? '' : 'wipe'}" style="--n:${l.length};--d:${(l.length * .05).toFixed(2)}s;${T(1 + (c - 1) * 1.6 + r * .9)}">${l}</div></div>`).join('')}<div style="margin-top:auto">${lines(3, .6 + c * .3, [90, 70, 80], 8)}</div></div>`).join('')}${cur(820, 420, 520, 120, .4, 1)}</div>`), { x: 250, y: 130, s: .96, rot: 'rotateX(6deg)', t: .1 }) +
        badge('globe', '日本語 → BM · EN', 'Lecture translation', 110, 700, 1.4, RED) },

      { cap: 'So lecturers at UKM could teach with them.', html: () =>
        laptop(win('Slides · Week 1', `<div class="main" style="background:#DDE0EA;align-items:center;justify-content:center"><div class="crd in-z" style="width:640px;padding:40px;${T(.8)}"><div class="mono mu">Week 1</div><div style="font:800 30px/1.2 Unbounded,sans-serif;margin:8px 0 6px">Fundamentals of information systems</div><div class="mu" style="font-size:16px;margin-bottom:20px">Asas sistem maklumat</div>${lines(3, 1.3, [96, 82, 70])}</div></div>`), { x: 60, y: 150, s: .9, rot: 'rotateY(12deg) rotateX(4deg)', t: .1 }) +
        hd('UKM, Bangi', 'Ready for class', .6, { x: 1130, y: 300, w: 420 }) + badge('check', 'Ready to teach', 'In Malay and English', 1130, 560, 2, OK) }
    ] },

    msc: { kind: 'edu', label: 'Education · UiTM', title: "Master's Degree in Computer Science", cover: 1, scenes: [
      { cap: "Now: a Master's in Computer Science at UiTM, alongside my work at Kiple.", html: () =>
        laptop(win('Calendar', `<div class="main" style="gap:10px"><div class="row" style="align-items:center"><div class="t1">This week</div><span class="chip">Work</span><span class="chip g">Study</span></div>
          <div style="flex:1;display:grid;grid-template-columns:repeat(7,1fr);gap:8px">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => `<div style="display:flex;flex-direction:column;gap:8px"><div class="mu" style="text-align:center">${d}</div>${i < 5 ? `<div class="in-up" style="flex:2;border-radius:10px;background:#3550E8;color:#fff;font-size:12px;font-weight:600;padding:8px;${T(.6 + i * .1)}">Kiple</div>` : ''}<div class="in-up" style="flex:1;border-radius:10px;background:#14935F;color:#fff;font-size:12px;font-weight:600;padding:8px;${T(1.2 + i * .1)}">${i > 4 ? 'Thesis' : 'Study'}</div></div>`).join('')}</div></div>`), { x: 60, y: 160, s: .84, rot: 'rotateY(12deg) rotateX(4deg)', t: .1 }) +
        phone(`<div style="padding:4px 18px"><div class="mu">UiTM</div><div class="t1" style="margin-bottom:16px">My thesis</div><div class="crd" style="padding:18px"><div class="t3">Chapter 1</div><div class="mu" style="margin-bottom:12px">In progress</div><div style="height:10px;border-radius:5px;background:#EEF0F6"><div class="growx" style="height:100%;width:45%;border-radius:5px;background:#14935F;${T(1.4)}"></div></div></div>
          <div class="crd" style="margin-top:12px;padding:18px"><div class="t3" style="margin-bottom:10px">Topic</div><div style="font-size:15px;line-height:1.4">Large language models for heart data</div></div></div>`, { x: 1120, y: 130, rot: 'rotateY(-16deg)', t: .5, z: 3 }) },

      { cap: 'My thesis looks at how large language models can help analyse heart data.', html: () =>
        hd('MSc thesis', 'LLMs × heart data', .2, { y: 320 }) +
        laptop(win('Experiment notebook', `<div class="side" style="background:#141729;border-color:#252A44"><div class="t3" style="color:#fff;padding:4px 12px 10px">Experiments</div>${['ECG', 'Cardiac CT', 'Holter'].map((s, i) => `<div style="color:#cfd5ff;background:${i ? 'transparent' : '#2a3052'}">${s}</div>`).join('')}</div>
          <div class="main" style="gap:16px">
            <div class="crd in-up" style="align-self:flex-end;width:70%;background:#3550E8;border:0;color:#fff;${T(.6)}"><div style="font-size:14px;margin-bottom:10px">Analyse this ECG</div><div style="height:90px;border-radius:8px;background:#0F1222;padding:10px">${spark(ecg, '#5be0a8', 1, 2.5, 1.8)}</div></div>
            <div class="crd in-up" style="width:76%;${T(2.6)}"><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><span class="chip g">LLM</span><span class="typing" style="color:#5be0a8"><span></span><span></span><span></span></span></div>${lines(3, 3.4, [96, 88, 64])}<div style="display:flex;gap:8px;margin-top:10px">${['Rhythm', 'Heart rate', 'Findings'].map((c, i) => `<span class="chip in-z" style="${T(4 + i * .15)}">${c}</span>`).join('')}</div></div></div>`), { x: 530, y: 150, s: .9, rot: 'rotateY(-12deg) rotateX(4deg)', dark: true, t: .1 }) },

      { cap: "And I still compete: Touch 'n Go FinHack and the AI Google Builders Cup, both in 2026.", html: () =>
        hd('2026', 'Still competing', .2, { big: true, y: 330 }) +
        ["Touch 'n Go FinHack", 'AI Google Builders Cup'].map((n, i) => shell({ x: 700 + i * 380, y: 170 + i * 70, rot: `rotateZ(${i ? 5 : -6}deg)`, t: .4 + i * .5 }, `<div style="width:340px;border-radius:22px;overflow:hidden;background:#fff;color:#161A2E;box-shadow:0 40px 70px -10px rgba(4,6,30,.55)">
          <div style="padding:26px;background:linear-gradient(135deg,${i ? '#2fb8a0,#263056' : '#3550E8,#7b5cff'});color:#fff"><div class="mono" style="font-size:12px;opacity:.85">HACKATHON · 2026</div><div style="font:800 24px/1.2 Unbounded,sans-serif;margin-top:10px">${n}</div></div>
          <div style="padding:20px 26px;border-top:2px dashed #DADDE8"><div class="mu">Participant</div><div class="t2">Yusuf Al-Qardhawi</div><div style="height:46px;margin-top:16px;background:repeating-linear-gradient(90deg,#161A2E 0 3px,#fff 3px 6px,#161A2E 6px 8px,#fff 8px 12px)"></div></div></div>`)).join('') }
    ] },

    bsc: { kind: 'edu', label: 'Education · UiTM', title: "Bachelor's Degree in Computer Science", cover: 1, scenes: [
      { cap: 'Four years of Computer Science at UiTM, from 2021 to 2025.', html: () =>
        hd('UiTM', 'Four years of CS', .2, { big: true, y: 320 }) +
        phone(`<div style="padding:4px 18px"><div class="mu">Student portal</div><div class="t1" style="margin-bottom:18px">My degree</div>
          <div class="crd" style="padding:18px"><div class="t3">Bachelor of Computer Science</div><div class="mu" style="margin-bottom:16px">2021 – 2025</div>
          <div style="display:flex;justify-content:space-between;position:relative;margin-bottom:8px"><div style="position:absolute;left:8px;right:8px;top:7px;height:4px;background:#EEF0F6"><div class="growx" style="height:100%;background:#14935F;--d:3s;${T(.8)}"></div></div>${Array.from({ length: 8 }, (_, i) => `<div class="in-z" style="position:relative;width:18px;height:18px;border-radius:50%;background:#14935F;border:3px solid #fff;box-shadow:0 0 0 2px #14935F;${T(.8 + i * .36)}"></div>`).join('')}</div><div class="mu" style="display:flex;justify-content:space-between"><span>Sem 1</span><span>Sem 8</span></div></div>
          <div class="crd in-up" style="margin-top:14px;padding:20px;text-align:center;${T(3.9)}"><div class="ic" style="margin:0 auto 10px;background:#E3F7EE;color:#14935F;border-radius:50%">${ic('cap')}</div><div class="t2">Completed</div><div class="mu">2025</div></div></div>`, { x: 760, y: 110, rot: 'rotateY(-12deg)', t: .1 }) +
        badge('people', 'Studying, working, competing', 'All at once', 1110, 640, 2.4, OK) },

      { cap: 'I spoke up for students as a course, faculty and college rep, and designed for the University Media Club.', html: () =>
        phone(`<div style="padding:4px 16px"><div class="t1" style="margin-bottom:12px">Student reps</div>${bubble('Updated the student feedback form', 0, .8) + bubble("Thanks, I'll bring it to the faculty meeting", 1, 1.4, '#14935F') + bubble('Event poster is ready', 0, 2) + bubble('Looks great!', 1, 2.6, '#14935F')}</div>`, { x: 380, y: 110, rot: 'rotateY(14deg)', t: .1 }) +
        phone(`<div style="padding:0 16px;display:flex;align-items:center;gap:10px"><div class="av" style="width:34px;height:34px;background:linear-gradient(135deg,#2fb8a0,#263056)"></div><div><div class="t3">University Media Club</div><div class="mu" style="font-size:12px">Event post</div></div></div>
          <div class="in-z" style="margin:12px 16px;${T(1.2)}">${art('mds', 274, 300)}</div><div style="padding:0 16px;display:flex;gap:14px;color:#161A2E">${ic('heart', '#D13A2E')}${ic('chat')}${ic('send')}</div><div style="padding:10px 16px">${lines(2, 1.8, [90, 60], 8)}</div>`, { x: 850, y: 110, rot: 'rotateY(-14deg)', t: .5 }) +
        badge('chat', 'Student rep', 'Course, faculty, college', 90, 690, 1.6, OK) + badge('brush', 'Media club', 'Posters and videos', 1220, 690, 2, RED) },

      { cap: 'I was picked to guide new students through four orientation weeks.', html: () =>
        hd('Orientation week', 'Four intakes, guided', .2, { y: 320 }) +
        phone(`<div style="padding:4px 16px"><div class="mu">Facilitator</div><div class="t1" style="margin-bottom:14px">Orientation weeks</div>${['October 2022', 'March 2023', 'October 2023', 'March 2024'].map((m, i) => `<div class="crd in-r" style="display:flex;align-items:center;gap:12px;margin-bottom:10px;${T(.7 + i * .45)}"><div class="ic" style="background:#E3F7EE;color:#14935F">${ic('people')}</div><div style="flex:1"><div class="t3">${m}</div><div class="mu">New student intake</div></div>${ic('check', '#14935F')}</div>`).join('')}</div>`, { x: 760, y: 110, rot: 'rotateY(-12deg)', t: .1 }) +
        badge('chat', 'Every question answered', 'Guide for new students', 1110, 660, 2.8, OK) },

      { cap: 'And I competed across the country: PPKOMP, VHack, HatchQuest, Ideathon and Tech Entrepreneur.', html: () =>
        laptop(win('Pitch deck', `<div class="main" style="background:#DDE0EA;align-items:center;justify-content:center"><div class="in-z" style="width:660px;height:370px;border-radius:10px;padding:40px;color:#fff;background:linear-gradient(135deg,#263056,#2fb8a0);${T(.7)}"><div class="mono" style="opacity:.8">2023 – 2024</div><div style="font:800 46px/1.1 Unbounded,sans-serif;margin:12px 0 18px">Finalist</div><div style="opacity:.9;font-size:18px">Competitions during my degree</div>
          <div style="display:flex;gap:10px;margin-top:28px">${[0, 1, 2].map(() => `<div style="width:54px;height:54px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center">${ic('people', '#fff')}</div>`).join('')}</div></div></div>`), { x: 250, y: 80, s: .84, rot: 'rotateX(6deg)', t: .1 }) +
        ['PPKOMP IIUM', 'VHack USM', 'HatchQuest UTM', 'Ideathon UiTM', 'Tech Entrepreneur UiTM'].map((n, i) => `<div class="badge in-up" style="${at([70, 370, 650, 950, 1240][i], 720)};${T(1.4 + i * .2)};font-size:16px;padding:12px 16px"><span class="bi" style="width:34px;height:34px;background:#E3F7EE;color:#14935F">${ic('trophy', 'currentColor', 18)}</span>${n}</div>`).join('') }
    ] },

    mat: { kind: 'edu', label: 'Education · Melaka', title: 'Matriculation College', cover: 1, scenes: [
      { cap: 'At Matriculation College in Melaka, I was vice president of the volunteering club. During COVID-19 we handed out masks and basic needs around the college.', html: () =>
        hd('Matriculation · Melaka', 'Helping out in COVID-19', .2, { y: 300 }) +
        phone(`<div style="padding:4px 16px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:14px"><div class="ic" style="width:40px;height:40px;background:#E3F7EE;color:#14935F;border-radius:50%">${ic('heart', 'currentColor', 20)}</div><div><div class="t3">Volunteering club</div><div class="mu" style="font-size:12px">Committee</div></div></div>
          ${bubble('Masks are packed ✔', 0, .8) + bubble('Basic needs packs are ready too', 0, 1.4) + bubble("Great, let's hand them out together", 1, 2, '#14935F') + bubble('Meet at the hall', 0, 2.6)}</div>`, { x: 700, y: 110, rot: 'rotateY(-12deg)', t: .1 }) +
        badge('star', 'Vice president', 'Volunteering club', 1090, 300, 2, OK) + badge('mask', 'Masks and basic needs', 'Around the college', 1110, 420, 2.4, OK) },

      { cap: 'And I competed in Java Matriculation 2020.', dur: 7, html: () =>
        hd('Competition', 'Java, 2020', .2, { big: true, y: 330 }) +
        laptop(win('Main.java', `<div class="main mono" style="background:#0F1222;color:#E8EBF7;font-size:17px;line-height:1.9;padding:26px 30px">
          ${['<span style="color:#7d8cff">public class</span> Main {', '  <span style="color:#7d8cff">public static void</span> main(String[] args) {', '    System.out.println(<span style="color:#ffcf6b">"Java Matriculation 2020"</span>);', '  }', '}'].map((l, i) => `<div class="wipe" style="white-space:pre;--n:40;--d:.9s;${T(.6 + i * .8)}">${l}</div>`).join('')}
          <div class="in-up" style="margin-top:auto;border-top:1px solid #252A44;padding-top:14px;${T(4.8)}"><span style="color:#8B92B5">$ java Main</span><br><span style="color:#5be0a8">Java Matriculation 2020</span></div></div>`), { x: 530, y: 150, s: .9, rot: 'rotateY(-12deg) rotateX(4deg)', dark: true, t: .1 }) }
    ] },

    jhs: { kind: 'edu', label: 'Education · Ishikawa, Japan', title: 'Tatsunokuchi Junior High', cover: 1, scenes: [
      { cap: 'Junior high school in Ishikawa, Japan, from 2013 to 2016.', html: () =>
        `<div class="hd in-l" style="${at(110, 290)};${T(.2)}"><p class="hk">Junior high · 2013 – 2016</p><h3 class="jp" style="font-size:110px">石川県</h3><p class="sub">Ishikawa, Japan</p></div>` +
        phone(`<div style="position:absolute;inset:0;background:#DCEBF5"><svg viewBox="0 0 306 652" style="position:absolute;inset:0;width:100%;height:100%"><path d="M0 0H150C170 80 120 140 160 220S260 300 230 400 280 560 306 652H0z" fill="#EAF3E6"/><g fill="none" stroke="#fff" stroke-width="6"><path d="M0 300C80 290 120 330 200 320M60 0L90 652M0 500H306"/></g></svg>
          <div class="in-dn" style="position:absolute;left:121px;top:250px;${T(1)}">${ic('pin', '#D13A2E', 64)}</div>
          <div class="crd in-up" style="position:absolute;left:16px;right:16px;bottom:30px;padding:18px;${T(1.4)}"><div class="t2">Ishikawa Prefecture</div><div class="mu">Japan · <span class="jp">石川県</span></div></div></div>`, { x: 860, y: 110, rot: 'rotateY(-14deg)', t: .1 }) },

      { cap: 'I played singles badminton for Nomi City.', html: () =>
        hd('Badminton', 'Singles for Nomi City', .2, { y: 300, w: 400 }) +
        `<div class="fade" style="position:absolute;${at(560, 160)};width:760px;height:600px;${T(.3)}"><div style="position:absolute;left:0;right:0;bottom:0;height:420px;perspective:900px"><div style="position:absolute;inset:0;transform:rotateX(58deg);transform-origin:50% 100%;border:4px solid rgba(255,255,255,.85);background:rgba(47,184,160,.3)"><div style="position:absolute;left:50%;top:0;bottom:0;border-left:4px solid rgba(255,255,255,.85)"></div><div style="position:absolute;left:0;right:0;top:20%;border-top:3px solid rgba(255,255,255,.6)"></div><div style="position:absolute;left:0;right:0;top:80%;border-top:3px solid rgba(255,255,255,.6)"></div></div></div>
          <div style="position:absolute;left:378px;top:200px;bottom:60px;border-left:5px solid #fff"></div><div style="position:absolute;left:250px;right:250px;top:330px;height:80px;border-top:5px solid #fff;background:repeating-linear-gradient(90deg,rgba(255,255,255,.4) 0 2px,transparent 2px 14px),repeating-linear-gradient(0deg,rgba(255,255,255,.4) 0 2px,transparent 2px 14px)"></div>
          <div class="fly" style="position:absolute;left:0;top:0;offset-path:path('M90 470C240 -30 520 -30 670 470');offset-rotate:auto;--d:2.6s;${T(1)}"><svg width="60" height="60" viewBox="0 0 24 24" style="display:block;transform:rotate(90deg);filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))"><path d="M12 22a3 3 0 1 0 .01 0M9 19L5 3h14l-4 16z" fill="#fff" stroke="#161A2E" stroke-width="1.2"/></svg></div></div>` +
        badge('flag', 'Nomi City', 'Singles', 1310, 150, 1.4, OK) },

      { cap: 'I finished in the top two at district and southern prefecture level, in 2014 and 2015.', html: () =>
        hd('Results', 'Top two, twice', .2, { big: true, y: 320 }) +
        phone(`<div style="padding:30px 20px;text-align:center"><div class="in-z" style="${T(.8)};width:170px;height:170px;margin:0 auto;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f2f4f8,#aeb6c4 60%,#7d8596);display:grid;place-items:center;box-shadow:0 18px 30px rgba(20,25,60,.25),inset 0 0 0 10px rgba(255,255,255,.35)"><span style="font:800 64px Unbounded,sans-serif;color:#4a5160">2</span></div>
          <div class="t1 in-up" style="margin-top:26px;${T(1.3)}">Second place</div><div class="mu in-up" style="${T(1.4)}">Singles · Nomi City</div>
          ${['District level', 'Southern prefecture level'].map((l, i) => `<div class="crd in-up" style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;${T(1.8 + i * .3)}"><span class="t3">${l}</span><span class="chip g">2014 · 2015</span></div>`).join('')}</div>`, { x: 840, y: 110, rot: 'rotateY(-12deg)', t: .1 }) }
    ] },

    glw: { kind: 'edu', label: 'Education · Glasgow, Scotland', title: "St Mungo's Primary", cover: 2, scenes: [
      { cap: 'It all started in Glasgow, Scotland.', html: () =>
        hd('Where it started', 'Glasgow, Scotland', .2, { y: 320 }) +
        phone(`<div style="position:absolute;inset:0;background:linear-gradient(#5d6b8a,#2a3352);color:#fff">
          <div class="rain" style="position:absolute;inset:0">${Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 37) % 290 + 8}px;top:${(i * 53) % 200 + 60}px;animation-delay:${(i % 6) * .15}s"></i>`).join('')}</div>
          <div style="position:relative;padding:70px 24px 0"><div style="font-size:22px;font-weight:600">Glasgow</div><div style="font:300 96px/1 'Space Grotesk',sans-serif">11°</div><div style="opacity:.8">Light rain</div></div>
          <svg viewBox="0 0 306 200" style="position:absolute;left:0;right:0;bottom:0;width:100%"><path d="M0 200V120h30V90h24v30h20V60l14-14 14 14v60h26V80h30v40h18V40h14V24h14v16h14v80h26V96h30v34h28v70z" fill="#161A2E"/></svg></div>`, { x: 840, y: 110, rot: 'rotateY(-12deg)', t: .1 }) },

      { cap: "Primary school at St Mungo's, from 2005 to 2010.", html: () =>
        [[480, 170, -8], [820, 220, 6]].map(([x, y, r], i) => shell({ x, y, rot: `rotateZ(${r}deg)`, t: .3 + i * .5 }, `<div style="width:340px;padding:18px 18px 64px;background:#fbfaf6;border-radius:4px;box-shadow:0 40px 70px -10px rgba(4,6,30,.55);color:#161A2E;position:relative">
          <div style="height:300px;background:${i ? 'linear-gradient(#cfe3f5,#9fc0de)' : 'linear-gradient(#f5e6cf,#e3c79f)'};display:grid;place-items:center">${i ? `<div style="display:flex;gap:10px">${['A', 'B', 'C'].map((l, k) => `<div style="width:64px;height:64px;border-radius:8px;background:${['#D13A2E', '#3550E8', '#14935F'][k]};color:#fff;display:grid;place-items:center;font:800 32px Unbounded,sans-serif">${l}</div>`).join('')}</div>` : ic('home', '#7a5a2e', 150)}</div>
          <div style="position:absolute;left:0;right:0;bottom:18px;text-align:center;font:italic 600 20px 'Space Grotesk',sans-serif">${i ? '2005 – 2010' : "St Mungo's Primary"}</div></div>`)).join('') +
        hd('Primary school', 'Where it all began', 1, { x: 1230, y: 360, w: 330 }) },

      { cap: 'Then the journey: Glasgow, Ishikawa, Melaka, Shah Alam, and now Kiple.', html: () =>
        hd('The journey', '3 countries, 5 stops', .2, { y: 250, w: 420 }) +
        [['Glasgow', 'Ishikawa', '2013'], ['Ishikawa', 'Melaka', '2019'], ['Melaka', 'Shah Alam', '2021'], ['Shah Alam', 'Kiple', '2025']].map(([a, b, y], i) => `<div class="badge in-r" style="${at(640 + i * 70, 100 + i * 140)};${T(.6 + i * .5)};padding:0;overflow:hidden;align-items:stretch;gap:0"><div style="padding:18px 22px;min-width:440px"><div class="mono" style="font-size:12px;color:#6b7090">BOARDING PASS · ${y}</div><div style="display:flex;align-items:center;gap:16px;margin-top:6px;font:800 24px Unbounded,sans-serif">${a} ${ic('plane', '#2fb8a0', 26)} ${b}</div></div><div style="width:90px;border-left:2px dashed #DADDE8;background:repeating-linear-gradient(0deg,#161A2E 0 3px,#fff 3px 6px,#161A2E 6px 8px,#fff 8px 12px);opacity:.85"></div></div>`).join('') +
        `<svg viewBox="0 0 1600 120" style="position:absolute;left:0;top:720px;width:1600px;height:120px;overflow:visible"><path class="draw" pathLength="1" d="M120 60H1480" stroke="#2fb8a0" stroke-width="8" stroke-linecap="round" style="${T(.4)};--d:2.5s"/>${['Glasgow', 'Ishikawa', 'Melaka', 'Shah Alam', 'Kiple'].map((n, i) => `<circle class="in-z" cx="${120 + i * 340}" cy="60" r="16" fill="#171b33" stroke="#fff" stroke-width="5" style="${T(.6 + i * .5)};transform-box:fill-box;transform-origin:center"/><text class="fade" x="${120 + i * 340}" y="${i % 2 ? 112 : 26}" text-anchor="middle" fill="#fff" font-family="Space Mono" font-size="18" style="${T(.8 + i * .5)}">${n}</text>`).join('')}</svg>` }
    ] }
  };

  // ---------- rendering ----------
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const words = s => s.split(/\s+/).length;
  const durOf = sc => sc.dur || Math.max(5, Math.min(8, 2.2 + words(sc.cap) * 0.3));
  const fmt = s => `0:${String(Math.round(s)).padStart(2, '0')}`;
  const stageHTML = sc => `<div class="vsw"><div class="vs${sc.night ? ' night' : ''}"><div class="vsbg"></div>${sc.html()}</div></div>`;

  // scale the 1600 x 900 stage to cover its box
  const fit = box => {
    const vs = box.querySelector('.vs'); if (!vs) return;
    const w = box.clientWidth, h = box.clientHeight, k = Math.max(w / 1600, h / 900);
    vs.style.transform = `translate(${(w - 1600 * k) / 2}px,${(h - 900 * k) / 2}px) scale(${k})`;
  };
  const ro = new ResizeObserver(es => es.forEach(e => fit(e.target)));

  // count-up numbers, timed to each element's delay
  const runCounts = (root, gen) => root.querySelectorAll('[data-to]').forEach(el => {
    if (still) return;
    const to = +el.dataset.to, t0 = +el.dataset.t * 1000, pre = el.dataset.pre, suf = el.dataset.suf;
    el.textContent = pre + '0' + suf;
    const start = performance.now() + t0;
    const step = now => {
      if (root.__gen !== gen) return;
      const p = Math.min(1, Math.max(0, (now - start) / 1400)), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(to * e).toLocaleString('en-US') + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  const mount = (box, sc) => {
    box.innerHTML = stageHTML(sc);
    fit(box);
    box.__gen = (box.__gen || 0) + 1;
    return box.__gen;
  };

  // card covers start playing when scrolled into view
  const watch = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !e.target.classList.contains('live')) {
      e.target.classList.add('live');
      const box = e.target.querySelector('.cv__stage');
      runCounts(box, box.__gen);
    }
  }), { threshold: 0.3 });

  document.querySelectorAll('.card[data-story]').forEach(card => {
    const id = card.dataset.story, story = STORIES[id];
    if (!story) return;
    const total = story.scenes.reduce((a, s) => a + durOf(s), 0);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cv k-${story.kind}`;
    btn.setAttribute('aria-label', `Play the story: ${story.title}, ${story.scenes.length} scenes`);
    btn.innerHTML = `<div class="cv__stage" style="position:absolute;inset:0" aria-hidden="true"></div><span class="cv__play lab"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>Play the story <span>${fmt(total)}</span></span>`;
    card.prepend(btn);
    const box = btn.querySelector('.cv__stage');
    mount(box, story.scenes[story.cover]);
    ro.observe(box);
    watch.observe(btn);
    btn.addEventListener('click', () => openPlayer(id, btn));
  });

  // ---------- the player ----------
  const pl = document.getElementById('player');
  if (!pl) return;
  const $ = s => pl.querySelector(s);
  const stage = $('.player__stage'), cap = $('.player__cap'), bars = $('.player__bars'), count = $('.player__count');
  const playBtn = $('[data-act="play"]');
  ro.observe(stage);
  let story = null, idx = 0, elapsed = 0, last = 0, playing = false, raf = 0, opener = null;

  function openPlayer(id, from) {
    story = STORIES[id]; opener = from;
    $('.player__kicker').textContent = story.label;
    $('#plTitle').textContent = story.title;
    stage.className = `player__stage k-${story.kind}`;
    bars.innerHTML = story.scenes.map(() => '<i><b></b></i>').join('');
    pl.hidden = false;
    document.documentElement.classList.add('noscroll');
    requestAnimationFrame(() => pl.classList.add('open'));
    show(0);
    $('[data-act="close"]').focus();
  }
  function closePlayer() {
    stop();
    pl.classList.remove('open');
    document.documentElement.classList.remove('noscroll');
    setTimeout(() => { pl.hidden = true; stage.innerHTML = ''; }, 250);
    if (opener) opener.focus();
  }
  function show(i) {
    idx = Math.max(0, Math.min(story.scenes.length - 1, i));
    const sc = story.scenes[idx];
    runCounts(stage, mount(stage, sc));
    cap.textContent = sc.cap;
    count.textContent = `${idx + 1} / ${story.scenes.length}`;
    [...bars.children].forEach((el, k) => { el.firstChild.style.width = k < idx ? '100%' : '0%'; });
    elapsed = 0;
    setPlaying(!still);
  }
  function setPlaying(on) {
    playing = on;
    stage.classList.toggle('paused', !on);
    playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
    playBtn.innerHTML = on ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h3v12H4zM9 2h3v12H9z" fill="currentColor"/></svg>'
                           : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z" fill="currentColor"/></svg>';
    cancelAnimationFrame(raf);
    if (on) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }
  function tick(now) {
    elapsed += (now - last) / 1000; last = now;
    const d = durOf(story.scenes[idx]);
    bars.children[idx].firstChild.style.width = Math.min(100, elapsed / d * 100) + '%';
    if (elapsed >= d) {
      if (idx < story.scenes.length - 1) { show(idx + 1); return; }
      setPlaying(false); return;
    }
    raf = requestAnimationFrame(tick);
  }
  function stop() { playing = false; cancelAnimationFrame(raf); }

  pl.addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'close' || e.target === pl) closePlayer();
    else if (act === 'play') {
      if (!playing && idx === story.scenes.length - 1 && elapsed >= durOf(story.scenes[idx])) show(0);
      else setPlaying(!playing);
    }
    else if (act === 'next') show(idx + 1);
    else if (act === 'prev') show(elapsed > 1.2 ? idx : idx - 1);
    else if (act === 'replay') show(0);
  });
  document.addEventListener('keydown', e => {
    if (pl.hidden) return;
    if (e.key === 'Escape') closePlayer();
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); setPlaying(!playing); }
    else if (e.key === 'Tab') {
      const f = [...pl.querySelectorAll('button')];
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
})();
