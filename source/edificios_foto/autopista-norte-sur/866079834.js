export const medidas = { ancho: 13.4, fondo: 25.1, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.4, D = 25.1, F = 1.2; // F: glazed wall plane, set back behind the truss
  const ROJO = 0xa3202a, BLANCO = 0xe4e5e3, GRIS = 0x9b9f9f, CLARO = 0xc9cbc8, ACERO = 0xd3d5d3;
  const OSCURO = 0x24272a, CONC = 0xb0ada5, VID = 0x51616a, VIDALTO = 0x7d8d92;

  // ---------- main volumes ----------
  caja(0.05, 10, 0, 8.6, F, D - 0.05, 'concreto', CONC);
  caja(10, 13.35, 2.9, 8.6, F, D - 0.05, 'concreto', CONC);
  caja(10, 13.35, 0, 2.9, 6, D - 0.05, 'concreto', 0x8a8986);
  caja(13.05, 13.35, 0, 2.9, F, 6, 'concreto', CONC);

  // ---------- barrel vault ----------
  const rise = 2.55, spring = 8.75, half = W / 2;
  const R = (half * half + rise * rise) / (2 * rise);
  const h = x => {
    const d = x - half;
    return Math.min(11.3, spring + Math.sqrt(Math.max(0, R * R - d * d)) - (R - rise));
  };
  const N = 28, zR = -0.18;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N, ha = h(a), hb = h(b);
    const lucernario = i === 7 || i === 20;
    for (let k = 0; k < 4; k++) {
      const z0 = zR + (D - zR) * k / 4, z1 = zR + (D - zR) * (k + 1) / 4;
      const c = lucernario && k > 0 ? 0xd9dfdc : (i % 2 ? 0xb4b8b8 : 0xabb0b0);
      cuad([a, ha, z0], [b, hb, z0], [b, hb, z1], [a, ha, z1], 'metal', c);
    }
    // curved edge trim and its soffit
    cuad([a, ha - 0.28, zR], [b, hb - 0.28, zR], [b, hb, zR], [a, ha, zR], 'liso', 0xa9aba6);
    cuad([a, ha - 0.28, zR], [b, hb - 0.28, zR], [b, hb - 0.28, 0], [a, ha - 0.28, 0], 'liso', 0x85878a);
    // front and rear gables
    cuad([a, 8.55, 0], [b, 8.55, 0], [b, hb, 0], [a, ha, 0], 'liso', i % 2 ? 0xd2d3cf : 0xc6c8c5);
    cuad([a, 8.55, D], [b, 8.55, D], [b, hb, D], [a, ha, D], 'liso', i % 2 ? 0xbfc1be : 0xb6b9b7);
    if (i > 0 && ha - 0.28 > 8.75) caja(a - 0.035, a + 0.035, 8.6, ha - 0.2, -0.07, 0.01, 'liso', 0xe0e1dd);
  }
  caja(0, W, 8.5, 8.7, 0, F + 0.05, 'metal', 0x777b7d);
  caja(0, W, 8.5, 8.72, F, D, 'metal', 0x979b9b);
  caja(0, 0.3, 8.1, 8.7, 0, F + 0.05, 'liso', 0xb9bab5);
  caja(W - 0.3, W, 8.1, 8.7, 0, F + 0.05, 'liso', 0xb9bab5);

  // ---------- upper facade: grey, red, glass and louvre bands ----------
  const x0 = 0.35, x1 = 13.05, nb = 9, bw = (x1 - x0) / nb;
  pano('frente', x0, x1, 4.25, 4.9, F - 0.02, 'liso', 0x7f898b);
  caja(x0, x1, 4.9, 6.0, F - 0.05, F, 'liso', ROJO);
  pano('frente', x0, x1, 7.3, 8.5, F - 0.02, 'liso', OSCURO);
  for (let k = 0; k < 7; k++) {
    const y = 7.38 + k * 0.16;
    caja(x0, x1, y, y + 0.05, F - 0.08, F, 'metal', 0x4a4e50);
  }
  pano('frente', x0, x1, 5.44, 5.46, F - 0.06, 'liso', 0x7d1820);
  rejilla(x0, x1, 6.0, 7.3, nb, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: VIDALTO, marco: GRIS, grosor: 0.05, saliente: 0.05});
    const m = (a0 + a1) / 2;
    pano('frente', m - 0.008, m + 0.008, 4.9, 6.0, F - 0.06, 'liso', 0x7d1820);
  });
  for (let i = 0; i <= nb; i++) {
    const x = x0 + i * bw;
    caja(x - 0.03, x + 0.03, 4.25, 8.5, F - 0.13, F, 'metal', 0xb3b7b7);
  }
  [1, 5, 8].forEach(i => {
    const x = x0 + i * bw;
    caja(x - 0.12, x + 0.12, 5.98, 6.1, F - 0.4, F - 0.1, 'metal', 0xf4f4ee);
  });
  // edge columns
  [[0, x0], [x1, W]].forEach(([a, b]) => {
    caja(a, b, 0, 6.0, F - 0.12, F + 0.05, 'liso', ROJO);
    caja(a, b, 6.0, 8.5, F - 0.12, F + 0.05, 'liso', GRIS);
  });

  // ---------- exposed steel truss ----------
  const yb = 7.45, yt = 8.45, np = 8, pw = (W - 0.2) / np, t = 0.04;
  caja(0.05, W - 0.05, yb - 0.05, yb + 0.05, 0, 0.1, 'metal', ACERO);
  caja(0.05, W - 0.05, yt - 0.05, yt + 0.07, 0, 0.1, 'metal', ACERO);
  for (let i = 0; i <= np; i++) {
    const x = 0.1 + i * pw;
    caja(x - 0.04, x + 0.04, yb, yt, 0.01, 0.09, 'metal', ACERO);
    caja(x - 0.03, x + 0.03, yb - 0.03, yb + 0.03, 0.05, F, 'metal', 0xb8bbba);
    if (i < np) {
      const up = i % 2 === 0, ya = up ? yt : yb, yc = up ? yb : yt;
      cuad([x, ya - t, 0.05], [x + pw, yc - t, 0.05], [x + pw, yc + t, 0.05], [x, ya + t, 0.05], 'metal', ACERO);
      cuad([x, yb, 0.08], [x + 0.06, yb, 0.08], [x + pw, yb, F], [x + pw - 0.06, yb, F], 'metal', 0xa9adad);
    }
  }

  // ---------- D1 logo ----------
  const lx = 5.35, ly = 6.85, ls = 1.7;
  caja(lx, lx + ls, ly, ly + ls, -0.2, 0.02, 'liso', 0xeeeeec);
  pano('frente', lx + 0.07, lx + ls - 0.07, ly + 0.07, ly + ls - 0.07, -0.21, 'liso', 0xc5162a);
  const P = (q, z) => [lx + q[0] * ls, ly + q[1] * ls, z];
  const ext = [[.10,.88],[.42,.86],[.60,.72],[.68,.50],[.62,.28],[.45,.14],[.20,.10],[.15,.50]];
  const int = [[.28,.70],[.40,.69],[.47,.60],[.50,.48],[.47,.36],[.40,.29],[.33,.28],[.30,.50]];
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    cuad(P(ext[i], -0.22), P(ext[j], -0.22), P(int[j], -0.22), P(int[i], -0.22), 'liso', 0xffffff);
  }
  const C = [0.73, 0.62], disco = (r, z, col) => {
    const pt = k => P([C[0] + r * Math.cos(k * Math.PI / 6), C[1] + r * Math.sin(k * Math.PI / 6)], z);
    for (let k = 0; k < 12; k += 2) cuad(P(C, z), pt(k), pt(k + 1), pt(k + 2), 'liso', col);
  };
  disco(0.19, -0.23, 0xc5162a);
  disco(0.165, -0.24, 0xf2b52c);
  cuad(P([.71,.52], -0.25), P([.77,.52], -0.25), P([.77,.73], -0.25), P([.71,.73], -0.25), 'liso', 0x24458f);
  cuad(P([.65,.66], -0.25), P([.71,.66], -0.25), P([.71,.73], -0.25), P([.69,.73], -0.25), 'liso', 0x24458f);

  // ---------- ground floor shopfront ----------
  const G = F - 0.08;
  caja(x0, 10, 0, 0.9, G, F, 'liso', 0xd4d4d0);
  caja(x0, 10, 0.9, 4.25, G, F, 'liso', BLANCO);
  caja(x0, 4.5, 0.86, 0.96, G - 0.1, F, 'liso', BLANCO);
  [[0.35, 0.47], [4.4, 4.65], [9.8, 10.05]].forEach(([a, b]) =>
    caja(a, b, 0, 4.25, G - 0.1, F, 'liso', BLANCO));
  caja(x0, 10, 3.2, 3.38, G - 0.07, F, 'liso', BLANCO);
  caja(x0, x1, 4.2, 4.32, G - 0.12, F, 'liso', 0xc4c8c8);
  for (let i = 0; i < 10; i++)
    pano('frente', 1.4 + i * 0.3, 1.7 + i * 0.3, 0.72, 0.85, G - 0.01, 'liso', i % 2 ? 0xe0ad23 : 0x222222);

  // left section
  const op = {vidrio: VID, marco: BLANCO, grosor: 0.06};
  [[0.5, 1.2], [1.25, 2.4], [2.45, 3.6], [3.65, 4.38]].forEach(([a, b]) =>
    ventana('frente', a, b, 0.97, 3.18, G, op));
  rejilla(0.5, 4.38, 3.4, 4.18, 3, 1, (a, b, c, d) => ventana('frente', a + 0.02, b - 0.02, c, d, G, op));
  [[1.42, 0xb9332f, 'TU TIENDA D1'], [2.62, 0x2b2d30, 'AHORRA MAS']].forEach(([a, c, txt]) => {
    pano('frente', a, a + 0.8, 1.85, 3.0, G - 0.07, 'liso', c);
    pano('frente', a + 0.06, a + 0.74, 1.93, 2.55, G - 0.08, 'liso', 0xc9b9a4);
    aviso('frente', a + 0.06, a + 0.74, 2.65, 2.92, G - 0.08, txt, {fondo: c, tinta: 0xffffff});
  });

  // central section with sliding entrance
  [[4.68, 5.42], [5.46, 6.2], [7.72, 8.36], [8.4, 9.06], [9.1, 9.78]].forEach(([a, b]) =>
    ventana('frente', a, b, 0.95, 3.18, G, op));
  ventana('frente', 6.25, 7.67, 0.9, 3.18, G, {vidrio: 0x3d4a50, marco: 0xd9dbda, grosor: 0.08, nx: 2});
  rejilla(4.68, 9.78, 3.4, 4.18, 4, 1, (a, b, c, d) => ventana('frente', a + 0.02, b - 0.02, c, d, G, op));
  pano('frente', 4.95, 5.18, 1.85, 2.2, G - 0.07, 'liso', 0xf0ead2);
  aviso('frente', 6.36, 6.9, 1.8, 2.3, G - 0.08, 'ENTRADA', {fondo: 0x58ad3b, tinta: 0xffffff});
  aviso('frente', 6.36, 6.9, 1.5, 1.7, G - 0.08, 'EMPUJE', {fondo: 0xc92a30, tinta: 0xffffff});

  // ---------- parking bay ----------
  rejilla(10.07, 13.03, 3.72, 4.2, 2, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, F, {vidrio: VID, marco: GRIS, grosor: 0.05}));
  caja(10.05, 13.05, 2.85, 3.7, G, F + 0.05, 'liso', 0xcf2f33);
  aviso('frente', 10.12, 10.85, 2.93, 3.62, G - 0.02, 'P', {fondo: 0xcf2f33, tinta: 0xffffff});
  aviso('frente', 10.9, 13.0, 2.93, 3.62, G - 0.02, 'PARQUEADERO EXCLUSIVO PARA CLIENTES', {fondo: 0xcf2f33, tinta: 0xffffff});
  pano('frente', 10, 13.05, 0, 2.9, 5.98, 'liso', 0x4c4f51);
  baranda('frente', 10.02, 13.04, 0, 4, {alto: 2.6, color: 0x4b4f52, cada: 0.16});
  caja(10, 13.05, 2.55, 2.9, 3.95, 4.05, 'metal', 0x4b4f52);

  // ---------- entrance platform and ramp ----------
  const zf = -1.4, zb = 0.1, rx0 = 6.4, rx1 = 12.2, PL = 0.9;
  caja(5.2, 10, 0, PL, zb, G, 'concreto', 0xbcbab3);
  caja(5.2, rx0, 0, PL, zf, zb, 'concreto', 0xbcbab3);
  cuad([rx0, PL, zf], [rx1, 0.03, zf], [rx1, 0.03, zb], [rx0, PL, zb], 'concreto', 0xa5a39c);
  [zf, zb].forEach(z =>
    cuad([rx0, 0, z], [rx1, 0, z], [rx1, 0.03, z], [rx0, PL, z], 'concreto', 0xc6c4bd));
  cuad([rx1, 0, zf], [rx1, 0, zb], [rx1, 0.03, zb], [rx1, 0.03, zf], 'concreto', 0xc6c4bd);
  const ry = x => PL + (0.03 - PL) * (x - rx0) / (rx1 - rx0);
  [zf + 0.06, zb - 0.06].forEach(z => {
    for (let i = 0; i <= 5; i++) {
      const x = rx0 + 0.04 + (rx1 - rx0 - 0.08) * i / 5;
      caja(x - 0.025, x + 0.025, Math.max(0, ry(x) - 0.04), ry(x) + 0.97, z - 0.025, z + 0.025, 'metal', ACERO);
    }
    [0.3, 0.52, 0.74, 0.95].forEach(k => {
      const g = k > 0.9 ? 0.03 : 0.018;
      cuad([rx0, PL + k - g, z], [rx1, 0.03 + k - g, z], [rx1, 0.03 + k + g, z], [rx0, PL + k + g, z], 'metal', ACERO);
      cuad([rx0, PL + k + g, z - 0.02], [rx1, 0.03 + k + g, z - 0.02], [rx1, 0.03 + k + g, z + 0.02], [rx0, PL + k + g, z + 0.02], 'metal', ACERO);
    });
  });
  const tubo = (a, b, ya, za, zc) => caja(a, b, ya, ya + 0.045, za, zc, 'metal', ACERO);
  [0.3, 0.52, 0.74, 0.95].forEach(k => {
    tubo(5.24, rx0 + 0.05, PL + k, zf + 0.04, zf + 0.085);
    tubo(5.24, 5.285, PL + k, zf + 0.04, G);
    tubo(rx0, 9.96, PL + k, zb + 0.06, zb + 0.105);
    tubo(9.915, 9.96, PL + k, zb + 0.06, G);
  });
  [[5.26, zf + 0.06], [5.26, -0.6], [5.26, 0.2], [7.3, zb + 0.08], [8.2, zb + 0.08], [9.1, zb + 0.08], [9.94, zb + 0.08]].forEach(([x, z]) =>
    caja(x - 0.025, x + 0.025, PL, PL + 0.99, z - 0.025, z + 0.025, 'metal', ACERO));

  // ---------- low boundary wall on the left ----------
  caja(0, 0.22, 0, 2.3, 0.6, G, 'concreto', 0xb5b4ae);
  [0, 0.22].forEach(x =>
    cuad([x, 0, -1.4], [x, 0, 0.6], [x, 1.75, 0.6], [x, 0.95, -1.4], 'concreto', 0xa3a39e));
  inclinado(0, 0.22, 0.95, -1.4, 1.75, 0.6, 'concreto', 0xc2c1bb);
  pano('frente', 0, 0.22, 0, 0.95, -1.4, 'concreto', 0xcfcec9);

  // ---------- party walls: structural bays ----------
  for (let i = 0; i <= 6; i++) {
    const z = F + 0.1 + i * (D - F - 0.5) / 6;
    caja(0, 0.1, 0, 8.55, z, z + 0.3, 'concreto', 0x9d9b94);
    caja(W - 0.1, W, 0, 8.55, z, z + 0.3, 'concreto', 0x9d9b94);
  }
  [4.3, 7.3].forEach(y => {
    caja(0.01, 0.1, y, y + 0.25, F + 0.1, D - 0.1, 'concreto', 0xa5a39c);
    caja(W - 0.1, W - 0.01, y, y + 0.25, F + 0.1, D - 0.1, 'concreto', 0xa5a39c);
  });

  // ---------- rear ----------
  const B = D - 0.05;
  for (let i = 0; i <= 4; i++) {
    const x = i * (W - 0.3) / 4;
    caja(x, x + 0.3, 0, 8.55, B - 0.05, D, 'concreto', 0x9d9b94);
  }
  rejilla(0.3, W - 0.3, 6.0, 7.2, 4, 1, (a, b, c, d) =>
    ventana('fondo', a + 0.45, b - 0.45, c, d, B, {vidrio: VID, marco: GRIS, saliente: 0.04, nx: 3}));
  pano('fondo', 4.2, 6.2, 0, 2.8, B + 0.02, 'metal', 0x73787a);
  pano('fondo', 8, 9, 0, 2.2, B + 0.02, 'metal', 0x5d6365);
}
