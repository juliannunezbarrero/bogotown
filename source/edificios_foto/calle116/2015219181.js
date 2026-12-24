export const medidas = { ancho: 43.9, fondo: 19.7, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2c2d32, NEGRO2 = 0x1d1e22, LAD = 0xb39a74, LAD2 = 0xa08763;
  const NAR = 0xc8743f, VERDE = 0x8fbf5a, ACERO = 0xc3c6c8, HORM = 0x9a9c99;
  const VID = 0x39454e, ROJO = 0xb5303c, CREMA = 0xe9e4d6, SETO = 0x47602c, SETO2 = 0x5a7436;

  // ---------- helpers ----------
  function disco(cx, cy, r, z, color){
    const n = 12;
    for (let i = 0; i < n; i += 2){
      const p = k => {
        const t = k / n * Math.PI * 2;
        return [cx + Math.cos(t) * r, cy + Math.sin(t) * r, z];
      };
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  }
  function sirena(cx, cy, r, z, verde, claro){
    disco(cx, cy, r, z, claro);
    disco(cx, cy, r * 0.93, z - 0.012, verde);
    disco(cx, cy, r * 0.62, z - 0.024, claro);
    disco(cx, cy, r * 0.56, z - 0.036, verde);
    // simplified figure: face, crown and hair
    pano('frente', cx - r * 0.14, cx + r * 0.14, cy - r * 0.12, cy + r * 0.24, z - 0.048, 'liso', claro);
    pano('frente', cx - r * 0.2, cx + r * 0.2, cy + r * 0.28, cy + r * 0.38, z - 0.048, 'liso', claro);
    for (const s of [-1, 1]){
      cuad([cx + s * r * 0.2, cy + r * 0.15, z - 0.048], [cx + s * r * 0.28, cy + r * 0.15, z - 0.048],
           [cx + s * r * 0.42, cy - r * 0.32, z - 0.048], [cx + s * r * 0.28, cy - r * 0.32, z - 0.048], 'liso', claro);
    }
  }
  function seto(x0, x1, y, z0, z1, alto){
    const n = Math.max(1, Math.round((x1 - x0) / 0.55)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const h = alto + 0.11 * Math.sin(i * 2.3) + 0.06 * Math.sin(i * 5.1);
      caja(x0 + i * w, x0 + (i + 1) * w, y, y + h, z0 + 0.04 * (i % 2), z1, 'liso', i % 3 === 1 ? SETO2 : SETO);
    }
  }

  // ---------- main volumes ----------
  caja(12.5, 24, 0, 8.2, 2, 14, 'liso', NEGRO);              // Starbucks
  caja(24, 40.8, 0, 7.6, 7.5, 19.6, 'ladrillo', LAD);        // Archies
  caja(40.8, 43.9, 0, 5.2, 7.5, 19.6, 'ladrillo', LAD2);     // low right wing
  caja(4, 24, 0, 6.2, 14, 19.6, 'ladrillo', LAD);            // rear left wing

  // ---------- roofs, parapets ----------
  techo(12.8, 23.7, 2.3, 13.7, 8.22, 'concreto', 0x6c6d6e);
  caja(12.45, 24.05, 8.2, 8.4, 1.95, 2.2, 'metal', NEGRO2);
  caja(12.45, 24.05, 8.2, 8.4, 13.8, 14, 'metal', NEGRO2);
  caja(12.45, 12.7, 8.2, 8.4, 2.2, 13.8, 'metal', NEGRO2);
  caja(23.8, 24.05, 8.2, 8.4, 2.2, 13.8, 'metal', NEGRO2);
  techo(24.3, 40.5, 7.8, 19.3, 7.62, 'concreto', 0x8b8a85);
  caja(24, 40.8, 7.6, 7.78, 7.45, 7.75, 'concreto', 0x8f7a5a);
  caja(24, 40.8, 7.6, 7.78, 19.35, 19.6, 'concreto', 0x8f7a5a);
  caja(24, 24.25, 7.6, 7.78, 7.75, 19.35, 'concreto', 0x8f7a5a);
  caja(40.55, 40.8, 7.6, 7.78, 7.75, 19.35, 'concreto', 0x8f7a5a);
  techo(41, 43.7, 7.8, 19.3, 5.22, 'concreto', 0x85847f);
  caja(40.8, 43.9, 5.2, 5.32, 7.45, 7.7, 'concreto', 0x8f7a5a);
  techo(4.2, 23.8, 14.2, 19.4, 6.22, 'concreto', 0x85847f);
  caja(3.95, 24, 6.2, 6.34, 19.4, 19.62, 'concreto', 0x8f7a5a);
  caja(3.95, 4.2, 6.2, 6.34, 14, 19.4, 'concreto', 0x8f7a5a);
  // rooftop equipment
  caja(16, 18.2, 8.2, 9.1, 9.5, 11.2, 'metal', 0x9da0a1);
  caja(19.5, 20.7, 8.2, 8.95, 10, 11.2, 'metal', 0x8b8e90);
  caja(30, 32.4, 7.6, 8.8, 14.5, 16.3, 'metal', 0xa7a9a8);
  caja(34.5, 35.3, 7.6, 9.1, 15.5, 16.3, 'metal', 0x8e9191);
  // spotlights along the parapets
  for (const x of [26.2, 31.5, 33.8, 36.1, 38.8]){
    caja(x - 0.03, x + 0.03, 7.5, 7.6, 7.05, 7.5, 'metal', 0x55565a);
    caja(x - 0.13, x + 0.13, 7.36, 7.56, 6.92, 7.12, 'metal', 0xd2d2ce);
  }
  for (const x of [14.5, 18.5, 23]) caja(x - 0.2, x + 0.2, 8.4, 8.56, 1.95, 2.2, 'metal', 0xb9bbbb);

  // ---------- Starbucks: front ----------
  aviso('frente', 13, 21.2, 7.15, 7.95, 1.96, 'STARBUCKS COFFEE', {fondo: NEGRO, tinta: 0xf1f1ee});
  sirena(22.45, 7.5, 0.52, 1.95, 0x1d6b4c, 0xeef0ea);
  ventana('frente', 12.9, 23.4, 4.75, 6.65, 2, {vidrio: 0x4b5654, marco: NEGRO2, grosor: 0.1, nx: 5, ny: 1});
  for (const x of [16.05, 18.15, 22.35]) sirena(x, 5.75, 0.62, 1.9, 0x59625f, 0xb9bfbb);
  caja(12.5, 24, 4.35, 4.55, 1.88, 2, 'metal', NEGRO2);
  // cladding joints on the ground floor
  for (let x = 13.6; x < 23.9; x += 1.45) pano('frente', x, x + 0.03, 0.1, 4.35, 1.985, 'liso', 0x16171a);
  ventana('frente', 13.2, 14.9, 0.9, 3.2, 2, {vidrio: VID, marco: NEGRO2, nx: 2, ny: 1});
  ventana('frente', 15.9, 17.6, 0.9, 3.2, 2, {vidrio: VID, marco: NEGRO2, nx: 2, ny: 1});
  ventana('frente', 18.8, 21.4, 0.9, 3.2, 2, {vidrio: VID, marco: NEGRO2, nx: 3, ny: 1});
  // side entrance beside the terrace
  ventana('frente', 22.2, 23.6, 0.12, 2.7, 2, {vidrio: VID, marco: 0x4a4b50, nx: 2, ny: 1});
  caja(22, 23.8, 0, 0.12, 1.2, 2, 'concreto', HORM);
  // right side, visible above and below the terrace canopy
  ventana('der', 2.5, 6.9, 4.85, 6.6, 24, {vidrio: 0x45474d, marco: NEGRO2, grosor: 0.1, nx: 3, ny: 1});
  ventana('der', 3.2, 6.4, 0.9, 3, 24, {vidrio: VID, marco: NEGRO2, nx: 3, ny: 1});
  // left side above the pergola
  ventana('izq', 2.6, 13.3, 5.75, 7.35, 12.5, {vidrio: VID, marco: NEGRO2, grosor: 0.09, nx: 7, ny: 2});

  // Starbucks planter
  caja(13, 21.9, 0, 0.75, 0.35, 1.1, 'concreto', 0xaaa79f);
  for (let x = 14.8; x < 21.5; x += 1.78) pano('frente', x, x + 0.03, 0, 0.75, 0.335, 'liso', 0x64635f);
  seto(13.1, 21.8, 0.75, 0.42, 1.04, 0.6);

  // ---------- Starbucks: sloping pergola terrace on the left ----------
  const xa = 0.6, xb = 12.5, ya = 3.1, yb = 5.4, za = 0.9, zb = 14;
  const yp = x => ya + (yb - ya) * (x - xa) / (xb - xa);
  cuad([xa, ya, za], [xb, yb, za], [xb, yb, zb], [xa, ya, zb], 'metal', 0x34363b);
  cuad([xa, ya - 0.28, za], [xb, yb - 0.28, za], [xb, yb, za], [xa, ya, za], 'metal', NEGRO2);
  cuad([xa, ya - 0.28, zb], [xb, yb - 0.28, zb], [xb, yb, zb], [xa, ya, zb], 'metal', NEGRO2);
  pano('izq', za, zb, ya - 0.28, ya, xa, 'metal', NEGRO2);
  // roof ribs
  for (let i = 0; i <= 8; i++){
    const z = za + 0.05 + i * (zb - za - 0.15) / 8;
    cuad([xa, ya, z], [xb, yb, z], [xb, yb + 0.1, z], [xa, ya + 0.1, z], 'metal', 0x4a4c51);
  }
  // posts and tie beam
  for (const x of [0.8, 3.7, 6.6, 9.5, 12.25]){
    caja(x - 0.08, x + 0.08, 0, yp(x) - 0.1, 1, 1.16, 'metal', NEGRO2);
  }
  for (const z of [4.2, 7.4, 10.6, 13.7]) caja(0.72, 0.88, 0, ya - 0.02, z - 0.08, z + 0.08, 'metal', NEGRO2);
  caja(0.72, 12.5, 2.72, 2.84, 1.02, 1.14, 'metal', NEGRO2);
  for (let x = 4.4; x < 12.3; x += 0.75) caja(x - 0.025, x + 0.025, 2.84, yp(x) - 0.1, 1.05, 1.11, 'metal', 0x3d3f44);
  // glazed enclosure under the roof
  caja(2.4, 12.5, 0, 3.2, 3, 14, 'liso', NEGRO2);
  ventana('frente', 2.5, 8.2, 0.35, 3, 3, {vidrio: VID, marco: NEGRO2, nx: 5, ny: 1});
  ventana('frente', 8.4, 10.2, 0.05, 3, 3, {vidrio: VID, marco: 0x4a4b50, nx: 2, ny: 1});
  ventana('frente', 10.4, 12.4, 0.35, 3, 3, {vidrio: VID, marco: NEGRO2, nx: 2, ny: 1});
  ventana('izq', 3.2, 13.7, 0.35, 3, 2.4, {vidrio: VID, marco: NEGRO2, nx: 8, ny: 1});
  // low planters around the pergola
  caja(0.8, 7.9, 0, 0.55, 0.95, 1.5, 'concreto', 0x77766f);
  seto(0.9, 7.8, 0.55, 1.18, 1.46, 0.5);
  baranda('izq', 1.5, 13.6, 0, 0.8, {alto: 1.05, color: NEGRO2, cada: 0.35});
  // second Archies sign, facing left on the rear wing
  aviso('izq', 14.7, 18.9, 4, 5.7, 3.96, 'Archies', {fondo: LAD, tinta: ROJO});

  // ---------- Archies: brick front above the terrace ----------
  // striped red emblem
  caja(24.85, 26.3, 5.95, 6.45, 7.4, 7.5, 'liso', ROJO);
  caja(25.6, 26.3, 6.45, 7.2, 7.4, 7.5, 'liso', ROJO);
  for (let i = 0; i < 5; i++){
    pano('frente', 24.9, 25.55, 6.0 + i * 0.09, 6.03 + i * 0.09, 7.385, 'liso', 0x7c2029);
    pano('frente', 25.65, 26.25, 6.55 + i * 0.13, 6.59 + i * 0.13, 7.385, 'liso', 0x7c2029);
  }
  aviso('frente', 26.4, 31.7, 5.75, 7.25, 7.45, 'Archies', {fondo: LAD, tinta: ROJO});
  pano('frente', 29.95, 30.2, 7.12, 7.3, 7.43, 'liso', 0x4d8a3c);
  // long slit windows with dark reveals
  for (const w of [[33.3, 36.8], [37.3, 40.1]]){
    ventana('frente', w[0], w[1], 5.05, 5.85, 7.5, {vidrio: 0x343b3d, marco: 0x5a4630, grosor: 0.1, saliente: 0.08, nx: 2, ny: 1});
    caja(w[0] - 0.08, w[1] + 0.08, 4.95, 5.05, 7.38, 7.5, 'ladrillo', LAD2);
  }

  // ---------- Archies: ground floor wall inside the terrace ----------
  caja(24, 40.2, 0, 4.45, 7.38, 7.5, 'liso', NAR);
  caja(40.2, 42.1, 0, 4.45, 7.36, 7.5, 'liso', VERDE);
  caja(42.1, 43.9, 0, 4.45, 7.38, 7.5, 'liso', NAR);
  pano('frente', 24.05, 25.3, 0.15, 3.6, 7.36, 'liso', 0x3a2a24);
  for (let i = 0; i < 8; i++) caja(25.4 + i * 0.17, 25.46 + i * 0.17, 0.15, 3.1, 7.26, 7.38, 'liso', 0xd9d3b8);
  for (let i = 0; i < 4; i++) caja(25.4, 26.65, 0.7 + i * 0.75, 0.77 + i * 0.75, 7.24, 7.38, 'liso', 0xd9d3b8);
  ventana('frente', 26.9, 28.5, 0.9, 3.3, 7.38, {vidrio: VID, marco: 0x4b2a1c, nx: 2, ny: 2});
  caja(29.6, 31.9, 2.1, 3.45, 7.24, 7.38, 'liso', 0x15171b);
  pano('frente', 29.68, 31.82, 2.18, 3.37, 7.23, 'vidrio', 0x24405a);
  ventana('frente', 32.5, 35.7, 0.15, 3.1, 7.38, {vidrio: VID, marco: 0x4b2a1c, grosor: 0.12, nx: 4, ny: 2});
  ventana('frente', 36, 40, 0.15, 3.2, 7.38, {vidrio: 0x22282b, marco: 0x33241d, grosor: 0.12, nx: 4, ny: 1});
  pano('frente', 41, 41.8, 0.15, 2.6, 7.34, 'liso', 0x2f3b28);
  ventana('frente', 42.35, 43.7, 0.15, 3.1, 7.38, {vidrio: VID, marco: 0x4b2a1c, grosor: 0.1, nx: 2, ny: 1});

  // ---------- Archies terrace: deck, planter, hedge, glass ----------
  caja(24, 43.9, 0, 0.15, 0.7, 7.4, 'concreto', 0x7d6a58);
  caja(24.6, 43.9, 0, 1.2, 0, 0.75, 'concreto', HORM);
  const np = 18, pw = 19.3 / np;
  for (let i = 0; i < np; i++){
    const x = 24.6 + i * pw;
    pano('frente', x + 0.02, x + pw - 0.02, 0.06, 1.17, -0.02, 'metal', i % 2 ? 0xa4a7a5 : 0x9b9e9d);
    pano('frente', x - 0.015 + (i ? 0 : 0.015), x + 0.02, 0, 1.2, -0.025, 'liso', 0x4e504f);
    for (const y of [0.18, 1.05]){
      pano('frente', x + 0.09, x + 0.13, y, y + 0.04, -0.03, 'liso', 0x55585a);
      pano('frente', x + pw - 0.13, x + pw - 0.09, y, y + 0.04, -0.03, 'liso', 0x55585a);
    }
  }
  seto(24.7, 43.8, 1.2, 0.08, 0.62, 0.82);
  baranda('frente', 24.6, 43.9, 1.2, 0.7, {alto: 1.05, color: 0x6a5a4c, vidrio: 0x7f8d8c});
  // access steps and handrail at the left end
  caja(22.6, 24.6, 0, 0.08, 0.2, 1.2, 'concreto', HORM);
  baranda('izq', 0.75, 2.6, 0.15, 24.55, {alto: 1.05, color: 0x3a3b3e, cada: 0.2});

  // ---------- Archies terrace: steel canopy with scalloped awnings ----------
  const cy0 = 4.25, cy1 = 4.5;
  caja(22, 43.9, cy0, cy1, 0.1, 0.32, 'metal', ACERO);
  pano('frente', 22, 43.9, cy1 - 0.06, cy1, 0.085, 'metal', 0x85898c);
  caja(24, 43.9, cy0, cy1, 3.7, 3.88, 'metal', ACERO);
  caja(24, 43.9, cy0, cy1, 7.2, 7.4, 'metal', ACERO);
  const ns = 17, sw = 21.9 / ns, sag = 0.46, seg = 6;
  for (let i = 0; i < ns; i++){
    const x0 = 22 + i * sw;
    const zf = x0 + sw > 24.05 && x0 >= 23.9 ? 7.38 : 2;
    for (let k = 0; k < seg; k++){
      const u0 = k / seg, u1 = (k + 1) / seg;
      const h0 = cy0 + 0.02 - sag * Math.sin(Math.PI * u0), h1 = cy0 + 0.02 - sag * Math.sin(Math.PI * u1);
      const a = x0 + u0 * sw, b = x0 + u1 * sw;
      cuad([a, h0, 0.14], [b, h1, 0.14], [b, h1, zf], [a, h0, zf], 'liso', k < 3 ? CREMA : 0xd8d1bf);
      cuad([a, h0, 0.13], [b, h1, 0.13], [b, cy0 + 0.03, 0.13], [a, cy0 + 0.03, 0.13], 'liso', 0xf2efe6);
    }
  }
  // cross beams, masts and tie rods
  const mastiles = [[24.6, -1], [30.6, -1], [36.6, 1], [41.5, 1]];
  for (const [x, s] of mastiles){
    caja(x - 0.07, x + 0.07, cy0, cy1 + 0.04, 0.3, 7.4, 'metal', ACERO);
    caja(x - 0.13, x + 0.13, 0, 5.85, 0.78, 1.04, 'metal', 0xb4b8ba);
    caja(x - 0.16, x + 0.16, 5.85, 5.91, 0.75, 1.07, 'metal', 0xd5d8d9);
    caja(x - 0.08, x + 0.08, 0, cy0, 5.2, 5.36, 'metal', 0x6d6f70);
    for (const d of [1.1, 2.3]){
      const xe = x + s * d;
      cuad([x, 5.5, 0.8], [x, 5.6, 0.8], [xe, cy1 + 0.04, 0.25], [xe, cy1 - 0.06, 0.25], 'metal', 0xe2e4e4);
      cuad([x, 5.55, 0.76], [x, 5.55, 0.86], [xe, cy1, 0.31], [xe, cy1, 0.21], 'metal', 0xcfd2d3);
    }
    cuad([x - 0.04, 5.6, 1], [x + 0.04, 5.6, 1], [x + 0.04, cy1, 3.8], [x - 0.04, cy1, 3.8], 'metal', 0xdfe1e1);
  }
  caja(43.74, 43.9, 1.1, cy1, 0.35, 0.51, 'metal', ACERO);
  caja(43.76, 43.9, cy0, cy1, 0.3, 7.4, 'metal', ACERO);
  // small floodlights on the front beam
  for (const x of [27.5, 33.5, 39.5]) caja(x - 0.14, x + 0.14, cy1, cy1 + 0.1, 0.1, 0.3, 'metal', 0x3a3b3e);

  // ---------- back (inferred) ----------
  rejilla(5, 23, 3.6, 5.2, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.6, {vidrio: VID, marco: 0x4a4038, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0.1});
  rejilla(25, 40, 4.8, 6.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.6, {vidrio: VID, marco: 0x4a4038, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0.1});
  pano('fondo', 27, 28.2, 0, 2.3, 19.63, 'metal', 0x5b5d5f);
  pano('fondo', 35, 37.4, 0, 2.6, 19.63, 'metal', 0x6a6c6d);
  pano('fondo', 12, 13.1, 0, 2.3, 19.63, 'metal', 0x5b5d5f);
}
