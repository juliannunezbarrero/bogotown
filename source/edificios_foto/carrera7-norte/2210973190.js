export const medidas = { ancho: 44.6, fondo: 9.4, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROOF = 0x98938a, RIB = 0x77726a, WOOD = 0x4a3a2e, DARK = 0x2d2824;
  const CREAM = 0xc9c4b6, GLASS = 0x263038, PAV = 0xaaa67c, PAV2 = 0x9f9b72, SEAM = 0xc4c19a;

  // ---------- Long low shed with a corrugated gable roof ----------
  const X0 = 0.4, X1 = 20.3, ZF = 1.5, ZB = 6.0, ZR = 3.1, YE = 3.0, YR = 4.45;
  caja(X0, X1, 0, YE, ZF, ZB, 'liso', WOOD);
  caja(X0, X1, 0, 0.12, 0, ZF, 'concreto', 0x8d877c);
  caja(X0, X1, 0.12, 0.85, ZF - 0.08, ZF, 'ladrillo', 0x8a5240);

  // gable ends
  for (const x of [X0, X1]) {
    cuad([x, YE, ZF], [x, YE, ZB], [x, YR - 0.03, ZR], [x, (YE + YR) / 2, (ZF + ZR) / 2], 'liso', WOOD);
  }

  // roof slopes
  const xa = 0.1, xb = 20.5, zf = -0.3, zb = 6.28, ye = 3.02, yb = 2.92;
  cuad([xa, ye, zf], [xb, ye, zf], [xb, YR, ZR], [xa, YR, ZR], 'metal', ROOF);
  cuad([xa, yb, zb], [xb, yb, zb], [xb, YR, ZR], [xa, YR, ZR], 'metal', ROOF);
  for (let i = 0; i <= 50; i++) {
    const x = xa + 0.04 + i * (xb - xa - 0.2) / 50;
    cuad([x, ye + 0.025, zf], [x + 0.12, ye + 0.025, zf], [x + 0.12, YR + 0.025, ZR], [x, YR + 0.025, ZR], 'metal', RIB);
    cuad([x, yb + 0.025, zb], [x + 0.12, yb + 0.025, zb], [x + 0.12, YR + 0.025, ZR], [x, YR + 0.025, ZR], 'metal', RIB);
  }
  caja(xa, xb, YR - 0.06, YR + 0.07, ZR - 0.14, ZR + 0.14, 'metal', 0x858078);
  caja(xa, xb, 2.84, 3.03, zf, zf + 0.08, 'liso', 0x625b52);

  // front gallery: posts, beam and rafters
  caja(X0, X1, 2.78, 2.98, 0.08, 0.24, 'liso', DARK);
  const bays = 8, bw = (X1 - X0 - 0.16) / bays;
  for (let i = 0; i <= bays; i++) {
    const x = X0 + i * bw;
    caja(x, x + 0.16, 0, 2.95, 0.08, 0.24, 'liso', i % 2 ? CREAM : 0x5a483a);
    caja(x + 0.03, x + 0.13, 2.84, 2.98, zf + 0.06, ZF, 'liso', DARK);
  }

  // recessed front: glazed bays and two doors
  for (let i = 0; i < bays; i++) {
    const a = X0 + i * bw + 0.3, b = X0 + (i + 1) * bw - 0.14;
    if (i === 2 || i === 6) {
      ventana('frente', a, a + 1.05, 0.95, 2.5, ZF, { vidrio: GLASS, marco: 0x67513f, nx: 2 });
      caja(b - 0.98, b, 0.12, 2.4, ZF - 0.12, ZF, 'liso', 0x6d4a32);
      ventana('frente', b - 0.82, b - 0.16, 1.3, 2.2, ZF - 0.12, { vidrio: GLASS, marco: 0x4b3323, saliente: 0.03 });
    } else {
      ventana('frente', a, b, 0.95, 2.5, ZF, { vidrio: GLASS, marco: 0x67513f, nx: 3 });
    }
    if (i !== 2 && i !== 6) {
      baranda('frente', X0 + i * bw + 0.16, X0 + (i + 1) * bw, 0.12, 0.16, { alto: 0.85, color: 0x3a2f27, cada: 0.35 });
    }
  }

  // rear and left side
  rejilla(X0 + 0.3, X1 - 0.3, 1.5, 2.4, 6, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZB, { vidrio: GLASS, marco: 0x67513f, nx: 2 });
  }, { margenX: 0.75, margenY: 0 });
  ventana('izq', 2.6, 4.8, 1.1, 2.4, X0, { vidrio: GLASS, marco: 0x67513f, nx: 2 });

  // ---------- Round pavilion with a conical sheet roof ----------
  const CX = 27.5, CZ = 2.55, RX = 7.1, RZ = 3.68, N = 16, PE = 3.0, PA = 6.5;
  const pt = (k, s, y) => {
    const t = (k + 0.5) * 2 * Math.PI / N;
    return [CX + RX * s * Math.cos(t), y, CZ + RZ * s * Math.sin(t)];
  };
  const mix = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f];

  // floor slab and dark recessed core
  for (let k = 0; k < N; k += 2) {
    cuad([CX, 0.12, CZ], pt(k, 0.93, 0.12), pt(k + 1, 0.93, 0.12), pt(k + 2, 0.93, 0.12), 'concreto', 0x857d70);
  }
  const cx0 = CX - 4.9, cx1 = CX + 4.9, cz0 = 1.35, cz1 = 4.3;
  caja(cx0, cx1, 0, 3.15, cz0, cz1, 'liso', DARK);
  rejilla(cx0 + 0.1, cx1 - 0.1, 0.9, 2.6, 5, 1, (a, b, c, d, i) => {
    if (i === 2) {
      ventana('frente', a, b, 0.14, d, cz0, { vidrio: GLASS, marco: 0x4b3a2d, nx: 2 });
    } else {
      ventana('frente', a, b, c, d, cz0, { vidrio: GLASS, marco: 0x4b3a2d, nx: 2 });
    }
    ventana('fondo', a, b, c + 0.3, d, cz1, { vidrio: GLASS, marco: 0x4b3a2d, nx: 2 });
  }, { margenX: 0.14, margenY: 0 });
  ventana('der', 1.8, 3.9, 0.9, 2.6, cx1, { vidrio: GLASS, marco: 0x4b3a2d, nx: 2 });
  ventana('izq', 1.8, 3.9, 0.9, 2.6, cx0, { vidrio: GLASS, marco: 0x4b3a2d, nx: 2 });

  for (let k = 0; k < N; k++) {
    // roof panels, seams and eave fascia
    const a = pt(k, 1, PE), b = pt(k + 1, 1, PE);
    const c = pt(k + 1, 0.015, PA), d = pt(k, 0.015, PA);
    cuad(a, b, c, d, 'metal', k % 2 ? PAV : PAV2);
    const up = p => [p[0], p[1] + 0.03, p[2]];
    cuad(up(a), up(mix(a, b, 0.05)), up(mix(d, c, 0.05)), up(d), 'metal', SEAM);
    for (let j = 1; j < 5; j++) {
      const f = j / 5;
      cuad(up(mix(a, b, f)), up(mix(a, b, f + 0.025)), up(mix(d, c, f + 0.025)), up(mix(d, c, f)), 'metal', 0x918d68);
    }
    cuad(pt(k, 1, PE - 0.17), pt(k + 1, 1, PE - 0.17), b, a, 'liso', 0x77734f);

    // perimeter posts, ring beam and low parapet
    const p = pt(k, 0.9, 0), q = pt(k + 1, 0.9, 0);
    caja(p[0] - 0.09, p[0] + 0.09, 0, 3.3, p[2] - 0.09, p[2] + 0.09, 'liso', 0x55453a);
    cuad([p[0], 2.85, p[2]], [q[0], 2.85, q[2]], [q[0], 3.15, q[2]], [p[0], 3.15, p[2]], 'liso', 0x3b3028);
    if (k !== 11) {
      cuad([p[0], 0, p[2]], [q[0], 0, q[2]], [q[0], 0.8, q[2]], [p[0], 0.8, p[2]], 'liso', 0x4c3b2f);
      cuad([p[0], 0.8, p[2]], [q[0], 0.8, q[2]], [q[0], 0.88, q[2]], [p[0], 0.88, p[2]], 'liso', 0x8a7660);
    }
  }
  // roof cap
  caja(CX - 0.2, CX + 0.2, PA - 0.2, PA + 0.1, CZ - 0.2, CZ + 0.2, 'metal', SEAM);
}
