/* Animated story scenes for each experience and education card.
   Every scene is an SVG drawn on an 800 x 450 sheet. Cards show the cover scene;
   "Play the story" opens the player and runs all scenes with captions. */
(function () {
  'use strict';

  // ---------- drawing helpers ----------
  const st = t => `style="--t:${t}s"`;
  const P = (d, t, c = '') => `<path class="d ${c}" pathLength="1" d="${d}" ${st(t)}/>`;
  const R = (x, y, w, h, t, c = '', rx = 10) => `<rect class="d ${c}" pathLength="1" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${st(t)}/>`;
  const C = (cx, cy, r, t, c = '') => `<circle class="d ${c}" pathLength="1" cx="${cx}" cy="${cy}" r="${r}" ${st(t)}/>`;
  const X = (x, y, s, t, o = {}) => `<text class="p ${o.c || ''}" x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.size || 16}" ${st(t)}>${s}</text>`;
  const B = (x, y, w, h, label, t, o = {}) => R(x, y, w, h, t, o.c || '') + X(x + w / 2, y + h / 2 + (o.size || 15) * 0.36, label, t + 0.35, { size: o.size || 15, c: o.tc || '' });
  const DOT = (x, y, r, t, c = '') => `<circle class="p fill ${c}" cx="${x}" cy="${y}" r="${r}" ${st(t)}/>`;
  const BAR = (x, base, w, h, t, c = '') => `<rect class="g fill ${c}" x="${x}" y="${base - h}" width="${w}" height="${h}" rx="4" ${st(t)}/>`;
  const ARROW = (x1, y, x2, t, c = '') => P(`M${x1} ${y}H${x2}M${x2 - 12} ${y - 9}L${x2} ${y}l-12 9`, t, c);
  // a dot that travels along a path forever (starts after `begin` seconds)
  const F = (d, dur, begin = 0, o = {}) =>
    `<circle class="fl ${o.c || 'acc'}" r="${o.r || 5}" opacity="0"><set attributeName="opacity" to="1" begin="${begin}s"/><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${d}"${o.rotate ? ' rotate="auto"' : ''}${o.spline ? ' calcMode="spline" keyTimes="0;1" keySplines=".45 0 .55 1"' : ''}/></circle>`;

  // icons on a 48 x 48 grid, drawn as strokes
  const ICONS = {
    building: ['M6 42h36', 'M6 20h36L24 8z', 'M11 42V20M19 42V20M29 42V20M37 42V20'],
    briefcase: ['M6 16h36v24H6z', 'M17 16v-5h14v5', 'M6 26h36'],
    doc: ['M12 4h18l8 8v32H12z', 'M30 4v8h8', 'M17 22h16M17 29h16M17 36h10'],
    person: ['M24 6a7 7 0 1 0 .01 0z', 'M10 42c0-9 6-15 14-15s14 6 14 15'],
    people: ['M16 10a6 6 0 1 0 .01 0z', 'M4 38c0-7 5-12 12-12s12 5 12 12', 'M33 12a5 5 0 1 0 .01 0z', 'M30 26c8-1 14 4 14 12'],
    shop: ['M6 18l4-10h28l4 10z', 'M8 18v24h32V18', 'M20 42V30h8v12'],
    phone: ['M15 4h18v40H15z', 'M22 38h4'],
    server: ['M8 6h32v11H8z', 'M8 19h32v11H8z', 'M8 32h32v11H8z', 'M13 11h5M13 24h5M13 37h5'],
    db: ['M8 10c0-5 32-5 32 0v28c0 5-32 5-32 0z', 'M8 10c0 5 32 5 32 0', 'M8 20c0 5 32 5 32 0M8 29c0 5 32 5 32 0'],
    moon: ['M30 6a16 16 0 1 0 12 26A13 13 0 0 1 30 6z'],
    alert: ['M24 5L45 41H3z', 'M24 18v10M24 33v2'],
    check: ['M8 25l10 10 22-22'],
    mag: ['M20 6a14 14 0 1 0 .01 0z', 'M30 30l12 12'],
    cup: ['M8 18h26v12a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 30z', 'M34 21h3a5 5 0 0 1 0 10h-3', 'M16 4c-3 3 3 6 0 10M25 4c-3 3 3 6 0 10'],
    heart: ['M24 42S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 25-18 25z'],
    health: ['M18 6h12v12h12v12H30v12H18V30H6V18h12z'],
    tourism: ['M2 44l14-20 8 10 8-14 14 24z', 'M3 6l42 10', 'M27 11v5M22 16h10v8H22z'],
    camera: ['M6 14h26v22H6z', 'M32 21l10-6v20l-10-6z'],
    brush: ['M40 5L20 25', 'M17 27c-7 0-9 7-11 13 7-1 13-3 13-10z'],
    poster: ['M10 4h28v40H10z', 'M15 10h18M15 15h11', 'M15 21h18v13H15z', 'M15 39h7'],
    megaphone: ['M6 19v11h8l19 10V9L14 19z', 'M38 17c3 4 3 11 0 15', 'M14 30l3 11h5l-2-11'],
    cap: ['M2 18l22-10 22 10-22 10z', 'M12 23v10c0 5 24 5 24 0V23', 'M44 19v13'],
    laptop: ['M10 9h28v21H10z', 'M4 37h40l-4-7H8z'],
    trophy: ['M14 6h20v10a10 10 0 0 1-20 0z', 'M14 9H8a6 6 0 0 0 6 9M34 9h6a6 6 0 0 1-6 9', 'M24 26v8', 'M16 42h16l-2-8H18z'],
    mask: ['M8 18c6-4 26-4 32 0v10c-4 9-28 9-32 0z', 'M8 20H4v8l4 2M40 20h4v8l-4 2', 'M14 22h20M14 27h20'],
    box: ['M6 16l18-8 18 8v20l-18 8-18-8z', 'M6 16l18 8 18-8', 'M24 24v20'],
    school: ['M4 42h40', 'M8 42V22h32v20', 'M4 22l20-14 20 14', 'M20 42V32h8v10', 'M24 8V2h8v4h-8'],
    chat: ['M6 8h36v24H22l-10 8v-8H6z'],
    calendar: ['M6 10h36v32H6z', 'M6 18h36', 'M14 4v10M34 4v10'],
    star: ['M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z'],
    code: ['M16 14L6 24l10 10', 'M32 14l10 10-10 10', 'M27 10l-6 28'],
    board: ['M4 6h40v26H4z', 'M24 32v10M14 42h20', 'M10 14h16M10 21h22'],
    flag: ['M12 44V5', 'M12 6h24l-6 8 6 8H12'],
    sun: ['M24 14a10 10 0 1 0 .01 0z', 'M24 2v6M24 40v6M2 24h6M40 24h6M8 8l4 4M36 36l4 4M40 8l-4 4M12 36l-4 4']
  };
  const I = (name, cx, cy, size, t, c = '') => {
    const s = size / 48, sw = (3 / s).toFixed(2);
    return `<g transform="translate(${cx - size / 2} ${cy - size / 2}) scale(${s})">` +
      ICONS[name].map((d, i) => `<path class="d ${c}" pathLength="1" d="${d}" style="--t:${t + i * 0.12}s;stroke-width:${sw}"/>`).join('') + '</g>';
  };

  // ---------- the stories ----------
  const STORIES = {
    ea: { kind: 'tech', label: 'Experience · Kiple, Green Packet', title: 'Senior Associate, Enterprise Architect', cover: 2, scenes: [
      { cap: 'It starts with a client: a government tender or a private project, often worth over RM10 million.', svg: () =>
        I('building', 140, 150, 90, 0) + X(140, 222, 'GOVERNMENT', .5, { size: 13 }) +
        I('briefcase', 140, 300, 80, .3) + X(140, 365, 'PRIVATE', .8, { size: 13 }) +
        P('M200 150C280 150 300 200 345 210', .8) + P('M195 300C280 300 300 250 345 240', .9) +
        I('doc', 420, 225, 160, 1.1) +
        `<g transform="rotate(-10 625 225)">` + R(540, 188, 170, 74, 1.9, 'acc') + X(625, 236, 'RM10M+', 2.2, { size: 28, c: 'big acc' }) + `</g>` },
      { cap: 'I turn what they need into a plan our engineers can actually build.', svg: () =>
        I('doc', 120, 225, 130, 0) + ARROW(195, 225, 300, .5) +
        B(330, 85, 180, 60, 'APP', .7) + B(330, 195, 180, 60, 'API', .9) + B(330, 305, 180, 60, 'CORE', 1.1) +
        P('M420 145V195M420 255V305', 1.3) +
        B(570, 130, 190, 60, 'PAYMENTS', 1.5) + B(570, 260, 190, 60, 'DATA', 1.7) +
        P('M510 115H540V160H570M510 335H540V290H570', 1.9) +
        F('M420 145V305', 1.6, 2.2) + F('M510 115H540V160H570', 1.4, 2.4) + F('M510 335H540V290H570', 1.4, 2.6) },
      { cap: 'I help design how our products work: superapps, e-wallets, earned wage access, Visa cards, payment gateways, licence plate recognition and smart homes.', svg: () => {
        const names = ['SUPERAPP', 'E-WALLET', 'EWA', 'VISA CARD', 'PAYMENTS', 'LPR', 'SMART HOME', 'WHITE-LABEL'];
        let s = C(400, 225, 62, .1) + X(400, 222, 'KIPLE', .5, { size: 20, c: 'big' }) + X(400, 244, 'PLATFORM', .6, { size: 12 });
        names.forEach((n, i) => {
          const a = -Math.PI / 2 + i * Math.PI / 4, nx = 400 + 300 * Math.cos(a), ny = 225 + 150 * Math.sin(a);
          const sx = 400 + 66 * Math.cos(a), sy = 225 + 66 * Math.sin(a);
          const ex = nx - 64 * Math.cos(a) * 0.9, ey = ny - 22 * Math.sin(a);
          const line = `M${sx.toFixed(1)} ${sy.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`;
          s += P(line, .5 + i * .12) + B(nx - 66, ny - 21, 132, 42, n, .8 + i * .12, { size: 12 }) + F(line, 1.6, 2 + i * .2, { r: 4 });
        });
        return s;
      } },
      { cap: 'As product owner of Kiplework, I keep HR, payroll and the e-wallet working as one product.', svg: () =>
        I('person', 400, 70, 56, 0, 'acc') + X(470, 76, 'PRODUCT OWNER', .4, { a: 'start', size: 13, c: 'acc' }) + P('M400 102V160', .5, 'acc') +
        B(300, 165, 200, 110, '', .6) + X(400, 228, 'KIPLEWORK', .9, { size: 24, c: 'big' }) +
        B(40, 120, 180, 60, 'HR', 1.0) + B(40, 270, 180, 60, 'PAYROLL', 1.1) + B(580, 120, 180, 60, 'E-WALLET', 1.2) + B(580, 270, 180, 60, 'STAFF APP', 1.3) +
        P('M220 150H260V200H300M220 300H260V240H300M500 200H540V150H580M500 240H540V300H580', 1.5) +
        F('M220 150H260V200H300', 1.5, 2) + F('M500 240H540V300H580', 1.5, 2.3) + F('M220 300H260V240H300', 1.5, 2.6) + F('M500 200H540V150H580', 1.5, 2.9) },
      { cap: 'I also lead product innovation: taking what we already have into tourism, food and beverage, healthcare and HR.', svg: () =>
        C(400, 225, 30, 0, 'acc') + C(400, 225, 62, .2) + C(400, 225, 96, .4) +
        P('M330 170L230 120M470 170L570 120M330 280L230 330M470 280L570 330', .8) +
        I('tourism', 180, 110, 76, 1.0) + X(180, 175, 'TOURISM', 1.4, { size: 13 }) +
        I('cup', 620, 110, 76, 1.1) + X(620, 175, 'F&amp;B', 1.5, { size: 13 }) +
        I('health', 180, 320, 70, 1.2) + X(180, 385, 'HEALTHCARE', 1.6, { size: 13 }) +
        I('people', 620, 320, 76, 1.3) + X(620, 385, 'HR', 1.7, { size: 13 }) +
        F('M400 225L180 110', 2, 2) + F('M400 225L620 110', 2, 2.5) + F('M400 225L180 320', 2, 3) + F('M400 225L620 320', 2, 3.5) }
    ] },

    ops: { kind: 'tech', label: 'Experience · Kiple, Green Packet', title: 'Associate, Application Back-End Support', cover: 1, scenes: [
      { cap: 'Our platforms serve more than 12,000 merchants and 350,000 users.', svg: () =>
        I('shop', 100, 120, 64, 0) + I('shop', 100, 225, 64, .2) + I('shop', 100, 330, 64, .4) +
        I('phone', 700, 120, 60, .3) + I('phone', 700, 225, 60, .5) + I('phone', 700, 330, 60, .7) +
        I('server', 400, 225, 120, .6) +
        P('M135 120C250 120 260 210 335 215M135 225H335M135 330C250 330 260 240 335 235', 1) +
        P('M465 215C540 210 550 120 665 120M465 225H665M465 235C540 240 550 330 665 330', 1.2) +
        F('M135 120C250 120 260 210 335 215', 1.6, 1.8) + F('M135 330C250 330 260 240 335 235', 1.6, 2.1) + F('M465 225H665', 1.2, 2.3) + F('M465 215C540 210 550 120 665 120', 1.6, 2.6) +
        X(100, 400, '12,000+ MERCHANTS', 1.5, { size: 14, c: 'acc' }) + X(700, 400, '350,000 USERS', 1.7, { size: 14, c: 'acc' }) },
      { cap: 'More than RM50 million moves through them every month.', svg: () => {
        const pipes = ['M-20 110C200 60 600 160 820 110', 'M-20 340C200 390 600 290 820 340', 'M-20 225C150 200 250 260 400 225S650 200 820 225'];
        let s = pipes.map((p, i) => P(p, i * .2)).join('');
        pipes.forEach((p, i) => { for (let k = 0; k < 4; k++) s += F(p, 3.2, .8 + k * .8 + i * .27, { r: 6 }); });
        return s + `<rect class="p fill-bg" x="230" y="170" width="340" height="110" rx="16" ${st(.6)}/>` + R(230, 170, 340, 110, .6, 'acc', 16) +
          X(400, 232, 'RM50M+', .9, { size: 46, c: 'big' }) + X(400, 262, 'EVERY MONTH', 1.1, { size: 14, c: 'acc' });
      } },
      { cap: 'When something breaks, day or night or on a weekend, I get the call.', svg: () =>
        I('moon', 120, 110, 70, 0) + X(120, 172, 'AFTER HOURS', .4, { size: 13 }) +
        P('M60 300H330', .3) + P('M330 300H470', .5, 'bad') + P('M470 300H740', .7) +
        `<g class="pulse">` + I('alert', 400, 230, 90, .9, 'bad') + `</g>` +
        I('phone', 650, 140, 70, 1.2) + P('M690 105c10 8 10 22 0 30M702 95c16 12 16 38 0 50', 1.5, 'acc pulse') +
        F('M60 300H330', 1.4, 1) },
      { cap: 'I trace the API, query the database and get everything running again.', svg: () =>
        I('mag', 150, 150, 100, 0) + X(150, 230, 'API LOGS', .4, { size: 13 }) +
        I('db', 150, 320, 80, .5) +
        `<text class="f" x="270" y="130" font-size="18" ${st(.9)}>SELECT * FROM transactions</text>` +
        `<text class="f" x="270" y="162" font-size="18" ${st(1.4)}>WHERE status = 'failed';</text>` +
        `<text class="f acc" x="270" y="200" font-size="16" ${st(1.9)}>→ 1 row found, fixed</text>` +
        P('M60 300H740', 2.2) + I('check', 640, 140, 90, 2.4, 'acc') +
        F('M60 300H740', 1.4, 2.8) + F('M60 300H740', 1.4, 3.5) }
    ] },

    kh: { kind: 'tech', label: 'Experience · Khazanah Nasional Berhad', title: 'Intern, Digital & Technology Department', cover: 1, scenes: [
      { cap: "At Khazanah Nasional, Malaysia's national investment fund, I joined the Digital & Technology department.", svg: () =>
        I('building', 400, 190, 170, 0) + X(400, 320, 'DIGITAL &amp; TECHNOLOGY', 1.2, { size: 16, c: 'acc' }) + X(400, 350, 'AUG 2024 – JAN 2025', 1.4, { size: 13 }) },
      { cap: 'I helped with data analysis projects, turning raw numbers into clear charts.', svg: () => {
        let s = R(60, 110, 230, 230, 0, '', 6);
        for (let r = 1; r < 6; r++) s += P(`M60 ${110 + r * 38.3}H290`, .2 + r * .05);
        for (let c = 1; c < 4; c++) s += P(`M${60 + c * 57.5} 110V340`, .4 + c * .05);
        s += ARROW(310, 225, 400, .9) + P('M440 340H760M440 340V100', 1.1);
        [90, 140, 120, 190, 170, 220].forEach((h, i) => { s += BAR(460 + i * 50, 338, 32, h, 1.4 + i * .15, i === 5 ? 'acc' : ''); });
        return s;
      } },
      { cap: 'And with research on how organisations take up digital technology.', svg: () =>
        P('M80 370H740M80 370V70', 0) + P('M90 360C300 360 330 90 720 90', .4, 'acc') +
        F('M90 360C300 360 330 90 720 90', 3, 1.4, { r: 6 }) + F('M90 360C300 360 330 90 720 90', 3, 2.4, { r: 6 }) + F('M90 360C300 360 330 90 720 90', 3, 3.4, { r: 6 }) +
        X(600, 140, 'DIGITAL ADOPTION', 1.2, { size: 14 }) + I('mag', 220, 130, 80, 1) }
    ] },

    lec: { kind: 'tech', label: 'Experience · UiTM', title: 'Assistant Lecturer & Research Assistant', cover: 2, scenes: [
      { cap: "Lecturers teaching master's students needed good material behind every class.", svg: () =>
        I('board', 300, 190, 190, 0) + I('people', 580, 270, 120, .8) + X(580, 360, "MASTER'S STUDENTS", 1.3, { size: 13 }) },
      { cap: 'I put together their lecture notes and research material.', svg: () =>
        `<g transform="rotate(-12 200 220)">` + I('doc', 200, 220, 110, 0) + `</g>` + I('doc', 300, 200, 110, .3) + `<g transform="rotate(10 400 220)">` + I('doc', 400, 220, 110, .6) + `</g>` +
        ARROW(470, 225, 550, 1.1) + R(580, 120, 150, 210, 1.3, 'acc', 8) + P('M600 120V330', 1.6, 'acc') + X(665, 232, 'NOTES', 1.8, { size: 15 }) },
      { cap: 'And I ran data analysis that went into their publications.', svg: () => {
        let s = P('M70 360H420M70 360V90', 0);
        [[110, 320], [140, 300], [170, 310], [200, 270], [230, 260], [260, 230], [290, 220], [320, 190], [350, 170], [385, 140]].forEach(([x, y], i) => { s += DOT(x, y, 6, .3 + i * .08); });
        s += P('M90 335L400 130', 1.2, 'acc') + ARROW(450, 225, 530, 1.6) + I('doc', 630, 220, 150, 1.8) + X(630, 330, 'PUBLISHED', 2.4, { size: 14, c: 'acc' });
        return s;
      } }
    ] },

    art: { kind: 'art', label: 'Experience · Freelance', title: 'Freelance Multimedia Designer', cover: 1, scenes: [
      { cap: "Since 2018, I've been the artist on the side.", svg: () =>
        `<path class="d thick" pathLength="1" d="M330 330C250 280 250 150 330 105C410 60 520 80 550 160C580 240 530 320 440 340C400 348 370 344 350 336" ${st(.2)}/>` +
        I('brush', 600, 330, 90, 1.4) + X(400, 235, '2018', 1.6, { size: 40, c: 'big' }) + X(400, 265, 'AND COUNTING', 1.8, { size: 13 }) },
      { cap: 'I design posters that make events stand out.', svg: () =>
        `<g transform="rotate(-8 250 225)">` + R(170, 90, 160, 250, 0, '', 6) + P('M190 120h100M190 140h70', .3) + `</g>` +
        R(320, 60, 190, 300, .4, '', 8) +
        `<rect class="p fill" x="345" y="90" width="140" height="18" rx="3" ${st(.9)}/>` + `<rect class="p fill" x="345" y="116" width="90" height="12" rx="3" ${st(1.0)}/>` +
        R(345, 145, 140, 120, 1.1, 'acc', 4) + P('M350 255l40-50 30 30 20-20 40 40', 1.4, 'acc') + DOT(455, 180, 10, 1.6, 'acc') +
        (() => { let q = ''; for (let i = 0; i < 9; i++) q += `<rect class="p fill" x="${445 + (i % 3) * 13}" y="${290 + Math.floor(i / 3) * 13}" width="10" height="10" ${st(1.8 + i * .04)}/>`; return q; })() +
        `<rect class="p fill" x="345" y="295" width="70" height="10" rx="3" ${st(1.9)}/>` +
        `<g class="twinkle">` + I('star', 590, 110, 46, 2.2, 'acc') + `</g>` + `<g class="twinkle late">` + I('star', 620, 300, 34, 2.4) + `</g>` },
      { cap: 'I shoot videos and run interviews that tell people\'s stories.', svg: () =>
        I('camera', 260, 190, 170, 0) + `<circle class="p fill bad blink" cx="200" cy="150" r="9" ${st(.8)}/>` + X(225, 155, 'REC', .9, { a: 'start', size: 13 }) +
        P('M500 140l70 45-70 45z', .6, 'acc') +
        P('M70 330H730', 1.0) + [80, 210, 330, 470, 600].map((x, i) => `<rect class="p fill${i === 2 ? ' acc' : ''}" x="${x}" y="312" width="${[120, 110, 130, 120, 120][i]}" height="36" rx="5" ${st(1.2 + i * .15)}/>`).join('') +
        F('M70 302H730', 4, 1.8, { r: 6 }) },
      { cap: 'All to grow the image of the companies and people I work with.', svg: () =>
        I('person', 230, 240, 150, 0) + P('M340 330C430 320 500 260 560 180S640 100 690 90', .7, 'acc') +
        F('M340 330C430 320 500 260 560 180S640 100 690 90', 2.4, 1.6, { r: 6 }) +
        `<g class="twinkle">` + I('star', 700, 85, 60, 1.6, 'acc') + `</g>` + `<g class="twinkle late">` + I('star', 140, 110, 34, 1.9) + `</g>` }
    ] },

    jp: { kind: 'art', label: 'Experience · UKM, Bangi', title: 'Japanese Translator & Typographer', cover: 1, scenes: [
      { cap: 'Lectures came in from a university in Japan.', svg: () =>
        R(250, 90, 300, 190, 0, '', 8) + P('M400 280v50M340 340h120', .5) + `<text class="p jp" x="400" y="205" text-anchor="middle" font-size="56" ${st(1)}>講義</text>` + X(400, 380, 'LECTURES FROM JAPAN', 1.4, { size: 14 }) },
      { cap: 'I translated them into Malay and English.', svg: () =>
        I('chat', 170, 225, 190, 0) + `<text class="p jp" x="170" y="222" text-anchor="middle" font-size="30" ${st(.8)}>日本語</text>` +
        P('M280 200C380 200 420 130 500 130M280 250C380 250 420 320 500 320', 1) +
        R(510, 95, 230, 70, 1.3, 'acc', 35) + X(625, 136, 'BAHASA MELAYU', 1.6, { size: 15 }) +
        R(510, 285, 230, 70, 1.4, 'acc', 35) + X(625, 326, 'ENGLISH', 1.7, { size: 15 }) +
        F('M280 200C380 200 420 130 500 130', 1.8, 2) + F('M280 250C380 250 420 320 500 320', 1.8, 2.4) },
      { cap: 'So lecturers at UKM could teach with them.', svg: () =>
        I('doc', 260, 220, 140, 0) + ARROW(340, 225, 430, .6) + I('person', 540, 210, 140, .8) + I('check', 650, 120, 70, 1.6, 'acc') + X(540, 330, 'UKM LECTURERS', 1.8, { size: 13 }) }
    ] },

    msc: { kind: 'edu', label: 'Education · UiTM', title: "Master's Degree in Computer Science", cover: 1, scenes: [
      { cap: "Now: a Master's in Computer Science at UiTM, alongside my work at Kiple.", svg: () =>
        I('laptop', 250, 210, 150, 0) + X(250, 320, 'WORK', .6, { size: 14 }) + X(400, 222, '+', .8, { size: 44, c: 'big acc' }) +
        I('cap', 550, 210, 150, .5) + X(550, 320, 'STUDY', 1.0, { size: 14 }) },
      { cap: 'My thesis looks at how large language models can help analyse heart data.', svg: () =>
        P('M40 240H120L140 240 155 200 170 290 190 120 210 330 228 240H300L320 240 335 200 350 290 370 120 390 330 408 240H460', 0, 'acc') +
        F('M40 240H120L140 240 155 200 170 290 190 120 210 330 228 240H300L320 240 335 200 350 290 370 120 390 330 408 240H460', 2.6, 1.6, { r: 6 }) +
        ARROW(470, 240, 520, 1.2) + R(535, 170, 160, 140, 1.4, '', 18) + X(615, 250, 'LLM', 1.8, { size: 30, c: 'big' }) +
        P('M560 345h110M580 370h70', 2.1) + X(250, 120, 'HEART DATA', 1.0, { size: 13 }) }
    ].concat([
      { cap: "And I still compete: Touch 'n Go FinHack and the AI Google Builders Cup, both in 2026.", svg: () =>
        I('trophy', 260, 200, 150, 0, 'acc') + X(260, 320, "TOUCH 'N GO FINHACK", .8, { size: 14 }) +
        I('trophy', 540, 200, 150, .4, 'acc') + X(540, 320, 'AI GOOGLE BUILDERS CUP', 1.0, { size: 14 }) + X(400, 370, '2026', 1.3, { size: 18, c: 'big' }) }
    ]) },

    bsc: { kind: 'edu', label: 'Education · UiTM', title: "Bachelor's Degree in Computer Science", cover: 0, scenes: [
      { cap: 'Four years of Computer Science at UiTM, from 2021 to 2025.', svg: () =>
        I('cap', 400, 160, 160, 0) + P('M140 320H660', .8) +
        ['2021', '2022', '2023', '2024', '2025'].map((y, i) => C(140 + i * 130, 320, 10, 1 + i * .2, i === 4 ? 'acc' : '') + X(140 + i * 130, 360, y, 1.1 + i * .2, { size: 14 })).join('') +
        F('M140 320H660', 3, 2.2, { r: 7 }) },
      { cap: 'I spoke up for students as a course, faculty and college rep, and designed for the University Media Club.', svg: () =>
        I('megaphone', 230, 200, 160, 0) + P('M330 150c15 15 15 85 0 100', .8, 'acc pulse') + X(230, 320, 'STUDENT REP', 1.0, { size: 14 }) +
        I('poster', 570, 200, 160, .6) + X(570, 320, 'MEDIA CLUB', 1.2, { size: 14 }) },
      { cap: 'I was picked to guide new students through four orientation weeks.', svg: () =>
        ['OCT 2022', 'MAR 2023', 'OCT 2023', 'MAR 2024'].map((m, i) => I('calendar', 130 + i * 180, 170, 100, i * .3) + X(130 + i * 180, 250, m, .5 + i * .3, { size: 14 }) + I('people', 130 + i * 180, 320, 64, .7 + i * .3, 'acc')).join('') },
      { cap: 'And I competed across the country: PPKOMP, VHack, HatchQuest, Ideathon and Tech Entrepreneur.', svg: () => {
        const names = ['PPKOMP IIUM', 'VHACK USM', 'HATCHQUEST UTM', 'IDEATHON UiTM', 'TECH ENTREPRENEUR'];
        let s = P('M60 260H740', 0, 'dashy');
        names.forEach((n, i) => { const x = 110 + i * 145; s += I('flag', x + 14, 222, 70, .4 + i * .3, i % 2 ? 'acc' : '') + DOT(x, 260, 6, .5 + i * .3) + X(x, i % 2 ? 330 : 302, n, .7 + i * .3, { size: 13 }); });
        return s + X(400, 120, '2023 – 2024', 2, { size: 16, c: 'big' });
      } }
    ] },

    mat: { kind: 'edu', label: 'Education · Melaka', title: 'Matriculation College', cover: 1, scenes: [
      { cap: 'Pre-university at Matriculation College in Melaka, from 2019 to 2021.', svg: () =>
        I('school', 400, 190, 190, 0) + X(400, 330, 'MELAKA, MALAYSIA', 1.0, { size: 14 }) },
      { cap: 'As vice president of the volunteering club, I helped hand out masks and basic needs during COVID-19.', svg: () =>
        I('box', 400, 225, 130, 0) + I('heart', 400, 90, 50, .6, 'acc') +
        I('people', 120, 120, 80, .8) + I('people', 120, 330, 80, 1.0) + I('people', 680, 120, 80, 1.2) + I('people', 680, 330, 80, 1.4) +
        P('M340 200L170 130M340 250L170 320M460 200L630 130M460 250L630 320', 1.6) +
        ['M340 200L170 130', 'M340 250L170 320', 'M460 200L630 130', 'M460 250L630 320'].map((p, i) => `<g class="fl" opacity="0"><set attributeName="opacity" to="1" begin="${2 + i * .4}s"/><animateMotion dur="2.4s" begin="${2 + i * .4}s" repeatCount="indefinite" path="${p}"/><path class="mask-mini" d="M-12 -6c8-5 16-5 24 0v6c-4 8-20 8-24 0z"/></g>`).join('') },
      { cap: 'And I competed in Java Matriculation 2020.', svg: () =>
        I('cup', 250, 210, 150, 0) + I('code', 540, 210, 150, .6, 'acc') +
        X(400, 350, 'JAVA MATRICULATION 2020', 1.2, { size: 16, c: 'big' }) }
    ] },

    jhs: { kind: 'edu', label: 'Education · Ishikawa, Japan', title: 'Tatsunokuchi Junior High', cover: 1, scenes: [
      { cap: 'Junior high school in Ishikawa, Japan, from 2013 to 2016.', svg: () =>
        P('M40 360L220 160 320 260 450 110 600 270 680 200 780 360z', 0) + I('sun', 620, 110, 80, .8, 'acc') +
        `<text class="p jp" x="60" y="110" font-size="44" ${st(1.4)}>石川県</text>` + X(62, 140, 'ISHIKAWA, JAPAN', 1.6, { a: 'start', size: 14 }) },
      { cap: 'I played singles badminton for Nomi City.', svg: () =>
        P('M400 380V170', 0) + P('M380 170H420', .2) + (() => { let n = ''; for (let y = 185; y < 260; y += 15) n += P(`M388 ${y}H412`, .3); return n; })() +
        P('M40 380H760', .1) + I('person', 150, 300, 130, .4) + I('person', 650, 300, 130, .6) +
        `<circle class="fl acc" r="8" opacity="0"><set attributeName="opacity" to="1" begin="1.2s"/><animateMotion dur="2.6s" begin="1.2s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" path="M190 230C300 40 500 40 610 230"/></circle>` +
        X(400, 420, 'NOMI CITY', 1, { size: 14, c: 'acc' }) },
      { cap: 'I finished in the top two at district and southern prefecture level, in 2014 and 2015.', svg: () =>
        R(160, 230, 160, 120, 0, '', 4) + R(320, 170, 160, 180, .2, '', 4) + R(480, 260, 160, 90, .4, '', 4) +
        X(400, 280, '1', .7, { size: 40, c: 'big' }) + `<rect class="p fill-acc" x="160" y="230" width="160" height="120" rx="4" ${st(.9)}/>` +
        `<text class="p big ink" x="240" y="310" text-anchor="middle" font-size="56" ${st(1.1)}>2</text>` + X(560, 325, '3', .8, { size: 36, c: 'big' }) +
        I('star', 240, 160, 70, 1.3, 'acc') + X(400, 400, '2014 · 2015', 1.6, { size: 16 }) }
    ] },

    glw: { kind: 'edu', label: 'Education · Glasgow, Scotland', title: "St Mungo's Primary", cover: 2, scenes: [
      { cap: 'It all started in Glasgow, Scotland.', svg: () =>
        P('M20 360H140V250H190V300H240V180L270 150 300 180V300H360V220H420V260H470V140H500V110H530V140H560V300H620V230H680V360H780', 0) +
        (() => { let r = ''; for (let i = 0; i < 16; i++) { const x = 40 + (i * 47) % 740, y = 40 + (i * 61) % 120; r += `<path class="rain" d="M${x} ${y}l-8 20" style="animation-delay:${(i % 5) * .3}s"/>`; } return r; })() +
        X(400, 410, 'GLASGOW', 1.4, { size: 16, c: 'acc' }) },
      { cap: "Primary school at St Mungo's, from 2005 to 2010.", svg: () =>
        I('school', 330, 210, 200, 0) + ['A', 'B', 'C'].map((l, i) => R(510 + i * 70, 260, 60, 60, .8 + i * .2, i === 1 ? 'acc' : '', 6) + X(540 + i * 70, 302, l, 1 + i * .2, { size: 28, c: 'big' })).join('') + X(330, 350, '2005 – 2010', 1.2, { size: 14 }) },
      { cap: 'Then the journey: Glasgow, Ishikawa, Melaka, Shah Alam, and now Kiple.', svg: () => {
        const st5 = ['GLASGOW', 'ISHIKAWA', 'MELAKA', 'SHAH ALAM', 'KIPLE'];
        let s = P('M100 225H700', 0, 'acc thick');
        st5.forEach((n, i) => { const x = 100 + i * 150; s += `<circle class="p fill-bg" cx="${x}" cy="225" r="16" ${st(.4 + i * .25)}/>` + C(x, 225, 16, .4 + i * .25, i === 4 ? 'acc' : '') + X(x, i % 2 ? 290 : 180, n, .6 + i * .25, { size: 14 }); });
        return s + F('M100 225H700', 5, 2, { r: 9 });
      } }
    ] }
  };

  // ---------- rendering ----------
  const SVGNS = 'viewBox="0 0 800 450"';
  const sceneSVG = (svg, cls = '') => `<svg class="sc ${cls}" ${SVGNS} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${svg()}</svg>`;
  const words = s => s.split(/\s+/).length;
  const durOf = sc => Math.max(4.2, Math.min(8, 1.8 + words(sc.cap) * 0.3));
  const fmt = s => `0:${String(Math.round(s)).padStart(2, '0')}`;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // card covers: draw when scrolled into view, pause when off screen
  const watch = new IntersectionObserver(es => es.forEach(e => {
    const svg = e.target.querySelector('svg');
    if (!svg) return;
    if (e.isIntersecting) { svg.classList.add('live'); if (!still) svg.unpauseAnimations(); }
    else svg.pauseAnimations();
  }), { threshold: 0.25 });

  document.querySelectorAll('.card[data-story]').forEach(card => {
    const id = card.dataset.story, story = STORIES[id];
    if (!story) return;
    const total = story.scenes.reduce((a, s) => a + durOf(s), 0);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cv k-${story.kind}`;
    btn.setAttribute('aria-label', `Play the story: ${story.title}, ${story.scenes.length} scenes`);
    btn.innerHTML = sceneSVG(story.scenes[story.cover].svg) +
      `<span class="cv__play lab"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>Play the story <span>${fmt(total)}</span></span>`;
    card.prepend(btn);
    const svg = btn.querySelector('svg.sc');
    svg.pauseAnimations();
    watch.observe(btn);
    btn.addEventListener('click', () => openPlayer(id, btn));
  });

  // ---------- the player ----------
  const pl = document.getElementById('player');
  if (!pl) return;
  const $ = s => pl.querySelector(s);
  const stage = $('.player__stage'), cap = $('.player__cap'), bars = $('.player__bars'), count = $('.player__count');
  const playBtn = $('[data-act="play"]');
  let cur = null, idx = 0, elapsed = 0, last = 0, playing = false, raf = 0, opener = null;

  function openPlayer(id, from) {
    cur = STORIES[id]; opener = from;
    $('.player__kicker').textContent = cur.label;
    $('#plTitle').textContent = cur.title;
    stage.className = `player__stage k-${cur.kind}`;
    bars.innerHTML = cur.scenes.map(() => '<i><b></b></i>').join('');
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
    idx = Math.max(0, Math.min(cur.scenes.length - 1, i));
    const sc = cur.scenes[idx];
    stage.innerHTML = sceneSVG(sc.svg, 'big');
    cap.textContent = sc.cap;
    count.textContent = `${idx + 1} / ${cur.scenes.length}`;
    [...bars.children].forEach((el, k) => { el.firstChild.style.width = k < idx ? '100%' : '0%'; });
    elapsed = 0;
    if (still) { stage.querySelector('svg').pauseAnimations(); setPlaying(false); return; }
    setPlaying(true);
  }
  function setPlaying(on) {
    playing = on;
    const svg = stage.querySelector('svg');
    stage.classList.toggle('paused', !on);
    if (svg) on ? svg.unpauseAnimations() : svg.pauseAnimations();
    playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
    playBtn.innerHTML = on ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h3v12H4zM9 2h3v12H9z" fill="currentColor"/></svg>'
                           : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z" fill="currentColor"/></svg>';
    cancelAnimationFrame(raf);
    if (on) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }
  function tick(now) {
    elapsed += (now - last) / 1000; last = now;
    const d = durOf(cur.scenes[idx]);
    bars.children[idx].firstChild.style.width = Math.min(100, elapsed / d * 100) + '%';
    if (elapsed >= d) {
      if (idx < cur.scenes.length - 1) { show(idx + 1); return; }
      setPlaying(false); return;
    }
    raf = requestAnimationFrame(tick);
  }
  function stop() { playing = false; cancelAnimationFrame(raf); }

  pl.addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'close' || e.target === pl) closePlayer();
    else if (act === 'play') {
      const d = durOf(cur.scenes[idx]);
      if (!playing && idx === cur.scenes.length - 1 && elapsed >= d) show(0);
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
    else if (e.key === 'Tab') { // keep focus inside the player
      const f = [...pl.querySelectorAll('button')];
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
})();
