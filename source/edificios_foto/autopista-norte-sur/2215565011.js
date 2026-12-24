export const medidas = { ancho: 21.4, fondo: 59.8, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694a, BR2 = 0x9c5e42, WH = 0xd3d1ca, GL = 0x1e2429, SP = 0x2b3136,
        FR = 0xb4b8b8, BL = 0xa4aaa5, INK = 0x231c1a, ROOF = 0x8b8a85;
  const H = 14.1, D = 13.3;

  // ---------- helpers ----------
  const out = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;
  const bx = (c, a0, a1, y0, y1, p, d, m, col) => {
    const q = out(c, p, d), lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, col);
    else caja(lo, hi, y0, y1, a0, a1, m, col);
  };
  const hl = (c, a0, a1, y, p) => bx(c, a0, a1, y - 0.025, y + 0.025, p, 0.07, 'metal', FR);
  const vl = (c, a, y0, y1, p, w = 0.06) => bx(c, a - w / 2, a + w / 2, y0, y1, p, 0.08, 'metal', FR);
  const vent = (c, a0, a1, y0, y1, p) =>
    ventana(c, a0, a1, y0, y1, out(c, p, 0.035), { vidrio: 0x36424a, marco: 0xc6c9c8, grosor: 0.05, saliente: 0.06 });
  // top-hung sash, tilted outwards
  const abierta = (c, a0, a1, y0, y1, p, t = 0.28) => {
    vent(c, a0, a1, y0, y1, p);
    const P = (a, y, d) => c === 'frente' ? [a, y, p - d] : [p + d, y, a];
    cuad(P(a0, y1, 0.09), P(a1, y1, 0.09), P(a1, y0 + 0.04, t), P(a0, y0 + 0.04, t), 'metal', 0xc6c9c8);
    const g = 0.06;
    cuad(P(a0 + g, y1 - g, 0.12), P(a1 - g, y1 - g, 0.12), P(a1 - g, y0 + 0.04 + g, t + 0.01), P(a0 + g, y0 + 0.04 + g, t + 0.01), 'vidrio', 0x4d5a62);
  };

  // ---------- massing ----------
  // ground floor of the front block, set back under the overhang
  caja(0.2, 16.3, 0, 5.3, 1.35, 2.4, 'ladrillo', BR2);
  const pier = (a, b) => caja(a, b, 0, 5.3, 1.1, 1.35, 'ladrillo', BR);
  pier(0.2, 1.4); pier(4.3, 5.4); pier(9.2, 10.3); pier(14.8, 16.3);
  caja(1.4, 4.3, 3.2, 4.25, 1.1, 1.35, 'ladrillo', BR);
  caja(1.4, 1.9, 4.25, 5.3, 1.1, 1.35, 'ladrillo', BR);
  caja(3.8, 4.3, 4.25, 5.3, 1.1, 1.35, 'ladrillo', BR);
  caja(5.4, 9.2, 5.1, 5.3, 1.1, 1.35, 'ladrillo', BR);
  caja(10.3, 14.8, 5.1, 5.3, 1.1, 1.35, 'ladrillo', BR);
  // projecting upper block
  caja(0.2, 16.3, 5.3, D, 0, 2.4, 'ladrillo', BR);
  caja(0.25, 16.25, 5.26, 5.3, 0.05, 1.1, 'concreto', 0x8e7c70);
  // body behind it, plastered party wall on the left
  caja(0.2, 16.3, 0, D, 2.4, 7.4, 'concreto', WH);
  caja(0.2, 10, 0, D, 7.4, 58.4, 'concreto', WH);
  caja(10, 21.1, 0, D, 7.4, 58.4, 'ladrillo', BR);
  // recessed glass corner
  caja(16.3, 20.55, 0, D, 1.5, 7.4, 'ladrillo', BR);
  // brick piers of the right side
  caja(21.1, 21.35, 0, H + 0.1, 7.4, 8.9, 'ladrillo', BR);
  caja(20.55, 21.1, D, H + 0.1, 7.4, 8.9, 'ladrillo', BR);
  caja(21.1, 21.35, 0, H, 35.2, 36, 'ladrillo', BR);
  caja(21.1, 21.35, 0, H, 57.6, 58.4, 'ladrillo', BR);

  // ---------- parapets and roof ----------
  caja(0.2, 16.3, D, H, 0, 0.35, 'ladrillo', BR);
  caja(0.2, 0.55, D, H, 0.35, 2.4, 'ladrillo', BR);
  caja(15.95, 16.3, D, H, 0.35, 2.4, 'ladrillo', BR);
  caja(16.3, 20.55, D, H, 1.5, 1.85, 'ladrillo', BR);
  caja(20.2, 20.55, D, H, 1.85, 7.4, 'ladrillo', BR);
  caja(20.8, 21.1, D, H, 8.9, 58.4, 'ladrillo', BR);
  caja(21.1, 21.22, 13.05, H, 8.9, 35.2, 'ladrillo', BR);
  caja(21.1, 21.22, 13.05, H, 36, 57.6, 'ladrillo', BR);
  caja(0.2, 0.5, D, 13.8, 2.4, 58.4, 'concreto', WH);
  caja(0.5, 20.8, D, 13.8, 58.1, 58.4, 'concreto', WH);
  // copings
  const CP = 0x8a5a45;
  caja(0.2, 16.3, H, H + 0.05, 0, 0.37, 'concreto', CP);
  caja(16.3, 20.55, H, H + 0.05, 1.5, 1.87, 'concreto', CP);
  caja(20.18, 20.55, H, H + 0.05, 1.87, 7.4, 'concreto', CP);
  caja(20.78, 21.22, H, H + 0.05, 8.9, 58.4, 'concreto', CP);
  techo(0.55, 15.95, 0.35, 2.4, D + 0.02, 'concreto', ROOF);
  techo(0.5, 20.2, 2.4, 7.4, D + 0.02, 'concreto', ROOF);
  techo(0.5, 20.8, 7.4, 58.1, D + 0.02, 'concreto', ROOF);
  // rooftop: stair head, skylights and equipment
  caja(7, 11, D, 14.85, 20, 25, 'concreto', 0xb9b5ab);
  pano('frente', 8.4, 9.4, D + 0.05, 14.6, 19.97, 'metal', 0x55595b);
  caja(6.9, 11.1, 14.8, 14.9, 19.9, 25.1, 'concreto', 0x8d8a82);
  caja(5.5, 7.5, D, 14.5, 5, 6.2, 'metal', 0x3c4042);
  for (let i = 0; i < 4; i++) {
    caja(13.5, 15.2, D, 14.2, 14 + i * 9, 15.4 + i * 9, 'metal', 0x9a9e9e);
    caja(5, 8, D, 13.65, 30 + i * 6, 33 + i * 6, 'concreto', 0xa7a59d);
    techo(5.15, 7.85, 30.15 + i * 6, 32.85 + i * 6, 13.67, 'vidrio', 0x65757c);
  }

  // ---------- main curtain wall (10 courses, 3 storeys) ----------
  const F = 'frente', X0 = 1.15, X1 = 14.6, Y0 = 6.6, R = 0.64;
  const Y = i => Y0 + R * i;
  pano(F, X0, X1, Y0, Y(10), -0.02, 'vidrio', GL);
  for (const [a, b] of [[2, 5], [6, 9]]) pano(F, X0, X1, Y(a), Y(b), -0.03, 'vidrio', SP);
  for (let i = 0; i <= 10; i++) hl(F, X0, X1, Y(i), 0);
  vl(F, X0, Y0, Y(10), 0, 0.08); vl(F, X1, Y0, Y(10), 0, 0.08);
  for (const x of [4.7, 8.15, 9.5]) vl(F, x, Y0, Y(10), 0, 0.07);
  for (const x of [2.35, 3.5, 6.0, 9.7]) vl(F, x, Y(0), Y(2), 0);
  for (const x of [2.35, 6.0]) { vl(F, x, Y(5), Y(6), 0); vl(F, x, Y(9), Y(10), 0); }
  // first upper floor
  abierta(F, 1.2, 2.25, Y(1), Y(2), 0);
  abierta(F, 3.55, 4.6, Y(1), Y(2), 0);
  vent(F, 4.8, 5.95, Y(1), Y(2), 0);
  abierta(F, 7.35, 8.05, Y(1), Y(2), 0, 0.42);
  vent(F, 8.25, 9.4, Y(1), Y(2), 0);
  vent(F, 9.75, 10.9, Y(1), Y(2), 0);
  vent(F, 13.35, 14.5, Y(1), Y(2), 0);
  // second
  vent(F, 1.2, 2.3, Y(5), Y(6), 0);
  vent(F, 3.5, 4.6, Y(5), Y(6), 0);
  vent(F, 4.8, 5.95, Y(5), Y(6), 0);
  abierta(F, 8.2, 9.4, Y(5), Y(6), 0);
  abierta(F, 9.6, 10.75, Y(5), Y(6), 0, 0.36);
  vent(F, 13.25, 14.5, Y(5), Y(6), 0);
  // third
  vent(F, 1.2, 2.3, Y(9), Y(10), 0);
  vent(F, 3.5, 4.6, Y(9), Y(10), 0);
  vent(F, 4.8, 5.95, Y(9), Y(10), 0);
  vent(F, 7.2, 8.1, Y(9), Y(10), 0);
  vent(F, 9.6, 10.9, Y(9), Y(10), 0);
  vent(F, 13.4, 14.5, Y(9), Y(10), 0);

  // ---------- lettering (individual strokes) ----------
  const FONT = {
    C: [[1,.8,.8,1],[.8,1,.2,1],[.2,1,0,.8],[0,.8,0,.2],[0,.2,.2,0],[.2,0,.8,0],[.8,0,1,.2]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    T: [[0,1,1,1],[.5,0,.5,1]],
    R: [[0,0,0,1],[0,1,.85,1],[.95,1,.95,.5],[0,.48,.9,.48],[.45,.48,1,0]],
    O: [[.2,1,.8,1],[.8,1,1,.8],[1,.8,1,.2],[1,.2,.8,0],[.8,0,.2,0],[.2,0,0,.2],[0,.2,0,.8],[0,.8,.2,1]],
    M: [[0,0,0,1],[0,1,.5,.2],[.5,.2,1,1],[1,1,1,0]],
    I: [[.5,0,.5,1]],
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.33,.8,.33]],
    L: [[0,0,0,1],[0,0,1,0]],
    Y: [[0,1,.5,.5],[1,1,.5,.5],[.5,0,.5,.5]],
    P: [[0,0,0,1],[0,1,.9,1],[.95,1,.95,.45],[0,.45,.9,.45]],
    S: [[1,.85,.8,1],[.8,1,.1,1],[.05,1,.05,.55],[.05,.52,.95,.48],[.95,.48,.95,0],[.9,0,.1,0],[.1,0,0,.15]],
    D: [[0,0,0,1],[0,1,.7,1],[.7,1,1,.7],[1,.7,1,.3],[1,.3,.7,0],[.7,0,0,0]]
  };
  const trazo = (xa, ya, xb, yb, t, z, col) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / L * t / 2, uy = dy / L * t / 2;
    const ax = xa - ux * 0.8, ay = ya - uy * 0.8, bx2 = xb + ux * 0.8, by = yb + uy * 0.8;
    cuad([ax - uy, ay + ux, z], [bx2 - uy, by + ux, z], [bx2 + uy, by - ux, z], [ax + uy, ay - ux, z], 'liso', col);
  };
  const letra = (ch, x, y, w, h, t, z) => {
    for (const s of FONT[ch]) trazo(x + s[0] * w, y + s[1] * h, x + s[2] * w, y + s[3] * h, t, z, INK);
  };
  let cx = 2.2;
  for (const ch of 'CENTRO COMERCIAL Y EMPRESARIAL') {
    if (ch === ' ') { cx += 0.24; continue; }
    const adv = ch === 'I' ? 0.2 : 0.4;
    letra(ch, cx + 0.05, 5.78, adv - 0.12, 0.36, 0.085, -0.03);
    cx += adv;
  }
  const vert = [['E', 12.05], ['L', 11.37], ['P', 10.05], ['R', 9.37], ['A', 8.69], ['D', 8.01], ['O', 7.33]];
  for (const [ch, y] of vert) letra(ch, 15.22, y - 0.21, 0.42, 0.42, 0.11, -0.03);

  // ---------- ground floor bays ----------
  const G = 1.35;
  const alto4 = [2.5, 3.2, 3.85, 4.5];
  // left bay: parking entrance and small window over it
  pano(F, 1.4, 4.3, 0.02, 3.2, G - 0.02, 'vidrio', 0x191d21);
  for (const y of [0.06, 0.75, 1.45, 2.15, 2.7, 3.17]) hl(F, 1.4, 4.3, y, G);
  for (const x of [1.44, 2.35, 2.85, 3.55, 4.26]) vl(F, x, 0, 3.2, G);
  ventana(F, 1.9, 3.8, 4.25, 5.25, G - 0.03, { vidrio: 0x2a3136, marco: FR, nx: 3, ny: 1 });
  aviso(F, 2.35, 3.35, 4.4, 5.05, G - 0.12, 'SE VENDE PARQUEADERO', { fondo: 0xdedbd2, tinta: 0x8a2c28 });
  aviso(F, 2.25, 3.35, 3.3, 3.55, 1.07, 'PARQUEADERO', { fondo: 0xc9bd72, tinta: 0x2c2a20 });
  aviso(F, 2.9, 3.35, 2.5, 3.0, G - 0.1, 'P', { fondo: 0xd9cf8a, tinta: 0x2c2a20 });
  // address on the pier
  aviso(F, 4.42, 5.28, 3.02, 3.24, 1.07, 'AC 45', { fondo: BR, tinta: INK });
  aviso(F, 4.42, 5.28, 2.78, 3.0, 1.07, '128A-73', { fondo: BR, tinta: INK });
  caja(4.7, 5.0, 2.5, 2.66, 1.05, 1.1, 'liso', 0xd8cfae);

  const bahia = (a, b, door, tops) => {
    pano(F, a, b, 0.02, 5.1, G - 0.02, 'vidrio', GL);
    pano(F, a, b, 2.5, 3.85, G - 0.03, 'vidrio', SP);
    for (const y of alto4) hl(F, a, b, y, G);
    hl(F, a, b, 5.07, G);
    vl(F, a + 0.04, 0, 5.1, G, 0.08); vl(F, b - 0.04, 0, 5.1, G, 0.08);
    for (const x of tops) vl(F, x, 4.5, 5.1, G);
    // glass double door
    const m = (a + door) / 2;
    vl(F, m - 0.05, 0, 2.5, G, 0.05); vl(F, m + 0.05, 0, 2.5, G, 0.05);
    vl(F, door, 0, 2.5, G, 0.09);
    hl(F, a, door, 0.05, G);
    caja(m - 0.17, m - 0.13, 0.8, 1.6, G - 0.12, G, 'metal', 0xd5d8d8);
    caja(m + 0.13, m + 0.17, 0.8, 1.6, G - 0.12, G, 'metal', 0xd5d8d8);
    // brick sill under the shop window
    caja(door + 0.05, b, 0, 0.22, 1.12, G, 'ladrillo', BR);
    hl(F, door, b, 0.26, G);
  };
  bahia(5.4, 9.2, 6.9, [6.6, 7.5, 8.3]);
  bahia(10.3, 14.8, 11.8, [11.45, 13.6]);
  vl(F, 7.5, 3.85, 4.5, G);
  abierta(F, 5.5, 6.55, 4.52, 5.05, G, 0.3);
  // white panel with the oval logo
  pano(F, 7.55, 9.08, 0.32, 1.85, G - 0.05, 'liso', 0xc3cac7);
  const oval = (ox, oy, rx, ry, n) => {
    for (let i = 0; i < n; i++) {
      const p = i * 2 * Math.PI / n, q = (i + 1) * 2 * Math.PI / n;
      trazo(ox + rx * Math.cos(p), oy + ry * Math.sin(p), ox + rx * Math.cos(q), oy + ry * Math.sin(q), 0.05, G - 0.075, 0x33383a);
    }
  };
  oval(8.3, 1.08, 0.58, 0.24, 16);
  oval(8.45, 1.14, 0.26, 0.15, 12);
  trazo(8.2, 0.7, 8.2, 1.42, 0.05, G - 0.075, 0x33383a);
  // vertical blinds in the right shop window
  pano(F, 11.86, 14.72, 0.28, 2.47, G - 0.04, 'vidrio', BL);
  for (let i = 1; i < 20; i++) {
    const x = 11.86 + i * 0.143;
    pano(F, x - 0.012, x + 0.012, 0.28, 2.47, G - 0.05, 'liso', 0x7f8682);
  }
  // spotlights under the overhang
  for (const x of [2.8, 7.4, 12.5]) caja(x - 0.12, x + 0.12, 5.12, 5.27, 0.5, 0.72, 'metal', 0x3a3c3d);

  // ---------- recessed glass corner ----------
  const CY = [2.5, 3.2, 3.85, 4.5, 5.2];
  for (let i = 1; i <= 12; i++) CY.push(5.2 + 0.65 * i);
  const C1 = 20.55;
  pano(F, 16.32, C1, 0.15, 13, 1.48, 'vidrio', GL);
  pano('der', 1.5, 7.4, 0.15, 13, C1 + 0.02, 'vidrio', GL);
  for (const [a, b] of [[2.5, 4.5], [5.2, 7.15], [7.8, 9.75], [10.4, 12.35]]) {
    pano(F, 16.32, C1, a, b, 1.47, 'vidrio', SP);
    pano('der', 1.5, 7.4, a, b, C1 + 0.03, 'vidrio', SP);
  }
  for (const y of [0.17, ...CY]) { hl(F, 16.32, C1, y, 1.5); hl('der', 1.5, 7.4, y, C1); }
  for (const x of [16.36, 16.6, 19.85]) vl(F, x, 0.15, 13, 1.5);
  vl(F, C1 - 0.03, 0.15, 13, 1.5);
  for (const z of [1.53, 2.4, 6.6, 7.35]) vl('der', z, 0.15, 13, C1);
  vent(F, 16.65, 17.85, 12.35, 13, 1.5);
  abierta(F, 16.65, 17.85, 9.75, 10.4, 1.5);
  abierta(F, 16.65, 17.85, 7.15, 7.8, 1.5);
  vent(F, 16.65, 17.85, 4.5, 5.2, 1.5);
  for (const y of [4.5, 7.15, 9.75, 12.35]) vl('der', 4.5, y, y + 0.65, C1);
  pano(F, 16.65, 19.8, 0.22, 2.46, 1.46, 'vidrio', BL);
  pano('der', 2.45, 6.55, 0.22, 2.46, C1 + 0.04, 'vidrio', BL);
  for (let i = 1; i < 20; i++) {
    const x = 16.65 + i * 0.1575;
    pano(F, x - 0.012, x + 0.012, 0.22, 2.46, 1.45, 'liso', 0x7f8682);
  }
  aviso(F, 18.45, 19.45, 1.55, 2.42, 1.4, 'VENDE', { fondo: 0xe6e8e8, tinta: 0x24324f });

  // ---------- long right side ----------
  const SX = 21.1;
  const tramo = (z0, z1, n, k) => {
    pano('der', z0, z1, 3.85, 13, SX + 0.02, 'vidrio', GL);
    for (const [a, b] of [[5.2, 7.15], [7.8, 9.75], [10.4, 12.35]])
      pano('der', z0, z1, a, b, SX + 0.03, 'vidrio', SP);
    for (const y of CY) if (y > 3.8) hl('der', z0, z1, y, SX);
    const w = (z1 - z0) / n;
    for (let i = 0; i <= n; i++) {
      const z = Math.min(z1 - 0.04, Math.max(z0 + 0.04, z0 + i * w));
      vl('der', z, 3.85, 13, SX);
    }
    for (let i = 0; i < n; i++) {
      const z = z0 + i * w;
      [4.5, 7.15, 9.75, 12.35].forEach((y, j) => {
        const a = z + 0.08, b = z + w * 0.48;
        if ((i * 3 + j * 2 + k) % 5 < 2 && j > 0) abierta('der', a, b, y, y + 0.65, SX, 0.24);
        else vent('der', a, b, y, y + 0.65, SX);
        if ((i + j) % 3 === 0) vent('der', z + w * 0.52, z + w - 0.08, y, y + 0.65, SX);
      });
      // ground floor shop windows in the brick base
      if (i % 2 === 0)
        ventana('der', z + 0.3, z + w - 0.1, 0.3, 2.7, SX, { vidrio: 0x2a3338, marco: FR, nx: 2, ny: 2 });
      else if (i % 4 === 1)
        ventana('der', z + 0.4, z + w - 0.4, 0.03, 2.5, SX, { vidrio: 0x23292d, marco: FR, nx: 2 });
    }
  };
  tramo(8.9, 35.2, 10, 0);
  tramo(36, 57.6, 8, 1);

  // ---------- left party wall ----------
  // brick return is part of the front block; a few high windows in the plaster
  for (const z of [4.4, 14, 24, 34, 44, 53])
    ventana('izq', z, z + 2.2, 10.3, 11.5, 0.2, { vidrio: 0x2a3237, marco: 0x8e9293, nx: 2 });
  for (const y of [5.3, 8.0, 10.7]) pano('izq', 7.4, 58.4, y - 0.03, y + 0.03, 0.185, 'concreto', 0xb3b0a7);

  // ---------- back ----------
  rejilla(0.9, 20.4, 5.2, 13, 6, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 58.4, { vidrio: 0x2a3237, marco: FR, nx: 3 });
  }, { margenX: 0.5, margenY: 0.65 });
  ventana('fondo', 2, 5, 1.2, 3, 58.4, { vidrio: 0x2a3237, marco: FR, nx: 3 });
  bx('fondo', 8, 11.5, 0, 3.2, 58.4, 0.06, 'metal', 0x7d8284);
  bx('fondo', 14, 15.1, 0, 2.2, 58.4, 0.06, 'metal', 0x5b6062);
}
