export const medidas = { ancho: 16.7, fondo: 11.7, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f4468, AZUL2 = 0x283a5a, NEGRO = 0x25262a, TOLDO = 0x2b2c30, MARCO = 0x34383b;
  const VID = 0x46525a, VIDC = 0x93a5ae, GRIS = 0x4b4a49;
  const ZF = 0.8;   // hedge and gate line
  const ZW = 3.4;   // upper floor wall plane

  // ---------- main masses ----------
  caja(0.25, 16.5, 0, 4.95, 3.2, 11.2, 'liso', 0x3a3a3c);
  caja(0.3, 16.45, 0, 2.75, 1.15, 3.2, 'liso', 0x1f2022);
  techo(0.25, 16.5, 3.2, 11.2, 4.97, 'concreto', 0x66645f);
  caja(10.0, 16.2, 4.9, 8.0, ZW, 11.2, 'ladrillo', AZUL);
  caja(7.4, 10.0, 4.9, 8.0, 5.0, 11.2, 'ladrillo', AZUL);

  // ---------- planters and hedge ----------
  const seto = (a, b, n) => {
    const w = (b - a) / n;
    caja(a, b, 0, 1.0, ZF + 0.06, 1.2, 'concreto', 0x6d7172);
    for (let i = 0; i < n; i++) {
      const x0 = a + i * w + 0.025, x1 = a + (i + 1) * w - 0.025;
      caja(x0, x1, 0.06, 1.0, ZF, ZF + 0.08, 'metal', 0x9a9fa1);
      caja(x0, x1, 0.95, 1.02, ZF - 0.03, ZF + 0.08, 'metal', 0xb0b4b5);
    }
    caja(a, b, 1.0, 2.6, ZF + 0.05, 1.2, 'concreto', 0x3d5426);
    const m = n * 4, h = (b - a) / m;
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < 4; j++) {
        const k = (i * 7 + j * 5 + i * j * 3) % 6;
        const c = [0x3f5a27, 0x4b672d, 0x36501f, 0x567433, 0x425e29, 0x304719][k];
        caja(a + i * h, a + (i + 1) * h, 1.0 + j * 0.4, 1.4 + j * 0.4, ZF + 0.03 - k * 0.012, ZF + 0.1, 'concreto', c);
      }
    }
  };
  seto(0.1, 10.2, 9);
  seto(11.7, 16.6, 5);

  // ---------- wrought iron gate ----------
  caja(10.2, 11.7, 0, 2.7, ZF + 0.12, 1.2, 'metal', 0x18191b);
  caja(10.2, 10.3, 0, 2.7, ZF, ZF + 0.14, 'metal', 0x2a2b2e);
  caja(11.6, 11.7, 0, 2.7, ZF, ZF + 0.14, 'metal', 0x2a2b2e);
  caja(10.92, 10.98, 0, 2.7, ZF + 0.03, ZF + 0.14, 'metal', 0x2f3034);
  [0.08, 0.95, 1.75, 2.55].forEach(y =>
    caja(10.3, 11.6, y, y + 0.06, ZF + 0.04, ZF + 0.14, 'metal', 0x2f3034));
  for (let i = 1; i < 10; i++) {
    if (i === 5) continue;
    const x = 10.3 + i * 0.13;
    caja(x - 0.012, x + 0.012, 0.08, 2.6, ZF + 0.07, ZF + 0.13, 'metal', 0x34353a);
  }
  // scrollwork
  const aro = (cx, cy, r) => {
    for (let k = 0; k < 10; k++) {
      const a = k * Math.PI / 5, b = (k + 1) * Math.PI / 5, q = r - 0.035;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), ZF + 0.05], [cx + r * Math.cos(b), cy + r * Math.sin(b), ZF + 0.05],
           [cx + q * Math.cos(b), cy + q * Math.sin(b), ZF + 0.05], [cx + q * Math.cos(a), cy + q * Math.sin(a), ZF + 0.05], 'metal', 0x46474c);
    }
  };
  [0.52, 1.38, 2.18].forEach(y => { aro(10.62, y, 0.27); aro(11.28, y, 0.27); });

  // ---------- large black awning ----------
  const yb = 2.82, yt = 5.0, zb = 0.4, zt = 3.2;
  const bx0 = 0.05, bx1 = 16.65, tx0 = 0.9, tx1 = 16.15;
  cuad([bx0, yb, zb], [bx1, yb, zb], [tx1, yt, zt], [tx0, yt, zt], 'liso', TOLDO);
  cuad([bx0, yb, zb], [(bx0 + tx0) / 2, yb, (zb + zt) / 2], [tx0, yb, zt], [tx0, yt, zt], 'liso', 0x222326);
  cuad([bx1, yb, zb], [(bx1 + tx1) / 2, yb, (zb + zt) / 2], [tx1, yb, zt], [tx1, yt, zt], 'liso', 0x222326);
  cuad([bx0, 2.76, zb], [bx1, 2.76, zb], [16.45, 2.76, zt], [0.3, 2.76, zt], 'liso', 0x1c1d1f);
  caja(bx0, bx1, 2.74, 2.84, zb - 0.05, zb + 0.05, 'metal', 0xb9bcbd);
  caja(bx0, bx1, 2.6, 2.75, zb - 0.02, zb + 0.02, 'liso', 0x2a2b2e);
  for (let i = 0; i <= 16; i++) {
    const t = i / 16, a = bx0 + 0.03 + (bx1 - bx0 - 0.06) * t, b = tx0 + 0.03 + (tx1 - tx0 - 0.06) * t;
    cuad([a - 0.02, yb + 0.025, zb], [a + 0.02, yb + 0.025, zb], [b + 0.02, yt + 0.025, zt], [b - 0.02, yt + 0.025, zt], 'liso', 0x44464b);
  }
  caja(tx0, tx1, 4.94, 5.08, 3.08, 3.42, 'metal', 0x77777a);

  // ---------- left shed with sloping roof ----------
  const sx0 = 1.0, sx1 = 6.8, sx2 = 7.6, sy0 = 5.1, sy1 = 7.0, sy2 = 6.5, sz0 = 3.45, sz1 = 10.8;
  [sz0, sz1].forEach(z => {
    cuad([sx0, 4.9, z], [sx1, 4.9, z], [sx1, sy1, z], [sx0, sy0, z], 'liso', GRIS);
    cuad([sx1, 4.9, z], [sx2, 4.9, z], [sx2, sy2, z], [sx1, sy1, z], 'liso', 0x403f3f);
  });
  pano('izq', sz0, sz1, 4.9, sy0, sx0, 'liso', GRIS);
  pano('der', sz0, sz1, 4.9, sy2, sx2, 'liso', GRIS);
  const rz0 = 3.1, rz1 = 11.0;
  const faldon = (x0, y0, x1, y1) => {
    cuad([x0, y0 + 0.12, rz0], [x1, y1 + 0.12, rz0], [x1, y1 + 0.12, rz1], [x0, y0 + 0.12, rz1], 'metal', 0x57524e);
    cuad([x0, y0, rz0], [x1, y1, rz0], [x1, y1, rz1], [x0, y0, rz1], 'liso', 0x353230);
    [rz0, rz1].forEach(z =>
      cuad([x0, y0, z], [x1, y1, z], [x1, y1 + 0.13, z], [x0, y0 + 0.13, z], 'metal', 0x37322f));
  };
  faldon(0.7, 5.0, sx1, sy1);
  faldon(sx1, sy1, 7.75, 6.42);
  for (let i = 1; i < 24; i++) {
    const z = rz0 + i * (rz1 - rz0) / 24;
    cuad([0.7, 5.15, z - 0.03], [sx1, sy1 + 0.15, z - 0.03], [sx1, sy1 + 0.15, z + 0.03], [0.7, 5.15, z + 0.03], 'metal', 0x6a645f);
  }
  caja(6.55, 6.65, 4.95, 6.9, 3.38, 3.47, 'metal', 0x6d6a66);
  ventana('frente', 5.05, 5.45, 5.35, 5.7, sz0, {vidrio: 0x15181a, marco: 0x2c2b2b, grosor: 0.04});

  // ---------- oblique left part of the blue floor ----------
  const L = Math.sqrt(2.6 * 2.6 + 1.6 * 1.6);
  const P = (t, y, o) => [7.4 + 2.6 * t - 1.6 / L * o, y, 5.0 - 1.6 * t - 2.6 / L * o];
  const obl = (t0, t1, y0, y1, o, mat, col) =>
    cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), mat, col);
  const tri = (y, col) =>
    cuad([7.4, y, 5.0], P(0.5, y, 0), [10.0, y, 3.4], [10.0, y, 5.0], 'concreto', col);
  obl(0, 1, 4.9, 8.0, 0, 'ladrillo', AZUL);
  tri(8.0, 0x55575a);
  obl(0.05, 0.95, 5.1, 6.85, 0.03, 'vidrio', VID);
  for (let i = 0; i <= 5; i++) {
    const t = 0.05 + i * 0.18;
    obl(t - 0.01, t + 0.01, 5.1, 6.85, 0.06, 'metal', MARCO);
  }
  [5.08, 6.0, 6.82].forEach(y => obl(0.04, 0.96, y, y + 0.06, 0.06, 'metal', MARCO));
  // small slanted canopy
  cuad([9.6, 6.9, 3.5], [7.5, 6.6, 4.85], [6.9, 5.2, 3.4], [8.25, 6.05, 3.45], 'metal', 0x4a4b4e);
  cuad([9.6, 6.9, 3.49], [6.9, 5.2, 3.39], [6.9, 5.28, 3.39], [9.6, 6.98, 3.49], 'metal', 0x85878a);

  // ---------- blue facade: red panel ----------
  caja(10.33, 10.97, 5.05, 7.75, 3.28, 3.42, 'liso', 0x3a2020);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 2; i++) {
    const c = [0x8a2f26, 0x74281f, 0x9a3a2d][(i * 2 + j * 5) % 3];
    pano('frente', 10.38 + i * 0.28, 10.64 + i * 0.28, 5.1 + j * 0.29, 5.36 + j * 0.29, 3.265, 'liso', c);
  }
  caja(10.27, 11.03, 7.75, 7.82, 3.05, 3.42, 'metal', 0xb8bcbd);

  // ---------- blue facade: faceted bay ----------
  caja(11.1, 12.65, 4.8, 8.0, 3.0, 3.42, 'ladrillo', AZUL);
  cuad([12.65, 4.8, 3.0], [13.2, 4.8, 3.4], [13.2, 8.0, 3.4], [12.65, 8.0, 3.0], 'ladrillo', AZUL2);
  cuad([12.65, 8.0, 3.0], [12.925, 8.0, 3.2], [13.2, 8.0, 3.4], [12.65, 8.0, 3.4], 'concreto', 0x55575a);
  ventana('frente', 11.25, 12.62, 5.2, 6.95, 3.0, {vidrio: VID, marco: 0x1f2224, nx: 3, ny: 2});
  const F = (t, y) => [12.65 + 0.55 * t - 0.022, y, 3.0 + 0.4 * t - 0.03];
  const G = (t, y) => [12.65 + 0.55 * t - 0.034, y, 3.0 + 0.4 * t - 0.047];
  cuad(F(0.05, 5.2), F(0.9, 5.2), F(0.9, 6.95), F(0.05, 6.95), 'vidrio', VID);
  [0.05, 0.84].forEach(t => cuad(G(t, 5.2), G(t + 0.08, 5.2), G(t + 0.08, 6.95), G(t, 6.95), 'metal', 0x1f2224));
  [5.2, 6.05, 6.88].forEach(y => cuad(G(0.05, y), G(0.92, y), G(0.92, y + 0.07), G(0.05, y + 0.07), 'metal', 0x1f2224));
  caja(11.2, 12.65, 5.1, 5.2, 2.92, 3.02, 'liso', AZUL2);

  // ---------- blue facade: round window with flat sill ----------
  const cx = 14.6, cy = 6.05, R = 0.98, ys = 5.32, N = 18;
  const half = (y, r) => Math.sqrt(Math.max(0.0004, r * r - (y - cy) * (y - cy)));
  for (let i = 0; i < N; i++) {
    const y0 = ys + (cy + R - ys) * i / N, y1 = ys + (cy + R - ys) * (i + 1) / N;
    const a = half(y0, R), b = half(y1, R);
    cuad([cx - a, y0, 3.37], [cx + a, y0, 3.37], [cx + b, y1, 3.37], [cx - b, y1, 3.37], 'vidrio', 0x3a454c);
  }
  const a0 = Math.asin((ys - cy) / R), a1 = Math.PI - a0;
  for (let k = 0; k < 24; k++) {
    const a = a0 + (a1 - a0) * k / 24, b = a0 + (a1 - a0) * (k + 1) / 24, r = R + 0.08, q = R - 0.03;
    const p = (rr, t, z) => [cx + rr * Math.cos(t), cy + rr * Math.sin(t), z];
    cuad(p(r, a, 3.32), p(r, b, 3.32), p(q, b, 3.32), p(q, a, 3.32), 'liso', 0x1d2a45);
    cuad(p(r, a, 3.32), p(r, b, 3.32), p(r, b, 3.41), p(r, a, 3.41), 'liso', 0x1d2a45);
  }
  caja(cx - 0.78, cx + 0.78, ys - 0.08, ys + 0.02, 3.28, 3.42, 'liso', 0x1d2a45);
  caja(cx - 0.025, cx + 0.025, ys, cy + R, 3.33, 3.4, 'metal', 0x202326);
  caja(cx - half(5.95, R), cx + half(5.95, R), 5.93, 5.98, 3.33, 3.4, 'metal', 0x202326);

  // blue parapet edge
  caja(9.98, 16.24, 7.93, 8.06, 3.34, 3.6, 'liso', AZUL2);
  obl(0, 1, 7.92, 8.06, 0.05, 'liso', AZUL2);

  // ---------- glazed top floor ----------
  const y0 = 8.0, y1 = 10.3, pz = 3.6, pb = 9.6, px1 = 16.0;
  caja(10.0, px1, y0, y1, pz, pb, 'vidrio', VIDC);
  caja(7.6, 10.0, y0, y1, 5.1, pb, 'vidrio', VIDC);
  techo(7.4, 16.2, 9.6, 11.2, 8.02, 'concreto', 0x777570);
  const oy = -0.18;
  obl(0.02, 1, y0, y1, oy, 'vidrio', VIDC);
  for (let i = 0; i <= 4; i++) {
    const t = 0.03 + i * 0.2375;
    obl(t - 0.012, t + 0.012, y0, y1, oy + 0.04, 'metal', MARCO);
  }
  const alturas = [8.03, 8.72, 9.2, 10.2];
  alturas.forEach(y => obl(0.02, 1, y, y + 0.06, oy + 0.04, 'metal', MARCO));
  for (let i = 0; i <= 6; i++) {
    const x = 10.04 + i * (px1 - 10.08) / 6;
    caja(x - 0.04, x + 0.04, y0, y1, pz - 0.06, pz + 0.02, 'metal', MARCO);
    caja(x - 0.04, x + 0.04, y0, y1, pb - 0.02, pb + 0.06, 'metal', MARCO);
  }
  alturas.forEach(y => {
    caja(10.0, px1, y, y + 0.06, pz - 0.05, pz + 0.02, 'metal', MARCO);
    caja(7.6, px1, y, y + 0.06, pb - 0.02, pb + 0.05, 'metal', MARCO);
    caja(px1 - 0.02, px1 + 0.05, y, y + 0.06, pz, pb, 'metal', MARCO);
    caja(7.55, 7.62, y, y + 0.06, 5.1, pb, 'metal', MARCO);
  });
  for (let i = 0; i <= 5; i++) {
    const z = pz + 0.04 + i * (pb - pz - 0.08) / 5;
    caja(px1 - 0.02, px1 + 0.06, y0, y1, z - 0.04, z + 0.04, 'metal', MARCO);
  }
  for (let i = 0; i <= 4; i++) {
    const z = 5.14 + i * (pb - 5.18) / 4;
    caja(7.54, 7.62, y0, y1, z - 0.04, z + 0.04, 'metal', MARCO);
  }
  // pale screen behind the lower panes
  pano('frente', 11.6, 13.9, 8.09, 8.6, pz - 0.02, 'liso', 0xaeb5b6);

  // thin roof slab with overhang
  caja(9.95, 16.15, 10.28, 10.42, 3.42, 9.75, 'metal', 0x4a4d4f);
  caja(7.45, 9.95, 10.28, 10.42, 5.05, 9.75, 'metal', 0x4a4d4f);
  [10.29, 10.42].forEach(y =>
    cuad([7.45, y, 5.05], [8.7, y, 4.235], [9.95, y, 3.42], [9.95, y, 5.05], 'metal', 0x4a4d4f));
  cuad([7.45, 10.28, 5.05], [9.95, 10.28, 3.42], [9.95, 10.42, 3.42], [7.45, 10.42, 5.05], 'metal', 0x3a3d3f);
  for (let i = 1; i < 9; i++) {
    const x = 7.5 + i * 0.95;
    caja(x - 0.02, x + 0.02, 10.4, 10.46, 5.1, 9.7, 'metal', 0x5e6264);
  }

  // terrace railing at the back
  baranda('fondo', 7.5, 16.1, 8.0, 11.12, {alto: 1.0, color: MARCO, cada: 0.3});

  // ---------- plausible back and left side ----------
  rejilla(8.0, 15.8, 5.5, 7.1, 4, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 11.2, {vidrio: VID, marco: MARCO, nx: 2}), {margenX: 0.3, margenY: 0});
  rejilla(1.0, 15.8, 1.3, 3.0, 5, 1, (a, b, c, d, i) => {
    if (i !== 2) ventana('fondo', a, b, c, d, 11.2, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.6, margenY: 0});
  caja(7.8, 8.9, 0, 2.3, 11.15, 11.26, 'metal', 0x2a2b2e);
  rejilla(4.0, 10.6, 1.2, 2.8, 3, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 0.25, {vidrio: VID, marco: MARCO, nx: 2}), {margenX: 0.4, margenY: 0});
}
