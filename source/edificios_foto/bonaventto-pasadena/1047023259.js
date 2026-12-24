export const medidas = { ancho: 12.5, fondo: 17.8, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, LADR = 0x8a5a45, TEJA = [0xb5714f, 0xa8623f, 0xc08160, 0x9c5a3e];
  const REJA = 0x9b9e9e, NEGRO = 0x25272a, VID = 0x3a444c, MARCO = 0x2c2a29;

  // corrugated clay-tile slope: eave a->b, top d->c
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  function tejado(a, b, c, d, n, h) {
    for (let i = 0; i < n; i++) {
      const a0 = mix(a, b, i / n), a1 = mix(a, b, (i + 1) / n), am = mix(a, b, (i + 0.5) / n);
      const d0 = mix(d, c, i / n), d1 = mix(d, c, (i + 1) / n), dm = mix(d, c, (i + 0.5) / n);
      am[1] += h; dm[1] += h;
      const col = TEJA[(i * 7 + (i % 3)) % 4];
      cuad(a0, am, dm, d0, 'liso', col);
      cuad(am, a1, d1, dm, 'liso', col);
    }
  }

  // ---------- main gabled house ----------
  const F = 4.5, B = 17.6, AX = 3.4, AY = 6.7, K = 0.64;
  const alt = x => AY - Math.abs(x - AX) * K;
  caja(0, 5.9, 0, 4.5, F, B, 'liso', BLANCO);
  pano('der', F, B, 4.5, alt(5.9), 5.9, 'liso', BLANCO);

  // upper gable walls, front and back
  const xs = [0, 1.1, 2.0, AX, 4.7, 5.6, 5.9];
  for (let i = 0; i < xs.length - 1; i++) {
    const u = xs[i], v = xs[i + 1];
    cuad([u, 4.45, F], [v, 4.45, F], [v, alt(v), F], [u, alt(u), F], 'liso', BLANCO);
    cuad([u, 4.45, B], [v, 4.45, B], [v, alt(v), B], [u, alt(u), B], 'liso', BLANCO);
  }
  // projecting brick pilasters following the roof slope
  for (const [u, v] of [[1.1, 2.0], [4.75, 5.65]]) {
    const z = F - 0.14;
    cuad([u, 2.8, z], [v, 2.8, z], [v, alt(v), z], [u, alt(u), z], 'ladrillo', LADR);
    cuad([u, 2.8, z], [u, 2.8, F], [u, alt(u), F], [u, alt(u), z], 'ladrillo', LADR);
    cuad([v, 2.8, z], [v, 2.8, F], [v, alt(v), F], [v, alt(v), z], 'ladrillo', LADR);
  }
  // brick apron, sill and lintel of the big window
  caja(2.0, 4.75, 2.8, 3.55, F - 0.08, F, 'ladrillo', LADR);
  caja(2.0, 4.75, 3.55, 3.65, F - 0.2, F, 'concreto', 0xcfcac0);
  caja(2.0, 4.75, 4.75, 4.83, F - 0.1, F, 'liso', 0x5a4538);
  ventana('frente', 2.05, 4.7, 3.65, 4.75, F, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  aviso('frente', 2.8, 4.0, 3.85, 4.6, F - 0.08, 'ARRIENDO', {fondo: 0xf4f4f2, tinta: 0x222222});
  baranda('frente', 2.05, 4.7, 3.65, F - 0.16, {alto: 0.45, color: NEGRO, cada: 0.15});

  // gable roof
  const zf = F - 0.3, zb = 17.75, xr = 6.1;
  tejado([0, alt(0) + 0.05, zf], [0, alt(0) + 0.05, zb], [AX, AY + 0.05, zb], [AX, AY + 0.05, zf], 54, 0.06);
  tejado([xr, alt(xr) + 0.05, zf], [xr, alt(xr) + 0.05, zb], [AX, AY + 0.05, zb], [AX, AY + 0.05, zf], 54, 0.06);
  caja(AX - 0.1, AX + 0.1, AY - 0.02, AY + 0.15, zf, zb, 'liso', 0xa8623f);
  for (const x of [0, xr]) {
    for (const z of [zf, zb]) {
      cuad([x, alt(x) - 0.08, z], [AX, AY - 0.08, z], [AX, AY + 0.08, z], [x, alt(x) + 0.08, z], 'liso', 0xa5644a);
    }
    cuad([x, alt(x) - 0.06, zf], [AX, AY - 0.06, zf], [AX, AY - 0.06, F], [x, alt(x) - 0.06, F], 'liso', 0xd8d2c6);
  }
  caja(5.9, xr, alt(xr) - 0.08, alt(xr) + 0.03, zf, 7.8, 'liso', 0x8c5a42);

  // house number on the white side wall
  aviso('der', 4.8, 6.0, 3.35, 3.7, 5.93, '106-33', {fondo: BLANCO, tinta: 0x222222});

  // ground floor behind the gate
  caja(0, 5.9, 2.65, 2.85, F - 0.18, F, 'concreto', 0xd9d5cc);
  pano('frente', 0, 5.9, 0, 2.65, F - 0.02, 'ladrillo', LADR);
  caja(0.4, 3.2, 0, 2.35, F - 0.1, F, 'liso', 0x6b4029);
  for (let i = 1; i < 7; i++) caja(0.4 + i * 0.4 - 0.02, 0.4 + i * 0.4 + 0.02, 0, 2.35, F - 0.13, F - 0.1, 'liso', 0x4c2c1c);
  caja(3.6, 4.5, 0, 2.2, F - 0.1, F, 'liso', 0x5b3524);
  ventana('frente', 4.7, 5.6, 0.9, 2.2, F - 0.02, {vidrio: VID, marco: 0xe5e5e0, nx: 2, ny: 1});

  // ---------- right wing, set back ----------
  const W = 8, XR = 12.2, RZ = 12.8, RY = 6.15;
  caja(5.9, XR, 0, 4.98, W, B, 'liso', BLANCO);
  cuad([XR, 4.95, W], [XR, 4.95, B], [XR, RY - 0.03, RZ + 0.05], [XR, RY - 0.03, RZ - 0.05], 'liso', BLANCO);
  tejado([4.4, 5.0, W - 0.35], [12.3, 5.0, W - 0.35], [12.3, RY, RZ], [4.4, RY, RZ], 32, 0.06);
  tejado([4.4, 5.0, zb], [12.3, 5.0, zb], [12.3, RY, RZ], [4.4, RY, RZ], 32, 0.06);
  caja(4.6, 12.3, RY - 0.04, RY + 0.12, RZ - 0.1, RZ + 0.1, 'liso', 0xa8623f);
  caja(6.1, 12.3, 4.88, 5.0, W - 0.33, W, 'liso', 0x8c5a42);
  ventana('frente', 6.5, 7.8, 3.75, 4.7, W, {vidrio: VID, marco: 0x4a4038, nx: 3, ny: 1});

  // lower volume with its own tiled lean-to
  caja(5.9, XR, 0, 2.95, 6.9, W, 'liso', BLANCO);
  tejado([5.9, 2.95, 6.55], [12.3, 2.95, 6.55], [12.3, 3.6, W], [5.9, 3.6, W], 26, 0.06);
  caja(5.9, 12.3, 2.83, 2.95, 6.57, 6.9, 'liso', 0x8c5a42);
  cuad([XR, 2.9, 6.9], [XR, 2.9, W], [XR, 3.58, W], [XR, 3.1, 6.9], 'liso', BLANCO);
  ventana('frente', 6.5, 8.3, 0.9, 2.3, 6.9, {vidrio: VID, marco: 0x4a4038, nx: 3, ny: 1});
  caja(8.9, 9.8, 0, 2.2, 6.84, 6.9, 'liso', 0x5b3524);
  ventana('frente', 10.3, 11.7, 0.9, 2.3, 6.9, {vidrio: VID, marco: 0x4a4038, nx: 2, ny: 1});

  // rear windows
  for (const y of [0.9, 3.3]) {
    for (const [u, v] of [[0.8, 2.4], [3.4, 5.0], [6.8, 8.4], [9.6, 11.2]]) {
      ventana('fondo', u, v, y, y + 1.2, B, {vidrio: VID, marco: 0xdcdcd6, nx: 2, ny: 1});
    }
  }

  // ---------- paved yards ----------
  caja(0, 5.8, 0, 0.06, 0.12, F, 'ladrillo', 0xa06a54);
  caja(5.9, 12.25, 0, 0.06, 3.22, 6.9, 'ladrillo', 0x94604c);

  // ---------- front gate with tiled canopy ----------
  caja(0, 0.2, 0, 2.8, 0.12, 1.2, 'liso', BLANCO);
  caja(5.25, 5.82, 0, 2.8, 0.1, 0.66, 'ladrillo', 0xe4e2dc);
  caja(0, 5.82, 2.6, 2.78, 0.12, 0.4, 'liso', 0xcac6bd);
  caja(0, 5.82, 2.62, 2.78, 1.05, 1.2, 'liso', 0x6a5142);
  caja(5.62, 5.82, 2.62, 2.78, 0.4, 1.2, 'liso', 0x6a5142);
  tejado([0, 2.76, -0.18], [5.88, 2.76, -0.18], [5.88, 3.24, 0.75], [0, 3.24, 0.75], 27, 0.09);
  tejado([0, 2.8, 1.4], [5.88, 2.8, 1.4], [5.88, 3.24, 0.75], [0, 3.24, 0.75], 27, 0.09);
  caja(0, 5.88, 3.2, 3.34, 0.66, 0.84, 'liso', 0xa8623f);
  techo(0, 5.88, -0.12, 1.36, 2.775, 'liso', 0x7a4c38);
  for (const x of [0.01, 5.86]) {
    cuad([x, 2.76, -0.15], [x, 2.78, 1.38], [x, 3.24, 0.8], [x, 3.24, 0.7], 'liso', 0xa8623f);
  }

  // silver gate
  for (const y of [0.12, 1.25, 2.42]) caja(0.2, 5.25, y, y + 0.07, 0.17, 0.24, 'metal', REJA);
  for (const x of [0.2, 1.05, 3.1, 5.15]) caja(x, x + 0.1, 0, 2.62, 0.14, 0.26, 'metal', REJA);
  for (let i = 1; i < 34; i++) {
    const x = 0.2 + i * 0.149;
    caja(x - 0.022, x + 0.022, 0.12, 2.6, 0.18, 0.23, 'metal', 0xa7aaa9);
  }

  // razor wire above the canopy
  for (let i = 0; i < 5; i++) caja(0.1 + i * 1.4, 0.13 + i * 1.4, 3.25, 3.75, 0.74, 0.77, 'metal', 0x55585a);
  for (let i = 0; i < 28; i++) {
    const x = 0.1 + i * 0.2, z = 0.755, t = 0.014;
    cuad([x, 3.3, z], [x + t, 3.3, z], [x + 0.3 + t, 3.68, z], [x + 0.3, 3.68, z], 'metal', 0x777b7d);
    cuad([x + 0.3, 3.3, z], [x + 0.3 + t, 3.3, z], [x + t, 3.68, z], [x, 3.68, z], 'metal', 0x777b7d);
  }

  // black garden fence: return beside the gate, then along the set-back front
  for (const y of [0.15, 1.25, 2.2]) {
    caja(5.74, 5.79, y, y + 0.06, 0.6, 3.3, 'metal', NEGRO);
    caja(5.74, 12.25, y, y + 0.06, 3.25, 3.3, 'metal', NEGRO);
  }
  for (let i = 0; i < 17; i++) {
    const z = 0.72 + i * 0.155;
    caja(5.75, 5.785, 0, 2.4, z, z + 0.035, 'metal', NEGRO);
  }
  for (let i = 0; i < 42; i++) {
    const x = 5.9 + i * 0.15;
    caja(x, x + 0.035, 0, 2.4, 3.255, 3.29, 'metal', NEGRO);
  }
  for (const x of [5.72, 7.9, 8.1, 10.2, 12.13]) caja(x, x + 0.12, 0, 2.5, 3.22, 3.34, 'metal', NEGRO);
}
