export const medidas = { ancho: 26.9, fondo: 64.1, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa06a4a, LAD2 = 0x8f5c42, GRIS = 0x8d8b86, LOSA = 0xa9a7a0, OSC = 0x3a3735;
  const VID = 0x2b3238, TEJA = 0x6f6d69, BLANCO = 0xd6d5cf, MARCO = 0x6b4a3a, TANQUE = 0x1f3b35;

  // ---------- helpers ----------
  // sector of a disc on a front-facing plane
  const disco = (cx, cy, r, a0, a1, z, pares, mat, col) => {
    const n = pares * 2, P = i => {
      const a = a0 + (a1 - a0) * i / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), mat, col);
  };
  const redonda = (cx, cy, r, z) => {
    disco(cx, cy, r + 0.12, 0, Math.PI * 2, z - 0.03, 8, 'liso', MARCO);
    disco(cx, cy, r, 0, Math.PI * 2, z - 0.06, 8, 'vidrio', VID);
    caja(cx - 0.025, cx + 0.025, cy - r, cy + r, z - 0.09, z, 'metal', OSC);
    caja(cx - r, cx + r, cy - 0.025, cy + 0.025, z - 0.09, z, 'metal', OSC);
  };
  const arco = (cx, y0, w, h, z, rojo) => {
    const r = w / 2, ya = y0 + h - r, e = 0.1;
    pano('frente', cx - r - e, cx + r + e, y0 - e, ya, z - 0.03, 'liso', MARCO);
    disco(cx, ya, r + e, 0, Math.PI, z - 0.03, 5, 'liso', MARCO);
    const m = rojo ? 'liso' : 'vidrio', c = rojo ? 0x7c3a2e : VID;
    pano('frente', cx - r, cx + r, y0, ya, z - 0.06, m, c);
    disco(cx, ya, r, 0, Math.PI, z - 0.06, 5, m, c);
    caja(cx - 0.025, cx + 0.025, y0, y0 + h, z - 0.09, z, 'metal', OSC);
    caja(cx - r, cx + r, ya - 0.025, ya + 0.025, z - 0.09, z, 'metal', OSC);
    caja(cx - r - 0.14, cx + r + 0.14, y0 - 0.16, y0 - 0.06, z - 0.13, z, 'concreto', GRIS);
  };
  const prisma = (q, h, mat, col, colT) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], h, b[1]], [a[0], h, a[1]], mat, col);
    }
    cuad([q[0][0], h, q[0][1]], [q[1][0], h, q[1][1]], [q[2][0], h, q[2][1]], [q[3][0], h, q[3][1]], 'metal', colT);
  };

  // ---------- RIGHT BLOCK: three levels, arches and round windows ----------
  const X0 = 16.05, X1 = 26.75, ZF = 1.05, ZB = 15.0, H = 9.0;
  caja(X0, X1, 0, H, ZF, ZB, 'ladrillo', LAD);
  const cols = [X0 + 0.15, 19.7, 23.2, X1 - 0.15];
  for (const c of cols) {
    caja(c - 0.15, c + 0.15, 0, H, ZF - 0.08, ZF + 0.02, 'concreto', GRIS);
    caja(c - 0.15, c + 0.15, 0, H, ZB - 0.02, ZB + 0.06, 'concreto', GRIS);
  }
  for (const y of [4.1, 6.75]) {
    caja(X0, X1, y, y + 0.24, ZF - 0.06, ZF + 0.02, 'concreto', GRIS);
    caja(X0, X1, y, y + 0.24, ZB - 0.02, ZB + 0.05, 'concreto', GRIS);
    caja(X1 - 0.02, X1 + 0.04, y, y + 0.24, ZF, ZB, 'concreto', GRIS);
    caja(X0 - 0.04, X0 + 0.02, y, y + 0.24, ZF, 9, 'concreto', GRIS);
  }
  for (let i = 0; i < 5; i++) {
    const z = ZF + 0.15 + i * (ZB - ZF - 0.3) / 4;
    caja(X1 - 0.02, X1 + 0.05, 0, H, z - 0.15, z + 0.15, 'concreto', GRIS);
    if (z < 9) caja(X0 - 0.05, X0 + 0.02, 0, H, z - 0.15, z + 0.15, 'concreto', GRIS);
  }
  for (let b = 0; b < 3; b++) {
    const cx = (cols[b] + cols[b + 1]) / 2;
    redonda(cx, 7.85, 0.4, ZF);
    arco(cx - 0.7, 4.95, 0.88, 1.2, ZF, false);
    arco(cx + 0.7, 4.95, 0.88, 1.2, ZF, b === 2);
    if (b < 2) {
      ventana('frente', cx - 1.3, cx + 1.3, 1.7, 3.8, ZF, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
      for (let k = 1; k < 9; k++) {
        const y = 1.7 + k * 0.233;
        caja(cx - 1.3, cx + 1.3, y - 0.02, y + 0.02, ZF - 0.12, ZF, 'metal', MARCO);
      }
    } else {
      caja(cx - 1.35, cx + 1.35, 0, 2.7, ZF - 0.06, ZF + 0.02, 'metal', 0x5b4037);
      for (let k = 0; k <= 6; k++) {
        const x = cx - 1.3 + k * 0.4333;
        caja(x - 0.03, x + 0.03, 0, 2.7, ZF - 0.1, ZF, 'metal', OSC);
      }
      ventana('frente', cx - 1.3, cx + 1.3, 2.9, 3.8, ZF, {vidrio: VID, marco: MARCO, nx: 4});
    }
    // rear face
    ventana('fondo', cx - 1, cx + 1, 1.6, 3.3, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', cx - 1, cx + 1, 4.9, 6.2, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // windows onto the courtyard
  for (const z of [2.7, 6.2]) {
    ventana('izq', z - 0.6, z + 0.6, 4.95, 6.2, X0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', z - 0.6, z + 0.6, 1.5, 3.2, X0, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // corrugated roof falling gently to the back, wavy front edge
  inclinado(X0 - 0.03, X1 + 0.05, 9.27, ZF - 0.25, 9.02, ZB, 'metal', TEJA);
  cuad([X0, H, ZF], [X0, 9.26, ZF], [X0, 9.02, ZB], [X0, H, ZB], 'ladrillo', LAD2);
  cuad([X1, H, ZF], [X1, 9.26, ZF], [X1, 9.02, ZB], [X1, H, ZB], 'ladrillo', LAD2);
  caja(X0, X1, H - 0.05, 9.18, ZF - 0.12, ZF + 0.1, 'concreto', OSC);
  const nT = 24, pT = (X1 - X0) / nT;
  for (let i = 0; i < nT; i++) {
    const x = X0 + (i + 0.5) * pT;
    caja(x - pT * 0.3, x + pT * 0.3, 9.1, 9.34, ZF - 0.28, ZF + 0.35, 'metal', i % 3 ? 0x5d5a56 : 0x77736d);
  }

  // ---------- LEFT BLOCK: two blank brick storeys with water tanks ----------
  const L0 = 1.05, L1 = 9.0, LF = 4.0;
  caja(L0, L1, 0, 7.6, LF, 15.1, 'ladrillo', LAD2);
  caja(L0 - 0.03, L1 + 0.1, 7.6, 7.82, LF - 0.25, 15.1, 'concreto', LOSA);
  caja(L0, L1, 4.15, 4.35, LF - 0.05, LF + 0.02, 'concreto', GRIS);
  caja(L1 - 0.25, L1 + 0.03, 0, 7.6, LF - 0.05, LF + 0.25, 'concreto', GRIS);
  caja(5.05, 5.2, 4.2, 7.0, LF - 0.12, LF, 'liso', BLANCO);
  caja(5.05, 5.6, 6.95, 7.1, LF - 0.12, LF, 'liso', BLANCO);
  ventana('frente', 7.4, 8.4, 5.3, 6.5, LF, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 5.2, 6.6, 5.2, 6.5, L1, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 5.2, 6.6, 1.3, 2.8, L1, {vidrio: VID, marco: BLANCO, nx: 2});

  // concrete table with four tanks
  for (const x of [1.35, 5.45]) for (const z of [5.0, 7.7])
    caja(x - 0.12, x + 0.12, 7.75, 8.5, z - 0.12, z + 0.12, 'concreto', GRIS);
  caja(1.1, 5.7, 8.5, 8.7, 4.75, 7.95, 'concreto', 0x77756f);
  const tanque = (cx, cz) => {
    const n = 10;
    const P = (i, r, y) => [cx + r * Math.cos(i * 2 * Math.PI / n), y, cz + r * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i++) {
      cuad(P(i, 0.52, 8.69), P(i + 1, 0.52, 8.69), P(i + 1, 0.63, 9.6), P(i, 0.63, 9.6), 'liso', TANQUE);
      cuad(P(i, 0.66, 9.6), P(i + 1, 0.66, 9.6), P(i + 1, 0.2, 9.8), P(i, 0.2, 9.8), 'liso', 0x16302b);
    }
    caja(cx - 0.18, cx + 0.18, 9.72, 9.86, cz - 0.18, cz + 0.18, 'liso', 0x16302b);
  };
  tanque(2.1, 5.55); tanque(4.3, 5.55); tanque(2.9, 7.1); tanque(4.95, 7.1);

  // ---------- low front volume: pale wall, arched ironwork, sheet roof ----------
  caja(L0, L1, 0, 3.4, 1.05, LF + 0.05, 'liso', BLANCO);
  inclinado(L0 - 0.02, L1 + 0.1, 3.45, 0.95, 4.1, LF, 'metal', 0xb9b8b3);
  cuad([L0, 3.4, 1.05], [L0, 3.47, 1.05], [L0, 4.1, LF], [L0, 3.4, LF], 'liso', BLANCO);
  cuad([L1, 3.4, 1.05], [L1, 3.47, 1.05], [L1, 4.1, LF], [L1, 3.4, LF], 'liso', BLANCO);
  caja(L0, L1 + 0.05, 3.3, 3.45, 0.95, 1.1, 'metal', 0x8b8a86);
  for (let i = 0; i < 9; i++) {
    const x = L0 + 0.1 + i * 0.96;
    cuad([x, 3.49, 0.95], [x + 0.09, 3.49, 0.95], [x + 0.09, 4.14, LF], [x, 4.14, LF], 'metal', 0x8f8d88);
  }
  for (let i = 0; i < 4; i++) {
    const cx = 2.05 + i * 1.95;
    if (i === 2) {
      caja(cx - 0.6, cx + 0.6, 0, 2.3, 1.0, 1.1, 'metal', 0x4a4d4f);
    } else {
      ventana('frente', cx - 0.75, cx + 0.75, 1.0, 2.3, 1.05, {vidrio: VID, marco: OSC, nx: 3});
    }
    disco(cx, 2.4, 0.72, 0, Math.PI, 1.02, 4, 'liso', OSC);
    disco(cx, 2.4, 0.62, 0, Math.PI, 0.99, 4, 'vidrio', VID);
  }

  // ---------- RECESSED CENTRE behind the courtyard ----------
  const CZ = 9.0;
  caja(8.9, 16.15, 0, 7.1, CZ, 15.05, 'ladrillo', LAD2);
  caja(8.95, 16.1, 7.1, 7.28, CZ - 0.15, 15.05, 'concreto', LOSA);
  caja(9.0, 16.05, 3.85, 4.1, CZ - 0.08, CZ + 0.02, 'concreto', GRIS);
  for (const x of [9.2, 12.5, 15.85])
    caja(x - 0.13, x + 0.13, 0, 7.1, CZ - 0.07, CZ + 0.02, 'concreto', GRIS);
  ventana('frente', 9.8, 11.7, 5.1, 6.5, CZ, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 13.2, 15.2, 5.1, 6.5, CZ, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 9.7, 11.9, 0.9, 3.0, CZ, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(13.0, 14.1, 0, 2.4, CZ - 0.06, CZ + 0.02, 'metal', 0x5b4037);
  ventana('frente', 14.35, 15.5, 1.1, 2.7, CZ, {vidrio: VID, marco: MARCO, nx: 2});
  for (const x of [10.6, 14.0]) {
    ventana('fondo', x - 0.8, x + 0.8, 4.9, 6.2, 15.05, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', x - 0.8, x + 0.8, 1.4, 2.8, 15.05, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- REAR WINGS following the lot outline (inferred) ----------
  prisma([[0.6, 14.9], [6.5, 14.9], [6.25, 33.0], [0.08, 30.6]], 5.6, 'ladrillo', LAD2, TEJA);
  for (let i = 0; i < 4; i++) {
    const z = 17.5 + i * 3.7;
    // x of the slightly oblique right wall at this depth
    const xw = z2 => 6.53 - (z2 - 14.9) * 0.25 / 18.1;
    for (const y of [1.2, 3.7]) {
      cuad([xw(z - 0.8) + 0.0, y - 0.08, z - 0.8], [xw(z + 0.8), y - 0.08, z + 0.8],
        [xw(z + 0.8), y + 1.28, z + 0.8], [xw(z - 0.8), y + 1.28, z - 0.8], 'liso', MARCO);
      cuad([xw(z - 0.7) + 0.025, y, z - 0.7], [xw(z + 0.7) + 0.025, y, z + 0.7],
        [xw(z + 0.7) + 0.025, y + 1.2, z + 0.7], [xw(z - 0.7) + 0.025, y + 1.2, z - 0.7], 'vidrio', VID);
    }
  }
  prisma([[0.15, 30.6], [6.25, 33.05], [23.2, 50.2], [14.0, 49.0]], 3.4, 'ladrillo', LAD, TEJA);
  prisma([[13.98, 49.05], [23.25, 50.15], [25.9, 64.0], [10.9, 64.0]], 5.4, 'ladrillo', LAD2, TEJA);
  for (let i = 0; i < 4; i++) {
    const x = 13 + i * 3.6;
    ventana('fondo', x - 0.8, x + 0.8, 3.4, 4.6, 64.0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  }
}
