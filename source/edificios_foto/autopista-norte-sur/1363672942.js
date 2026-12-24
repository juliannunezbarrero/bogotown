export const medidas = { ancho: 10.7, fondo: 30.9, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdbf94, CREMA2 = 0xc2b488, CREMA3 = 0xd8cca6, BLANCO = 0xecebe6;
  const GRIS = 0x8b8a84, OSCURO = 0x33363a, VID = 0x71838c, TEJA = 0x9a9990, TEJA2 = 0x84837b;
  const F = 6.62;            // set-back main facade plane
  const W = 10.5;
  const ZB = 18.5;           // end of the front two-storey block
  const ZM = 12.5;           // ridge
  const YE = 6.0, YR = 6.65; // eave and ridge

  // ---------- MASSING ----------
  caja(0, W, 0, 5.85, F, ZB, 'liso', CREMA);
  caja(0, W, 0, 5.5, ZB, 30.75, 'liso', CREMA2);
  // low side volume reaching the street along the left boundary
  caja(0, 1.98, 0, 2.4, 0.32, F, 'liso', CREMA);
  caja(0, 2.0, 2.4, 2.5, 0.3, F, 'concreto', 0xb5afa0);
  pano('der', 0.32, F, 0, 0.25, 1.99, 'concreto', 0x9b9482);

  // ---------- EAVE AND PITCHED ROOF ----------
  caja(0, W, 5.85, YE, 6.5, ZB + 0.1, 'liso', CREMA3);
  caja(0, W, 5.72, 5.85, 6.56, F, 'liso', CREMA2);
  const n = 30;
  for (let i = 0; i < n; i++) {
    const a = W * i / n, b = W * (i + 1) / n, c = i % 2 ? TEJA : TEJA2;
    const d = i % 2 ? 0.05 : 0.02;
    inclinado(a, b, YE + d, 6.5, YR + d, ZM, 'liso', c);
    inclinado(a, b, YR + d, ZM, YE + d, ZB + 0.1, 'liso', c);
    pano('frente', a, b, YE, YE + d, 6.5, 'liso', 0x6b6a62);
  }
  caja(0, W, YR - 0.03, YR + 0.1, ZM - 0.15, ZM + 0.15, 'liso', TEJA2);
  for (const x of [0, W]) {
    cuad([x, YE, 6.5], [x, YR + 0.03, ZM], [x, YE, ZB + 0.1], [x, YE, ZM], 'liso', CREMA2);
  }

  // ---------- UPPER FLOOR WINDOWS ----------
  const ventanal = (a, b, y0, y1, lat) => {
    const yt = y0 + (y1 - y0) * 0.64;
    const op = { vidrio: VID, marco: BLANCO, grosor: 0.08, saliente: 0.06 };
    ventana('frente', a, a + lat, y0, yt, F, op);
    ventana('frente', a, a + lat, yt, y1, F, op);
    ventana('frente', a + lat, b - lat, y0, y1, F, op);
    ventana('frente', b - lat, b, y0, yt, F, op);
    ventana('frente', b - lat, b, yt, y1, F, op);
    caja(a - 0.06, b + 0.06, y0 - 0.08, y0, F - 0.1, F, 'liso', CREMA3);
  };
  ventanal(1.3, 4.0, 3.87, 5.45, 0.6);
  ventanal(6.15, 9.85, 3.87, 5.5, 0.68);
  // yellow sticker on the first window
  pano('frente', 3.02, 3.26, 3.98, 4.2, F - 0.03, 'liso', 0xe0bd22);

  // fine relief lines on the render
  caja(6.0, 10.0, 3.08, 3.13, F - 0.04, F, 'liso', CREMA2);
  caja(6.0, 6.05, 3.13, 5.72, F - 0.03, F, 'liso', CREMA2);
  caja(9.95, 10.0, 3.13, 5.72, F - 0.03, F, 'liso', CREMA2);
  caja(0, W, 2.72, 2.8, F - 0.06, F, 'liso', CREMA2);

  // ---------- GROUND FLOOR ----------
  pano('frente', 2.0, W, 0, 0.3, F - 0.01, 'concreto', 0x9b9482);
  // dark grilled opening
  ventana('frente', 2.3, 3.45, 0.1, 2.45, F, { vidrio: 0x3f4a50, marco: 0x55585a, nx: 2, ny: 2 });
  for (let i = 1; i < 8; i++) {
    const x = 2.3 + 1.15 * i / 8;
    caja(x - 0.012, x + 0.012, 0.1, 2.45, F - 0.07, F, 'metal', 0x55585a);
  }
  // white louvred doors
  const persiana = (a, b, y1, hojas) => {
    caja(a - 0.07, b + 0.07, 0, y1 + 0.07, F - 0.04, F, 'liso', 0xd9d8d2);
    pano('frente', a, b, 0.02, y1, F - 0.05, 'metal', BLANCO);
    for (let j = 0; j < 14; j++) {
      const y = 0.18 + (y1 - 0.3) * j / 14;
      pano('frente', a + 0.06, b - 0.06, y, y + 0.045, F - 0.058, 'liso', 0xa3a5a3);
    }
    for (let k = 1; k < hojas; k++) {
      const x = a + (b - a) * k / hojas;
      caja(x - 0.03, x + 0.03, 0.02, y1, F - 0.075, F, 'metal', BLANCO);
    }
  };
  persiana(3.85, 5.65, 2.45, 2);
  persiana(8.3, 9.6, 2.45, 2);
  ventana('frente', 6.2, 7.8, 1.0, 2.4, F, { vidrio: 0x56666e, marco: BLANCO, nx: 3 });

  // white downpipe on the left joint
  caja(0.06, 0.17, 2.5, 5.85, F - 0.1, F, 'liso', BLANCO);

  // ---------- STREET FENCE (inside the lot strip) ----------
  const H = 2.55;
  caja(0.02, 0.12, 0, H + 0.05, 0.14, 0.32, 'metal', BLANCO);
  caja(1.87, 1.97, 0, H + 0.05, 0.14, 0.32, 'metal', BLANCO);
  caja(0.02, 1.97, 0.22, 0.28, 0.17, 0.23, 'metal', BLANCO);
  caja(0.02, 1.97, 2.22, 2.28, 0.17, 0.23, 'metal', BLANCO);
  for (let i = 1; i < 13; i++) {
    const x = 0.07 + 1.85 * i / 13;
    caja(x - 0.025, x + 0.025, 0.08, H, 0.14, 0.18, 'metal', BLANCO);
  }

  // ---------- ROOFTOP ----------
  // plinth and black water tank
  caja(3.2, 5.0, 5.9, 6.95, 10.1, 11.7, 'concreto', 0x5d5b57);
  const cx = 4.3, cz = 10.9, N = 12, ty0 = 6.95, ty1 = 8.05;
  const pt = (i, r, y) => {
    const t = 2 * Math.PI * i / N;
    return [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
  };
  for (let i = 0; i < N; i++) {
    cuad(pt(i, 0.5, ty0), pt(i + 1, 0.5, ty0), pt(i + 1, 0.6, ty1), pt(i, 0.6, ty1), 'liso', 0x202224);
    cuad(pt(i, 0.64, ty1 - 0.1), pt(i + 1, 0.64, ty1 - 0.1), pt(i + 1, 0.64, ty1 + 0.04), pt(i, 0.64, ty1 + 0.04), 'liso', 0x2c2e30);
  }
  for (let i = 0; i < N; i += 2) {
    cuad([cx, ty1 + 0.04, cz], pt(i, 0.64, ty1 + 0.04), pt(i + 1, 0.64, ty1 + 0.04), pt(i + 2, 0.64, ty1 + 0.04), 'liso', 0x292b2d);
  }
  // small pale rooftop boxes
  caja(1.5, 2.3, 5.9, 7.35, 11.0, 11.9, 'concreto', 0xb9b8b1);
  caja(1.42, 2.38, 7.35, 7.43, 10.92, 11.98, 'concreto', GRIS);
  caja(0.5, 1.3, 5.9, 6.95, 11.0, 11.8, 'concreto', 0x77756f);
  caja(2.3, 3.2, 5.9, 6.75, 10.4, 11.4, 'concreto', 0x6b6964);
  // antenna and posts
  caja(3.35, 3.39, 6.9, 8.55, 10.3, 10.34, 'metal', GRIS);
  caja(3.05, 3.69, 8.3, 8.33, 10.3, 10.33, 'metal', GRIS);
  caja(3.17, 3.57, 8.05, 8.08, 10.3, 10.33, 'metal', GRIS);
  for (const x of [0.5, 2.0, 9.6]) {
    caja(x - 0.02, x + 0.02, 5.95, 7.1, 7.4, 7.44, 'metal', OSCURO);
  }
  // small roof vent on the right
  caja(7.3, 7.7, 5.95, 6.4, 7.6, 8.0, 'metal', 0x55585a);

  // ---------- REAR BLOCK: flat roof with parapet ----------
  techo(0.15, W - 0.15, ZB + 0.1, 30.6, 5.52, 'concreto', 0x8f8c84);
  caja(0, 0.15, 5.5, 5.85, ZB, 30.75, 'liso', CREMA2);
  caja(W - 0.15, W, 5.5, 5.85, ZB, 30.75, 'liso', CREMA2);
  caja(0, W, 5.5, 5.85, 30.6, 30.75, 'liso', CREMA2);
  caja(4.4, 6.2, 5.5, 5.95, 22.5, 25.0, 'metal', 0x9ba0a2);
  techo(4.5, 6.1, 22.6, 24.9, 5.97, 'vidrio', 0x8fa3aa);

  // back facade
  const B = 30.75;
  rejilla(0.7, 9.8, 3.5, 5.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: VID, marco: BLANCO, nx: 3 });
  }, { margenX: 0.45, margenY: 0.12 });
  ventana('fondo', 1.15, 3.3, 0.95, 2.35, B, { vidrio: VID, marco: BLANCO, nx: 3 });
  ventana('fondo', 7.2, 9.35, 0.95, 2.35, B, { vidrio: VID, marco: BLANCO, nx: 3 });
  caja(4.6, 5.7, 0, 2.3, B, B + 0.05, 'metal', 0xd9d8d2);

  // party walls: weathered base and floor joint
  pano('izq', F, 30.75, 0, 0.3, -0.0, 'concreto', 0x9b9482);
  pano('der', F, 30.75, 0, 0.3, W + 0.01, 'concreto', 0x9b9482);
  pano('der', F, 30.75, 2.74, 2.8, W + 0.01, 'liso', CREMA2);
}
