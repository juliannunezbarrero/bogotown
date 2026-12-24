export const medidas = { ancho: 18, fondo: 18.3, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xf0a033, OSC = 0x2f3137, NEG = 0x1b1c20, GRIS = 0x9a9892, ORO = 0xd9a94e;
  const ROJO = 0xb5302a, AMAR = 0xe0b030, VID = 0x20272d;
  const W = 18, D = 18.3, H = 6.3, YB = 4.5, YV = 3.25, ZR = 3.5;

  // ---------- main volumes ----------
  caja(0, W, 0, 5.3, ZR, D, 'concreto', GRIS);            // workshop body
  caja(0, W, YV, 5.3, 0.25, ZR, 'liso', 0x3a3c40);        // slab above the open bays
  caja(0, W, YB, H, 0, 0.25, 'liso', NAR);                // orange fascia
  caja(0, W, YV, YB, -0.08, 0.25, 'liso', OSC);           // dark band
  caja(0, W, H - 0.05, H, -0.03, 0.28, 'metal', 0xc98a34); // coping
  caja(0, W, 0, 0.06, 0, ZR, 'concreto', 0x8d8d8a);       // bay floor

  // piers and side walls of the open bays
  caja(0, 1.5, 0, YV, 0, 0.35, 'liso', OSC);
  caja(0, 0.25, 0, YV, 0.35, ZR, 'concreto', 0x55565a);
  caja(11.7, 12.5, 0, YV, -0.04, 0.8, 'liso', OSC);
  caja(11.95, 12.25, 0, YV, 0.8, ZR, 'liso', 0x3a3c40);
  caja(17.4, W, 0, YV, 0, 0.4, 'liso', OSC);
  caja(17.75, W, 0, YV, 0.4, ZR, 'concreto', 0x55565a);
  caja(12.58, 12.7, 0, YV, 0.3, 0.42, 'metal', 0xdedcd4); // white shutter guide
  caja(17.2, 17.32, 0, YV, 0.2, 0.32, 'metal', 0xb9bbbc);
  caja(1.5, 11.7, YV - 0.18, YV, 0.1, 0.4, 'metal', 0x25262a);
  caja(12.5, 17.4, YV - 0.18, YV, 0.1, 0.4, 'metal', 0x25262a);

  // dark glazing closing the recessed bays
  rejilla(0.3, 11.9, 0.1, 3.15, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR, { vidrio: VID, marco: NEG, nx: 2, ny: 2 });
  }, { margenX: 0.05, margenY: 0 });
  rejilla(12.3, 17.7, 0.1, 3.15, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR, { vidrio: VID, marco: NEG, nx: 2, ny: 2 });
  }, { margenX: 0.05, margenY: 0 });

  // ceiling light strips
  for (const x of [3, 5.5, 8, 10.4, 13.7, 16]) {
    caja(x, x + 0.14, YV - 0.07, YV, 0.8, 3.1, 'liso', 0xf4f5ee);
  }

  // left pier posters and illuminated bay sign
  aviso('frente', 0.2, 0.62, 0.9, 3.0, -0.02, 'LLAMA', { fondo: NEG, tinta: 0xf0a033 });
  pano('frente', 0.75, 1.35, 0.7, 2.6, -0.02, 'liso', 0xe9a93c);
  pano('frente', 0.83, 1.27, 1.5, 2.3, -0.03, 'liso', 0x3a3026);
  caja(4.8, 7.2, 2.5, 3.0, 3.3, ZR, 'liso', NEG);
  aviso('frente', 4.8, 7.2, 2.5, 3.0, 3.28, 'Baterías', { fondo: 0x14161f, tinta: 0x9fb4ff });

  // yellow hatched threshold and parking lines
  for (let i = 0; i < 17; i++) {
    const x = 1.55 + i * 0.58;
    cuad([x, 0.075, 0.04], [x + 0.27, 0.075, 0.04], [x + 0.55, 0.075, 0.65], [x + 0.28, 0.075, 0.65], 'liso', AMAR);
  }
  techo(1.5, 11.7, 0.68, 0.76, 0.075, 'liso', AMAR);
  for (const x of [4.2, 7, 9.8]) techo(x, x + 0.09, 0.76, ZR, 0.075, 'liso', AMAR);

  // ---------- red lifts ----------
  const elevador = (x) => {
    caja(x, x + 0.5, 0.95, 1.1, 1.5, 3.3, 'metal', ROJO);
    caja(x + 0.08, x + 0.42, 0.06, 0.95, 1.7, 1.85, 'metal', 0x8f2622);
    caja(x + 0.08, x + 0.42, 0.06, 0.95, 2.9, 3.05, 'metal', 0x8f2622);
    cuad([x, 0.08, 0.45], [x + 0.5, 0.08, 0.45], [x + 0.5, 1.08, 1.52], [x, 1.08, 1.52], 'metal', ROJO);
  };
  elevador(13.45); elevador(14.65);
  elevador(8.8); elevador(10.2);

  // ---------- tyre racks in the right bay ----------
  for (let j = 0; j < 4; j++) {
    const y = 0.16 + j * 0.74;
    caja(15.45, 17.4, y - 0.06, y, 2.5, ZR, 'metal', 0x55585c);
    for (let i = 0; i < 8; i++) {
      const x = 15.5 + i * 0.235;
      caja(x, x + 0.2, y, y + 0.6, 2.6, 3.2, 'liso', 0x18191b);
      if ((i + j) % 3 !== 0) pano('frente', x + 0.04, x + 0.16, y + 0.2, y + 0.4, 2.59, 'liso', 0xd6d3bd);
    }
  }
  for (const x of [15.4, 17.35]) caja(x, x + 0.06, 0.06, 3.1, 2.48, 2.56, 'metal', 0x55585c);

  // ---------- extruded strokes for letters and logos ----------
  const trazo = (pts, w, zb, dep, col, cerrado) => {
    const n = pts.length, L = [], R = [];
    for (let i = 0; i < n; i++) {
      let a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      if (cerrado && (i === 0 || i === n - 1)) { a = pts[n - 2]; b = pts[1]; }
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      L.push([pts[i][0] + nx, pts[i][1] + ny]);
      R.push([pts[i][0] - nx, pts[i][1] - ny]);
    }
    const zf = zb - dep;
    const lado = (p, q) => cuad([p[0], p[1], zb], [q[0], q[1], zb], [q[0], q[1], zf], [p[0], p[1], zf], 'liso', col);
    for (let i = 0; i < n - 1; i++) {
      cuad([L[i][0], L[i][1], zf], [L[i + 1][0], L[i + 1][1], zf], [R[i + 1][0], R[i + 1][1], zf], [R[i][0], R[i][1], zf], 'liso', col);
      lado(L[i], L[i + 1]);
      lado(R[i], R[i + 1]);
    }
    if (!cerrado) { lado(L[0], R[0]); lado(L[n - 1], R[n - 1]); }
  };
  const arco = (cx, cy, rx, ry, g0, g1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };

  // ---------- "Tullanta.com" raised lettering ----------
  const TIN = 0x2b2b2e, B = 4.95, XH = 0.7, AS = 1.0, S = 0.21, PR = 0.14;
  const st = (p, c) => trazo(p, S, 0, PR, TIN, c);
  const barra = (x0, x1, y0, y1) => caja(x0, x1, B + y0, B + y1, -PR, 0, 'liso', TIN);
  const arcoN = (x, w) => {
    const r = (w - S) / 2, cy = B + XH - S / 2 - r * 0.8;
    st([[x + S / 2, B]].concat(arco(x + w / 2, cy, r, r * 0.8, 180, 0, 8), [[x + w - S / 2, B]]));
  };
  const letras = {
    T: [0.95, x => { barra(x, x + 0.95, AS - 0.22, AS); barra(x + 0.36, x + 0.59, 0, AS - 0.22); }],
    u: [0.8, x => {
      const r = (0.8 - S) / 2, cy = B + S / 2 + r * 0.8;
      st([[x + S / 2, B + XH]].concat(arco(x + 0.4, cy, r, r * 0.8, 180, 360, 8), [[x + 0.8 - S / 2, B + XH]]));
      barra(x + 0.8 - S, x + 0.8, 0, 0.3);
    }],
    l: [0.24, x => barra(x, x + 0.24, 0, AS)],
    a: [0.8, x => {
      st(arco(x + 0.38, B + XH / 2, 0.38 - S / 2, (XH - S) / 2, 0, 360, 14), true);
      barra(x + 0.8 - S, x + 0.8, 0, XH);
    }],
    n: [0.8, x => { barra(x, x + S, 0, XH); arcoN(x, 0.8); }],
    t: [0.55, x => { barra(x + 0.14, x + 0.36, 0, 0.92); barra(x, x + 0.55, XH - 0.18, XH); barra(x + 0.36, x + 0.55, 0, 0.18); }],
    '.': [0.24, x => barra(x, x + 0.24, 0, 0.24)],
    c: [0.75, x => st(arco(x + 0.4, B + XH / 2, 0.4 - S / 2, (XH - S) / 2, 48, 312, 12))],
    o: [0.85, x => st(arco(x + 0.425, B + XH / 2, 0.425 - S / 2, (XH - S) / 2, 0, 360, 14), true)],
    m: [1.25, x => { barra(x, x + S, 0, XH); arcoN(x, 0.73); arcoN(x + 0.52, 0.73); }]
  };
  let cx = 3.8;
  for (const ch of 'Tullanta.com') {
    const [w, f] = letras[ch];
    f(cx);
    cx += w + 0.165;
  }

  // ---------- golden service logos on the dark band ----------
  const ZB = -0.08, YI = 3.9;
  const ic = (p, w, c) => trazo(p, w, ZB, 0.06, ORO, c);
  const icaja = (x0, x1, y0, y1) => caja(x0, x1, y0, y1, ZB - 0.06, ZB, 'liso', ORO);
  // wrench / alignment
  ic([[2.58, YI - 0.16], [3.12, YI + 0.12]], 0.12);
  ic(arco(3.2, YI + 0.16, 0.12, 0.12, 80, 340, 7), 0.07);
  icaja(2.5, 2.85, YI + 0.05, YI + 0.13);
  // tyre
  ic(arco(6, YI + 0.03, 0.25, 0.25, 0, 360, 14), 0.1, true);
  ic(arco(6, YI + 0.03, 0.1, 0.1, 0, 360, 8), 0.05, true);
  icaja(5.95, 6.4, YI - 0.29, YI - 0.22);
  icaja(6.02, 6.4, YI - 0.18, YI - 0.12);
  // battery
  icaja(8.8, 9.4, YI - 0.27, YI + 0.06);
  icaja(8.76, 9.44, YI + 0.06, YI + 0.12);
  icaja(8.86, 8.98, YI + 0.12, YI + 0.18);
  icaja(9.22, 9.34, YI + 0.12, YI + 0.18);
  ic([[9.16, YI + 0.38], [9.05, YI + 0.25], [9.15, YI + 0.25], [9.06, YI + 0.13]], 0.05);
  // shock absorber / brake
  ic([[12.02, YI - 0.13], [12.42, YI + 0.2]], 0.27);
  ic([[11.86, YI - 0.02], [12.1, YI - 0.27], [12.34, YI - 0.2]], 0.07);
  ic([[11.86, YI + 0.12], [12.0, YI + 0.2]], 0.07);
  // tyre front with side brackets
  for (let i = 0; i < 3; i++) icaja(15.14 + i * 0.12, 15.22 + i * 0.12, YI - 0.27, YI + 0.27);
  icaja(15.14, 15.46, YI + 0.22, YI + 0.29);
  icaja(15.14, 15.46, YI - 0.29, YI - 0.22);
  ic(arco(15.3, YI, 0.29, 0.29, 130, 230, 6), 0.05);
  ic(arco(15.3, YI, 0.29, 0.29, -50, 50, 6), 0.05);

  // ---------- roof behind the parapet ----------
  caja(0, 0.2, 5.3, 6.1, 0.25, D, 'concreto', GRIS);
  caja(W - 0.2, W, 5.3, 6.1, 0.25, D, 'concreto', GRIS);
  caja(0.2, W - 0.2, 5.3, 5.7, D - 0.2, D, 'concreto', GRIS);
  const ZM = 9.2, ZF = D - 0.2;
  inclinado(0.2, W - 0.2, 5.32, 0.25, 6.0, ZM, 'metal', 0x8e9496);
  inclinado(0.2, W - 0.2, 5.32, ZF, 6.0, ZM, 'metal', 0x8e9496);
  caja(0.2, W - 0.2, 5.94, 6.04, ZM - 0.15, ZM + 0.15, 'metal', 0x787e80);
  for (let i = 0; i < 5; i++) {
    const x = 2 + i * 3.3;
    inclinado(x, x + 0.8, 5.42, 1.2, 5.98, 8.6, 'liso', 0xd5dcd8);
    inclinado(x, x + 0.8, 5.42, 17.1, 5.98, 9.8, 'liso', 0xd5dcd8);
  }

  // ---------- chequered banners on poles ----------
  for (const x of [3, 8.6, 14.2]) {
    caja(x - 0.04, x + 0.04, 5.3, 9.1, 0.27, 0.35, 'metal', 0x44474b);
    const P = (u, v) => [x + 0.5 * u, 6.85 + 2.15 * v - 0.25 * u, 0.31 + 0.72 * u];
    const NX = 4, NY = 9;
    for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
      cuad(P(i / NX, j / NY), P((i + 1) / NX, j / NY), P((i + 1) / NX, (j + 1) / NY), P(i / NX, (j + 1) / NY),
        'liso', (i + j) % 2 ? 0xc3c6c8 : 0x666b70);
    }
    // diagonal brace down to the parapet
    cuad([x + 0.6, 6.28, 0.2], [x + 0.66, 6.28, 0.2], [x + 0.04, 6.95, 0.31], [x - 0.02, 6.95, 0.31], 'metal', 0x44474b);
  }

  // ---------- rear facade; the sides are blank party walls ----------
  rejilla(1, 17, 3.3, 4.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, { vidrio: 0x3b474d, marco: 0x4a4d50, nx: 3, saliente: 0.05 });
  }, { margenX: 0.5, margenY: 0 });
  pano('fondo', 8.3, 9.4, 0, 2.2, D, 'metal', 0x4a4d50);
}
