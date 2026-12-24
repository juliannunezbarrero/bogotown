export const medidas = { ancho: 8.4, fondo: 17.4, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24272a, GRIS = 0x34383b, OSC = 0x191b1d, MARCO = 0x15171a;
  const VID = 0x4b5a60, VCLARO = 0x8fa5a8, MADERA = 0x5a4232, MADOSC = 0x2f241d;
  const CONC = 0x9b9c98, PIEDRA = 0x8a8478, LATERAL = 0x51565a;
  const L = 0.08, R = 8.0, F = 0.75, M = 9.2, B = 16.2, RB = 8.15;

  // ---------- Main volumes ----------
  caja(L, R, 0, 3.9, 2.6, M, 'liso', NEGRO);
  caja(L, R, 3.9, 4.4, F, M, 'liso', GRIS);
  caja(L, R, 4.4, 7.3, 1.7, M, 'liso', NEGRO);
  caja(L, R, 7.3, 7.9, F, M, 'liso', NEGRO);
  caja(L, R, 7.9, 10.4, 1.35, M, 'liso', GRIS);
  caja(L, RB, 0, 9.8, M, B, 'liso', LATERAL);

  // Side frames of the facade
  caja(L, 0.4, 0, 3.9, F, 2.6, 'liso', NEGRO);
  caja(7.68, R, 0, 3.9, F, 2.6, 'liso', NEGRO);
  caja(L, 0.42, 4.4, 7.3, F, 1.7, 'liso', NEGRO);
  caja(7.68, R, 4.4, 7.3, F, 1.7, 'liso', NEGRO);
  caja(L, 0.42, 7.9, 10.4, F, 1.35, 'liso', NEGRO);
  caja(7.68, R, 7.9, 10.4, F, 1.35, 'liso', NEGRO);

  // Roof edge and parapets
  caja(L, R, 10.4, 10.62, F - 0.1, M, 'liso', NEGRO);
  caja(L, R, 10.62, 10.9, F - 0.1, F + 0.12, 'liso', GRIS);
  caja(L, L + 0.18, 10.62, 10.9, F + 0.12, M, 'liso', GRIS);
  caja(R - 0.18, R, 10.62, 10.9, F + 0.12, M, 'liso', GRIS);
  caja(L + 0.18, R - 0.18, 10.62, 10.9, M - 0.18, M, 'liso', GRIS);
  techo(L + 0.18, R - 0.18, F + 0.12, M - 0.18, 10.64, 'concreto', 0x74767a);
  techo(L + 0.18, RB - 0.18, M, B - 0.18, 9.82, 'concreto', 0x7c7e80);
  caja(L, L + 0.18, 9.8, 10.05, M, B, 'liso', GRIS);
  caja(RB - 0.18, RB, 9.8, 10.05, M, B, 'liso', GRIS);
  caja(L + 0.18, RB - 0.18, 9.8, 10.05, B - 0.18, B, 'liso', GRIS);
  caja(2.6, 5.0, 10.62, 11.3, 6.0, 8.2, 'liso', LATERAL);
  caja(5.4, 6.6, 9.8, 10.6, 11.5, 12.7, 'metal', 0x9aa0a3);
  caja(2.0, 3.4, 9.8, 10.05, 11.2, 13.6, 'vidrio', VCLARO);

  // ---------- Ground floor, recessed below the awning ----------
  caja(0.4, 7.68, 0, 0.1, F, 2.6, 'concreto', 0x77746f);
  rejilla(0.45, 5.45, 0.15, 3.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.6, {vidrio: 0x3a4447, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.05, margenY: 0});
  ventana('frente', 5.5, 6.45, 0.12, 2.8, 2.6, {vidrio: 0x46525a, marco: 0x4a3a2c, grosor: 0.09, nx: 2});
  caja(6.5, 7.68, 0.1, 3.9, 2.35, 2.6, 'liso', OSC);
  aviso('frente', 6.55, 7.62, 2.1, 2.6, 2.33, 'Veuve Clicquot', {fondo: OSC, tinta: 0xd8d4c8});
  pano('frente', 0.45, 6.45, 3.4, 3.8, 2.58, 'liso', MADOSC);
  caja(5.45, 5.6, 0.1, 3.9, F + 0.1, F + 0.25, 'metal', OSC);

  // Concrete planters with glass screen
  for (let i = 0; i < 3; i++) {
    const a = 0.42 + i * 1.67;
    caja(a, a + 1.63, 0.1, 0.8, F + 0.02, F + 0.42, 'concreto', CONC);
    techo(a + 0.07, a + 1.56, F + 0.09, F + 0.35, 0.81, 'liso', 0x4a5635);
  }
  baranda('frente', 0.42, 5.43, 0.8, F + 0.06, {alto: 0.95, color: 0x3b4042, vidrio: 0xa9bcb8});
  caja(6.55, 7.68, 0.1, 0.8, F + 0.02, F + 0.42, 'concreto', CONC);
  techo(6.62, 7.61, F + 0.09, F + 0.35, 0.81, 'liso', 0x4a5635);
  baranda('frente', 6.55, 7.68, 0.8, F + 0.06, {alto: 0.95, color: 0x3b4042, vidrio: 0xa9bcb8});

  // Awning across the whole front
  caja(L, R, 3.72, 3.9, -0.9, F, 'liso', OSC);
  inclinado(L, R, 3.92, -0.9, 4.36, F, 'liso', 0x55595c);
  cuad([L, 3.9, -0.9], [L, 3.9, F], [L, 4.36, F], [L, 3.92, -0.9], 'liso', GRIS);
  cuad([R, 3.9, -0.9], [R, 3.9, F], [R, 4.36, F], [R, 3.92, -0.9], 'liso', GRIS);
  caja(L, R, 3.58, 3.94, -0.95, -0.88, 'liso', 0x414548);
  for (let i = 1; i < 6; i++) {
    const x = L + i * (R - L) / 6;
    cuad([x - 0.02, 3.935, -0.88], [x + 0.02, 3.935, -0.88], [x + 0.02, 4.375, F], [x - 0.02, 4.375, F], 'metal', 0x2b2e30);
  }

  // ---------- Second floor: recessed glazing and balcony ----------
  rejilla(0.45, 4.55, 4.45, 7.25, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.04, margenY: 0.03});
  caja(4.6, 5.4, 4.4, 7.3, 1.35, 1.7, 'concreto', PIEDRA);
  for (let j = 0; j < 7; j++) {
    for (let i = 0; i < 2; i++) {
      const a = 4.62 + i * 0.39;
      pano('frente', a, a + 0.36, 4.44 + j * 0.4, 4.8 + j * 0.4, 1.335, 'concreto',
        [0x9a9384, 0x777267, 0xaaa392][(i + j * 2) % 3]);
    }
  }
  rejilla(5.45, 7.65, 4.45, 7.25, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.7, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  }, {margenX: 0.04, margenY: 0.03});
  baranda('frente', 0.42, 7.68, 4.4, F + 0.08, {alto: 1.05, color: 0x2a2d2f, vidrio: 0x7d8f90});
  caja(2.72, 2.84, 4.4, 7.3, F + 0.12, F + 0.24, 'metal', OSC);
  caja(5.2, 5.32, 4.4, 7.3, F + 0.12, F + 0.24, 'metal', OSC);

  // Beam with the restaurant name
  caja(L, R, 7.3, 7.42, F - 0.08, F, 'metal', GRIS);
  aviso('frente', 0.45, 4.9, 7.43, 7.86, F - 0.03, 'TIERRA · ROCA', {fondo: NEGRO, tinta: 0xd5d3cc});

  // ---------- Third floor: timber louvres ----------
  const lamas = (a0, a1) => {
    pano('frente', a0, a1, 7.9, 10.4, 1.33, 'liso', MADOSC);
    for (let k = 0; k < 14; k++) {
      const y = 7.98 + k * 0.17;
      caja(a0, a1, y, y + 0.1, 1.25, 1.35, 'liso', k % 3 === 1 ? 0x664b38 : MADERA);
    }
  };
  lamas(0.42, 2.0);
  lamas(5.0, 7.68);
  caja(6.3, 6.38, 7.9, 10.4, 1.2, 1.35, 'metal', OSC);
  baranda('frente', 0.42, 2.0, 7.9, F + 0.06, {alto: 1.0, color: 0x3a3e40, vidrio: 0x93a5a5});
  baranda('frente', 5.0, 7.68, 7.9, F + 0.06, {alto: 1.0, color: 0x3a3e40, vidrio: 0x93a5a5});

  // Projecting glass box with the round H emblem
  const bx0 = 2.0, bx1 = 5.0, by0 = 7.88, by1 = 10.55, bz = -0.05;
  caja(bx0 + 0.03, bx1 - 0.03, by0 + 0.03, by1 - 0.03, bz + 0.03, 1.35, 'vidrio', 0x596a6b);
  caja(bx0, bx1, by0, by0 + 0.1, bz, 1.35, 'metal', MARCO);
  caja(bx0, bx1, by1 - 0.07, by1, bz, 1.35, 'metal', MARCO);
  caja(bx0, bx0 + 0.07, by0 + 0.1, by1 - 0.07, bz, bz + 0.07, 'metal', MARCO);
  caja(bx1 - 0.07, bx1, by0 + 0.1, by1 - 0.07, bz, bz + 0.07, 'metal', MARCO);
  const cx = 3.5, cy = 9.25;
  const disco = (r, z, color) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * (i + 0.02) / n;
      const t1 = -Math.PI / 2 + Math.PI * (i + 0.98) / n;
      const w0 = r * Math.cos(t0), w1 = r * Math.cos(t1);
      const y0 = cy + r * Math.sin(-Math.PI / 2 + Math.PI * i / n);
      const y1 = cy + r * Math.sin(-Math.PI / 2 + Math.PI * (i + 1) / n);
      cuad([cx - w0, y0, z], [cx + w0, y0, z], [cx + w1, y1, z], [cx - w1, y1, z], 'liso', color);
    }
  };
  disco(0.82, bz + 0.01, 0xaebfb8);
  disco(0.62, bz - 0.005, 0x46554f);
  disco(0.58, bz - 0.02, 0xb9c8c1);
  const tinta = 0x26332f, hz = bz - 0.035;
  pano('frente', cx - 0.27, cx - 0.14, cy - 0.33, cy + 0.33, hz, 'liso', tinta);
  pano('frente', cx + 0.14, cx + 0.27, cy - 0.33, cy + 0.33, hz, 'liso', tinta);
  pano('frente', cx - 0.14, cx + 0.14, cy - 0.04, cy + 0.04, hz, 'liso', tinta);
  for (const s of [-0.205, 0.205]) {
    pano('frente', cx + s - 0.13, cx + s + 0.13, cy + 0.33, cy + 0.38, hz, 'liso', tinta);
    pano('frente', cx + s - 0.13, cx + s + 0.13, cy - 0.38, cy - 0.33, hz, 'liso', tinta);
  }

  // ---------- Right side, visible above the neighbour ----------
  for (let i = 0; i < 3; i++) {
    const z = 1.5 + i * 2.5;
    pano('der', z, z + 2.42, 9.45, 10.35, R + 0.015, 'concreto', 0x8c9092);
    ventana('der', z + 0.1, z + 2.3, 7.95, 9.35, R, {vidrio: VCLARO, marco: MARCO, nx: 3});
  }
  rejilla(M + 0.4, B - 0.4, 7.6, 9.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, RB, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0});
  pano('der', M, B, 7.1, 7.25, RB + 0.015, 'liso', OSC);

  // ---------- Left side: party wall with a few high windows ----------
  pano('izq', F, M, 7.35, 7.5, L - 0.015, 'liso', OSC);
  for (let i = 0; i < 2; i++) {
    const z = 3.0 + i * 3.0;
    ventana('izq', z, z + 1.6, 8.5, 9.7, L, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- Back ----------
  for (let f = 0; f < 3; f++) {
    const y = [0.9, 5.0, 7.8][f];
    rejilla(0.5, 7.8, y, y + 1.5, 3, 1, (a0, a1, y0, y1, i) => {
      if (f === 0 && i === 1) {
        ventana('fondo', a0 + 0.3, a1 - 0.3, 0.05, 2.4, B, {vidrio: 0x3a4447, marco: MARCO, nx: 2});
      } else {
        ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: MARCO, nx: 2});
      }
    }, {margenX: 0.25, margenY: 0});
  }
  pano('fondo', L, RB, 4.0, 4.2, B + 0.015, 'liso', GRIS);
  pano('fondo', L, RB, 7.1, 7.3, B + 0.015, 'liso', GRIS);
}
