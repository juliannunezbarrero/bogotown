export const medidas = { ancho: 17, fondo: 27.7, alto: 21 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3654a, BR2 = 0x96593f, SILL = 0xb98570, DARK = 0x2b2826, LOUV = 0x4a413c;
  const GL = 0x3d474c, ROOF = 0x8b8780, HEDGE = 0x4b4a2c, CONC = 0x9a958c;
  const XL = 1.2;                         // left facade plane
  const F = x => 4.85 - 0.21176 * x;      // oblique main facade line
  const P = (x, y, d) => [x, y, F(x) + d];

  // block following the oblique street line (open at the back)
  function obl(x0, x1, y0, y1, d0, d1, mat, col){
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y1,d0), P(x0,y1,d0), mat, col);
    cuad(P(x0,y1,d0), P(x1,y1,d0), P(x1,y1,d1), P(x0,y1,d1), mat, col);
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y0,d1), P(x0,y0,d1), mat, col);
    cuad(P(x0,y0,d0), P(x0,y1,d0), P(x0,y1,d1), P(x0,y0,d1), mat, col);
    cuad(P(x1,y0,d0), P(x1,y1,d0), P(x1,y1,d1), P(x1,y0,d1), mat, col);
  }
  const sill = k => 1.85 + 2.8 * k;
  const top = k => 3.4 + 2.8 * k;

  // ---------- inner solid volumes ----------
  caja(1.9, 16.2, 0, 18.0, 6, 23.5, 'ladrillo', BR2);
  caja(5.0, 9.0, 0, 18.0, 4.3, 6, 'ladrillo', BR2);
  caja(9.0, 13.0, 0, 18.0, 3.5, 6, 'ladrillo', BR2);
  caja(13.0, 16.2, 0, 18.0, 2.65, 6, 'ladrillo', BR2);
  caja(16.2, 17, 0, 18.6, 2.45, 23, 'ladrillo', BR);
  caja(3, 17, 0, 18.25, 23, 27.4, 'ladrillo', BR);

  // ---------- full height piers of the main facade ----------
  obl(3.6, 5.4, 0, 19.0, -0.3, 1.2, 'ladrillo', BR);
  obl(13.7, 16.2, 0, 18.6, 0, 1.5, 'ladrillo', BR);

  // ---------- main facade, long window strips ----------
  const A = 5.4, B = 13.7, W = B - A;
  const cuts = [0.004, 0.035, 0.285, 0.305, 0.35, 0.37, 0.505, 0.64, 0.655, 0.715, 0.735, 0.965, 0.996];
  for (let k = 0; k < 6; k++){
    const s = sill(k), t = top(k);
    const g = k === 0 ? 0.5 : 0.35;
    cuad(P(A,s,g), P(B,s,g), P(B,t,g), P(A,t,g), 'vidrio', GL);
    obl(A, B, s, s + 0.07, g - 0.1, g, 'metal', DARK);
    obl(A, B, t - 0.07, t, g - 0.1, g, 'metal', DARK);
    for (const c of cuts){
      const x = A + W * c, h = c === 0.505 ? 0.015 : 0.03;
      obl(Math.max(A, x - h), Math.min(B, x + h), s + 0.07, t - 0.07, g - 0.09, g, 'metal', DARK);
    }
    for (const q of [[0.305, 0.35], [0.655, 0.715]]){
      const x0 = A + W * q[0], x1 = A + W * q[1];
      obl(x0, x1, s + 0.07, t - 0.07, g - 0.05, g, 'metal', LOUV);
      for (let i = 1; i < 4; i++){
        const x = x0 + (x1 - x0) * i / 4;
        obl(x - 0.015, x + 0.015, s + 0.07, t - 0.07, g - 0.08, g - 0.05, 'metal', DARK);
      }
    }
  }
  obl(A, B, 0, sill(0), 0.3, 1.2, 'ladrillo', BR);
  for (let k = 0; k < 6; k++){
    const y0 = top(k), y1 = k < 5 ? sill(k + 1) : 18.25;
    obl(A, B, y0, y1, 0, 1.2, 'ladrillo', BR);
    if (k < 5) obl(A, B, y1 - 0.13, y1 + 0.015, -0.03, 0.3, 'ladrillo', SILL);
  }
  obl(A, B, 18.25, 18.6, 0, 0.3, 'ladrillo', BR);

  // ---------- left corner bay: wrapping bands, recessed corner glass ----------
  const zc = F(XL) + 1.2;
  obl(1.5, 3.6, 0, sill(0), 0.3, 1.2, 'ladrillo', BR);
  caja(1.5, 3, 0, sill(0), F(1.5) + 0.31, 9.8, 'ladrillo', BR);
  caja(1.5, 3, 0, sill(0), 16.6, 23.8, 'ladrillo', BR);
  for (let k = 0; k < 6; k++){
    const s = sill(k), t = top(k);
    const y1 = k < 5 ? sill(k + 1) : 18.25;
    // bands
    obl(XL, 3.6, t, y1, 0, 1.2, 'ladrillo', BR);
    caja(XL, 3, t, y1, zc, 9.8, 'ladrillo', BR);
    caja(XL, 3, t, y1, 16.6, 24.1, 'ladrillo', BR);
    if (k < 5){
      obl(XL, 3.6, y1 - 0.13, y1 + 0.015, -0.03, 0.3, 'ladrillo', SILL);
      caja(XL - 0.03, XL + 0.3, y1 - 0.13, y1 + 0.015, F(XL), 9.8, 'ladrillo', SILL);
      caja(XL - 0.03, XL + 0.3, y1 - 0.13, y1 + 0.015, 16.6, 24.1, 'ladrillo', SILL);
    }
    // front glass of the corner
    const g = 0.7;
    cuad(P(1.7,s,g), P(3.6,s,g), P(3.6,t,g), P(1.7,t,g), 'vidrio', GL);
    obl(1.7, 3.6, s, s + 0.07, g - 0.08, g, 'metal', DARK);
    obl(1.7, 3.6, t - 0.07, t, g - 0.08, g, 'metal', DARK);
    for (const x of [1.74, 2.2, 2.3, 3.56]) obl(x - 0.035, x + 0.035, s, t, g - 0.09, g, 'metal', DARK);
    // side glass, front half
    const z0 = F(1.7) + g;
    ventana('izq', z0, 6.4, s, t, 1.7, {vidrio: GL, marco: DARK, nx: 2});
    ventana('izq', 6.4, 9.8, s, t, 1.7, {vidrio: GL, marco: DARK, nx: 2});
    caja(1.62, 1.72, s, t, 6.3, 6.65, 'metal', LOUV);
    // side glass, back half, turning the rear corner
    ventana('izq', 16.6, 19.9, s, t, 1.7, {vidrio: GL, marco: DARK, nx: 2});
    ventana('izq', 19.9, 23.6, s, t, 1.7, {vidrio: GL, marco: DARK, nx: 3});
    caja(1.62, 1.72, s, t, 19.7, 20.1, 'metal', LOUV);
    ventana('fondo', 1.7, 3, s, t, 23.6, {vidrio: GL, marco: DARK});
  }
  // parapets of the corner bays
  obl(XL, 3.6, 18.25, 18.6, 0, 0.3, 'ladrillo', BR);
  caja(XL, 1.5, 18.25, 18.6, F(XL) + 0.3, 9.8, 'ladrillo', BR);
  caja(XL, 1.5, 18.25, 18.6, 16.6, 24.1, 'ladrillo', BR);
  caja(1.5, 3, 18.25, 18.6, 23.8, 24.1, 'ladrillo', BR);

  // ---------- narrow recessed strip at the right end ----------
  for (let k = 0; k < 6; k++)
    ventana('frente', 16.32, 16.88, sill(k), top(k), 2.45, {vidrio: GL, marco: DARK});

  // ---------- entrance tower with the tall glazed arch (side street) ----------
  const TX = 0.55, zm = 13.2, R = 1.45, ys = 16.2, yh = 17.7;
  caja(0.9, 3, 0, 19.2, 9.8, 10.4, 'ladrillo', BR2);
  caja(0.9, 3, 0, 19.2, 16.0, 16.6, 'ladrillo', BR2);
  caja(TX, 2.2, 0, 20, 10.4, zm - R, 'ladrillo', BR);
  caja(TX, 2.2, 0, 20, zm + R, 16.0, 'ladrillo', BR);
  caja(TX, 2.2, yh, 20, zm - R, zm + R, 'ladrillo', BR);
  caja(2.2, 6, 18, 21, 10.9, 15.5, 'ladrillo', BR);
  pano('izq', zm - R, zm + R, 4.0, yh, 1.0, 'vidrio', 0x2f3a40);
  const n = 14;
  for (let i = 0; i < n; i++){
    const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
    const za = zm + R * Math.cos(a), ya = ys + R * Math.sin(a);
    const zb = zm + R * Math.cos(b), yb = ys + R * Math.sin(b);
    cuad([TX, ya, za], [TX, yb, zb], [TX, yh, zb], [TX, yh, za], 'ladrillo', BR);
    cuad([TX, ya, za], [TX, yb, zb], [1.0, yb, zb], [1.0, ya, za], 'ladrillo', BR2);
  }
  for (const o of [-1.41, -0.72, 0, 0.72, 1.41]){
    const h = ys + Math.sqrt(R * R - o * o);
    caja(0.91, 1.0, 4.0, h, zm + o - 0.035, zm + o + 0.035, 'metal', DARK);
  }
  for (let i = 0; i <= 13; i++){
    const y = 4.1 + (ys - 4.1) * i / 13;
    caja(0.93, 1.0, y - 0.03, y + 0.03, zm - R, zm + R, 'metal', DARK);
  }
  caja(0.93, 1.0, 16.87, 16.93, zm - 1.25, zm + 1.25, 'metal', DARK);

  // entrance canopy, sign, doors and steps
  caja(0.05, 1.2, 3.05, 4.1, 10.0, 16.4, 'ladrillo', BR);
  caja(0.04, 1.2, 2.93, 3.05, 10.0, 16.4, 'concreto', CONC);
  aviso('izq', 12.0, 16.0, 3.4, 3.85, 0.035, 'EDIFICIO KANSEI P. H.', {fondo: BR, tinta: 0x2a211d});
  caja(1.1, 1.95, 0, 0.9, zm - R, zm + R, 'concreto', CONC);
  ventana('izq', zm - R, zm + R, 0.9, 2.93, 1.4, {vidrio: 0x2a2f31, marco: 0x3a2a22, nx: 4});
  for (let i = 0; i < 5; i++)
    caja(0.05 + 0.21 * i, 1.15, 0.18 * i, 0.18 * (i + 1), zm - R, zm + R, 'ladrillo', BR2);
  baranda('frente', 0.08, 0.55, 1.1, zm - R - 0.06, {alto: 0.9, color: DARK, cada: 0.12});
  baranda('frente', 0.08, 0.55, 1.1, zm + R + 0.06, {alto: 0.9, color: DARK, cada: 0.12});

  // ---------- brick planters with low hedge ----------
  obl(0.05, 17, 0, 1.1, -1.2, -0.95, 'ladrillo', BR2);
  obl(0.05, 17, 1.1, 1.2, -1.23, -0.92, 'ladrillo', 0x7d4a38);
  obl(0.3, 17, 0, 1.05, -0.95, 0.35, 'liso', 0x4a3a2c);
  obl(0.35, 16.95, 1.05, 1.5, -0.85, -0.3, 'liso', HEDGE);
  for (const q of [[3.9, zm - R], [zm + R, 24.0]]){
    caja(0.05, 0.3, 0, 1.1, q[0], q[1], 'ladrillo', BR2);
    const a = q[0] < 10 ? 4.9 : 16.0, b = q[0] < 10 ? 10.4 : 23.9;
    caja(0.3, 1.55, 0, 1.0, a, b, 'liso', 0x4a3a2c);
    caja(0.36, 0.88, 1.0, 1.4, a, b, 'liso', HEDGE);
  }

  // ---------- rear facade ----------
  for (let k = 0; k < 6; k++){
    rejilla(3.6, 16.4, sill(k), top(k), 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 27.4, {vidrio: GL, marco: DARK, nx: 3});
    }, {margenX: 0.35, margenY: 0});
  }

  // ---------- roof ----------
  cuad(P(1.3, 18.26, 0.2), P(16.2, 18.26, 0.2), [16.2, 18.26, 23.05], [1.3, 18.26, 23.9], 'concreto', ROOF);
  techo(3.1, 16.8, 23.05, 27.2, 18.27, 'concreto', ROOF);
  caja(3, 17, 18.25, 18.6, 27.15, 27.4, 'ladrillo', BR);
  caja(16.75, 17, 18.25, 18.6, 23, 27.15, 'ladrillo', BR);
  caja(3, 3.25, 18.25, 18.6, 24.1, 27.15, 'ladrillo', BR);
  caja(3.9, 4.9, 18.2, 19.6, 5.3, 6.3, 'ladrillo', BR2);

  // glazed rooftop room with sloped grid
  const gx0 = 5.6, gx1 = 15.6, gz0 = 5.2, gz1 = 9, gy0 = 19.4, gy1 = 20.8;
  caja(gx0, gx1, 18.2, gy1, gz1, 20, 'ladrillo', BR);
  techo(gx0 + 0.1, gx1 - 0.1, gz1 + 0.1, 19.9, gy1 + 0.02, 'concreto', ROOF);
  ventana('frente', gx0, gx1, 18.26, gy0, gz0, {vidrio: 0x66757c, marco: DARK, nx: 10});
  inclinado(gx0, gx1, gy0, gz0, gy1, gz1, 'vidrio', 0x66757c);
  for (const x of [gx0, gx1])
    cuad([x, 18.26, gz0], [x, gy0, gz0], [x, gy1, gz1], [x, 18.26, gz1], 'vidrio', 0x66757c);
  for (let i = 0; i <= 10; i++){
    const x = gx0 + (gx1 - gx0 - 0.07) * i / 10;
    inclinado(x, x + 0.07, gy0 + 0.03, gz0, gy1 + 0.03, gz1, 'metal', DARK);
  }
  for (let j = 0; j <= 4; j++){
    const f = j / 4 * 0.98, f2 = f + 0.02;
    inclinado(gx0, gx1, gy0 + (gy1 - gy0) * f + 0.035, gz0 + (gz1 - gz0) * f,
      gy0 + (gy1 - gy0) * f2 + 0.035, gz0 + (gz1 - gz0) * f2, 'metal', DARK);
  }
  rejilla(gz1 + 0.5, 19.5, 18.9, 20.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, gx0, {vidrio: GL, marco: DARK, nx: 2});
    ventana('der', a0, a1, y0, y1, gx1, {vidrio: GL, marco: DARK, nx: 2});
  }, {margenX: 0.4, margenY: 0});
}
