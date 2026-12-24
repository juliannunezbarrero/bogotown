export const medidas = { ancho: 8.3, fondo: 13.3, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.3, D = 13.3;
  const LAD = 0xa9654a, LAD2 = 0x8f523c, CON = 0xb5aa9a, TEJA = 0xa8614a, TEJA2 = 0x8a4b39;
  const VID = 0x46535a, MAR = 0x3a3532;
  const HIEDRA = 0x2f3f22, PASTO = 0x7d9447;
  const X0 = 0.15, X1 = 8.15, Z0 = 2.4, Z1 = 13.0;
  const H = 2.95; // ivy-covered street wall

  // ---------- garden base and perimeter wall ----------
  caja(0, W, 0, 0.1, 0.1, D, 'concreto', 0x857b6e);
  techo(0.4, W - 0.4, 0.6, Z0, 0.12, 'liso', 0x5e7038);
  caja(0, W, 0, H, 0.1, 0.6, 'concreto', HIEDRA);
  caja(0, 0.35, 0, H, 0.6, Z0 + 0.1, 'concreto', HIEDRA);
  caja(W - 0.35, W, 0, H, 0.6, Z0 + 0.1, 'concreto', HIEDRA);
  // light overgrown top
  caja(0, W, H, H + 0.1, 0.05, 0.65, 'concreto', PASTO);
  caja(0, 0.38, H, H + 0.1, 0.65, Z0, 'concreto', PASTO);
  caja(W - 0.38, W, H, H + 0.1, 0.65, Z0, 'concreto', PASTO);
  // exposed dark base
  caja(0, W, 0, 0.18, 0.06, 0.1, 'concreto', 0x4b4338);

  // ivy relief: irregular leaf clumps of several greens
  const verdes = [0x263619, 0x34482a, 0x3f5529, 0x2b3a22, 0x4a5f30, 0x39462b];
  const nx = 26, ny = 10;
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      const k = (i * 37 + j * 61 + i * j * 13) % 97;
      if (k % 5 === 0) continue;
      const cw = W / nx, ch = (H - 0.25) / ny;
      const a = i * cw + (k % 7) * 0.012;
      const b = Math.min(W, a + cw * (0.65 + (k % 4) * 0.12));
      const y = 0.2 + j * ch + (k % 3) * 0.02;
      const t = Math.min(H, y + ch * (0.65 + (k % 6) * 0.07));
      caja(a, b, y, t, 0.015 + (k % 6) * 0.012, 0.12, 'concreto', verdes[k % 6]);
    }
  }
  // uneven crest
  for (let i = 0; i < 28; i++) {
    const k = (i * 29 + 11) % 17;
    const a = i * W / 28;
    caja(a, a + W / 28, H + 0.08, H + 0.13 + k * 0.008, 0.12, 0.56, 'concreto', k % 2 ? PASTO : 0x65803a);
  }

  // ---------- brick house, two storeys ----------
  caja(X0, X1, 0, 5.36, Z0, Z1, 'ladrillo', LAD);
  // slab band and plinth
  caja(X0 - 0.05, X1 + 0.05, 2.68, 2.86, Z0 - 0.05, Z1 + 0.05, 'concreto', CON);
  caja(X0 - 0.04, X1 + 0.04, 0, 0.35, Z0 - 0.04, Z1 + 0.04, 'concreto', 0x8b8175);

  // front: ground floor
  ventana('frente', 0.7, 3.1, 0.95, 2.35, Z0, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  caja(3.75, 4.75, 0.1, 2.35, Z0 - 0.07, Z0, 'liso', 0x5b3a27);
  caja(3.55, 4.95, 2.4, 2.52, Z0 - 0.7, Z0, 'concreto', CON);
  caja(3.6, 4.9, 0.1, 0.2, Z0 - 0.5, Z0, 'concreto', CON);
  ventana('frente', 5.3, 7.7, 0.95, 2.35, Z0, {vidrio: VID, marco: MAR, nx: 3, ny: 1});

  // front: upper floor, wide windows visible over the ivy
  rejilla(X0, X1, 3.5, 4.85, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, Z0 - 0.12, Z0, 'concreto', CON);
    caja(a0 - 0.08, a1 + 0.08, y1, y1 + 0.14, Z0 - 0.06, Z0, 'ladrillo', LAD2);
  }, {margenX: 0.32, margenY: 0});

  // sides
  const vz = [[3.6, 5.2], [6.9, 8.3], [10.1, 11.7]];
  for (const [a, b] of vz) {
    for (const y of [0.95, 3.5]) {
      ventana('izq', a, b, y, y + 1.3, X0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      ventana('der', a, b, y, y + 1.3, X1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      caja(X0 - 0.1, X0, y - 0.1, y, a - 0.06, b + 0.06, 'concreto', CON);
      caja(X1, X1 + 0.1, y - 0.1, y, a - 0.06, b + 0.06, 'concreto', CON);
    }
  }

  // back
  ventana('fondo', 0.8, 3.0, 0.95, 2.35, Z1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  caja(3.7, 4.6, 0.1, 2.3, Z1, Z1 + 0.06, 'liso', 0x5b3a27);
  ventana('fondo', 5.3, 7.5, 0.95, 2.35, Z1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  rejilla(X0, X1, 3.5, 4.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.1, y0, Z1, Z1 + 0.1, 'concreto', CON);
  }, {margenX: 0.45, margenY: 0});

  // ---------- clay tile gable roof ----------
  const ZE0 = 2.1, ZE1 = 13.3, ZR = 7.7, YE = 5.5, YR = 7.0;
  caja(0, W, 5.36, YE, ZE0, ZE1, 'concreto', 0x9c8f80);
  inclinado(0, W, YE, ZE0, YR, ZR, 'concreto', TEJA);
  inclinado(0, W, YR, ZR, YE, ZE1, 'concreto', TEJA);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, YE, ZR], [x, YE, ZE1], [x, YR, ZR], [x, YE, ZE0], 'ladrillo', LAD);
  }
  // tile courses
  for (let i = 0; i < 28; i++) {
    const a = 0.06 + i * (W - 0.12) / 28;
    inclinado(a, a + 0.12, YE + 0.025, ZE0, YR + 0.025, ZR, 'concreto', i % 3 ? TEJA2 : 0xb87259);
    inclinado(a, a + 0.12, YR + 0.025, ZR, YE + 0.025, ZE1, 'concreto', i % 3 ? TEJA2 : 0xb87259);
  }
  caja(0, W, YR - 0.06, YR + 0.09, ZR - 0.13, ZR + 0.13, 'concreto', TEJA2);
  // gutters
  caja(0, W, YE - 0.1, YE + 0.02, ZE0 - 0.08, ZE0, 'metal', 0x5b514a);

  // chimney
  caja(6.5, 7.3, 5.5, 7.38, 8.7, 9.4, 'ladrillo', LAD2);
  caja(6.42, 7.38, 7.38, 7.5, 8.62, 9.48, 'concreto', CON);
}
