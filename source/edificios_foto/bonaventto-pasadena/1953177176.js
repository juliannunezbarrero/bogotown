export const medidas = { ancho: 9.0, fondo: 18.4, alto: 6.33 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0;
  const BLANCO = 0xeeeeec, BLANCO2 = 0xe0e0de, TEJA = 0xa9523c, TEJA2 = 0xbb6349, TEJA3 = 0x984532;
  const MADERA = [0xa3592f, 0x97502a, 0xad6236, 0x9c552c];
  const NEGRO = 0x25262a, VIDRIO = 0x59656b, GRIS = 0x8f8f8b;
  const ZU = 0.9;      // upper facade plane
  const ZB = 15.0;     // back of the upper floor
  const ZF = 18.2;     // back of the ground floor

  // Barrel tile strip, from the low front edge to the high rear edge
  function tejas(x0, x1, z0, y0, z1, y1){
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TEJA3);
    const n = Math.round((x1 - x0) / 0.225), p = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++){
      const a = x0 + i * p + p * 0.12, b = x0 + (i + 1) * p - p * 0.12;
      const c = a + p * 0.2, d = b - p * 0.2;
      const col = i % 3 === 0 ? TEJA2 : TEJA;
      cuad([a, y0, z0], [c, y0 + h, z0], [c, y1 + h, z1], [a, y1, z1], 'liso', col);
      cuad([c, y0 + h, z0], [d, y0 + h, z0], [d, y1 + h, z1], [c, y1 + h, z1], 'liso', col);
      cuad([d, y0 + h, z0], [b, y0, z0], [b, y1, z1], [d, y1 + h, z1], 'liso', col);
      cuad([a, y0, z0], [b, y0, z0], [d, y0 + h, z0], [c, y0 + h, z0], 'liso', TEJA3);
    }
  }

  // ---------- MASSING ----------
  caja(0, W, 0, 2.78, 0.25, ZF, 'liso', BLANCO);
  caja(0, W, 2.7, 5.7, ZU, ZB, 'liso', BLANCO);

  // ---------- GROUND FLOOR FRONT ----------
  const g0 = 0.55, g1 = 6.35, gH = 2.4;
  const d0 = 7.1, d1 = 8.4;
  caja(0, g0, 0, 2.78, 0, 0.27, 'liso', BLANCO);
  caja(g1, d0, 0, 2.78, 0, 0.27, 'liso', BLANCO);
  caja(d1, W, 0, 2.78, 0, 0.27, 'liso', BLANCO);
  caja(g0, g1, gH, 2.78, 0, 0.27, 'liso', BLANCO);
  caja(d0, d1, gH, 2.78, 0, 0.27, 'liso', BLANCO);
  // reddish skirting
  caja(0, g0, 0, 0.14, -0.02, 0.05, 'liso', 0x8d5746);
  caja(g1, d0, 0, 0.14, -0.02, 0.05, 'liso', 0x8d5746);
  caja(d1, W, 0, 0.14, -0.02, 0.05, 'liso', 0x8d5746);

  // Slatted timber doors
  function porton(a0, a1, n, hojas){
    pano('frente', a0, a1, 0, gH, 0.24, 'liso', 0x3a2115);
    const p = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      caja(a0 + i * p + 0.012, a0 + (i + 1) * p - 0.012, 0.05, gH - 0.03, 0.14, 0.25, 'liso', MADERA[(i * 7 + (i >> 1)) % 4]);
    }
    for (let k = 1; k < hojas; k++){
      const x = a0 + (a1 - a0) * k / hojas;
      caja(x - 0.018, x + 0.018, 0, gH, 0.125, 0.25, 'liso', 0x4a2917);
    }
    caja(a0, a1, gH - 0.05, gH, 0.1, 0.25, 'metal', 0x54331f);
  }
  porton(g0, g1, 40, 4);
  porton(d0, d1, 9, 1);
  caja(d0 + 0.1, d0 + 0.14, 0.95, 1.25, 0.09, 0.15, 'metal', 0xb8b8b4);
  // intercom and house number plate
  caja(6.66, 6.8, 1.35, 1.6, -0.03, 0.02, 'metal', 0x9a9c9c);
  caja(5.45, 5.75, 2.47, 2.6, -0.02, 0.02, 'liso', 0x4a3a30);

  // ---------- TILED CANOPY ----------
  caja(0, W, 2.68, 2.8, -0.38, ZU, 'liso', BLANCO2);
  tejas(0, W, -0.42, 2.8, ZU, 3.18);
  for (const x of [0, W]){
    cuad([x, 2.74, -0.38], [x, 2.81, -0.38], [x, 3.18, ZU], [x, 2.74, ZU], 'liso', BLANCO2);
  }

  // ---------- UPPER FLOOR: LONG BARRED WINDOW ----------
  const b0 = 0.2, b1 = 5.5, s = 3.38, t = 4.86;
  const nv = 3, pv = (b1 - b0) / nv;
  for (let i = 0; i < nv; i++){
    ventana('frente', b0 + i * pv + 0.07, b0 + (i + 1) * pv - 0.07, s, t, ZU,
      {vidrio: VIDRIO, marco: NEGRO, grosor: 0.07, saliente: 0.05, nx: 3, ny: 1});
  }
  // planter shelf and flowers
  caja(b0, b1, 3.1, 3.36, 0.58, ZU, 'liso', BLANCO2);
  for (let i = 0; i < 24; i++){
    const x = b0 + 0.08 + i * 0.217;
    const h = 0.1 + ((i * 5) % 7) * 0.018;
    caja(x, x + 0.18, 3.34, 3.36 + h, 0.66, 0.84, 'liso', i % 2 ? 0x47662f : 0x587a3a);
    if (i % 3 !== 1){
      caja(x + 0.04, x + 0.12, 3.35 + h, 3.42 + h, 0.68, 0.76, 'liso', i % 4 === 0 ? 0xd98a9a : 0xf3f0e6);
    }
  }
  // curved belly bars
  const perfil = [[3.36, 0.68], [3.5, 0.57], [3.75, 0.55], [4.1, 0.66], [4.5, 0.77], [4.74, 0.8]];
  const nb = 40;
  for (let i = 0; i <= nb; i++){
    const x = b0 + 0.02 + i * (b1 - b0 - 0.04) / nb, w = 0.013;
    for (let k = 0; k < perfil.length - 1; k++){
      const A = perfil[k], B = perfil[k + 1];
      cuad([x - w, A[0], A[1]], [x + w, A[0], A[1]], [x + w, B[0], B[1]], [x - w, B[0], B[1]], 'metal', NEGRO);
    }
  }
  caja(b0, b1, 3.35, 3.385, 0.66, 0.7, 'metal', NEGRO);
  caja(b0, b1, 4.72, 4.75, 0.785, 0.815, 'metal', NEGRO);
  caja(b0, b1, 4.88, 4.91, 0.785, 0.815, 'metal', NEGRO);
  for (const x of [b0, b1 - 0.03]){
    caja(x, x + 0.03, 4.72, 4.91, 0.785, ZU + 0.01, 'metal', NEGRO);
  }
  // row of ornamental rings
  for (let i = 0; i < nb; i++){
    const p = (b1 - b0) / nb, c = b0 + (i + 0.5) * p, r = 0.055, y = 4.815, q = 0.016;
    cuad([c - r, y - 0.07, 0.8], [c - r + q, y - 0.07, 0.8], [c - r + q, y + 0.07, 0.8], [c - r, y + 0.07, 0.8], 'metal', NEGRO);
    cuad([c + r - q, y - 0.07, 0.8], [c + r, y - 0.07, 0.8], [c + r, y + 0.07, 0.8], [c + r - q, y + 0.07, 0.8], 'metal', NEGRO);
  }

  // ---------- UPPER FLOOR: RIGHT SIDE ----------
  caja(5.55, 5.75, 3.0, 5.0, 0.7, ZU + 0.01, 'liso', BLANCO);
  ventana('frente', 5.95, 7.3, 3.38, 4.86, ZU, {vidrio: 0x8c9f98, marco: 0xd5d7d4, grosor: 0.07, nx: 2, ny: 1});
  caja(5.9, 7.35, 3.29, 3.38, 0.8, ZU + 0.01, 'liso', BLANCO2);
  // slightly projecting white bay
  caja(7.55, W, 2.95, 5.3, 0.45, ZU + 0.01, 'liso', BLANCO);
  caja(7.5, W, 5.2, 5.34, 0.38, ZU + 0.01, 'liso', BLANCO2);
  ventana('frente', 7.85, 8.75, 3.42, 4.86, 0.45, {vidrio: 0x8c9f98, marco: 0x6d716f, grosor: 0.06, nx: 2, ny: 1});

  // ---------- PARAPET WITH TILED COPING ----------
  caja(0, W, 4.98, 6.0, 0.7, 1.15, 'liso', BLANCO);
  caja(0, W, 5.42, 5.47, 0.67, 0.72, 'liso', BLANCO2);
  caja(0, W, 5.95, 6.02, 0.52, 1.15, 'liso', BLANCO2);
  tejas(0, W, 0.48, 6.02, 1.15, 6.25);
  pano('fondo', 0, W, 6.0, 6.25, 1.15, 'liso', TEJA3);
  for (const x of [0, W]){
    cuad([x, 5.98, 0.52], [x, 6.03, 0.52], [x, 6.25, 1.15], [x, 5.98, 1.15], 'liso', TEJA3);
  }

  // ---------- MAIN ROOF ----------
  techo(0.15, W - 0.15, 1.15, ZB - 0.15, 5.715, 'concreto', GRIS);
  caja(0, 0.15, 5.65, 6.0, 1.1, ZB, 'liso', BLANCO2);
  caja(W - 0.15, W, 5.65, 6.0, 1.1, ZB, 'liso', BLANCO2);
  caja(0.1, W - 0.1, 5.65, 6.0, ZB - 0.15, ZB, 'liso', BLANCO2);
  // low skylight
  caja(3.6, 5.4, 5.68, 5.95, 7.0, 9.0, 'liso', BLANCO2);
  techo(3.7, 5.3, 7.1, 8.9, 5.965, 'vidrio', 0x7d939c);

  // ---------- BACK (inferred) ----------
  techo(0.1, W - 0.1, ZB, ZF - 0.1, 2.795, 'concreto', 0x9a8478);
  baranda('fondo', 0.1, W - 0.1, 2.78, ZF - 0.08, {alto: 0.95, color: NEGRO, cada: 0.2});
  ventana('fondo', 0.8, 3.0, 3.6, 4.95, ZB, {vidrio: VIDRIO, marco: 0xd5d7d4, nx: 3, ny: 1});
  ventana('fondo', 3.8, 5.2, 2.82, 4.95, ZB, {vidrio: VIDRIO, marco: 0xd5d7d4, nx: 2, ny: 1});
  ventana('fondo', 6.0, 8.2, 3.6, 4.95, ZB, {vidrio: VIDRIO, marco: 0xd5d7d4, nx: 3, ny: 1});
  ventana('fondo', 0.8, 3.4, 0.9, 2.3, ZF, {vidrio: VIDRIO, marco: 0xd5d7d4, nx: 3, ny: 1});
  ventana('fondo', 4.2, 6.4, 0.05, 2.3, ZF, {vidrio: VIDRIO, marco: 0xd5d7d4, nx: 2, ny: 1});
  ventana('fondo', 7.1, 8.3, 0.9, 2.3, ZF, {vidrio: VIDRIO, marco: 0xd5d7d4, nx: 2, ny: 1});
}
