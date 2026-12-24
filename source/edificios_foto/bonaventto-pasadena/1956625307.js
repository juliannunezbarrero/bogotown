export const medidas = { ancho: 9.0, fondo: 23.9, alto: 5.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, BLANCO2 = 0xd3d4d0, MADERA = 0xeeeeea, LADRILLO = 0x99604a;
  const TEJA = [0xb0694c, 0x9c5740, 0xbd7a5b, 0xa66048];
  const ETERNIT = [0x8f8d88, 0x827f7a], VID = 0x2b3532, HIERRO = 0x1d1d1d, MOHO = 0x6f7265;

  // corrugated fibre-cement roof, laid in overlapping rows
  function ondulado(x0, x1, ya, za, yb, zb, filas) {
    const n = Math.max(2, Math.round((x1 - x0) / 0.24)), d = (x1 - x0) / n, amp = 0.05;
    for (let f = 0; f < filas; f++) {
      const t0 = f / filas, t1 = (f + 1) / filas;
      const up = yb > ya;
      const l0 = up ? 0.03 : 0, l1 = up ? 0 : 0.03;
      const y0 = ya + (yb - ya) * t0 + l0, y1 = ya + (yb - ya) * t1 + l1;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      for (let i = 0; i < n; i++) {
        const a = x0 + i * d, m = a + d / 2, b = a + d;
        cuad([a, y0, z0], [m, y0 + amp, z0], [m, y1 + amp, z1], [a, y1, z1], 'concreto', ETERNIT[0]);
        cuad([m, y0 + amp, z0], [b, y0, z0], [b, y1, z1], [m, y1 + amp, z1], 'concreto', ETERNIT[1]);
      }
    }
  }

  // clay tile coping running along x on top of a wall
  function tejas(x0, x1, zf, zr, zb, yb, yr) {
    const n = Math.round((x1 - x0) / 0.22), d = (x1 - x0) / n, h = 0.07;
    caja(x0, x1, yb - 0.08, yb, zf + 0.06, zb - 0.04, 'concreto', 0x8d5743);
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, b = a + d * 0.28, c = a + d * 0.72, e = a + d;
      const col = TEJA[(i * 7 + (i % 3)) % 4];
      const lados = [zf, zb];
      for (let k = 0; k < 2; k++) {
        const z = lados[k];
        cuad([a, yb, z], [b, yb + h, z], [b, yr + h, zr], [a, yr, zr], 'concreto', col);
        cuad([b, yb + h, z], [c, yb + h, z], [c, yr + h, zr], [b, yr + h, zr], 'concreto', col);
        cuad([c, yb + h, z], [e, yb, z], [e, yr, zr], [c, yr + h, zr], 'concreto', col);
      }
      cuad([a, yb, zf], [e, yb, zf], [c, yb + h, zf], [b, yb + h, zf], 'concreto', 0x74402f);
    }
    caja(x0, x1, yb - 0.02, yr, zr - 0.05, zr + 0.05, 'concreto', TEJA[1]);
  }

  // ---------- Street wall, right part (front of the lot) ----------
  const H = 2.6;
  const wx0 = 6.3, wx1 = 8.35, wy0 = 0.8, wy1 = 2.15;
  caja(4.3, wx0, 0, H, 0.1, 0.3, 'concreto', BLANCO);
  caja(wx1, 9.0, 0, H, 0.1, 0.3, 'concreto', BLANCO);
  caja(wx0, wx1, 0, wy0, 0.1, 0.3, 'concreto', BLANCO);
  caja(wx0, wx1, wy1, H, 0.1, 0.3, 'concreto', BLANCO);
  pano('frente', wx0, wx1, wy0, wy1, 0.28, 'vidrio', VID);
  caja(wx0 - 0.06, wx1 + 0.06, wy0 - 0.07, wy0 + 0.01, 0.04, 0.27, 'liso', BLANCO2);
  // white wooden pickets
  caja(wx0, wx1, wy0 + 0.03, wy0 + 0.14, 0.17, 0.22, 'liso', MADERA);
  caja(wx0, wx1, wy1 - 0.32, wy1 - 0.24, 0.17, 0.22, 'liso', MADERA);
  const np = 12, dp = (wx1 - wx0) / np;
  for (let i = 0; i < np; i++) {
    const a = wx0 + i * dp + 0.03;
    caja(a, a + dp - 0.06, wy0, wy1 - 0.1 - 0.05 * (i % 2), 0.13, 0.17, 'liso', MADERA);
  }
  // damp, mossy base of the wall
  caja(4.3, 9.0, 0, 0.16, 0.06, 0.1, 'concreto', MOHO);
  for (let i = 0; i < 9; i++) {
    const a = 5.6 + i * 0.37;
    caja(a, a + 0.37, 0.16, 0.24 + 0.05 * ((i * 5) % 4), 0.085, 0.1, 'concreto', 0x85877c);
  }
  // small meter box
  caja(4.75, 5.05, 1.25, 1.65, 0.05, 0.1, 'metal', 0xa9aaa6);
  tejas(4.3, 9.0, -0.16, 0.2, 0.52, H, 2.82);

  // patio side walls and floor
  caja(4.3, 4.46, 0, H, 0.3, 2.6, 'concreto', BLANCO);
  caja(8.84, 9.0, 0, H, 0.3, 2.6, 'concreto', BLANCO);
  caja(4.3, 4.52, H, H + 0.1, 0.45, 2.6, 'concreto', TEJA[0]);
  caja(8.78, 9.0, H, H + 0.1, 0.45, 2.6, 'concreto', TEJA[0]);
  caja(4.46, 8.84, 0, 0.08, 0.3, 2.6, 'concreto', 0x8b8a84);

  // ---------- Set-back wall, left part, with arched openings ----------
  const zl = 4.78, zl2 = 4.98;
  function arco(a0, a1, y0, ys, yt) {
    const n = 12, d = (a1 - a0) / n, r = (a1 - a0) / 2, c = (a0 + a1) / 2;
    if (y0 > 0) caja(a0, a1, 0, y0, zl, zl2, 'concreto', BLANCO);
    for (let i = 0; i < n; i++) {
      const xm = a0 + (i + 0.5) * d, u = (xm - c) / r;
      const y = ys + (yt - ys) * Math.sqrt(1 - u * u);
      caja(a0 + i * d, a0 + (i + 1) * d, y, H, zl, zl2, 'concreto', BLANCO);
      caja(xm - 0.012, xm + 0.012, y0, y, zl + 0.06, zl + 0.085, 'metal', HIERRO);
    }
    pano('frente', a0, a1, y0, yt, zl2 - 0.03, 'vidrio', VID);
    for (let k = 0; k < 3; k++) {
      const y = y0 + 0.06 + k * (ys - y0 - 0.06) / 2;
      caja(a0, a1, y, y + 0.03, zl + 0.05, zl + 0.09, 'metal', HIERRO);
    }
  }
  caja(0, 0.5, 0, H, zl, zl2, 'concreto', BLANCO);
  arco(0.5, 2.0, 0.85, 1.6, 2.2);
  caja(2.0, 2.75, 0, H, zl, zl2, 'concreto', BLANCO);
  arco(2.75, 3.75, 0.08, 1.75, 2.2);
  caja(3.75, 4.3, 0, H, zl, zl2, 'concreto', BLANCO);
  caja(0, 2.75, 0, 0.16, zl - 0.04, zl, 'concreto', MOHO);
  tejas(0, 4.3, 4.53, 4.88, 5.2, H, 2.82);
  caja(0, 0.16, 0, H, zl2, 5.8, 'concreto', BLANCO);
  caja(0, 4.3, 0, 0.08, zl2, 5.8, 'concreto', 0x8b8a84);

  // ---------- Main house ----------
  const zR = 9.0, yR = 5.6;
  const yFrente = z => 3.15 + (yR - 3.15) * (z - 2.3) / (zR - 2.3);
  const yFondo = z => yR + (3.2 - yR) * (z - zR) / (15.2 - zR);
  caja(4.3, 9.0, 0, 3.05, 2.6, 15.1, 'concreto', BLANCO);
  caja(0, 4.3, 0, 3.05, 5.8, 15.1, 'concreto', BLANCO);

  // second storey in brick on the left
  caja(0, 4.3, 3.05, 5.05, 7.6, zR, 'ladrillo', LADRILLO);
  caja(0, 4.3, 4.85, 5.03, 7.2, 7.62, 'liso', BLANCO);
  ventana('frente', 1.35, 3.75, 3.98, 4.8, 7.6, {vidrio: VID, marco: MADERA, nx: 4, ny: 1});
  caja(1.25, 3.85, 3.88, 3.97, 7.46, 7.6, 'liso', BLANCO);
  for (let i = 0; i < 13; i++) {
    const x = 1.45 + i * 0.183;
    caja(x, x + 0.02, 3.96, 4.86, 7.49, 7.51, 'metal', MADERA);
  }

  // gable walls under the slopes
  for (const x of [8.99, 4.31]) {
    cuad([x, 3.0, 2.6], [x, 3.0, zR], [x, yR, zR], [x, yFrente(2.6), 2.6], 'concreto', BLANCO2);
  }
  cuad([8.99, 3.0, zR], [8.99, 3.0, 15.1], [8.99, yFondo(15.1), 15.1], [8.99, yR, zR], 'concreto', BLANCO2);
  cuad([0.01, 3.0, 7.6], [0.01, 3.0, zR], [0.01, yR, zR], [0.01, 5.13, 7.6], 'ladrillo', LADRILLO);
  cuad([0.01, 3.0, zR], [0.01, 3.0, 15.1], [0.01, yFondo(15.1), 15.1], [0.01, yR, zR], 'ladrillo', LADRILLO);
  cuad([0.01, 3.0, 5.8], [0.01, 3.0, 7.6], [0.01, 3.9, 7.6], [0.01, 3.25, 5.8], 'concreto', BLANCO2);

  // eaves
  caja(4.3, 9.0, 2.94, 3.14, 2.3, 2.62, 'liso', BLANCO);
  caja(0, 4.3, 2.94, 3.14, 5.5, 5.82, 'liso', BLANCO);
  caja(0, 9.0, 3.0, 3.2, 15.05, 15.2, 'liso', BLANCO2);

  // corrugated roofs
  ondulado(4.3, 9.0, 3.15, 2.3, yR, zR, 4);
  ondulado(0, 4.3, 3.15, 5.5, 3.92, 7.6, 2);
  ondulado(0, 4.3, 5.02, 7.2, yR, zR, 1);
  ondulado(0, 9.0, yR, zR, 3.2, 15.2, 3);
  caja(0, 9.0, yR - 0.06, yR + 0.1, zR - 0.13, zR + 0.13, 'concreto', 0x77746f);

  // white sloping flashing between the two roofs
  cuad([4.3, yFrente(2.3) + 0.12, 2.3], [4.5, yFrente(2.3) + 0.12, 2.3], [4.5, yFrente(8.9) + 0.12, 8.9], [4.3, yFrente(8.9) + 0.12, 8.9], 'liso', BLANCO2);
  cuad([4.5, yFrente(2.3) - 0.03, 2.3], [4.5, yFrente(2.3) + 0.12, 2.3], [4.5, yFrente(8.9) + 0.12, 8.9], [4.5, yFrente(8.9) - 0.03, 8.9], 'liso', BLANCO2);
  cuad([4.3, yFrente(2.3) - 0.1, 2.3], [4.3, yFrente(2.3) + 0.12, 2.3], [4.3, yFrente(8.9) + 0.12, 8.9], [4.3, yFrente(8.9) - 0.1, 8.9], 'liso', BLANCO2);

  // concrete chimney with white mortar base, and small blocks at the ridge
  caja(6.3, 7.2, 4.0, 5.1, 5.6, 6.3, 'concreto', 0x77756f);
  caja(6.18, 7.32, 3.9, 4.46, 5.48, 6.4, 'concreto', 0xcfcfca);
  caja(5.0, 5.7, 5.3, 5.95, 9.05, 9.6, 'concreto', 0x85837d);
  caja(4.2, 4.8, 5.3, 5.82, 9.1, 9.5, 'concreto', 0x8f8d86);

  // house windows and door facing the front patios
  ventana('frente', 5.9, 8.6, 1.0, 2.75, 2.6, {vidrio: VID, marco: MADERA, nx: 4, ny: 2});
  caja(4.75, 5.6, 0.08, 2.2, 2.55, 2.6, 'liso', 0x5b3d2b);
  ventana('frente', 0.5, 2.4, 1.0, 2.75, 5.8, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('frente', 2.75, 3.95, 1.0, 2.75, 5.8, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});

  // ---------- Rear wing ----------
  caja(0, 3.0, 0, 2.85, 15.1, 23.8, 'concreto', BLANCO2);
  for (const x of [0.01, 2.99]) {
    cuad([x, 2.8, 15.1], [x, 2.8, 23.8], [x, 2.9, 23.8], [x, 3.2, 15.1], 'concreto', BLANCO2);
  }
  caja(0, 3.0, 2.75, 2.9, 23.75, 23.9, 'liso', BLANCO2);
  ondulado(0, 3.0, 3.22, 15.15, 2.9, 23.9, 3);
  for (let i = 0; i < 3; i++) {
    const z = 16.3 + i * 2.5;
    ventana('der', z, z + 1.4, 1.0, 2.2, 3.0, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
  }
  ventana('fondo', 0.9, 2.1, 1.1, 2.2, 23.8, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});

  // back facade of the main house
  ventana('fondo', 3.6, 5.2, 1.0, 2.3, 15.1, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
  caja(5.7, 6.6, 0, 2.15, 15.1, 15.15, 'metal', 0xc9c9c4);
  ventana('fondo', 7.0, 8.5, 1.0, 2.3, 15.1, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
}
