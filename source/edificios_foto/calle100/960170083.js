export const medidas = { ancho: 7.1, fondo: 22.5, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d0c8, BLANCO2 = 0xc4c1b9, NEGRO = 0x1d1d1f, OSCURO = 0x2e2f31;
  const LAD1 = 0xa8694c, LAD2 = 0x83625a, TEJA = 0xb56a4c, TEJA2 = 0x9c573d, ZINC = 0x77736c;
  const W = 7.0;

  // Ribbed roof (tiles or corrugated sheet) from (ya, za) to (yb, zb)
  function ondulado(x0, x1, ya, za, yb, zb, paso, alto, mat, c1, c2){
    const n = Math.max(1, Math.round((x1 - x0) / paso)), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * d, m = a + d / 2, b = a + d;
      cuad([a, ya, za], [m, ya + alto, za], [m, yb + alto, zb], [a, yb, zb], mat, c1);
      cuad([m, ya + alto, za], [b, ya, za], [b, yb, zb], [m, yb + alto, zb], mat, c2);
    }
  }

  // ---------- Main house volumes ----------
  caja(0.1, W, 0, 2.9, 8.1, 17.3, 'concreto', BLANCO);
  caja(0.1, 3.3, 2.9, 5.45, 8.9, 17.3, 'ladrillo', LAD1);
  caja(3.3, W, 2.9, 5.45, 8.9, 17.3, 'ladrillo', LAD2);
  // side party walls and rear face in white render
  pano('izq', 8.9, 17.3, 2.9, 5.45, 0.085, 'concreto', BLANCO2);
  pano('der', 8.9, 17.3, 2.9, 5.45, W + 0.015, 'concreto', BLANCO2);
  pano('fondo', 0.1, W, 2.9, 5.45, 17.315, 'concreto', BLANCO2);
  // rear wing beside the patio, and back block
  caja(0.1, 3.7, 0, 5.3, 17.3, 20.15, 'concreto', BLANCO2);
  caja(0.1, 6.95, 0, 2.9, 20.13, 22.4, 'concreto', BLANCO2);
  techo(0.1, 3.7, 17.3, 20.15, 5.32, 'concreto', ZINC);
  caja(0.1, 3.7, 5.3, 5.45, 20.03, 20.15, 'concreto', BLANCO2);
  caja(0.1, 0.22, 5.3, 5.45, 17.3, 20.15, 'concreto', BLANCO2);
  caja(3.58, 3.7, 5.3, 5.45, 17.3, 20.15, 'concreto', BLANCO2);
  ondulado(0.1, 6.95, 3.12, 20.13, 2.9, 22.45, 0.35, 0.05, 'concreto', ZINC, 0x68645e);
  pano('frente', 3.7, 6.95, 2.9, 3.12, 20.14, 'concreto', BLANCO2);
  caja(3.8, 6.95, 0, 0.05, 17.3, 20.13, 'concreto', 0x8d8880);

  // ---------- Main roof ----------
  const ye = 5.52, yr = 6.2, zr = 13.0;
  ondulado(0.1, W, ye, 8.65, yr, zr, 0.24, 0.05, 'concreto', ZINC, 0x625e58);
  ondulado(0.1, W, ye, 17.35, yr, zr, 0.24, 0.05, 'concreto', ZINC, 0x625e58);
  caja(0.1, W, yr - 0.04, yr + 0.09, zr - 0.12, zr + 0.12, 'concreto', 0x6a665f);
  for (const x of [0.11, W - 0.01]){
    cuad([x, 5.42, 8.75], [x, 5.42, 17.3], [x, yr, zr + 0.02], [x, yr, zr - 0.02], 'concreto', BLANCO2);
  }
  // dark eave and gutter
  caja(0.1, W, 5.36, 5.54, 8.65, 8.92, 'metal', OSCURO);

  // ---------- Upper floor, main facade ----------
  ventana('frente', 0.75, 2.35, 3.9, 5.02, 8.9, {vidrio: 0x3a3d3c, marco: 0xe2e0da, grosor: 0.07, nx: 3, ny: 1});
  for (let i = 0; i < 9; i++){
    const x = 0.9 + i * 0.16;
    caja(x, x + 0.02, 3.95, 4.97, 8.85, 8.9, 'metal', 0xcfcac0);
  }
  caja(0.68, 2.42, 3.82, 3.9, 8.8, 8.9, 'ladrillo', 0x965a40);
  ventana('frente', 4.35, 6.35, 3.88, 5.1, 8.9, {vidrio: 0x59636a, marco: 0xeeece6, grosor: 0.09});
  caja(4.72, 4.79, 3.92, 5.06, 8.83, 8.9, 'metal', 0xeeece6);
  pano('frente', 4.85, 6.24, 4.68, 5.0, 8.865, 'liso', 0xc9c6bd);
  caja(4.28, 6.42, 3.8, 3.88, 8.8, 8.9, 'concreto', 0x9a8d84);
  // downpipes at the brick joint
  caja(3.25, 3.34, 2.9, 5.4, 8.81, 8.9, 'metal', 0x4b4a4a);
  caja(3.0, 3.06, 3.5, 5.3, 8.84, 8.9, 'liso', 0xd5d0c6);
  caja(2.8, 3.06, 5.24, 5.3, 8.84, 8.9, 'liso', 0xd5d0c6);

  // ---------- Tiled canopy over the ground floor ----------
  ondulado(0.1, W, 2.72, 7.92, 3.12, 8.9, 0.22, 0.07, 'liso', TEJA, TEJA2);
  caja(0.1, W, 2.62, 2.74, 7.94, 8.12, 'liso', 0x7c4835);

  // ---------- Set-back left part: black barred gate ----------
  pano('frente', 0.5, 3.45, 0.05, 2.5, 8.09, 'liso', 0x242426);
  caja(0.5, 3.45, 2.44, 2.54, 7.99, 8.1, 'metal', NEGRO);
  caja(0.5, 3.45, 0.04, 0.14, 7.99, 8.1, 'metal', NEGRO);
  caja(0.5, 3.45, 1.1, 1.2, 7.99, 8.1, 'metal', NEGRO);
  for (let i = 0; i <= 20; i++){
    const x = 0.5 + i * 0.145, g = (i % 10 === 0) ? 0.08 : 0.035;
    caja(x, Math.min(x + g, 3.48), 0, 2.5, 7.97, 8.1, 'metal', NEGRO);
  }

  // ---------- Ground floor behind the front yard ----------
  ventana('frente', 4.4, 5.9, 0.1, 2.3, 8.1, {vidrio: 0x3b4448, marco: 0xe2e0da, nx: 2, ny: 1});
  caja(6.1, 6.8, 0, 2.2, 8.04, 8.1, 'liso', 0x5b3d2a);

  // ---------- Front yard and street wall ----------
  const xa = 3.92, xb = 7.05, H = 2.8;
  const v0 = 5.05, v1 = 6.75, vy0 = 0.65, vy1 = 2.08;
  caja(xa, v0, 0, H, 0, 0.2, 'concreto', BLANCO);
  caja(v1, xb, 0, H, 0, 0.2, 'concreto', BLANCO);
  caja(v0, v1, 0, vy0, 0, 0.2, 'concreto', BLANCO);
  caja(v0, v1, vy1, H, 0, 0.2, 'concreto', BLANCO);
  caja(xa, xa + 0.15, 0, H, 0.2, 8.1, 'concreto', BLANCO);
  caja(W - 0.12, W, 0, H, 0.2, 8.1, 'concreto', BLANCO2);
  caja(xa + 0.15, W - 0.12, 0, 0.04, 0.2, 8.1, 'concreto', 0x8a5c4c);
  caja(5.7, W - 0.12, 0, 0.09, 0.2, 5.6, 'liso', 0x71853f);
  caja(xa, xb, 0, 0.12, -0.02, 0, 'concreto', 0xa9a69e);

  // large barred opening
  caja(v0, v1, vy0, vy0 + 0.05, 0.02, 0.08, 'metal', NEGRO);
  caja(v0, v1, vy1 - 0.05, vy1, 0.02, 0.08, 'metal', NEGRO);
  caja(v0, v1, 1.02, 1.05, 0.03, 0.07, 'metal', NEGRO);
  caja(v0, v1, 1.7, 1.73, 0.03, 0.07, 'metal', NEGRO);
  for (let i = 0; i <= 12; i++){
    const x = v0 + i * (v1 - v0 - 0.025) / 12;
    caja(x, x + 0.025, vy0, vy1, 0.035, 0.065, 'metal', NEGRO);
  }

  // small window with diamond grille
  const d0 = 4.1, d1 = 4.7, e0 = 1.4, e1 = 2.12;
  ventana('frente', d0, d1, e0, e1, 0, {vidrio: 0x4a4740, marco: NEGRO, grosor: 0.045, saliente: 0.07});
  function barra(x0, y0, x1, y1){
    const t = 0.014;
    cuad([x0 - t, y0, -0.065], [x0 + t, y0, -0.065], [x1 + t, y1, -0.065], [x1 - t, y1, -0.065], 'metal', NEGRO);
  }
  const dw = (d1 - d0) / 2, dh = (e1 - e0) / 2;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++){
    const x = d0 + i * dw, y = e0 + j * dh;
    barra(x + 0.015, y, x + dw - 0.015, y + dh);
    barra(x + dw - 0.015, y, x + 0.015, y + dh);
  }

  // tile coping peeking out below the creeper
  ondulado(xa, xb, 2.68, -0.16, 2.92, 0.2, 0.2, 0.06, 'liso', TEJA2, 0x85503c);

  // ---------- Creeper crowning the wall ----------
  const VERDES = [0x4c6b2c, 0x5d7d35, 0x3d5a26, 0x6c8a40, 0x486429];
  const nv = 18, paso = (xb - xa) / nv;
  for (let i = 0; i < nv; i++){
    for (let k = 0; k < 4; k++){
      const s = Math.sin(i * 2.7 + k * 4.1), t = Math.cos(i * 1.9 + k * 2.3);
      const x0 = Math.max(xa, xa + i * paso - 0.06 - 0.04 * t);
      const x1 = Math.min(xb, xa + (i + 1) * paso + 0.06 + 0.04 * s);
      const zc = -0.3 + k * 0.2;
      const base = (k === 0 ? 2.64 : 2.76) + 0.07 * s;
      const top = 3.08 + k * 0.1 + 0.1 * t;
      caja(x0, x1, base, top, zc - 0.03 * s, zc + 0.27, 'liso', VERDES[(i * 3 + k * 2) % 5]);
    }
    if (i % 4 === 1){
      const x = xa + i * paso;
      caja(x, x + 0.07, 2.48, 2.8, -0.27, -0.2, 'liso', VERDES[i % 5]);
    }
  }
  for (let i = 0; i < 9; i++){
    const s = Math.sin(i * 2.3), z = 0.4 + i * 0.35;
    caja(xa, xa + 0.42 + 0.08 * s, 2.6, 3.15 + 0.12 * s, z, z + 0.42, 'liso', VERDES[i % 5]);
  }

  // ---------- Black water tanks on the roof ----------
  caja(5.0, 6.9, 5.5, 5.95, 9.7, 10.75, 'concreto', 0x7d7a74);
  function tanque(cx, cz, r, y0, y1){
    const n = 12, yt = y1 - 0.08;
    for (let i = 0; i < n; i++){
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
      const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      const q = 0.25;
      const cxA = cx + (ax - cx) * q, czA = cz + (az - cz) * q;
      const cxB = cx + (bx - cx) * q, czB = cz + (bz - cz) * q;
      cuad([ax, y0, az], [bx, y0, bz], [bx, yt, bz], [ax, yt, az], 'liso', i % 2 ? 0x242628 : 0x2c2e30);
      cuad([ax, yt, az], [bx, yt, bz], [cxB, y1, czB], [cxA, y1, czA], 'liso', 0x35373a);
    }
    caja(cx - r * 0.27, cx + r * 0.27, y1 - 0.06, y1 + 0.04, cz - r * 0.27, cz + r * 0.27, 'liso', 0x1f2123);
  }
  tanque(5.45, 10.2, 0.42, 5.95, 7.1);
  tanque(6.4, 10.25, 0.4, 5.95, 7.0);

  // ---------- Patio and rear openings ----------
  ventana('fondo', 4.4, 6.2, 3.8, 5.0, 17.315, {vidrio: 0x4b555a, marco: 0xe2e0da, nx: 3, ny: 1});
  ventana('fondo', 4.4, 6.2, 0.9, 2.2, 17.3, {vidrio: 0x4b555a, marco: 0xe2e0da, nx: 3, ny: 1});
  ventana('der', 18.0, 19.4, 3.7, 4.9, 3.7, {vidrio: 0x4b555a, marco: 0xe2e0da, nx: 2, ny: 1});
  ventana('fondo', 1.0, 2.7, 3.7, 4.9, 20.15, {vidrio: 0x4b555a, marco: 0xe2e0da, nx: 2, ny: 1});
  ventana('fondo', 1.0, 2.6, 1.0, 2.2, 22.4, {vidrio: 0x4b555a, marco: 0xe2e0da, nx: 2, ny: 1});
  ventana('fondo', 4.4, 6.0, 1.0, 2.2, 22.4, {vidrio: 0x4b555a, marco: 0xe2e0da, nx: 2, ny: 1});
}
