export const medidas = { ancho: 12.1, fondo: 21.8, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1, B = 0xe8e8e5, B2 = 0xdededa, GR = 0x8b9092, AL = 0xb9bcba, VI = 0x66716f;
  const BL = 0xf4f4f2, ZM = 14, S = 3.35;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Massing ----------
  caja(0, W, S, 6.6, 0, ZM, 'liso', B);               // upper storey
  caja(0, W, 0, S, 2.4, ZM, 'liso', B);               // ground floor core
  caja(0, 5.25, 0, S, 1.3, 2.4, 'liso', B2);          // shop front volume
  caja(0, 0.5, 0, S, 0, 1.3, 'liso', B);              // left pier
  caja(4.95, 5.25, 0, S, 0, 1.3, 'liso', B);          // dividing wall
  caja(W - 0.2, W, 0, S, 0, 2.4, 'liso', B);          // right end wall
  caja(0.5, 4.95, 0, 0.1, 0, 1.3, 'concreto', 0xa08f7c);
  caja(5.25, W - 0.2, 0, 0.08, 0, 2.4, 'concreto', 0xa39a8c);
  soffit(0.5, 4.95, 0, 1.3, S - 0.01, 0xcfcfcb);
  soffit(5.25, W - 0.2, 0, 2.4, S - 0.01, 0xd6d6d2);
  // rear single-storey volume
  caja(0, W, 0, 3.3, ZM, 21.6, 'liso', B2);
  techo(0.15, W - 0.15, ZM, 21.45, 3.32, 'concreto', 0x8f8d87);
  caja(0, 0.15, 3.3, 3.7, ZM, 21.6, 'liso', B2);
  caja(W - 0.15, W, 3.3, 3.7, ZM, 21.6, 'liso', B2);
  caja(0.15, W - 0.15, 3.3, 3.7, 21.45, 21.6, 'liso', B2);

  // ---------- Parapet and roof ----------
  caja(0, W, 6.15, 7.2, -0.12, 0.15, 'liso', 0xe2e2df);
  soffit(0, W, -0.12, 0, 6.15, 0xbdbdb9);
  caja(0, W, 7.2, 7.26, -0.14, 0.18, 'concreto', 0xb5b3ad);
  caja(0, 0.15, 6.6, 7.2, 0.15, ZM, 'liso', B);
  caja(W - 0.15, W, 6.6, 7.2, 0.15, ZM, 'liso', B);
  caja(0.15, W - 0.15, 6.6, 7.2, ZM - 0.15, ZM, 'liso', B);
  techo(0.15, W - 0.15, 0.15, ZM - 0.15, 6.62, 'concreto', 0x96948e);
  // rooftop concrete tank housing
  caja(8.6, 10.6, 6.6, 8.05, 3.2, 5.4, 'concreto', 0xa7a59e);
  caja(8.5, 10.7, 8.05, 8.18, 3.1, 5.5, 'concreto', 0xb9b7b0);
  pano('frente', 9.05, 9.75, 7.35, 7.9, 3.18, 'liso', 0x6c6c69);

  // ---------- Upper windows ----------
  const y0 = 4.67, y1 = 6.13, yt = 5.68;
  const fija = (a, b) => ventana('frente', a, b, y0, y1, 0, {vidrio: VI, marco: AL, grosor: 0.05});
  const abatible = (a, b) => {
    ventana('frente', a, b, yt, y1, 0, {vidrio: VI, marco: AL, grosor: 0.05});
    ventana('frente', a, b, y0, yt, 0, {vidrio: 0x2c3233, marco: BL, grosor: 0.06});
    const n = Math.max(2, Math.round((b - a) / 0.13));
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.01, x + 0.01, y0 + 0.03, yt - 0.03, -0.05, 0, 'metal', BL);
    }
    for (let k = 1; k < 3; k++) {
      const y = y0 + (yt - y0) * k / 3;
      caja(a + 0.03, b - 0.03, y - 0.01, y + 0.01, -0.055, 0, 'metal', BL);
    }
  };
  abatible(0.85, 1.52); fija(1.52, 2.83); fija(2.83, 4.1); abatible(4.1, 4.75);
  abatible(5.68, 6.2); fija(6.2, 7.68); fija(7.68, 8.32);
  fija(9.2, 9.6); fija(9.6, 11.03); fija(11.03, 11.57);
  for (const s of [[0.8, 4.8], [5.63, 8.37], [9.15, 11.62]])
    caja(s[0], s[1], y0 - 0.06, y0, -0.08, 0, 'liso', 0xd0d0cc);

  // ---------- Market sign ----------
  caja(1.56, 3.78, 3.52, 3.98, -0.06, 0, 'liso', 0x9b7d5e);
  aviso('frente', 1.62, 2.68, 3.57, 3.93, -0.075, 'MARKET', {fondo: 0x9b7d5e, tinta: 0xffffff});
  aviso('frente', 2.74, 3.55, 3.61, 3.89, -0.08, 'Colombina', {fondo: 0x1d3f86, tinta: 0xffffff});
  cuad([3.55, 3.61, -0.08], [3.7, 3.75, -0.08], [3.7, 3.75, -0.08], [3.55, 3.89, -0.08], 'liso', 0x1d3f86);

  // ---------- Cedesnid IPS sign ----------
  const cx = 6.4, cy = 4.16, R = 0.42;
  const disco = (x, y, rx, ry, z, c) => {
    for (let i = 0; i < 8; i++) {
      const p = k => [x + rx * Math.cos(k * Math.PI / 8), y + ry * Math.sin(k * Math.PI / 8), z];
      cuad([x, y, z], p(2 * i), p(2 * i + 1), p(2 * i + 2), 'liso', c);
    }
  };
  disco(cx, cy, R, R, -0.02, 0x1f6fb5);
  disco(cx - 0.05, cy + 0.12, 0.27, 0.19, -0.03, 0x5fb53c);
  disco(cx + 0.06, cy - 0.12, 0.14, 0.2, -0.035, 0x5fb53c);
  aviso('frente', 6.93, 10.35, 3.76, 4.56, -0.02, 'Cedesnid', {fondo: B, tinta: 0x1f67ab});
  aviso('frente', 10.37, 11.6, 3.76, 4.56, -0.02, 'IPS', {fondo: B, tinta: 0x4fae38});
  aviso('frente', 5.75, 11.75, 3.47, 3.7, -0.02,
    'Fisioterapia · Fonoaudiología · Psicología · Medicina · T. Ocupacional', {fondo: B, tinta: 0x6d6a62});

  // ---------- Market shopfront (recessed) ----------
  const zs = 1.3;
  caja(0.5, 4.95, 2.85, S, 1.2, zs, 'metal', 0x85898a);      // rolled shutter lintel
  for (let i = 1; i < 5; i++)
    caja(0.5, 4.95, 2.85 + i * 0.1, 2.865 + i * 0.1, 1.185, 1.2, 'metal', 0x6d7173);
  pano('frente', 0.5, 1.14, 0.1, 2.85, zs - 0.01, 'metal', 0x777c7e);
  for (let i = 1; i < 14; i++)
    caja(0.5, 1.14, 0.1 + i * 0.195, 0.115 + i * 0.195, zs - 0.03, zs, 'metal', 0x62676a);
  const hoja = (a, b) => {
    caja(a, b, 0.1, 2.85, zs - 0.08, zs, 'metal', 0xa9aeaf);
    ventana('frente', a + 0.05, b - 0.05, 1.05, 2.75, zs - 0.08, {vidrio: 0x82999c, marco: 0xc8cbca, grosor: 0.05, saliente: 0.03});
    pano('frente', a + 0.1, b - 0.1, 0.2, 0.95, zs - 0.09, 'metal', GR);
    const u0 = a + 0.13, u1 = b - 0.13;
    pano('frente', u0, u1, 1.5, 2.6, zs - 0.12, 'liso', 0xd9ecef);
    pano('frente', u0, u1, 2.38, 2.6, zs - 0.13, 'liso', 0x2e8fc0);
    const col = [0xe7b93a, 0x3aa0c8, 0xd9583f, 0x63ae58, 0x3978b5, 0xe58f3a];
    rejilla(u0 + 0.03, u1 - 0.03, 1.55, 2.33, 2, 3, (p, q, r, s, i, j) =>
      pano('frente', p, q, r, s, zs - 0.13, 'liso', col[(i + j * 2) % 6]), {margenX: 0.03, margenY: 0.03});
  };
  hoja(1.16, 1.95); hoja(3.92, 4.78);
  pano('frente', 4.78, 4.95, 0.1, 2.85, zs - 0.01, 'metal', 0x777c7e);
  // dark open entrance
  pano('frente', 1.95, 3.92, 0.1, 2.85, zs - 0.01, 'liso', 0x1d1c1d);
  ventana('frente', 2.28, 3.66, 0.1, 2.72, zs - 0.02, {vidrio: 0x191b1d, marco: 0xdadcda, grosor: 0.05});
  // folded white security grilles
  for (const g of [[1.99, 2.26], [3.68, 3.9]]) {
    for (let i = 0; i < 4; i++) {
      const x = g[0] + (g[1] - g[0] - 0.025) * i / 3;
      caja(x, x + 0.025, 0.1, 2.75, zs - 0.12, zs, 'metal', BL);
    }
    for (let k = 0; k < 9; k++)
      caja(g[0], g[1], 0.2 + k * 0.31, 0.225 + k * 0.31, zs - 0.11, zs, 'metal', BL);
  }

  // ---------- Clinic entrance behind the gate ----------
  ventana('frente', 5.7, 7.0, 1.0, 2.7, 2.4, {vidrio: VI, marco: BL, nx: 2});
  ventana('frente', 7.5, 9.3, 0.08, 2.7, 2.4, {vidrio: 0x55605f, marco: BL, nx: 2});
  ventana('frente', 9.9, 11.5, 1.0, 2.7, 2.4, {vidrio: VI, marco: BL, nx: 2});

  // ---------- White gate ----------
  const g0 = 0.03, g1 = 0.08;
  const reja = (a, b, paso) => {
    caja(a, a + 0.08, 0, S, 0.01, 0.1, 'metal', BL);
    caja(b - 0.08, b, 0, S, 0.01, 0.1, 'metal', BL);
    for (const y of [0.12, 1.1, 2.2, 3.2])
      caja(a, b, y, y + 0.07, 0.02, 0.09, 'metal', BL);
    const n = Math.round((b - a) / paso);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.02, x + 0.02, 0.12, 3.25, g0, g1, 'metal', BL);
    }
  };
  const diag = (xa, ya, xb, yb) =>
    cuad([xa - 0.04, ya, 0.02], [xa + 0.04, ya, 0.02], [xb + 0.04, yb, 0.02], [xb - 0.04, yb, 0.02], 'metal', BL);
  reja(5.25, 7.75, 0.21);
  reja(7.75, 10.1, 0.21);
  reja(10.15, 11.9, 0.21);
  diag(5.4, 3.2, 6.5, 0.15); diag(6.5, 0.15, 7.65, 3.2);
  diag(7.85, 3.2, 8.9, 0.15); diag(8.9, 0.15, 10.0, 3.2);
  diag(10.25, 3.2, 11.0, 0.15); diag(11.0, 0.15, 11.8, 3.2);

  // ---------- Base stains / plinths ----------
  pano('frente', 0, 0.5, 0, 0.3, -0.01, 'concreto', 0xb0aea7);
  pano('frente', 4.95, 5.25, 0, 0.3, -0.01, 'concreto', 0xb0aea7);

  // ---------- Back (inferred) ----------
  for (const a of [1.2, 5.0, 8.8])
    ventana('fondo', a, a + 2.1, 4.6, 5.9, ZM, {vidrio: VI, marco: AL, nx: 3});
  ventana('fondo', 1.2, 3.3, 1.1, 2.4, 21.6, {vidrio: VI, marco: AL, nx: 3});
  ventana('fondo', 8.8, 10.9, 1.1, 2.4, 21.6, {vidrio: VI, marco: AL, nx: 3});
  caja(5.5, 6.5, 0, 2.2, 21.6, 21.66, 'metal', GR);
}
