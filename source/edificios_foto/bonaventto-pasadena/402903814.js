export const medidas = { ancho: 9.1, fondo: 23.8, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8f94, GRISC = 0xb4b1b0, BLANCO = 0xe6e6e2, ROJO = 0xb5655f, VERDE = 0x64836a;
  const TEJA = 0x77604f, TEJA2 = 0x5d4a3e, NEGRO = 0x1d1f21, LADR = 0x9c5a44, VID = 0x3c4a48;

  // ---------- Street wall and front patio (left, z = 0) ----------
  const H = 2.85;
  caja(0, 4.6, 0, 0.12, 0, 4.95, 'concreto', 0x8f6a5a);
  caja(0, 4.6, 0, H, 0, 0.22, 'concreto', GRIS);
  caja(0, 0.18, 0, H, 0.22, 4.95, 'concreto', GRIS);
  caja(4.42, 4.6, 0, H, 0.22, 4.95, 'concreto', GRIS);
  caja(0, 4.6, 0, 0.18, -0.03, 0.02, 'concreto', 0x74787c);

  // Clay tile coping
  caja(0, 4.6, H, H + 0.07, -0.12, 0.34, 'liso', TEJA2);
  for (let i = 0; i < 23; i++) {
    const x = i * 0.2 + 0.03;
    caja(x, x + 0.14, H + 0.05, H + 0.15, -0.17, 0.38, 'liso', i % 3 === 1 ? 0x8a7160 : TEJA);
  }
  for (let i = 0; i < 22; i++) {
    const z = 0.42 + i * 0.205;
    caja(4.38, 4.6, H, H + 0.1, z, z + 0.14, 'liso', TEJA);
  }

  // Two large barred openings with clipped corners
  const huecos = [[0.55, 1.95], [2.7, 4.1]];
  for (const [a, b] of huecos) {
    const y0 = 0.85, y1 = 2.55, c = 0.13;
    ventana('frente', a, b, y0, y1, 0, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04});
    for (let i = 1; i < 14; i++) {
      const x = a + (b - a) * i / 14;
      caja(x - 0.012, x + 0.012, y0, y1, -0.05, 0, 'metal', NEGRO);
    }
    for (const y of [1.05, 2.33]) caja(a, b, y, y + 0.035, -0.06, 0, 'metal', NEGRO);
    const e = 0.06, zz = -0.065;
    cuad([a - e, y0 - e, zz], [a + c, y0 - e, zz], [a + c / 2, y0 + c / 2, zz], [a - e, y0 + c, zz], 'concreto', GRIS);
    cuad([b + e, y0 - e, zz], [b - c, y0 - e, zz], [b - c / 2, y0 + c / 2, zz], [b + e, y0 + c, zz], 'concreto', GRIS);
    cuad([a - e, y1 + e, zz], [a + c, y1 + e, zz], [a + c / 2, y1 - c / 2, zz], [a - e, y1 - c, zz], 'concreto', GRIS);
    cuad([b + e, y1 + e, zz], [b - c, y1 + e, zz], [b - c / 2, y1 - c / 2, zz], [b + e, y1 - c, zz], 'concreto', GRIS);
  }

  // Intercom and meter box
  caja(0.06, 0.28, 1.35, 2.0, -0.07, 0, 'liso', 0xd9d8d2);
  pano('frente', 0.11, 0.23, 1.73, 1.9, -0.075, 'liso', 0x3a3d40);
  caja(0.33, 0.44, 1.38, 2.0, -0.05, 0, 'liso', 0xcfcec8);

  // ---------- Main house ----------
  const ZF = 4.95, ZR = 11, ZB = 15.3, YE = 2.9, YR = 6.4, YB = 4.75, W = 9.0;
  caja(0, W, 0, 2.8, ZF, ZR, 'concreto', GRISC);
  caja(0, W, 0, 4.65, ZR, ZB, 'concreto', GRISC);
  for (const x of [0, W]) {
    cuad([x, 2.8, ZF], [x, 2.8, ZR], [x, YR, ZR], [x, YE, ZF], 'concreto', GRISC);
    cuad([x, 4.65, ZR], [x, 4.65, ZB], [x, YB, ZB], [x, YR, ZR], 'concreto', GRISC);
  }
  pano('frente', 0, W, 2.8, YE + 0.03, ZF, 'liso', BLANCO);
  pano('fondo', 0, W, 4.65, YB + 0.03, ZB, 'liso', BLANCO);

  // Corrugated roof: red on the left, green on the right
  const n = 36, paso = W / n;
  for (let i = 0; i < n; i++) {
    const a = i * paso, m = a + paso / 2, b = a + paso;
    const col = m < 4.7 ? (i % 7 === 3 ? 0xa95b56 : ROJO) : (i % 6 === 2 ? 0x5a7861 : VERDE);
    const u = 0.02, v = 0.08;
    cuad([a, YE + u, ZF - 0.15], [m, YE + v, ZF - 0.15], [m, YR + v, ZR], [a, YR + u, ZR], 'liso', col);
    cuad([m, YE + v, ZF - 0.15], [b, YE + u, ZF - 0.15], [b, YR + u, ZR], [m, YR + v, ZR], 'liso', col);
    cuad([a, YR + u, ZR], [m, YR + v, ZR], [m, YB + v, ZB + 0.12], [a, YB + u, ZB + 0.12], 'liso', col);
    cuad([m, YR + v, ZR], [b, YR + u, ZR], [b, YB + u, ZB + 0.12], [m, YB + v, ZB + 0.12], 'liso', col);
  }
  caja(0, 4.75, YR, YR + 0.13, ZR - 0.14, ZR + 0.14, 'liso', 0xa3554f);
  caja(4.75, W, YR, YR + 0.13, ZR - 0.14, ZR + 0.14, 'liso', 0x55735c);

  // White eave fascia and gutter
  caja(0, W, 2.72, 2.9, ZF - 0.17, ZF + 0.02, 'liso', BLANCO);

  // Brick dormer (left)
  caja(0.4, 4.1, 2.9, 5.65, 7.2, 10.2, 'ladrillo', LADR);
  caja(0.25, 4.25, 5.65, 5.78, 6.9, 10.3, 'liso', BLANCO);
  inclinado(0.25, 4.25, 5.8, 6.9, 6.12, 10.4, 'liso', ROJO);
  for (const x of [0.25, 4.25])
    cuad([x, 5.78, 6.9], [x, 5.78, 10.4], [x, 6.12, 10.4], [x, 5.8, 6.9], 'liso', BLANCO);
  ventana('frente', 0.75, 2.05, 4.55, 5.5, 7.2, {vidrio: 0x46525a, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 2.45, 3.75, 4.55, 5.5, 7.2, {vidrio: 0x46525a, marco: BLANCO, nx: 2, ny: 1});

  // White dormer (right)
  caja(5.3, 8.5, 2.9, 5.65, 7.2, 10.2, 'liso', 0xd6d6d3);
  caja(5.15, 8.65, 5.62, 5.8, 6.85, 10.3, 'liso', BLANCO);
  inclinado(5.15, 8.65, 5.82, 6.85, 6.14, 10.4, 'liso', VERDE);
  for (const x of [5.15, 8.65])
    cuad([x, 5.8, 6.85], [x, 5.8, 10.4], [x, 6.14, 10.4], [x, 5.82, 6.85], 'liso', BLANCO);
  ventana('frente', 5.8, 8.0, 4.55, 5.48, 7.2, {vidrio: 0x46525a, marco: BLANCO, nx: 3, ny: 1});

  // White chimney between the dormers
  caja(4.4, 5.0, 3.8, 5.35, 7.3, 8.1, 'liso', BLANCO);
  caja(4.34, 5.06, 5.35, 5.45, 7.24, 8.16, 'liso', 0xcfcfca);
  pano('frente', 4.5, 4.9, 4.95, 5.2, 7.29, 'liso', 0x4a4d50);

  // Ground floor behind the patio
  ventana('frente', 0.5, 2.5, 0.75, 2.35, ZF, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  caja(3.0, 3.95, 0.1, 2.3, ZF - 0.05, ZF + 0.02, 'liso', 0x6a4632);
  caja(3.8, 3.86, 1.1, 1.25, ZF - 0.09, ZF - 0.04, 'metal', 0xc0b48c);

  // Recessed right front: glazing behind white bars, door and gate
  pano('frente', 4.8, 8.85, 0.1, 2.45, ZF - 0.02, 'vidrio', 0x4a5557);
  for (const x of [4.68, 5.75, 8.82]) caja(x, x + 0.13, 0, 2.6, ZF - 0.15, ZF + 0.02, 'metal', BLANCO);
  for (const y of [0.1, 1.25, 2.35]) caja(4.7, 8.92, y, y + 0.07, ZF - 0.11, ZF, 'metal', BLANCO);
  for (let i = 0; i < 30; i++) {
    const x = 4.86 + i * 0.135;
    caja(x, x + 0.04, 0.1, 2.55, ZF - 0.13, ZF - 0.08, 'metal', BLANCO);
  }
  caja(5.55, 5.68, 1.05, 1.3, ZF - 0.17, ZF - 0.07, 'metal', 0xa8a8a4);

  // TV antenna
  caja(3.48, 3.52, 6.2, 7.75, 10.98, 11.02, 'metal', 0x8a8c8e);
  caja(2.95, 4.05, 7.6, 7.63, 10.985, 11.015, 'metal', 0x8a8c8e);
  for (let i = 0; i < 6; i++) {
    const x = 2.98 + i * 0.2;
    caja(x, x + 0.02, 7.6, 7.625, 10.75, 11.25, 'metal', 0x8a8c8e);
  }

  // Blue satellite dish
  caja(6.68, 6.72, 6.2, 6.95, 10.98, 11.02, 'metal', 0x777a7d);
  const cx = 6.7, cy = 6.95, r = 0.36;
  for (let i = 0; i < 4; i++) {
    const p = k => {
      const t = k * Math.PI / 4;
      return [cx + r * Math.cos(t), cy + r * Math.sin(t), 10.9 + 0.12 * Math.sin(t)];
    };
    cuad([cx, cy, 11.0], p(2 * i), p(2 * i + 1), p(2 * i + 2), 'liso', 0x5d8fc0);
  }

  // Rear face of the main house, towards the inner patio
  ventana('fondo', 0.8, 2.6, 3.0, 4.3, ZB, {vidrio: 0x46525a, marco: BLANCO, nx: 2});
  ventana('fondo', 3.8, 5.6, 3.0, 4.3, ZB, {vidrio: 0x46525a, marco: BLANCO, nx: 2});
  ventana('fondo', 0.8, 2.6, 0.9, 2.2, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 3.7, 5.7, 0.1, 2.25, ZB, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 7.0, 8.5, 3.2, 4.3, ZB, {vidrio: 0x46525a, marco: BLANCO, nx: 2});

  // Rear wing and back volume around the patio
  caja(6.6, W, 0, 2.65, ZB, 20.7, 'concreto', GRISC);
  caja(6.5, W, 2.65, 2.77, ZB, 20.7, 'liso', VERDE);
  ventana('izq', 16.0, 17.6, 0.9, 2.2, 6.6, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('izq', 18.4, 20.0, 0.9, 2.2, 6.6, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(0.1, W, 0, 2.65, 20.7, 23.55, 'concreto', GRISC);
  caja(0.1, W, 2.65, 2.77, 20.6, 23.6, 'liso', ROJO);
  ventana('frente', 0.9, 2.7, 0.9, 2.2, 20.7, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(3.6, 4.5, 0, 2.15, 20.65, 20.72, 'liso', 0x6a4632);
  ventana('fondo', 1.5, 2.9, 1.3, 2.2, 23.55, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 5.8, 7.2, 1.3, 2.2, 23.55, {vidrio: VID, marco: BLANCO, nx: 2});
}
