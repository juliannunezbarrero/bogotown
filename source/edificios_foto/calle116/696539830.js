export const medidas = { ancho: 61, fondo: 35.3, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9c88f, CREMA2 = 0xe0d19c, LAD = 0xa8623f, LAD2 = 0x99563a;
  const VINO = 0x6e2c2d, MARCO = 0x5c3226, SOF = 0xc9c1aa, GRIS = 0x8b8780, ROJO = 0x8c2f28;
  const VID = [0x5d686e, 0x9aa1a1, 0x77838a, 0xb4b6b0, 0x4b555b, 0x8a959b, 0xa7a8a0];
  const vid = (i, j) => VID[(i * 5 + j * 3 + i * j) % 7];
  const L = 0.15, R = 60.8, RB = 60.35;
  const PB = 3.45, TOP = 14.7, ROOF = 15.7, PAR = 16.1;
  const W = 1.1, Z1 = 12.5, B0 = 22.9, WB = 34.2;
  const FL = [0, 1, 2, 3].map(k => 4.65 + 2.8 * k);
  const HV = 1.62;
  const BAYS = [4.0, 19.3, 34.6, 49.9];

  // ---------- main volumes ----------
  caja(L, R, PB, ROOF, W, Z1, 'liso', CREMA);
  caja(L, R, 0, PB, 3.3, Z1, 'ladrillo', LAD2);
  caja(L, RB, PB, ROOF, B0, WB, 'liso', CREMA);
  caja(L, RB, 0, PB, B0, WB, 'ladrillo', LAD2);
  // connecting body, stepped along the oblique edges of the lot
  const MH = 15.4;
  caja(10.3, 50.1, 0, MH, Z1, B0, 'liso', CREMA);
  const pasosD = [[12.5, 14.5, 53.1], [14.5, 16.2, 51.6], [19.6, 21.3, 52.0], [21.3, 22.9, 54.0]];
  const pasosI = [[12.5, 14.5, 7.5], [14.5, 16.0, 9.0], [19.2, 21.0, 8.6], [21.0, 22.9, 6.8]];
  pasosD.forEach(([a, b, x], i) => {
    caja(50.1, x, 0, MH, a, b, 'liso', i % 2 ? CREMA2 : CREMA);
    FL.forEach((y, k) => ventana('der', a + 0.35, b - 0.3, y, y + 1.4, x, {vidrio: vid(i, k), marco: MARCO, nx: 2}));
    ventana('der', a + 0.35, b - 0.3, 1.1, 2.5, x, {vidrio: 0x4b555b, marco: MARCO, nx: 2});
  });
  pasosI.forEach(([a, b, x], i) => {
    caja(x, 10.3, 0, MH, a, b, 'liso', i % 2 ? CREMA2 : CREMA);
    FL.forEach((y, k) => ventana('izq', a + 0.35, b - 0.3, y, y + 1.4, x, {vidrio: vid(i + 2, k), marco: MARCO, nx: 2}));
  });
  FL.forEach((y, k) => {
    ventana('der', 16.7, 19.1, y, y + 1.4, 50.1, {vidrio: vid(3, k), marco: MARCO, nx: 3});
    ventana('izq', 16.5, 18.7, y, y + 1.4, 10.3, {vidrio: vid(4, k), marco: MARCO, nx: 3});
    // faces looking into the side courts
    [[1.8, 4.2], [56.6, 59.0]].forEach(([a, b], i) => {
      ventana('fondo', a, b, y, y + 1.4, Z1, {vidrio: vid(i, k), marco: MARCO, nx: 2});
      ventana('frente', a, b, y, y + 1.4, B0, {vidrio: vid(i + 3, k), marco: MARCO, nx: 2});
    });
  });

  // ---------- long facades (front and back) ----------
  const fachada = (cara, w, s, xr) => {
    const bx = (x0, x1, y0, y1, d0, d1, m, c) =>
      caja(x0, x1, y0, y1, Math.min(w + s * d0, w + s * d1), Math.max(w + s * d0, w + s * d1), m, c);
    // maroon fascia and its soffit
    bx(L, xr, TOP, PAR, 0, 0.9, 'liso', VINO);
    bx(L, xr, PAR, PAR + 0.07, -0.15, 0.95, 'metal', 0x4a2525);
    cuad([L, TOP - 0.01, w], [xr, TOP - 0.01, w], [xr, TOP - 0.01, w + s * 0.9], [L, TOP - 0.01, w + s * 0.9], 'liso', SOF);
    // brick end fins
    bx(L, 1.05, 0, TOP, 0, 0.75, 'ladrillo', LAD);
    bx(xr - 0.9, xr, 0, TOP, 0, 0.75, 'ladrillo', LAD);
    // end window columns
    FL.forEach((y, k) => {
      ventana(cara, 1.45, 3.2, y + 0.1, y + 1.5, w, {vidrio: vid(1, k), marco: MARCO, nx: 2});
      ventana(cara, 58.35, 59.1, y, y + 1.5, w, {vidrio: vid(6, k), marco: MARCO});
    });
    BAYS.forEach((b, i) => {
      // projecting brick bay
      bx(b, b + 7.2, 4.4, TOP, 0, 0.16, 'ladrillo', LAD);
      bx(b - 0.05, b + 7.25, 4.3, 4.42, 0, 0.24, 'ladrillo', LAD2);
      // cream pilaster dividing the bay
      bx(b + 3.38, b + 3.82, PB, TOP, 0, 0.26, 'liso', CREMA2);
      FL.forEach((y, k) => {
        const p = w + s * 0.16;
        ventana(cara, b + 0.2, b + 3.3, y, y + HV, p, {vidrio: vid(i * 2, k), marco: MARCO, nx: 3, grosor: 0.08});
        ventana(cara, b + 3.9, b + 7.0, y, y + HV, p, {vidrio: vid(i * 2 + 1, k), marco: MARCO, nx: 3, grosor: 0.08});
        if (i < 3) {
          ventana(cara, b + 8.25, b + 10.3, y + 0.08, y + 1.5, w, {vidrio: vid(i + 3, k), marco: MARCO, nx: 2});
          ventana(cara, b + 12.0, b + 14.05, y + 0.08, y + 1.5, w, {vidrio: vid(i + 5, k), marco: MARCO, nx: 2});
        }
      });
    });
    // construction joint / downpipe at mid length
    bx(30.88, 30.98, PB, TOP, 0, 0.07, 'liso', 0xc4b47e);
  };
  fachada('frente', W, -1, R);
  fachada('fondo', WB, 1, RB);

  // window guards seen on the first floor and one French railing
  const reja = (a0, a1, y0, y1, p) => {
    for (let i = 1; i < 8; i++) {
      const x = a0 + (a1 - a0) * i / 8;
      pano('frente', x - 0.015, x + 0.015, y0, y1, p, 'metal', 0xd2cfc4);
    }
    for (let j = 1; j < 6; j++) {
      const y = y0 + (y1 - y0) * j / 6;
      pano('frente', a0, a1, y - 0.015, y + 0.015, p, 'metal', 0xd2cfc4);
    }
  };
  reja(7.95, 10.95, FL[0] + 0.05, FL[0] + HV - 0.05, W - 0.23);
  reja(12.3, 14.25, FL[0] + 0.12, FL[0] + 1.46, W - 0.07);
  reja(46.65, 48.6, FL[0] + 0.12, FL[0] + 1.46, W - 0.07);
  baranda('frente', 4.25, 7.25, FL[2], W - 0.24, {alto: 0.6, color: 0x4a3a32, cada: 0.25});
  // for-sale signs in the windows
  aviso('frente', 35.2, 36.1, FL[2] + 0.45, FL[2] + 1.05, W - 0.24, 'SE VENDE', {fondo: 0xe8e8e4, tinta: 0x444444});
  aviso('frente', 36.7, 37.5, FL[2] + 0.6, FL[2] + 1.2, W - 0.24, 'SE VENDE', {fondo: 0xe8e8e4, tinta: 0x444444});
  aviso('frente', 51.7, 52.8, FL[1] + 0.6, FL[1] + 1.25, W - 0.24, 'SE VENDE', {fondo: 0xf0f0ec, tinta: 0xb02a2a});

  // ---------- recessed ground floor, main street ----------
  cuad([L, PB - 0.01, W], [R, PB - 0.01, W], [R, PB - 0.01, 3.3], [L, PB - 0.01, 3.3], 'liso', SOF);
  const cols = [7.6, 15.2, 22.9, 30.5, 38.2, 45.8, 53.5];
  cols.forEach(c => caja(c - 0.36, c + 0.36, 0, PB + 0.12, W - 0.1, W + 0.65, 'ladrillo', LAD));
  caja(L, 1.05, 0, PB, W, 2.0, 'ladrillo', LAD);
  caja(R - 0.9, R, 0, PB, W, 2.0, 'ladrillo', LAD);

  const lim = [L, ...cols, R];
  const G = 3.3;
  const letreros = [
    ['SUPERMERCADO', 0x2f6b3a, 0xf2e9b0], ['FRUTAS Y VERDURAS', 0x8e2d2a, 0xf5e6b8],
    ['', 0x3c3430, 0xffffff], ['SUPER', 0x7a2348, 0xffffff],
    ['', 0x4b2c2a, 0xffffff], ['', 0x5a2430, 0xffffff],
    ['Banco AV Villas', 0xa02630, 0xffffff], ['AVAL', 0xa02630, 0xffffff]
  ];
  for (let i = 0; i < 8; i++) {
    const a = lim[i] + 0.1, b = lim[i + 1] - 0.1, m = (a + b) / 2;
    const [t, f, ti] = letreros[i];
    // sign band
    caja(a, b, 2.65, 3.3, G - 0.15, G, 'liso', f);
    if (t) aviso('frente', i === 7 ? b - 2.6 : m - 2.2, i === 7 ? b - 0.4 : m + 2.2, 2.72, 3.22, G - 0.17, t, {fondo: f, tinta: ti});
    if (i < 2) {
      // supermarket: cream wall with fruit posters and a glazed entrance
      pano('frente', a, b, 0, 2.65, G - 0.02, 'liso', 0xd8c58c);
      const c0 = i === 0 ? 1.4 : a + 0.4;
      for (let q = 0; q < 2; q++) {
        const x = c0 + q * 2.15;
        caja(x, x + 2.0, 1.05, 2.45, G - 0.08, G, 'liso', q ? 0xc9502f : 0xd8a548);
        for (let r = 0; r < 4; r++) {
          pano('frente', x + 0.15 + r * 0.45, x + 0.5 + r * 0.45, 1.2, 1.55 + (r % 2) * 0.2, G - 0.09, 'liso', [0xa92a24, 0x5f8a34, 0xe0b53a, 0x7b2f45][(r + q) % 4]);
        }
      }
      ventana('frente', b - 2.1, b - 0.15, 0.05, 2.55, G - 0.02, {vidrio: 0x3b4246, marco: 0x4a2f28, nx: 2});
    } else if (i === 2) {
      ventana('frente', a, b, 0.45, 2.6, G, {vidrio: 0x39434a, marco: 0x2f2b29, nx: 6});
      for (let q = 1; q < 24; q++) {
        const x = a + (b - a) * q / 24;
        pano('frente', x - 0.02, x + 0.02, 0.45, 2.6, G - 0.08, 'metal', 0x2a2a2a);
      }
    } else if (i === 3) {
      ventana('frente', a, m, 0.1, 2.6, G, {vidrio: 0x4a555c, marco: 0x4a2f28, nx: 3});
      caja(m + 0.1, b, 0, 2.6, G - 0.06, G, 'metal', 0x8d8a86);
      for (let q = 1; q < 9; q++) pano('frente', m + 0.1, b, q * 0.28, q * 0.28 + 0.03, G - 0.07, 'metal', 0x66635f);
    } else {
      // raised red terrace, shop glass, steps and tubular railings
      caja(a, b, 0, 0.5, 2.1, G, 'liso', ROJO);
      const e = i % 2 ? b - 1.8 : a + 0.3;
      ventana('frente', a, e - 0.05, 0.6, 2.6, G, {vidrio: 0x46525a, marco: 0x4a2f28, nx: i % 2 ? 4 : 1});
      ventana('frente', e, e + 1.5, 0.5, 2.6, G, {vidrio: 0x2f383d, marco: 0x4a2f28, nx: 2});
      ventana('frente', e + 1.55, b, 0.6, 2.6, G, {vidrio: 0x46525a, marco: 0x4a2f28, nx: i % 2 ? 1 : 4});
      for (let q = 0; q < 2; q++) caja(e, e + 1.5, 0, 0.34 - q * 0.17, 1.8 - q * 0.3, 2.1, 'concreto', 0x9a5a48);
      if (i % 2) baranda('frente', a + 0.3, e - 0.05, 0.5, 2.18, {alto: 0.9, color: 0x9a5136, cada: 0.9});
      else baranda('frente', e + 1.55, b - 0.3, 0.5, 2.18, {alto: 0.9, color: 0x9a5136, cada: 0.9});
      if (i === 4) {
        caja(b - 3.0, b - 1.3, 0.8, 2.4, G - 0.09, G, 'liso', 0xeeeae6);
        pano('frente', b - 2.6, b - 1.7, 1.2, 2.0, G - 0.1, 'liso', 0x35262a);
      }
    }
  }
  // back facade ground floor
  cuad([L, PB - 0.01, WB], [RB, PB - 0.01, WB], [RB, PB - 0.01, WB + 0.01], [L, PB - 0.01, WB + 0.01], 'liso', SOF);
  for (let i = 0; i < 8; i++) {
    const a = Math.max(lim[i], 1.05) + 0.8, b = Math.min(lim[i + 1], 59.4) - 0.8;
    if (i === 3) ventana('fondo', a, b, 0.05, 2.6, WB, {vidrio: 0x39434a, marco: MARCO, nx: 4});
    else ventana('fondo', a, b, 1.0, 2.6, WB, {vidrio: 0x56626a, marco: MARCO, nx: 4});
  }

  // ---------- side facades ----------
  const lateral = (cara, p, s, zf) => {
    const rng = (a, b) => { const u = zf(a), v = zf(b); return [Math.min(u, v), Math.max(u, v)]; };
    const q = p + s * 0.08;
    const cx = (z0, z1, y0, y1, d, m, c) => caja(Math.min(p, p + s * d), Math.max(p, p + s * d), y0, y1, z0, z1, m, c);
    // brick strip with arched head
    const [a, b] = rng(2.5, 5.3);
    const zc = (a + b) / 2, ys = 13.75;
    cx(a, b, 4.4, ys, 0.08, 'ladrillo', LAD);
    const arco = (r, x, m, c) => {
      const N = 12;
      for (let i = 0; i < N; i += 2) {
        const P = k => [x, ys + r * Math.sin(Math.PI * k / N), zc + r * Math.cos(Math.PI * k / N)];
        cuad([x, ys, zc], P(i), P(i + 1), P(i + 2), m, c);
      }
    };
    arco(1.4, q, 'ladrillo', LAD);
    arco(1.14, q + s * 0.02, 'liso', MARCO);
    arco(1.06, q + s * 0.04, 'vidrio', 0x77838a);
    FL.forEach((y, k) => {
      ventana(cara, a + 0.27, b - 0.27, y, k === 3 ? ys : y + HV, q, {vidrio: vid(2, k), marco: MARCO, nx: 2, saliente: 0.05});
      // paired small windows with a brick strip
      const [c, d] = rng(8.0, 8.85);
      ventana(cara, c, d, y + 0.5, y + 1.5, p, {vidrio: vid(4, k), marco: MARCO});
      const [e, f] = rng(9.1, 10.0);
      cx(e, f, y - 0.65, y + 1.6, 0.05, 'ladrillo', LAD);
      ventana(cara, e + 0.05, f - 0.05, y + 0.3, y + 1.5, p + s * 0.05, {vidrio: vid(5, k), marco: MARCO});
    });
    // ground floor
    const [g, h] = rng(4.4, 7.2);
    ventana(cara, g, h, 1.0, 2.6, p, {vidrio: 0x46525a, marco: MARCO, nx: 3});
    const [g2, h2] = rng(8.2, 10.8);
    ventana(cara, g2, h2, 1.0, 2.6, p, {vidrio: 0x46525a, marco: MARCO, nx: 3});
  };
  lateral('der', R, 1, z => z);
  lateral('izq', L, -1, z => z);
  lateral('der', RB, 1, z => 35.3 - z);
  lateral('izq', L, -1, z => 35.3 - z);
  aviso('der', 5.0, 8.6, 2.72, 3.25, R + 0.05, 'Banco AV Villas', {fondo: 0xa02630, tinta: 0xffffff});
  caja(R, R + 0.04, 2.72, 3.25, 5.0, 8.6, 'liso', 0xa02630);

  // ---------- roofs and parapets ----------
  techo(L, R, W, Z1, ROOF + 0.02, 'concreto', GRIS);
  techo(L, RB, B0, WB, ROOF + 0.02, 'concreto', GRIS);
  techo(10.3, 50.1, Z1, B0, MH + 0.02, 'concreto', 0x837f78);
  const pret = (x0, x1, z0, z1, y0, y1) => caja(x0, x1, y0, y1, z0, z1, 'liso', CREMA2);
  pret(L, L + 0.25, W, Z1, ROOF, 16.3);
  pret(R - 0.25, R, W, Z1, ROOF, 16.3);
  pret(L + 0.25, R - 0.25, Z1 - 0.25, Z1, ROOF, PAR);
  pret(L, L + 0.25, B0, WB, ROOF, 16.3);
  pret(RB - 0.25, RB, B0, WB, ROOF, 16.3);
  pret(L + 0.25, RB - 0.25, B0, B0 + 0.25, ROOF, PAR);
  // chimneys in a regular row
  for (let i = 0; i < 8; i++) {
    const x = 4.2 + 7.5 * i;
    [2.6, 32.4].forEach(z => {
      caja(x - 0.32, x + 0.32, ROOF, 16.85, z - 0.32, z + 0.32, 'liso', CREMA);
      caja(x - 0.24, x + 0.24, 16.85, 17.0, z - 0.24, z + 0.24, 'liso', 0x5b5145);
      caja(x - 0.45, x + 0.45, 17.0, 17.14, z - 0.45, z + 0.45, 'concreto', 0xc2b27c);
    });
  }
  // stair and tank housings
  [[13, 17], [28.5, 32.5], [43.5, 47.5]].forEach(([a, b]) => {
    caja(a, b, MH, 17.5, 15.5, 19.8, 'liso', CREMA);
    caja(a - 0.1, b + 0.1, 17.5, 17.6, 15.4, 19.9, 'concreto', GRIS);
    ventana('frente', a + 1.2, b - 1.2, 16.2, 17.1, 15.5, {vidrio: 0x77838a, marco: MARCO, nx: 2});
  });
  caja(53, 57, ROOF, 16.9, 7.5, 10.5, 'liso', CREMA);
  // rooftop aerial frame
  [22, 23.6, 25.2].forEach(x => caja(x, x + 0.05, ROOF, 17.1, 4.0, 4.05, 'metal', 0x77797a));
  caja(22, 25.25, 17.05, 17.1, 4.0, 4.05, 'metal', 0x77797a);
  caja(22, 25.25, 16.6, 16.64, 4.0, 4.05, 'metal', 0x77797a);
}
