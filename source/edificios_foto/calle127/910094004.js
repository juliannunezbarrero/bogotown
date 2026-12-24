export const medidas = { ancho: 13.0, fondo: 18.2, alto: 8.8 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x9a8d75, FASCIA = 0x8f836c, RIB = 0x857963, VIGA = 0x94866c;
  const MARCO = 0x7a6d57, VID = 0x5c6b70, VID2 = 0x6b797c, BLANCO = 0xd9dbd6;
  const CREMA = 0xaaa88c, GRIS = 0x6c7379, GRIS2 = 0x5b6268, REJA = 0xe0e0da;
  const XL = 1.0;    // lower left wall
  const XU = 0.35;   // upper left wall
  const D = 18.2, W = 13.0;
  const ZP = -0.55;  // projecting upper front
  const ZR = -0.1;   // recessed upper front

  // ---------- massing ----------
  caja(XL, W, 0, 1.9, 0, D, 'concreto', MURO);
  caja(XL, W, 1.9, 4.5, 0, 8.3, 'concreto', MURO);
  caja(XL, W, 1.9, 4.5, 10.4, D, 'concreto', MURO);
  caja(1.9, W, 1.9, 4.5, 8.3, 10.4, 'liso', 0x3c3a36);
  caja(XU, W, 4.5, 7.0, ZR, D, 'concreto', MURO);
  caja(XU, 8.0, 4.5, 7.0, ZP, ZR, 'concreto', MURO);
  caja(0.3, W, 7.0, 8.4, -0.6, D, 'concreto', FASCIA);

  // parapet and roof
  caja(0.3, W, 8.4, 8.8, -0.6, -0.38, 'concreto', FASCIA);
  caja(0.3, W, 8.4, 8.8, D - 0.22, D, 'concreto', FASCIA);
  caja(0.3, 0.52, 8.4, 8.8, -0.38, D - 0.22, 'concreto', FASCIA);
  caja(W - 0.22, W, 8.4, 8.8, -0.38, D - 0.22, 'concreto', FASCIA);
  techo(0.52, W - 0.22, -0.38, D - 0.22, 8.42, 'concreto', 0x77736b);

  // vertical ribs of the fascia
  for (let i = 0; i < 42; i++) {
    const x = 0.36 + i * 0.305;
    caja(x, x + 0.07, 7.06, 8.72, -0.63, -0.6, 'concreto', RIB);
  }
  for (let i = 0; i < 61; i++) {
    const z = -0.52 + i * 0.305;
    caja(0.27, 0.3, 7.06, 8.72, z, z + 0.07, 'concreto', RIB);
  }

  // bands between storeys
  caja(0.25, 8.05, 4.5, 4.72, -0.65, ZP, 'metal', VIGA);
  caja(0.28, 8.03, 4.76, 4.98, -0.62, ZP, 'metal', VIGA);
  caja(8.05, W, 4.5, 4.72, -0.24, ZR, 'metal', VIGA);
  caja(8.05, W, 4.76, 4.98, -0.2, ZR, 'metal', VIGA);
  caja(0.25, XU, 4.5, 4.72, ZP, D, 'metal', VIGA);
  caja(0.28, XU, 4.76, 4.98, ZP, D, 'metal', VIGA);
  caja(XL - 0.08, W, 1.95, 2.36, -0.1, 0, 'concreto', VIGA);
  caja(XL - 0.08, XL, 1.95, 2.36, 0, 8.3, 'concreto', VIGA);

  // ---------- helpers ----------
  const pt = (cara, a, y, p) => cara === 'frente' ? [a, y, p] : [p, y, a];

  function persona(cara, a, y, h, p, ropa, pelo) {
    const r = h * 0.13, w = h * 0.2, cy = y + h - r;
    cuad(pt(cara, a - w * 1.25, y, p), pt(cara, a + w * 1.25, y, p),
         pt(cara, a + w * 0.75, y + h * 0.72, p), pt(cara, a - w * 0.75, y + h * 0.72, p), 'liso', ropa);
    const cabeza = (rr, yy, q, c) => {
      cuad(pt(cara, a - rr, yy, q), pt(cara, a + rr, yy, q),
           pt(cara, a + rr * 0.55, yy + rr, q), pt(cara, a - rr * 0.55, yy + rr, q), 'liso', c);
      cuad(pt(cara, a - rr * 0.55, yy - rr, q), pt(cara, a + rr * 0.55, yy - rr, q),
           pt(cara, a + rr, yy, q), pt(cara, a - rr, yy, q), 'liso', c);
    };
    cabeza(r * 1.25, cy, p - 0.006, pelo);
    cabeza(r * 0.85, cy - r * 0.25, p - 0.012, 0xc99a7c);
  }

  function poster(cara, a0, a1, p, gente, fondo) {
    const y0 = 2.42, y1 = 4.42;
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID2, marco: MARCO});
    pano(cara, a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, p - 0.03, 'liso', fondo);
    for (const g of gente)
      persona(cara, a0 + (a1 - a0) * g[0], y0 + 0.14, g[1], p - 0.038, g[2], g[3]);
    pano(cara, a0 + 0.08, a1 - 0.08, 3.05, 3.07, p - 0.056, 'liso', 0xb9b8b2);
  }

  function reja(a0, a1, y0, y1, p, nx, ny) {
    for (let i = 0; i <= nx; i++) {
      const x = a0 + (a1 - a0 - 0.03) * i / nx;
      caja(x, x + 0.03, y0, y1, p - 0.05, p, 'metal', REJA);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0 - 0.03) * j / ny;
      caja(a0, a1, y, y + 0.03, p - 0.06, p - 0.02, 'metal', REJA);
    }
  }

  // ---------- main facade, upper storey ----------
  ventana('frente', 0.43, 2.95, 5.02, 6.96, ZP, {vidrio: VID, marco: MARCO});
  caja(2.6, 2.64, 5.05, 6.93, ZP - 0.05, ZP, 'metal', MARCO);
  ventana('frente', 2.95, 5.3, 5.02, 6.96, ZP, {vidrio: VID, marco: MARCO});
  caja(3.0, 5.25, 5.36, 5.41, ZP - 0.05, ZP, 'metal', MARCO);
  ventana('frente', 5.3, 7.95, 5.02, 6.96, ZP, {vidrio: VID, marco: MARCO});

  const der = [[8.08, 9.1], [9.1, 10.6], [10.6, 11.65], [11.65, 12.75]];
  for (let i = 0; i < 4; i++) {
    const a = der[i][0], b = der[i][1];
    if (i < 2) {
      ventana('frente', a, b, 5.38, 6.96, ZR, {vidrio: VID, marco: MARCO});
      ventana('frente', a, b, 5.02, 5.38, ZR, {vidrio: 0x3f4a4e, marco: MARCO});
      // small awning sashes, slightly open
      inclinado(a + 0.06, b - 0.06, 5.08, ZR - 0.24, 5.35, ZR - 0.04, 'vidrio', 0x9fb0b3);
      caja(a + 0.06, b - 0.06, 5.05, 5.09, ZR - 0.27, ZR - 0.23, 'metal', 0xc9c8bf);
      caja(a + 0.06, a + 0.09, 5.05, 5.09, ZR - 0.24, ZR, 'metal', 0xc9c8bf);
      caja(b - 0.09, b - 0.06, 5.05, 5.09, ZR - 0.24, ZR, 'metal', 0xc9c8bf);
    } else {
      ventana('frente', a, b, 5.02, 6.96, ZR, {vidrio: VID, marco: MARCO});
    }
  }

  // ---------- main facade, first floor ----------
  const cols = [XL, 5.1, 7.72, 10.28, 12.72];
  for (const c of cols) caja(c, c + 0.16, 0, 4.5, -0.1, 0, 'concreto', VIGA);
  poster('frente', 1.2, 3.13, 0, [
    [0.2, 1.3, 0xd8d3cc, 0x4a3326], [0.42, 1.15, 0xc9b7a3, 0x6b4a33],
    [0.62, 1.65, 0x8d6f7d, 0x2f2420], [0.84, 1.6, 0xb98a6a, 0x3a2a22]], 0xd6d5d0);
  poster('frente', 3.17, 5.08, 0, [
    [0.4, 1.5, 0xe6dfd6, 0xb08a5c], [0.65, 1.35, 0xd9b9a8, 0x7a5638]], 0xdcdbd6);
  poster('frente', 5.3, 7.68, 0, [
    [0.2, 1.7, 0x7c3a58, 0x4a2a22], [0.38, 1.4, 0x4d5f86, 0x2c1f1b],
    [0.56, 1.3, 0xd6d0cc, 0x35241e], [0.76, 1.15, 0xc58a92, 0x5a3a2a], [0.9, 1.0, 0xd49a9a, 0x7a5138]], 0xdddcd8);
  ventana('frente', 7.92, 10.24, 2.42, 4.42, 0, {vidrio: 0xa79f74, marco: MARCO});
  pano('frente', 8.2, 8.75, 2.55, 4.3, -0.025, 'vidrio', 0x9aa08a);
  ventana('frente', 10.48, 12.2, 2.42, 4.42, 0, {vidrio: 0x6d7674, marco: MARCO});
  ventana('frente', 12.2, 12.7, 2.42, 4.42, 0, {vidrio: 0x3e474a, marco: REJA});
  reja(10.5, 12.68, 2.44, 4.4, -0.05, 14, 9);

  // ---------- main facade, semi-basement ----------
  ventana('frente', 1.2, 3.13, 0.35, 1.9, 0, {vidrio: CREMA, marco: MARCO});
  ventana('frente', 3.17, 5.08, 0.35, 1.9, 0, {vidrio: CREMA, marco: MARCO});
  ventana('frente', 5.3, 7.68, 0.35, 1.9, 0, {vidrio: 0x3b4346, marco: MARCO});
  reja(5.32, 7.66, 0.38, 1.88, -0.05, 14, 7);

  // grey metal enclosures in front of the basement
  const cab = [[7.75, 9.05, 1.98], [9.05, 10.4, 2.05], [10.4, 12.65, 2.0]];
  for (const c of cab) {
    caja(c[0], c[1], 0, c[2] - 0.08, -1.1, 0, 'metal', GRIS);
    caja(c[0], c[1], c[2] - 0.08, c[2], -1.18, 0, 'metal', 0x858b8f);
    const n = Math.round((c[1] - c[0]) / 0.22);
    for (let i = 0; i < n; i++) {
      const x = c[0] + 0.06 + (c[1] - c[0] - 0.12) * i / n;
      caja(x, x + 0.04, 0.08, c[2] - 0.14, -1.13, -1.1, 'metal', GRIS2);
    }
  }
  caja(11.5, 11.54, 0.05, 1.86, -1.15, -1.1, 'metal', 0x3f454a);
  pano('frente', 11.05, 11.38, 1.35, 1.72, -1.14, 'liso', 0xd98a3a);
  pano('frente', 11.75, 12.05, 1.5, 1.7, -1.14, 'liso', 0xb8322c);

  // right end downpipe
  caja(12.89, 12.97, 0, 4.5, -0.09, 0, 'metal', 0x6f8272);

  // ---------- left (entrance) facade, upper storey ----------
  const sup = [
    [-0.47, 1.35, VID], [1.35, 2.3, BLANCO], [2.3, 3.9, BLANCO], [3.9, 4.7, BLANCO],
    [4.7, 8.2, VID], [8.2, 10.3, VID], [10.3, 12.8, VID], [12.8, 15.3, VID], [15.3, 18.05, VID]];
  for (let i = 0; i < sup.length; i++) {
    const s = sup[i];
    ventana('izq', s[0], s[1], 5.02, 6.96, XU, {vidrio: s[2], marco: i > 0 && i < 4 ? 0xb4b0a4 : MARCO, nx: i > 4 ? 2 : 1});
    if (i > 4) caja(XU - 0.05, XU, 5.5, 5.54, s[0] + 0.05, s[1] - 0.05, 'metal', MARCO);
  }
  // open awning windows
  const abierta = (z0, z1, yb, yt) => {
    pano('izq', z0, z1, yb, yt, XU - 0.035, 'vidrio', 0x333c40);
    cuad([XU - 0.05, yt, z0], [XU - 0.05, yt, z1], [0.02, yb + 0.12, z1], [0.02, yb + 0.12, z0], 'vidrio', 0xa9b8ba);
    caja(0, 0.04, yb + 0.09, yb + 0.14, z0, z1, 'metal', 0xe2e1da);
    caja(0.02, XU, yb + 0.1, yb + 0.13, z0, z0 + 0.03, 'metal', 0xe2e1da);
    caja(0.02, XU, yb + 0.1, yb + 0.13, z1 - 0.03, z1, 'metal', 0xe2e1da);
  };
  abierta(2.4, 3.8, 6.3, 6.9);
  abierta(8.35, 9.2, 6.35, 6.9);

  // blue sign at the corner
  caja(0.12, XU, 4.5, 5.42, -0.45, 3.5, 'metal', 0x1f6fb5);
  aviso('izq', -0.42, 3.47, 4.53, 5.39, 0.1, 'EPS SURA', {fondo: 0x1f78c4, tinta: 0xffffff});

  // ---------- left facade, first floor ----------
  for (const z of [0, 4.08, 7.95, 10.4, 15.15, 17.98])
    caja(XL - 0.1, XL, 1.9, 4.5, z, z + 0.18, 'concreto', VIGA);
  poster('izq', 0.24, 4.04, XL, [
    [0.3, 1.3, 0xd8a7a0, 0x5a3b2c], [0.48, 1.55, 0xe4ddd6, 0x3a2a22],
    [0.72, 1.75, 0xb5453f, 0x4a2d22]], 0xd8d5cf);
  poster('izq', 4.3, 7.9, XL, [
    [0.3, 1.45, 0xd9a28a, 0x4a3024], [0.7, 1.4, 0x5b5a60, 0x2f2420]], 0xdad7d1);

  // recessed entrance
  ventana('izq', 9.35, 10.35, 1.95, 4.4, 1.9, {vidrio: 0x46545a, marco: 0x4a4740});
  ventana('izq', 8.35, 9.35, 1.95, 4.4, 1.9, {vidrio: 0x39464b, marco: 0x4a4740});

  // white gridded glazing and plant poster
  rejilla(10.6, 15.13, 1.95, 4.42, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, XL, {vidrio: 0xc9d0cd, marco: 0xa39c8c, nx: 2, ny: 7});
  }, {margenX: 0.02, margenY: 0});
  ventana('izq', 15.36, 17.95, 1.95, 4.42, XL, {vidrio: 0xbfc6c2, marco: MARCO});
  pano('izq', 15.45, 17.86, 2.04, 4.33, XL - 0.03, 'liso', 0xd3d5d0);
  for (let i = 0; i < 7; i++) {
    const z = 16.65 + (i - 3) * 0.26, y = 3.35 + (i % 3) * 0.25;
    cuad([XL - 0.04, 2.15, 16.62], [XL - 0.04, y, z - 0.13],
         [XL - 0.04, y + 0.4, z], [XL - 0.04, y, z + 0.13], 'liso', i % 2 ? 0x6a7466 : 0x7f8878);
  }

  // semi-basement panels on the side
  ventana('izq', 0.24, 2.1, 0.3, 1.9, XL, {vidrio: CREMA, marco: MARCO});
  ventana('izq', 2.15, 4.04, 0.3, 1.9, XL, {vidrio: CREMA, marco: MARCO});
  ventana('izq', 4.3, 7.9, 0.3, 1.9, XL, {vidrio: CREMA, marco: MARCO, nx: 2});

  // ---------- access ramp and landing ----------
  const R0 = 1.2, R1 = 8.0, H = 1.9, PISO = 0xa0705c, ZOC = 0x9b8f7d;
  caja(0, XL, 0, H, R1, D, 'concreto', ZOC);
  techo(0, XL, R1, D, H + 0.01, 'ladrillo', PISO);
  techo(XL, 1.9, 8.3, 10.4, H + 0.01, 'liso', 0x8c857a);
  inclinado(0, XL, 0, R0, H, R1, 'ladrillo', PISO);
  cuad([0, 0, R0], [0, 0, R1], [0, H, R1], [0, 0.01, R0], 'concreto', ZOC);
  const TUBO = 0xa9adad;
  for (let i = 0; i <= 5; i++) {
    const z = R0 + 0.05 + (R1 - R0 - 0.1) * i / 5;
    const y = H * (z - R0) / (R1 - R0);
    caja(0.02, 0.07, Math.max(0, y - 0.05), y + 0.95, z - 0.025, z + 0.025, 'metal', TUBO);
  }
  for (const h of [0.3, 0.6, 0.92]) {
    cuad([0.045, h, R0], [0.045, H + h, R1], [0.045, H + h + 0.05, R1], [0.045, h + 0.05, R0], 'metal', TUBO);
    cuad([0.02, h + 0.05, R0], [0.07, h + 0.05, R0], [0.07, H + h + 0.05, R1], [0.02, H + h + 0.05, R1], 'metal', TUBO);
  }
  baranda('izq', R1, D - 0.1, H, 0.08, {alto: 0.95, color: TUBO, cada: 0.6});

  // ---------- back facade (inferred) ----------
  rejilla(1.0, 12.6, 5.1, 6.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.06});
    // glass laid on the wall surface
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D, 'vidrio', VID);
  }, {margenX: 0.3, margenY: 0});
}
