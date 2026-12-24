export const medidas = { ancho: 12, fondo: 18.6, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e5e0, BL2 = 0xd3d2cc, OSC = 0x25262b, REJA = 0x35323a;
  const TEJA = 0xa2603f, TEJA2 = 0x7f4630, VID = 0x2b343c, GRIS = 0x8b8984;
  const X0 = 0.3, X1 = 11.9, ZF = 5.1, ZB = 18.3, H = 5.9;
  const BX = 3.4, BZ = 4.3; // projecting corner bay

  // ---------- main volumes ----------
  caja(X0, X1, 0, H, ZF, ZB, 'liso', BL);
  caja(X0, BX, 0, H, BZ, ZF, 'liso', BL);
  // front yard paving
  caja(0, 12, 0, 0.06, 0, ZF, 'ladrillo', 0x9a5a48);
  // grey base course
  caja(X0 - 0.04, BX + 0.04, 0, 0.45, BZ - 0.04, ZF, 'concreto', GRIS);
  caja(BX, X1, 0, 0.45, ZF - 0.04, ZF, 'concreto', GRIS);
  caja(X0 - 0.04, X0, 0, 0.45, ZF, ZB, 'concreto', GRIS);

  // ---------- roof: eaves and hipped clay tiles ----------
  const ex0 = 0, ex1 = 12, ez0 = 3.9, ez1 = 18.6, ye = 6.02, yr = 7.7;
  const rx = 6, rz0 = 9.9, rz1 = 12.6;
  caja(ex0, ex1, H - 0.02, ye, ez0, ez1, 'liso', BL2);
  cuad([ex0, ye, ez0], [ex1, ye, ez0], [rx, yr, rz0], [rx, yr, rz0], 'liso', TEJA);
  cuad([ex0, ye, ez1], [ex1, ye, ez1], [rx, yr, rz1], [rx, yr, rz1], 'liso', TEJA);
  cuad([ex0, ye, ez0], [ex0, ye, ez1], [rx, yr, rz1], [rx, yr, rz0], 'liso', TEJA);
  cuad([ex1, ye, ez0], [ex1, ye, ez1], [rx, yr, rz1], [rx, yr, rz0], 'liso', TEJA);
  // tile channels
  const e = 0.025, w = 0.06, dy = yr - ye;
  for (let x = 0.3; x < 11.9; x += 0.3) {
    const t = 1 - Math.abs(x - rx) / 6;
    if (t < 0.03) continue;
    const y = ye + dy * t + e;
    cuad([x - w, ye + e, ez0], [x + w, ye + e, ez0], [x + w, y, ez0 + 6 * t], [x - w, y, ez0 + 6 * t], 'liso', TEJA2);
    cuad([x - w, ye + e, ez1], [x + w, ye + e, ez1], [x + w, y, ez1 - 6 * t], [x - w, y, ez1 - 6 * t], 'liso', TEJA2);
  }
  for (let z = 4.2; z < 18.5; z += 0.3) {
    const t = Math.min(1, (z - ez0) / 6, (ez1 - z) / 6);
    if (t < 0.03) continue;
    const y = ye + dy * t + e;
    cuad([ex0, ye + e, z - w], [ex0, ye + e, z + w], [6 * t, y, z + w], [6 * t, y, z - w], 'liso', TEJA2);
    cuad([ex1, ye + e, z - w], [ex1, ye + e, z + w], [12 - 6 * t, y, z + w], [12 - 6 * t, y, z - w], 'liso', TEJA2);
  }
  caja(rx - 0.12, rx + 0.12, yr - 0.1, yr + 0.08, rz0 - 0.1, rz1 + 0.1, 'liso', TEJA2);
  // scalloped tile edge on the visible eaves
  for (let x = 0.15; x < 11.9; x += 0.3)
    caja(x - 0.09, x + 0.09, ye - 0.02, ye + 0.09, ez0, ez0 + 0.15, 'liso', TEJA);
  for (let z = 4.2; z < 18.5; z += 0.3)
    caja(0, 0.15, ye - 0.02, ye + 0.09, z - 0.09, z + 0.09, 'liso', TEJA);

  // ---------- projecting corner bay ----------
  const vo = { vidrio: VID, marco: OSC, grosor: 0.07 };
  ventana('frente', X0 + 0.04, 2.9, 4.05, 5.5, BZ, { ...vo, nx: 2 });
  ventana('izq', BZ + 0.04, 6.9, 4.05, 5.5, X0, { ...vo, nx: 2 });
  caja(X0 - 0.08, 3.0, 3.93, 4.05, BZ - 0.08, BZ, 'liso', BL2);
  caja(X0 - 0.08, X0, 3.93, 4.05, BZ - 0.08, 7.0, 'liso', BL2);
  ventana('frente', 0.6, 3.1, 0.9, 2.75, BZ, { ...vo, nx: 3 });
  ventana('izq', 4.6, 7.0, 0.9, 2.75, X0, { ...vo, nx: 2 });

  // ---------- main front: sign band, windows, door ----------
  caja(BX, X1, 2.9, 4.05, 4.55, ZF, 'liso', BL);
  caja(BX, X1, 4.05, 4.11, 4.5, ZF, 'liso', BL2);
  caja(4.7, 10.7, 2.96, 4.02, 4.49, 4.55, 'liso', 0xf1f1ee);
  aviso('frente', 4.8, 10.6, 3.38, 3.98, 4.48, 'BPM Security', { fondo: 0xf1f1ee, tinta: 0x303239 });
  aviso('frente', 4.8, 10.6, 3.0, 3.36, 4.48, 'Alquiler de Vehículos Blindados', { fondo: 0xf1f1ee, tinta: 0x44464c });

  ventana('frente', 3.9, 6.1, 4.3, 5.45, ZF, { ...vo, nx: 3 });
  ventana('frente', 6.9, 9.0, 4.3, 5.45, ZF, { ...vo, nx: 3 });
  ventana('frente', 9.8, 11.4, 4.3, 5.45, ZF, { ...vo, nx: 2 });

  ventana('frente', 3.8, 6.3, 0.9, 2.75, ZF, { ...vo, nx: 3 });
  ventana('frente', 6.7, 7.9, 0.08, 2.75, ZF, { ...vo, nx: 2, saliente: 0.08 });
  caja(6.6, 8.0, 0, 0.14, 4.7, ZF, 'concreto', GRIS);
  ventana('frente', 8.3, 11.4, 0.9, 2.75, ZF, { ...vo, nx: 4 });

  // ---------- left side ----------
  ventana('izq', 9.0, 12.4, 3.9, 5.3, X0, { ...vo, nx: 3 });
  for (let i = 0; i <= 14; i++) {
    const z = 9.05 + i * 3.3 / 14;
    caja(0.2, 0.25, 3.88, 5.32, z - 0.015, z + 0.015, 'metal', 0xc9c9c6);
  }
  for (const y of [3.88, 4.6, 5.3])
    caja(0.2, X0, y, y + 0.03, 9.0, 12.4, 'metal', 0xc9c9c6);
  ventana('izq', 14.4, 16.2, 4.1, 5.3, X0, { ...vo, nx: 2 });
  ventana('izq', 9.4, 11.6, 1.2, 2.6, X0, { ...vo, nx: 2 });
  ventana('izq', 14.4, 16.2, 1.2, 2.6, X0, { ...vo, nx: 2 });
  caja(X0 - 0.03, X0, 3.0, 3.1, 7.1, ZB, 'liso', BL2);
  caja(X0 - 0.09, X0, 0, H, 7.7, 7.79, 'metal', BL2); // downpipe

  // ---------- back ----------
  rejilla(1.0, 11.2, 3.7, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { ...vo, nx: 2 });
  }, { margenX: 0.45, margenY: 0.25 });
  ventana('fondo', 1.5, 4.2, 1.0, 2.6, ZB, { ...vo, nx: 2 });
  ventana('fondo', 7.6, 10.6, 1.0, 2.6, ZB, { ...vo, nx: 3 });
  caja(5.3, 6.3, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x55575a);

  // ---------- street fence and sliding gate ----------
  const HF = 2.45;
  caja(0, 0.9, 0, 0.75, 0.04, 0.24, 'concreto', 0xd8d6cf);
  for (const x of [0.02, 0.86, 6.5, 7.0, 9.4, 11.84])
    caja(x, x + 0.14, 0, HF + 0.08, 0.05, 0.21, 'metal', REJA);
  for (const y of [0.1, 1.98, 2.3])
    caja(0.02, 11.98, y, y + 0.08, 0.09, 0.17, 'metal', REJA);
  for (let i = 0; i < 74; i++) {
    const x = 0.12 + i * 0.16;
    caja(x, x + 0.06, 0.1, HF, 0.06, 0.1, 'metal', REJA);
  }
  // side returns
  for (const x of [0.03, 11.89]) {
    for (const y of [0.1, 1.98, 2.3])
      caja(x, x + 0.06, y, y + 0.08, 0.1, x < 1 ? BZ : ZF, 'metal', REJA);
    for (let z = 0.4; z < 4.25; z += 0.2)
      caja(x, x + 0.05, 0.05, HF, z, z + 0.04, 'metal', REJA);
  }
  caja(0.03, X0 + 0.05, 0, HF, BZ - 0.02, BZ + 0.08, 'metal', REJA);
  // small parking plate on the gate
  aviso('frente', 3.8, 4.25, 1.75, 2.2, 0.05, 'P', { fondo: 0xe4e2dc, tinta: 0x2a2a2a });

  // razor wire coils
  const R = 0.23, yc = HF + 0.2, N = 10;
  for (let k = 0; k < 42; k++) {
    const cx = 0.3 + k * 0.278;
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      const r = R - 0.022;
      const za = 0.13 + 0.07 * Math.sin(a), zb = 0.13 + 0.07 * Math.sin(b);
      cuad([cx + R * Math.cos(a), yc + R * Math.sin(a), za],
           [cx + R * Math.cos(b), yc + R * Math.sin(b), zb],
           [cx + r * Math.cos(b), yc + r * Math.sin(b), zb],
           [cx + r * Math.cos(a), yc + r * Math.sin(a), za], 'metal', 0xb9bbbb);
    }
  }
}
