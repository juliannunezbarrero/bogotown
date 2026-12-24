export const medidas = { ancho: 18, fondo: 30, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xab7662, LAD2 = 0x96604d, SILL = 0x6b3d31, STONE = 0xb9b0a0, JOINT = 0x857d70;
  const NEGRO = 0x17181a, MARCO = 0x2e2c2b, GRIS = 0x75838a, BLANCO = 0xd3d8dc, VERDE = 0x93a5a2;
  const ZB = 24;                       // back of the upper block
  const sills = [3.9, 6.7, 9.5, 12.3]; // window sill of each upper storey
  const H = 1.6;

  // ---------- ground floor / podium ----------
  caja(0, 18, 0, 2.9, 2.5, 29.8, 'ladrillo', LAD);
  caja(0, 18, 2.9, 3.6, 1.1, 29.8, 'ladrillo', LAD);
  techo(0.05, 17.95, 1.15, 29.75, 3.61, 'concreto', 0x8f8578);
  // garage under the overhang
  pano('frente', 3.7, 9.2, 0, 1.75, 2.48, 'liso', 0x141414);
  pano('frente', 3.7, 9.2, 1.75, 2.45, 2.47, 'ladrillo', LAD2);
  pano('frente', 3.7, 9.2, 2.45, 2.9, 2.47, 'liso', 0x3a3734);
  pano('frente', 0, 3.7, 0, 2.9, 2.47, 'liso', 0xa39a8c);
  pano('frente', 9.2, 15, 0, 2.9, 2.47, 'liso', 0xa39a8c);
  ventana('frente', 10, 13.6, 0.9, 2.5, 2.46, {vidrio: GRIS, marco: MARCO, nx: 3});
  ventana('frente', 15.3, 17.6, 0.9, 2.6, 2.46, {vidrio: 0x59646a, marco: MARCO, nx: 2});
  // columns supporting the overhang
  caja(3.15, 3.6, 0, 2.9, 0.3, 0.75, 'liso', 0xd6d2c8);
  caja(14.4, 14.85, 0, 2.9, 0.3, 0.75, 'liso', 0xd6d2c8);
  // planters and entrance steps
  caja(1.9, 3.6, 0, 1.0, 1.5, 2.5, 'liso', 0xb48f6e);
  caja(1.85, 3.65, 1.0, 1.08, 1.45, 2.5, 'liso', 0xc6a483);
  caja(15.2, 17.8, 0, 0.75, 1.6, 2.5, 'liso', 0xb48f6e);
  for (let i = 0; i < 4; i++) caja(0.5, 1.9, 0, 0.17 * (i + 1), 1.4 + i * 0.27, 2.5, 'ladrillo', 0x9c6349);

  // ---------- main four-storey block ----------
  caja(3.12, 14.88, 2.9, 14.2, 0.2, ZB - 0.15, 'ladrillo', LAD);
  const bandas = [[2.9, 3.9], [5.5, 6.7], [8.3, 9.5], [11.1, 12.3], [13.9, 14.25]];
  bandas.forEach(([a, b], i) => {
    caja(3, 15, a, b, 0, ZB, 'ladrillo', LAD);
    if (i > 0) { // soldier course above the windows
      pano('frente', 3, 7.3, a, a + 0.22, -0.012, 'ladrillo', LAD2);
      pano('frente', 8.4, 15, a, a + 0.22, -0.012, 'ladrillo', LAD2);
      pano('izq', 0, ZB, a, a + 0.22, 2.988, 'ladrillo', LAD2);
      pano('der', 0, ZB, a, a + 0.22, 15.012, 'ladrillo', LAD2);
    }
  });
  pano('frente', 3, 15, 2.9, 3.1, -0.012, 'ladrillo', LAD2);

  const sideWin = [[2.3, 6.5], [7.8, 12], [13.4, 15.2], [16.6, 20.6], [21.7, 23.2]];
  const sidePier = [[1.3, 2.3], [6.5, 7.8], [12, 13.4], [15.2, 16.6], [20.6, 21.7], [23.2, ZB]];
  const backWin = [[3.9, 7.4], [8.2, 9.8], [10.6, 14.1]];
  const backPier = [[3, 3.9], [7.4, 8.2], [9.8, 10.6], [14.1, 15]];

  sills.forEach((s, f) => {
    const t = s + H;
    // piers
    caja(6.9, 8.8, s, t, 0, 0.2, 'ladrillo', LAD);
    sidePier.forEach(([a, b]) => {
      caja(3, 3.12, s, t, a, b, 'ladrillo', LAD);
      caja(14.88, 15, s, t, a, b, 'ladrillo', LAD);
    });
    backPier.forEach(([a, b]) => caja(a, b, s, t, ZB - 0.15, ZB, 'ladrillo', LAD));

    // front glazing, wrapping both corners
    const o = c => ({vidrio: c, marco: MARCO, grosor: 0.035, saliente: 0.03});
    const w = (a, b, c) => ventana('frente', a, b, s, t, 0.2, o(c));
    if (f === 0) {
      w(3.12, 5, BLANCO); w(5, 6.9, BLANCO);
      for (let k = 1; k < 13; k++) pano('frente', 3.2, 6.85, s + k * 0.122, s + k * 0.122 + 0.014, 0.165, 'liso', 0xaeb4b9);
      w(8.8, 11.8, VERDE); w(11.8, 14.88, VERDE);
    } else if (f === 1) {
      w(3.12, 5, BLANCO); w(5, 6.9, BLANCO);
      w(8.8, 10, 0x6d7d88); w(10, 12.2, 0x4e5254); w(12.2, 14.88, 0x4e5254);
    } else if (f === 2) {
      w(3.12, 4, BLANCO); w(4, 6.9, GRIS);
      w(8.8, 10.8, BLANCO); w(10.8, 12.6, 0x6a7072); w(12.6, 14.88, BLANCO);
    } else {
      w(3.12, 4.9, GRIS); w(4.9, 6.3, GRIS); w(6.3, 6.9, BLANCO);
      w(8.8, 11.8, GRIS); w(11.8, 14.88, GRIS);
    }
    const esq = f === 1 || f === 2 ? BLANCO : GRIS;
    ventana('izq', 0.2, 1.3, s, t, 3.12, o(f === 0 ? BLANCO : esq));
    ventana('der', 0.2, 1.3, s, t, 14.88, o(esq));

    // side and back windows
    sideWin.forEach(([a, b], i) => {
      const op = {vidrio: (i + f) % 3 === 1 ? BLANCO : GRIS, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: b - a > 3 ? 2 : 1};
      ventana('izq', a, b, s, t, 3.12, op);
      ventana('der', a, b, s, t, 14.88, op);
      caja(2.93, 3, s - 0.12, s, a - 0.08, b + 0.08, 'ladrillo', SILL);
      caja(15, 15.07, s - 0.12, s, a - 0.08, b + 0.08, 'ladrillo', SILL);
    });
    backWin.forEach(([a, b]) => {
      ventana('fondo', a, b, s, t, ZB - 0.15, {vidrio: GRIS, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: b - a > 3 ? 2 : 1});
      caja(a - 0.08, b + 0.08, s - 0.12, s, ZB, ZB + 0.07, 'ladrillo', SILL);
    });

    // dark projecting brick sills on the front, returning at the corners
    caja(2.93, 7.0, s - 0.13, s, -0.1, 0, 'ladrillo', SILL);
    caja(8.7, 15.07, s - 0.13, s, -0.1, 0, 'ladrillo', SILL);
    caja(2.93, 3, s - 0.13, s, 0, 1.4, 'ladrillo', SILL);
    caja(15, 15.07, s - 0.13, s, 0, 1.4, 'ladrillo', SILL);
  });

  // ---------- parapet with toothed brick course ----------
  const PY = 14.25, PT = 15;
  caja(2.95, 15.05, PY, PT, -0.06, 0.24, 'ladrillo', LAD);
  caja(2.95, 15.05, PY, PT, ZB - 0.24, ZB + 0.05, 'ladrillo', LAD);
  caja(2.95, 3.25, PY, PT, 0.24, ZB - 0.24, 'ladrillo', LAD);
  caja(14.75, 15.05, PY, PT, 0.24, ZB - 0.24, 'ladrillo', LAD);
  techo(3.25, 14.75, 0.24, ZB - 0.24, 14.27, 'concreto', 0x8c8780);
  // coping
  caja(2.92, 15.08, PT, PT + 0.08, -0.12, 0.26, 'ladrillo', LAD2);
  caja(2.92, 15.08, PT, PT + 0.08, ZB - 0.26, ZB + 0.08, 'ladrillo', LAD2);
  caja(2.92, 3.27, PT, PT + 0.08, 0.26, ZB - 0.26, 'ladrillo', LAD2);
  caja(14.73, 15.08, PT, PT + 0.08, 0.26, ZB - 0.26, 'ladrillo', LAD2);
  // shadow line and teeth
  pano('frente', 2.95, 15.05, 14.56, 14.72, -0.067, 'liso', 0x3f2720);
  pano('izq', -0.06, ZB, 14.56, 14.72, 2.943, 'liso', 0x3f2720);
  pano('der', -0.06, ZB, 14.56, 14.72, 15.057, 'liso', 0x3f2720);
  for (let x = 3; x < 14.95; x += 0.24) {
    if (x > 7.1 && x < 8.4) continue;
    caja(x, x + 0.12, 14.56, 14.72, -0.12, -0.06, 'ladrillo', LAD);
  }
  for (let z = 0.1; z < ZB - 0.2; z += 0.4) {
    caja(2.9, 2.95, 14.56, 14.72, z, z + 0.2, 'ladrillo', LAD);
    caja(15.05, 15.1, 14.56, 14.72, z, z + 0.2, 'ladrillo', LAD);
  }

  // ---------- central chimney shaft ----------
  caja(7.3, 8.4, 2.9, 16.75, -0.38, 0.65, 'ladrillo', LAD);
  caja(7.25, 8.45, 16.75, 16.9, -0.43, 0.7, 'ladrillo', LAD2);
  caja(7.26, 8.44, 16.15, 16.23, -0.42, 0.69, 'ladrillo', LAD2);
  pano('frente', 7.6, 8.1, 16.42, 16.68, -0.39, 'liso', 0x191716);
  pano('fondo', 7.6, 8.1, 16.42, 16.68, 0.66, 'liso', 0x191716);
  for (let i = 0; i < 6; i++) caja(7.34 + i * 0.18, 7.43 + i * 0.18, 16.05, 16.15, -0.42, -0.38, 'ladrillo', SILL);
  // corbels beside the shaft below the parapet
  caja(7.14, 7.3, 13.75, 14.9, -0.2, 0, 'ladrillo', LAD2);
  caja(8.4, 8.56, 13.75, 14.9, -0.2, 0, 'ladrillo', LAD2);
  // brick louvre at the first floor
  pano('frente', 7.36, 8.34, 4.0, 5.65, -0.387, 'liso', 0x4a2f27);
  for (let i = 0; i < 12; i++) caja(7.32, 8.38, 4.0 + i * 0.14, 4.075 + i * 0.14, -0.45, -0.38, 'ladrillo', LAD);

  // ---------- rooftop volume, set back ----------
  caja(5, 13, 14.2, 16.1, 9, 18, 'ladrillo', 0xa9846e);
  ventana('frente', 5.6, 8.6, 14.7, 15.8, 9, {vidrio: GRIS, marco: MARCO, nx: 3});
  ventana('frente', 9.4, 12.4, 14.7, 15.8, 9, {vidrio: GRIS, marco: MARCO, nx: 3});
  ventana('der', 10, 13, 14.7, 15.8, 13, {vidrio: GRIS, marco: MARCO, nx: 3});
  ventana('izq', 10, 13, 14.7, 15.8, 5, {vidrio: GRIS, marco: MARCO, nx: 3});
  inclinado(4.9, 13.1, 16.1, 8.9, 16.75, 13.5, 'metal', 0x63806f);
  inclinado(4.9, 13.1, 16.75, 13.5, 16.1, 18.1, 'metal', 0x63806f);
  [5, 13].forEach(x => cuad([x, 16.08, 9], [x, 16.73, 13.5], [x, 16.4, 15.8], [x, 16.08, 18], 'ladrillo', 0xa9846e));
  caja(11.2, 12.4, 14.2, 16.7, 19, 20.2, 'ladrillo', LAD);
  caja(11.1, 12.5, 16.7, 16.82, 18.9, 20.3, 'concreto', 0x9a938a);

  // ---------- side terraces and podium sides ----------
  baranda('izq', 1.2, 29.6, 3.6, 0.08, {alto: 1, color: NEGRO, cada: 0.4});
  baranda('der', 1.2, 29.6, 3.6, 17.92, {alto: 1, color: NEGRO, cada: 0.4});
  baranda('fondo', 0.1, 17.9, 3.6, 29.7, {alto: 1, color: NEGRO, cada: 0.4});
  rejilla(3, 15, 0.9, 2.5, 4, 1, (a, b, c, d) => ventana('fondo', a, b, c, d, 29.8, {vidrio: GRIS, marco: MARCO, nx: 2}), {margenX: 0.5, margenY: 0});

  // ---------- stone wall and iron enclosure integrated in the ground floor ----------
  const ZF = -0.7, WX0 = 7.1, WX1 = 13.7, WH = 2.6;
  caja(WX0, WX1, 0, WH, -0.82, -0.56, 'concreto', STONE);
  caja(WX0 - 0.05, WX1 + 0.05, WH, WH + 0.08, -0.86, -0.52, 'concreto', 0xa39a89);
  const rows = 6, rh = WH / rows, bw = 1.1;
  for (let r = 0; r < rows; r++) {
    if (r) pano('frente', WX0, WX1, r * rh - 0.01, r * rh + 0.01, -0.826, 'liso', JOINT);
    for (let x = WX0 + (r % 2 ? bw / 2 : bw); x < WX1 - 0.05; x += bw)
      pano('frente', x - 0.01, x + 0.01, r * rh, (r + 1) * rh, -0.826, 'liso', JOINT);
  }
  // name pillar at the left end
  caja(0, 1.15, 0, WH, 0.96, 1.35, 'concreto', STONE);
  caja(0, 1.2, WH, WH + 0.08, 0.93, 1.38, 'concreto', 0xa39a89);
  for (let r = 1; r < rows; r++) pano('frente', 0, 1.15, r * rh - 0.01, r * rh + 0.01, 0.954, 'liso', JOINT);
  aviso('frente', 0.12, 1.03, 1.55, 2.05, 0.945, 'La Fanelle', {fondo: 0xb9b0a0, tinta: 0x2a2724});

  const FT = 4.5;
  const reja = (a, b, y0, z) => {
    const n = Math.max(1, Math.round((b - a) / 0.18));
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.03) * i / n;
      caja(x, x + 0.03, y0, FT + 0.14, z - 0.015, z + 0.015, 'metal', NEGRO);
    }
    const rails = y0 < 1 ? [0.12, 1.15, 1.3, 2.5, 2.72, 2.88, 4.28, 4.44] : [2.72, 2.88, 4.28, 4.44];
    rails.forEach(y => caja(a, b, y, y + 0.04, z - 0.025, z + 0.025, 'metal', NEGRO));
  };
  reja(3, WX0, 0, ZF);
  reja(WX0, WX1, WH + 0.08, ZF);
  reja(WX1, 15, 0, ZF);
  reja(1.15, 3, 0, 1.0);
  reja(0, 1.15, WH + 0.08, 1.02);
  reja(15, 18, 0, 1.0);
  // gate posts
  [3, 5.05, WX0 - 0.1, WX1, 14.9].forEach(x => caja(x, x + 0.1, 0, FT, ZF - 0.05, ZF + 0.05, 'metal', NEGRO));
  [2.9, 15, 17.9].forEach(x => caja(x, x + 0.1, 0, FT, 0.95, 1.05, 'metal', NEGRO));
  // returns that tie the enclosure to the building
  [3, 14.96].forEach(x => {
    [0.12, 1.2, 2.72, 3.3, 4.4].forEach(y => caja(x, x + 0.04, y, y + 0.05, ZF, y > 2.9 ? 0.05 : 1.0, 'metal', NEGRO));
    for (let z = ZF + 0.18; z < -0.05; z += 0.18) caja(x, x + 0.03, 0, FT + 0.1, z, z + 0.03, 'metal', NEGRO);
    for (let z = 0.05; z < 0.95; z += 0.18) caja(x, x + 0.03, 0, 2.9, z, z + 0.03, 'metal', NEGRO);
  });

  // round medallions on the gates
  const disco = (cx, cy, r, z, mat, col) => {
    const n = 16, p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), mat, col);
  };
  disco(5.1, 1.25, 0.56, ZF - 0.055, 'metal', 0x3b332b);
  disco(5.1, 1.25, 0.47, ZF - 0.062, 'metal', 0x5a4c3e);
  disco(5.1, 1.25, 0.27, ZF - 0.07, 'metal', NEGRO);
  disco(16.5, 1.25, 0.5, 0.965, 'metal', 0x3b332b);
  disco(16.5, 1.25, 0.26, 0.955, 'metal', NEGRO);

  // security camera on the wall
  caja(7.25, 7.33, WH + 0.08, WH + 0.25, -0.74, -0.66, 'metal', 0xd8d8d4);
  caja(7.2, 7.38, WH + 0.2, WH + 0.33, -0.98, -0.62, 'liso', 0xe2e2de);
}
