export const medidas = { ancho: 98.8, fondo: 138.4, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd0a860, MURO2 = 0xc39a55, MANCHA = 0xa98a55, GRIS = 0xb5ad9c;
  const TECHO = 0xb5a682, TECHO2 = 0x9c8c68, ACERO = 0xcdc6b4, OXIDO = 0x51463a;
  const VID = 0x9c9c8e, OSC = 0x39403f, REMATE = 0x6b5a45;

  const C = 50.12, HO = 29.85, HI = 26.65;      // arch centre and half spans
  const YB = 7.1, YW = 8.1, YO = 18.6, YI = 16.6; // wall, wings, outer and inner crown
  const X0 = C - HI, X1 = C + HI, A0 = C - HO, A1 = C + HO;
  const PASO = (X1 - X0) / 11, ZF = 75;
  const RO = (HO * HO + (YO - YW) * (YO - YW)) / (2 * (YO - YW));
  const RI = (HI * HI + (YI - YB) * (YI - YB)) / (2 * (YI - YB));
  const fo = x => YO - RO + Math.sqrt(Math.max(0, RO * RO - (x - C) * (x - C)));
  const fi = x => (x <= X0 || x >= X1) ? YB : YI - RI + Math.sqrt(Math.max(0, RI * RI - (x - C) * (x - C)));

  // oblique bar in a plane parallel to the facade
  const barra = (xa, ya, xb, yb, w, z, d, col) => {
    const L = Math.hypot(xb - xa, yb - ya) || 1;
    const nx = -(yb - ya) / L * w / 2, ny = (xb - xa) / L * w / 2;
    cuad([xa - nx, ya - ny, z], [xb - nx, yb - ny, z], [xb + nx, yb + ny, z], [xa + nx, ya + ny, z], 'metal', col);
    if (d > 0) {
      cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb + nx, yb + ny, z + d], [xa + nx, ya + ny, z + d], 'metal', col);
      cuad([xa - nx, ya - ny, z], [xb - nx, yb - ny, z], [xb - nx, yb - ny, z + d], [xa - nx, ya - ny, z + d], 'metal', col);
    }
  };

  // ---------- main volumes ----------
  caja(X0, X1, 0, YB, 0.9, ZF, 'liso', MURO);
  caja(8.8, A0, 0, YW, 0.3, ZF, 'liso', MURO);
  caja(A1, 89.8, 0, YW, 0.3, ZF, 'liso', MURO);
  caja(A0, X0, 0, YB, 1.6, ZF, 'liso', MURO2);
  caja(X1, A1, 0, YB, 1.6, ZF, 'liso', MURO2);

  // wing parapet caps
  [[8.8, A0], [A1, 89.8]].forEach(([a, b]) => {
    caja(a, b, YW, YW + 0.12, 0.22, 0.6, 'liso', REMATE);
    techo(a + 0.1, b - 0.1, 0.6, ZF, YW + 0.03, 'concreto', 0x8d877b);
  });
  caja(8.8, 9.05, YW, YW + 0.12, 0.6, ZF, 'liso', REMATE);
  caja(89.55, 89.8, YW, YW + 0.12, 0.6, ZF, 'liso', REMATE);

  // ---------- ground floor of the main facade: 11 bays ----------
  caja(X0, X1, 4.1, YB, 0.2, 0.9, 'liso', MURO);
  caja(X0, X0 + PASO, 0, 4.1, 0.2, 0.9, 'liso', MURO);
  caja(X1 - PASO, X1, 0, 4.1, 0.2, 0.9, 'liso', MURO);
  for (let i = 1; i <= 10; i++) {
    const x = X0 + i * PASO;
    caja(x - 0.47, x + 0.47, 0, YB, 0.02, 0.9, 'liso', MURO);
    pano('frente', x - 0.2, x + 0.1, 5.2, YB - 0.05, 0.005, 'liso', MANCHA);
    pano('frente', x + 0.18, x + 0.32, 4.3, YB - 0.05, 0.005, 'liso', MURO2);
  }
  for (let i = 1; i <= 9; i++) {
    const a = X0 + i * PASO + 0.47, b = X0 + (i + 1) * PASO - 0.47, m = (a + b) / 2;
    if (i < 9 && i !== 1) caja(a, b, 0, 0.6, 0.25, 0.9, 'liso', MURO2);
    if (i === 1) {
      ventana('frente', a, m, 0, 4.1, 0.88, {vidrio: 0x7d8a86, marco: 0xb8b8b0, nx: 2, ny: 3});
      pano('frente', m, b, 0, 4.1, 0.87, 'metal', 0x77766c);
      for (let k = 1; k < 9; k++) caja(m, b, k * 0.45, k * 0.45 + 0.04, 0.82, 0.88, 'metal', 0x5f5e56);
    } else if (i === 8) {
      pano('frente', a, b, 0.6, 4.1, 0.87, 'liso', 0xdedcd3);
      caja(a, b, 3.75, 3.83, 0.8, 0.88, 'metal', 0xa9a79f);
      for (let k = 1; k < 4; k++) caja(a + k * (b - a) / 4 - 0.02, a + k * (b - a) / 4 + 0.02, 0.6, 3.75, 0.82, 0.88, 'metal', 0xb9b7ae);
    } else if (i === 9) {
      ventana('frente', a, b, 0, 3.4, 0.88, {vidrio: 0x26302b, marco: 0x3a4038, nx: 4, ny: 2});
      pano('frente', a, b, 3.4, 4.1, 0.87, 'liso', 0x35503c);
      barra(a + 0.1, 0.1, m, 3.3, 0.07, 0.78, 0, 0x7b7a70);
      barra(m, 3.3, b - 0.1, 0.1, 0.07, 0.78, 0, 0x7b7a70);
    } else {
      ventana('frente', a, b, 0.6, 3.45, 0.88, {vidrio: OSC, marco: 0x8b8b82, nx: 3, ny: 1});
      ventana('frente', a, b, 3.45, 4.1, 0.88, {vidrio: 0x59645f, marco: 0x8b8b82, nx: 3, ny: 1});
    }
  }
  // ledge beneath the glass and peeling paint
  caja(X0, X1, YB, YB + 0.1, 0.1, 0.95, 'concreto', GRIS);
  [[1.9, 0.6, 0.35], [3.1, 1.0, 0.3], [4.2, 1.5, 0.35], [5.15, 2.2, 0.45], [5.6, 1.1, 0.65], [6.2, 1.4, 0.3], [8.3, 0.9, 0.3]].forEach(([u, w, h]) => {
    const x = X0 + u * PASO;
    pano('frente', x, x + w, YB - h, YB, 0.19, 'concreto', GRIS);
  });

  // ---------- glazed arch ----------
  const ZG = 0.8;
  for (let i = 0; i < 33; i++) {
    const a = X0 + i * PASO / 3, b = a + PASO / 3;
    cuad([a, YB, ZG], [b, YB, ZG], [b, fi(b) + 0.03, ZG], [a, fi(a) + 0.03, ZG], 'vidrio', i % 5 === 2 ? 0x929285 : VID);
    if (i > 0 && i % 3 !== 0) caja(a - 0.035, a + 0.035, YB, fi(a), ZG - 0.09, ZG, 'metal', 0xd2d2ca);
  }
  [9.05, 11, 12.95, 14.9].forEach(y => {
    const q = y - (YI - RI), h = Math.sqrt(Math.max(0, RI * RI - q * q));
    caja(C - h, C + h, y - 0.035, y + 0.035, ZG - 0.08, ZG, 'metal', 0xc2c2b8);
  });
  // rusty lattice columns on the bay lines
  for (let i = 1; i <= 10; i++) {
    const x = X0 + i * PASO, top = fi(x);
    caja(x - 0.2, x - 0.12, YB, top, ZG - 0.22, ZG, 'metal', OXIDO);
    caja(x + 0.12, x + 0.2, YB, top, ZG - 0.22, ZG, 'metal', OXIDO);
    const n = Math.max(2, Math.round((top - YB) / 0.55)), h = (top - YB) / n;
    for (let k = 0; k < n; k++) {
      const s = k % 2 ? 1 : -1;
      barra(x + s * 0.15, YB + k * h, x - s * 0.15, YB + (k + 1) * h, 0.06, ZG - 0.18, 0, OXIDO);
    }
  }
  // replaced pale panel
  caja(X0 + 3.07 * PASO, X0 + 3.7 * PASO, 8.2, 9.9, ZG - 0.11, ZG, 'liso', 0xc9cac4);

  // ---------- vault, recessed background behind the truss ----------
  const N = 28, ZR = 4;
  const ox = i => A0 + (A1 - A0) * i / N;
  const ix = i => X0 + (X1 - X0) * i / N;
  for (let i = 0; i < N; i++) {
    const a = ox(i), b = ox(i + 1), ya = fo(a), yb = fo(b);
    cuad([a, ya, 0], [b, yb, 0], [b, yb, ZF], [a, ya, ZF], 'metal', TECHO);
    cuad([a, fi(a), ZR], [b, fi(b), ZR], [b, yb, ZR], [a, ya, ZR], 'metal', TECHO2);
    cuad([a, YB, ZF], [b, YB, ZF], [b, yb, ZF], [a, ya, ZF], 'metal', TECHO2);
    const c = ix(i), d = ix(i + 1);
    cuad([c, fi(c), ZG], [d, fi(d), ZG], [d, fi(d), ZR], [c, fi(c), ZR], 'metal', TECHO2);
    // roof sheet joints
    for (let k = 1; k <= 9; k++) {
      const z = k * 7.4;
      cuad([a, ya + 0.04, z], [b, yb + 0.04, z], [b, yb + 0.04, z + 0.25], [a, ya + 0.04, z + 0.25], 'metal', 0x978a6b);
    }
    // purlin and second truss seen behind
    const ma = (fi(a) + ya) / 2, mb = (fi(b) + yb) / 2;
    barra(a, ma, b, mb, 0.09, ZR - 0.05, 0, 0x7d7056);
    const m = (a + b) / 2;
    barra(a, ya, m, fi(m), 0.09, ZR - 0.1, 0, 0x74674f);
    barra(m, fi(m), b, yb, 0.09, ZR - 0.1, 0, 0x74674f);
  }

  // ---------- front truss ----------
  for (let i = 0; i < N; i++) {
    const a = ox(i), b = ox(i + 1), c = ix(i), d = ix(i + 1);
    const m = (c + d) / 2;
    barra(a, fo(a), b, fo(b), 0.24, 0.05, 0.28, ACERO);
    barra(c, fi(c), d, fi(d), 0.22, 0.05, 0.75, ACERO);
    barra(a, fo(a), m, fi(m), 0.12, 0.12, 0.14, ACERO);
    barra(m, fi(m), b, fo(b), 0.12, 0.12, 0.14, ACERO);
    if (i % 2 === 0 && i > 0) barra(a, fo(a), c, fi(c), 0.08, 0.2, 0, 0xb3aa94);
  }
  // tapered truss legs at both ends
  [1, -1].forEach(s => {
    const base = s > 0 ? A0 : A1;
    const px = u => base + s * u;
    const inner = y => 0.75 + (HO - HI - 0.75) * y / YB;
    barra(px(0.12), 0, px(0.12), YW, 0.2, 0.05, 0.28, ACERO);
    barra(px(inner(0)), 0, px(inner(YB)), YB, 0.2, 0.05, 0.28, ACERO);
    barra(px(0), YW, px(HO - HI), YB, 0.16, 0.1, 0.2, ACERO);
    const ys = [0, 1.2, 2.4, 3.6, 4.8, 6, YB];
    for (let k = 0; k < 6; k++) {
      const l = k % 2 === 0;
      barra(px(l ? 0.12 : inner(ys[k])), ys[k], px(l ? inner(ys[k + 1]) : 0.12), ys[k + 1], 0.1, 0.12, 0.12, ACERO);
      barra(px(0.12), ys[k + 1], px(inner(ys[k + 1])), ys[k + 1], 0.08, 0.14, 0.1, ACERO);
    }
    // ties back to the recessed wall
    [2.4, 4.8].forEach(y => {
      const u = px(0.12);
      caja(u - 0.05, u + 0.05, y - 0.05, y + 0.05, 0.2, 1.62, 'metal', ACERO);
    });
  });
  // yellow notice on the left leg
  caja(A0 + 0.45, A0 + 1.55, 4.05, 4.85, 0.03, 0.14, 'liso', 0xe3cf32);

  // ---------- ridge monitor ----------
  caja(C - 2.4, C + 2.4, 18.2, 19.4, 1.2, 70, 'metal', 0x786a50);
  caja(C - 2.9, C + 2.9, 19.4, 19.6, 0.8, 70.4, 'metal', 0x5d5443);
  for (let k = 0; k <= 6; k++) {
    const x = C - 2.4 + k * 0.8;
    caja(x - 0.05, x + 0.05, 18.3, 19.4, 1.05, 1.22, 'metal', 0x433a2e);
  }
  for (let k = 0; k < 12; k++) {
    const z = 2.5 + k * 5.6;
    pano('izq', z, z + 4.6, 18.75, 19.3, C - 2.42, 'vidrio', 0x6c6f66);
    pano('der', z, z + 4.6, 18.75, 19.3, C + 2.42, 'vidrio', 0x6c6f66);
  }

  // ---------- wing fronts ----------
  ventana('frente', 9.9, 14.3, 1.0, 2.9, 0.3, {vidrio: 0x343a38, marco: 0x6f6a5c, nx: 10, ny: 2});
  caja(9.8, 16.3, 3.0, 3.12, 0.2, 0.32, 'concreto', 0x9a8a6b);
  pano('frente', 14.5, 16.6, 2.5, 2.95, 0.29, 'concreto', GRIS);
  ventana('frente', 18.1, 19.2, 1.7, 2.9, 0.3, {vidrio: 0x3b403c, marco: 0xa39a84, nx: 4, ny: 4});
  ventana('frente', 21.9, 23.1, 1.7, 2.7, 1.6, {vidrio: 0x3b403c, marco: 0xa39a84, nx: 4, ny: 3});
  pano('frente', A0 - 0.55, A0 - 0.05, 4.2, 7.0, 0.29, 'liso', MANCHA);
  pano('frente', 12.5, 19.8, 3.12, 3.3, 0.29, 'liso', MANCHA);
  pano('frente', 85.2, 87.8, 3.6, 4.2, 0.29, 'liso', MANCHA);
  pano('frente', 83.0, 88.6, 6.3, 6.9, 0.29, 'liso', 0xdab878);

  // ---------- lateral walls (inferred) ----------
  for (let k = 0; k < 10; k++) {
    const z = 0.3 + k * 7.45;
    caja(8.8, 9.0, YW, YW + 0.13, z, z + 0.5, 'liso', REMATE);
    pano('izq', z + 0.1, z + 0.6, 0, YW, 8.795 + 0.004, 'liso', MURO2);
    if (k > 0) ventana('izq', z + 2, z + 6, 4.6, 6.0, 8.87, {vidrio: 0x4d5653, marco: 0x8b8b82, nx: 4, ny: 1});
    if (k > 0 && k < 8) ventana('der', z + 2, z + 6, 4.6, 6.0, 89.73, {vidrio: 0x4d5653, marco: 0x8b8b82, nx: 4, ny: 1});
  }

  // ---------- rear hall following the lot ----------
  const YP = 7.4, YC = 9.8;
  caja(14.3, 93.8, 0, YP, ZF, 129, 'liso', MURO2);
  caja(8.8, 14.3, 0, YP, ZF, 124.9, 'liso', MURO2);
  inclinado(14.3, 93.8, YP, ZF, YC, 102, 'metal', TECHO);
  inclinado(14.3, 93.8, YC, 102, YP, 129, 'metal', TECHO);
  [14.3, 93.8].forEach(x => cuad([x, YP, ZF], [x, YP, 129], [x, YC, 102], [x, (YP + YC) / 2, 88.5], 'liso', MURO2));
  for (let k = 0; k < 9; k++) {
    const x = 18 + k * 9;
    inclinado(x, x + 0.25, YP + 0.04, ZF, YC + 0.04, 102, 'metal', 0x978a6b);
    inclinado(x, x + 0.25, YC + 0.04, 102, YP + 0.04, 129, 'metal', 0x978a6b);
  }
  // oblique rear strip
  const bz = x => 138.3 - (x - 16.5) * (138.3 - 129) / (93.7 - 16.5);
  cuad([16.5, 0, 138.3], [93.7, 0, 129], [93.7, YP, 129], [16.5, YP, 138.3], 'liso', MURO2);
  cuad([14.35, 0, 129], [16.5, 0, 138.3], [16.5, YP, 138.3], [14.35, YP, 129], 'liso', MURO2);
  cuad([14.35, YP, 129], [93.7, YP, 129], [55.1, YP, 133.65], [16.5, YP, 138.3], 'concreto', 0x8d877b);
  for (let k = 0; k < 9; k++) {
    const a = 20 + k * 8, b = a + 4.5, e = 0.02;
    const puerta = k === 2 || k === 6;
    const y0 = puerta ? 0 : 4.4, y1 = puerta ? 4.5 : 6;
    cuad([a, y0, bz(a) + e], [b, y0, bz(b) + e], [b, y1, bz(b) + e], [a, y1, bz(a) + e], puerta ? 'metal' : 'vidrio', puerta ? 0x7d7c73 : 0x4d5653);
  }
  // rear hall side windows
  for (let k = 0; k < 5; k++) {
    const z = 78 + k * 10;
    ventana('der', z, z + 5, 4.6, 6, 93.73, {vidrio: 0x4d5653, marco: 0x8b8b82, nx: 4, ny: 1});
    if (k > 0) ventana('izq', z, z + 5, 5.6, 6.8, 8.87, {vidrio: 0x4d5653, marco: 0x8b8b82, nx: 4, ny: 1});
  }
  // low side annexes
  caja(6.5, 8.8, 0, 4.8, 85, 124.6, 'liso', MURO);
  caja(2.4, 8.8, 0, 3.8, 79.1, 82.9, 'liso', MURO);
  caja(89.8, 98.7, 0, 4.8, 65.1, 75, 'liso', MURO);
  caja(89.8, 98.7, 4.8, 4.95, 65.1, 75, 'concreto', 0x8d877b);
  ventana('frente', 91.5, 96.5, 1.2, 3.2, 65.1, {vidrio: 0x4d5653, marco: 0x8b8b82, nx: 4, ny: 1});
}
