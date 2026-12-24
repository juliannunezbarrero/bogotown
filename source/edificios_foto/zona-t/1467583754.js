export const medidas = { ancho: 7.0, fondo: 25.1, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2c479f, AZUL2 = 0x233a86, BLANCO = 0xcfcdc6, NEGRO = 0x26262a;
  const GRIS = 0x8b8b8c, ORO = 0x9a7b4c, CREMA = 0xb9a982, ROJO = 0x9c6660, TEJA = 0x6b5750;
  const F = 4.5; // set-back plane of the blue volume
  const D = 4.1; // division between the two front bays

  // ---------- main volumes ----------
  caja(0, 7, 0, 5.85, F, 20.8, 'liso', AZUL);
  caja(3, 7, 0, 3.1, 20.8, 25.1, 'concreto', 0xb5b0a5);
  // plain party walls and back
  pano('izq', F, 20.8, 0, 5.85, 0, 'concreto', 0xaaa69c);
  pano('der', F, 20.8, 0, 5.85, 7, 'concreto', 0xaaa69c);
  pano('fondo', 0, 7, 3.1, 5.85, 20.81, 'concreto', 0xb5b0a5);
  pano('fondo', 0, 3, 0, 3.1, 20.81, 'concreto', 0xb5b0a5);

  // ---------- main roof: low gable behind a thin eave ----------
  const zm = 12.65, yr = 6.45, ye = 5.87;
  cuad([0, ye, 4.3], [7, ye, 4.3], [7, yr, zm], [0, yr, zm], 'concreto', TEJA);
  cuad([0, yr, zm], [7, yr, zm], [7, ye, 20.8], [0, ye, 20.8], 'concreto', TEJA);
  for (const x of [0, 7]) {
    cuad([x, 5.8, 4.5], [x, 5.8, 20.8], [x, yr, zm], [x, 6.12, 8.4], 'concreto', 0xaaa69c);
  }
  caja(0, 7, 5.76, 5.88, 4.27, 4.55, 'concreto', 0x45413f);
  for (let i = 0; i < 28; i++) {
    caja(i * 0.25 + 0.03, i * 0.25 + 0.2, 5.86, 5.93, 4.27, 4.7, 'concreto', 0x55504d);
  }
  // white rooftop structures
  caja(3.6, 5.2, 6.0, 6.85, 10.2, 11.8, 'liso', 0xd6d5d0);
  caja(3.5, 5.3, 6.85, 6.95, 10.1, 11.9, 'concreto', 0xa9a7a2);
  techo(3, 7, 20.8, 25.1, 3.12, 'concreto', 0x85827c);

  // ---------- blue upper facade ----------
  caja(0, 7, 5.56, 5.68, F - 0.06, F, 'liso', AZUL2);
  caja(0, 7, 3.82, 3.92, F - 0.08, F, 'liso', AZUL2);
  caja(0, 0.16, 3.4, 5.76, F - 0.06, F, 'liso', AZUL2);
  // weathered plaster patches
  pano('frente', 0.5, 1.15, 5.6, 5.75, F - 0.07, 'concreto', 0xb5ab98);
  pano('frente', 5.6, 6.2, 5.6, 5.75, F - 0.07, 'concreto', 0xb5ab98);

  // wide left window: three sections with a transom band
  const y0 = 3.95, yt = 5.05, y1 = 5.5;
  ventana('frente', 0.4, 1.4, y0, y1, F, {vidrio: 0x4a4f50, marco: CREMA, nx: 4, ny: 4, grosor: 0.05});
  ventana('frente', 1.4, 2.95, y0, y1, F, {vidrio: 0x6d7375, marco: CREMA, grosor: 0.05});
  ventana('frente', 2.95, 3.95, y0, yt, F, {vidrio: 0x7b8386, marco: CREMA, ny: 2, grosor: 0.05});
  ventana('frente', 2.95, 3.95, yt, y1, F, {vidrio: 0x596063, marco: CREMA, grosor: 0.05});
  // pale blinds in the lower half and white bars
  pano('frente', 1.46, 2.9, 4.0, 4.55, F - 0.025, 'liso', 0xa5a8a6);
  for (let i = 1; i < 13; i++) {
    const x = 1.4 + i * 1.55 / 13;
    caja(x - 0.01, x + 0.01, y0, y1, F - 0.05, F, 'metal', 0xc4c4bc);
  }

  // downpipe / pilaster between both halves
  caja(4.28, 4.42, 3.4, 5.78, F - 0.13, F, 'liso', 0x8d8174);
  // right window with security bars
  ventana('frente', 5.05, 6.4, 4.1, 5.45, F, {vidrio: 0x3b4145, marco: 0x4c4a48, nx: 3, grosor: 0.05});
  for (let i = 1; i < 12; i++) {
    const x = 5.05 + i * 1.35 / 12;
    caja(x - 0.01, x + 0.01, 4.1, 5.45, F - 0.08, F, 'metal', 0x55504c);
  }
  caja(5.05, 6.4, 4.74, 4.77, F - 0.08, F, 'metal', 0x55504c);
  caja(6.8, 7, 3.4, 5.78, F - 0.1, F, 'liso', 0x75625a);

  // ---------- covered front yard ----------
  techo(0, D, 0.12, F, 0.03, 'concreto', 0x85827b);
  techo(D, 7, 0.12, F, 0.03, 'concreto', 0x7b5a47);
  caja(0, 0.12, 0, 2.86, 0.12, F, 'liso', BLANCO);
  caja(6.88, 7, 0, 2.86, 0.12, F, 'concreto', 0x514a47);
  caja(D - 0.07, D + 0.07, 0, 2.86, 0.12, F, 'liso', BLANCO);
  pano('der', 0.3, F, 0, 2.86, D + 0.08, 'concreto', 0x6d5548);
  // ground floor wall at the back of the yard
  pano('frente', 0.12, D - 0.07, 0, 3.4, F - 0.01, 'liso', 0xbdbbb4);
  pano('frente', D + 0.07, 6.88, 0, 3.4, F - 0.01, 'concreto', 0x6d5141);
  ventana('frente', 0.4, 2.2, 0.05, 2.4, F - 0.01, {vidrio: 0x39444a, marco: NEGRO, nx: 2});
  ventana('frente', 5.6, 6.6, 1.0, 2.2, F - 0.01, {vidrio: 0x343638, marco: 0x5a4a3c, nx: 2});
  caja(4.45, 5.3, 0, 2.15, F - 0.06, F, 'metal', 0x4b3a30);
  // teal panel on the white side wall
  caja(D - 0.11, D - 0.07, 0.5, 1.7, 1.5, 3.1, 'liso', 0x395354);

  // left awning, sloping down to the street
  const zA = -0.4, yA = 2.92, yB = 3.62;
  cuad([0, yA, zA], [4.2, yA, zA], [4.2, yB, F], [0, yB, F], 'liso', GRIS);
  caja(0, 4.2, 2.7, 2.94, zA, zA + 0.08, 'metal', 0x39393c);
  // right roof: faded red sheets, slightly lower
  const yC = 2.88, yD = 3.5, zC = -0.15;
  cuad([4.2, yC, zC], [7, yC, zC], [7, yD, F], [4.2, yD, F], 'liso', ROJO);
  cuad([4.2, yC + 0.012, zC], [5.0, yC + 0.012, zC], [5.0, yD + 0.012, F], [4.2, yD + 0.012, F], 'liso', 0x8c8580);
  for (let i = 0; i <= 14; i++) {
    const x = 4.22 + i * 0.196;
    cuad([x, yC + 0.03, zC], [x + 0.035, yC + 0.03, zC], [x + 0.035, yD + 0.03, F], [x, yD + 0.03, F], 'liso', 0x855650);
  }
  caja(4.2, 7, 2.76, 2.92, zC, zC + 0.07, 'metal', 0x5d4844);
  // side closures under both slopes
  for (const x of [0.01, D, 6.99]) {
    cuad([x, 2.8, 0.12], [x, 2.8, F], [x, 3.48, F], [x, 2.92, 0.12], 'liso', x === 6.99 ? 0x514a47 : BLANCO);
  }

  // ---------- posts and beams at the street line ----------
  caja(0, 0.14, 0, 2.95, 0.12, 0.3, 'metal', NEGRO);
  caja(D - 0.14, D + 0.14, 0, 2.93, 0.06, 0.34, 'concreto', 0x4b4844);
  caja(0, D, 2.62, 2.8, 0.12, 0.24, 'metal', NEGRO);
  caja(0, 0.1, 2.7, 2.85, zA, 0.2, 'metal', NEGRO);
  caja(D - 0.1, D, 2.7, 2.85, zA, 0.2, 'metal', NEGRO);
  caja(D, 7, 2.25, 2.88, 0.12, 0.2, 'liso', 0x30292a);
  caja(6.86, 7, 0, 2.88, 0.06, 0.26, 'metal', 0x352e2d);

  // ---------- left gate: black vertical bars, two leaves ----------
  const g0 = 0.14, g1 = D - 0.14, gm = (g0 + g1) / 2;
  for (const y of [0.08, 1.35, 2.55]) {
    caja(g0, g1, y, y + 0.07, 0.14, 0.2, 'metal', NEGRO);
  }
  for (let i = 1; i < 26; i++) {
    const x = g0 + i * (g1 - g0) / 26;
    caja(x - 0.014, x + 0.014, 0.08, 2.64, 0.15, 0.18, 'metal', NEGRO);
  }
  caja(gm - 0.05, gm + 0.05, 0, 2.64, 0.12, 0.21, 'metal', NEGRO);
  caja(gm - 0.13, gm + 0.13, 1.2, 1.42, 0.11, 0.21, 'metal', 0x1d1d20);

  // ---------- right gate: ornate golden ironwork ----------
  const h0 = D + 0.14, h1 = 6.86, hm = (h0 + h1) / 2;
  for (const y of [0.08, 0.95, 2.2]) {
    caja(h0, h1, y, y + 0.05, 0.12, 0.17, 'metal', ORO);
  }
  for (const x of [h0 + 0.03, hm, h1 - 0.03]) {
    caja(x - 0.03, x + 0.03, 0, 2.28, 0.11, 0.18, 'metal', ORO);
  }
  for (let i = 1; i < 16; i++) {
    const x = h0 + i * (h1 - h0) / 16;
    caja(x - 0.009, x + 0.009, 0.08, 0.98, 0.135, 0.155, 'metal', ORO);
  }
  const voluta = (cx, cy, r, sx, sy) => {
    const n = 14, w = 0.022;
    let prev = null;
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = t * Math.PI * 3, q = r * (1 - 0.75 * t);
      const c = Math.cos(a) * sx, s = Math.sin(a) * sy;
      const p = [[cx + c * q, cy + s * q, 0.14], [cx + c * (q - w), cy + s * (q - w), 0.14]];
      if (prev) cuad(prev[0], p[0], p[1], prev[1], 'metal', ORO);
      prev = p;
    }
  };
  const hw = (h1 - h0) / 2;
  for (let k = 0; k < 2; k++) {
    const c = h0 + hw * (k + 0.5);
    caja(c - 0.012, c + 0.012, 0.08, 2.24, 0.13, 0.155, 'metal', ORO);
    for (const s of [-1, 1]) {
      voluta(c + s * 0.27, 1.9, 0.27, -s, 1);
      voluta(c + s * 0.27, 1.3, 0.27, -s, -1);
      voluta(c + s * 0.2, 0.52, 0.2, -s, 1);
      const x = c + s * 0.55;
      caja(x - 0.01, x + 0.01, 0.95, 2.24, 0.13, 0.155, 'metal', ORO);
    }
  }

  // ---------- back elevations (inferred) ----------
  ventana('fondo', 0.6, 2.4, 3.9, 5.2, 20.81, {vidrio: 0x4a5257, marco: 0x8b8a85, nx: 2});
  ventana('fondo', 4.0, 6.0, 3.9, 5.2, 20.81, {vidrio: 0x4a5257, marco: 0x8b8a85, nx: 3});
  caja(0.9, 1.8, 0, 2.1, 20.75, 20.8, 'metal', 0x5b5550);
  pano('fondo', 0.9, 1.8, 0, 2.1, 20.83, 'metal', 0x5b5550);
  ventana('fondo', 4.0, 6.0, 1.0, 2.3, 25.02, {vidrio: 0x4a5257, marco: 0x8b8a85, nx: 2});
}
