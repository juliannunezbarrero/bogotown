export const medidas = { ancho: 22.5, fondo: 14.5, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdb078, CREMA2 = 0xd3b780, JUNTA = 0xae935f;
  const MURAL = 0xbfa492, TRAZO = 0x8c5a4d, TRAZO2 = 0xa3776a, CLARO = 0xd2bcab;
  const MARCO = 0x3a322c, VIDRIO = 0x39444a, VERDE = 0x2f6257, MARRON = 0x4a2f28;
  const X0 = 0.1, X1 = 22.4, Z1 = 14.4, H = 6.6, YB = 5.7, YR = 5.5;

  // ---------- Main volume and parapets ----------
  caja(X0, X1, 0, YR, 0, Z1, 'liso', CREMA);
  caja(X0, X1, YR, H, 0, 0.25, 'liso', CREMA);
  caja(X0, X1, YR, H, Z1 - 0.25, Z1, 'liso', CREMA);
  caja(X0, X0 + 0.25, YR, H, 0.25, Z1 - 0.25, 'liso', CREMA);
  caja(X1 - 0.25, X1, YR, H, 0.25, Z1 - 0.25, 'liso', CREMA);

  // Slightly projecting right-hand bay
  caja(20.2, X1, 0, H, -0.14, 0, 'liso', CREMA2);
  // Low pilaster between the two shopfronts
  caja(10.7, 11.6, 0, 4.2, -0.16, 0, 'liso', CREMA2);
  // Base course
  caja(X0, 20.2, 0, 0.25, -0.05, 0, 'concreto', 0x8d8069);

  // Parapet coping
  caja(X0, 20.2, H, 6.7, -0.05, 0.3, 'concreto', 0xa39a90);
  caja(20.2, X1, H, 6.7, -0.19, 0.3, 'concreto', 0xa39a90);
  caja(X0, X1, H, 6.7, Z1 - 0.3, Z1, 'concreto', 0xa39a90);
  caja(X0, X0 + 0.3, H, 6.7, 0.3, Z1 - 0.3, 'concreto', 0xa39a90);
  caja(X1 - 0.3, X1, H, 6.7, 0.3, Z1 - 0.3, 'concreto', 0xa39a90);

  // ---------- Roof ----------
  const xa = X0 + 0.25, xb = X1 - 0.25, za = 0.25, zb = Z1 - 0.25, zm = 7.2;
  inclinado(xa, xb, 5.55, za, 6.2, zm, 'metal', 0x8c5348);
  inclinado(xa, xb, 6.2, zm, 5.55, zb, 'metal', 0x844d43);
  caja(xa, xb, 6.12, 6.26, zm - 0.15, zm + 0.15, 'metal', 0x74443b);
  for (let i = 1; i < 15; i++) {
    const x = xa + (xb - xa) * i / 15;
    cuad([x - 0.04, 5.58, za], [x + 0.04, 5.58, za], [x + 0.04, 6.23, zm], [x - 0.04, 6.23, zm], 'metal', 0x9c6458);
    cuad([x - 0.04, 6.23, zm], [x + 0.04, 6.23, zm], [x + 0.04, 5.58, zb], [x - 0.04, 5.58, zb], 'metal', 0x9c6458);
  }
  // Small roof vents
  caja(3.2, 3.7, 5.5, 6.6, 4.0, 4.5, 'metal', 0x77736d);
  caja(4.5, 4.9, 5.5, 6.55, 4.1, 4.5, 'metal', 0x5f5b57);
  caja(15.5, 16.3, 5.5, 6.6, 9.5, 10.3, 'metal', 0x8b8983);

  // ---------- Painted mural ----------
  const M = -0.015, T = -0.025;
  pano('frente', X0, 20.2, YB, H, M, 'liso', MURAL);
  pano('frente', 20.2, X1, YB, H, -0.155, 'liso', MURAL);
  pano('izq', 0, Z1, YB, H, X0 - 0.015, 'liso', MURAL);

  function anillo(cx, cy, rx, ry, g, z, color, n, giro) {
    const c = Math.cos(giro), s = Math.sin(giro);
    const pt = (t, k) => {
      const u = Math.cos(t) * (rx - k), v = Math.sin(t) * (ry - k);
      return [cx + u * c - v * s, cy + u * s + v * c, z];
    };
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * 2 * i / n, t1 = Math.PI * 2 * (i + 1) / n;
      cuad(pt(t0, 0), pt(t1, 0), pt(t1, g), pt(t0, g), 'liso', color);
    }
  }
  function hoja(cx, cy, l, w, giro, z, color) {
    const c = Math.cos(giro), s = Math.sin(giro);
    cuad([cx - l * c, cy - l * s, z], [cx + w * s, cy - w * c, z],
         [cx + l * c, cy + l * s, z], [cx - w * s, cy + w * c, z], 'liso', color);
  }

  // Fruit and leaf motifs along the band
  for (let i = 0; i < 20; i++) {
    const cx = 0.75 + i * 1.105;
    const z = cx > 20.2 ? -0.165 : T;
    if (Math.abs(cx - 20.2) < 0.5) continue;
    const g = ((i * 7) % 5 - 2) * 0.22;
    const col = i % 3 === 1 ? TRAZO2 : TRAZO;
    if (i % 4 === 3) {
      for (let k = -1; k <= 1; k++) {
        hoja(cx + k * 0.25, 6.14, 0.33, 0.085, 1.1 + k * 0.45, z, k === 0 ? TRAZO : TRAZO2);
      }
    } else {
      anillo(cx, 6.15, 0.42, 0.31, 0.06, z, col, 12, g);
      anillo(cx + 0.05, 6.13, 0.23, 0.17, 0.05, z, TRAZO2, 8, -g);
      hoja(cx + 0.53, 6.0 + (i % 2) * 0.25, 0.22, 0.06, 0.7 - (i % 2) * 1.4, z, CLARO);
    }
  }

  // Mural cascade tapering down the left end
  cuad([0.15, YB, M], [3.9, YB, M], [2.35, 2.0, M], [1.65, 2.0, M], 'liso', MURAL);
  const racimo = [
    [0.95, 5.3, 0.4], [1.8, 5.3, 0.44], [2.7, 5.3, 0.42], [3.3, 5.35, 0.27],
    [1.2, 4.55, 0.38], [2.0, 4.5, 0.42], [2.75, 4.55, 0.32],
    [1.5, 3.8, 0.33], [2.2, 3.75, 0.36],
    [1.75, 3.1, 0.28], [2.25, 3.05, 0.23], [2.0, 2.5, 0.25]
  ];
  racimo.forEach((r, i) => {
    anillo(r[0], r[1], r[2], r[2] * 0.8, 0.065, T, i % 2 ? TRAZO2 : TRAZO, 12, (i % 5 - 2) * 0.3);
    hoja(r[0], r[1], r[2] * 0.5, r[2] * 0.2, 0.8 - (i % 3) * 0.7, T, i % 2 ? TRAZO : CLARO);
  });

  // Mural motifs on the left side
  for (let i = 0; i < 9; i++) {
    const z = 0.9 + i * 1.55;
    const x = X0 - 0.025;
    cuad([x, 5.85, z], [x, 6.15, z - 0.5], [x, 6.45, z], [x, 6.15, z + 0.5], 'liso', i % 2 ? TRAZO2 : TRAZO);
    cuad([x - 0.01, 5.98, z], [x - 0.01, 6.15, z - 0.28], [x - 0.01, 6.32, z], [x - 0.01, 6.15, z + 0.28], 'liso', CLARO);
  }

  // ---------- Facade panel joints ----------
  pano('frente', 4.0, 20.2, 4.93, 4.96, -0.01, 'liso', JUNTA);
  pano('frente', 11.6, 20.2, 3.6, 3.63, -0.01, 'liso', JUNTA);
  pano('frente', 20.2, X1, 3.6, 3.63, -0.15, 'liso', JUNTA);
  pano('frente', 14.4, 14.43, 2.8, YB, -0.01, 'liso', JUNTA);
  pano('frente', 17.6, 17.63, 0.25, YB, -0.01, 'liso', JUNTA);

  // ---------- Shopfront windows ----------
  const vitrinas = [[5.4, 10.45], [11.75, 17.1]];
  vitrinas.forEach(([a, b]) => {
    ventana('frente', a, b, 0.4, 2.0, 0, {vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 2, grosor: 0.07, saliente: 0.06});
    ventana('frente', a, b, 2.0, 2.7, 0, {vidrio: VERDE, marco: MARCO, nx: 4, ny: 1, grosor: 0.07, saliente: 0.06});
    caja(a - 0.05, b + 0.05, 0.3, 0.4, -0.1, 0, 'concreto', 0xa58f68);
  });

  // ---------- Logo and lettering ----------
  const lx = 4.55, ly = 4.12, R = 0.54;
  for (let i = 0; i < 20; i++) {
    const t0 = Math.PI * 2 * i / 20, t1 = Math.PI * 2 * (i + 1) / 20;
    const p = (t, r, z) => [lx + Math.cos(t) * r, ly + Math.sin(t) * r, z];
    cuad(p(t0, R, -0.07), p(t1, R, -0.07), p(t1, R - 0.09, -0.07), p(t0, R - 0.09, -0.07), 'liso', MARRON);
    cuad(p(t0, R, 0), p(t1, R, 0), p(t1, R, -0.07), p(t0, R, -0.07), 'liso', MARRON);
  }
  aviso('frente', lx - 0.31, lx + 0.31, ly - 0.29, ly + 0.29, -0.03, 'Fv', {fondo: CREMA, tinta: MARRON});
  aviso('frente', 5.25, 8.65, 3.68, 4.58, -0.03, 'Frutiver', {fondo: CREMA, tinta: 0x2f9482});
  aviso('frente', 8.7, 9.85, 3.68, 4.58, -0.03, '1A', {fondo: CREMA, tinta: MARRON});
  aviso('frente', 7.2, 9.8, 3.3, 3.62, -0.03, 'Lo mejor para su mesa', {fondo: CREMA, tinta: 0x6b5040});

  // ---------- Decorative square grille ----------
  caja(19.05, 19.9, 1.45, 2.3, -0.05, 0, 'liso', 0x99845a);
  pano('frente', 19.13, 19.82, 1.53, 2.22, -0.06, 'liso', 0x29251f);
  rejilla(19.16, 19.79, 1.56, 2.19, 4, 4, (a0, a1, y0, y1, i, j) => {
    if ((i + j) % 2 === 0) {
      const cx = (a0 + a1) / 2, cy = (y0 + y1) / 2, r = (a1 - a0) / 2;
      cuad([cx - r, cy, -0.07], [cx, cy - r, -0.07], [cx + r, cy, -0.07], [cx, cy + r, -0.07], 'liso', 0xb99e6b);
    }
  }, {margenX: 0.01, margenY: 0.01});
  pano('frente', 19.45, 19.5, 1.53, 2.22, -0.075, 'liso', 0xb99e6b);
  pano('frente', 19.13, 19.82, 1.85, 1.9, -0.075, 'liso', 0xb99e6b);

  // ---------- Left side: entrance and shop window (inferred) ----------
  ventana('izq', 1.2, 3.6, 0.05, 2.6, X0, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});
  pano('izq', 1.0, 3.8, 2.7, 3.1, X0 - 0.03, 'liso', 0x2f7a4c);
  ventana('izq', 5.2, 8.8, 0.5, 2.6, X0, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2, saliente: 0.05});
  pano('izq', 0, Z1, 4.93, 4.96, X0 - 0.01, 'liso', JUNTA);

  // ---------- Right side: blank party wall ----------
  pano('der', 0, Z1, 3.6, 3.63, X1 + 0.01, 'liso', JUNTA);
  pano('der', 0, Z1, 0, 0.3, X1 + 0.01, 'concreto', 0x8d8069);
  for (let i = 1; i < 4; i++) {
    pano('der', i * 3.6, i * 3.6 + 0.03, 0.3, 6.5, X1 + 0.01, 'liso', JUNTA);
  }

  // ---------- Back: service door and high windows (inferred) ----------
  pano('fondo', 2.0, 4.6, 0, 2.7, Z1 + 0.02, 'metal', 0x6d6a65);
  for (let k = 1; k < 9; k++) {
    pano('fondo', 2.0, 4.6, k * 0.3, k * 0.3 + 0.03, Z1 + 0.03, 'metal', 0x514e4a);
  }
  for (let i = 0; i < 4; i++) {
    const a = 7 + i * 3.7;
    ventana('fondo', a, a + 1.8, 3.2, 4.1, Z1, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }
  pano('fondo', X0, X1, 4.93, 4.96, Z1 + 0.01, 'liso', JUNTA);
}
