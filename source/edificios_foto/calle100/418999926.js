export const medidas = { ancho: 13.7, fondo: 7.1, alto: 8.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xe6dcc6, BLANCO = 0xe4e0d6, ZOC = 0xb9b0a0;
  const MADERA = 0x6a3322, MADOSC = 0x43241a, PORTON = 0x7a3024, PORTON2 = 0x54261d;
  const VID = 0x59636a, NEGRO = 0x24221f;
  const TEJAS = [0xb5694a, 0xa85c40, 0xbf7655, 0xa3583e, 0xb87050];

  const X = z => 12.9 + 0.112 * (z - 0.1);
  const RZ = 4.3, RY = 7.2;
  const ry = z => z < RZ ? 5.45 + (z - 0.9) * (1.75 / 3.4) : RY - (z - RZ) * (1.75 / 2.8);
  const py = z => 2.75 + (z + 0.45) * (0.85 / 1.95);

  // tiled slope: base, underside, eave board and raised barrel tiles
  function tejado(x0, x1, y0, z0, y1, z1) {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'concreto', 0x94503a);
    cuad([x0, y0 - 0.09, z0], [x1, y0 - 0.09, z0], [x1, y1 - 0.09, z1], [x0, y1 - 0.09, z1], 'liso', MADOSC);
    cuad([x0, y0 - 0.09, z0], [x1, y0 - 0.09, z0], [x1, y0, z0], [x0, y0, z0], 'liso', MADOSC);
    cuad([x0, y0 - 0.09, z0], [x0, y0, z0], [x0, y1, z1], [x0, y1 - 0.09, z1], 'liso', MADOSC);
    cuad([x1, y0 - 0.09, z0], [x1, y0, z0], [x1, y1, z1], [x1, y1 - 0.09, z1], 'liso', MADOSC);
    const n = Math.max(1, Math.round((x1 - x0) / 0.23)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.02, b = x0 + (i + 1) * w - 0.02, m = (a + b) / 2, h = 0.075;
      const c = TEJAS[(i * 7 + (i % 3)) % 5];
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'concreto', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'concreto', c);
    }
  }

  // ---------- MAIN VOLUMES ----------
  caja(2.5, 8.5, 0, 2.9, 0.6, 6.95, 'concreto', MURO);
  caja(8.5, 12.9, 0, 2.9, 0.15, 6.95, 'concreto', BLANCO);
  caja(2.5, 12.9, 2.9, 5.5, 1.5, 6.95, 'concreto', MURO);
  caja(0.22, 2.5, 0, 5.3, 3.5, 6.95, 'concreto', MURO);

  // oblique right-hand party wall, following the lot
  const xa = X(0.15), xb = X(1.5), xr = X(RZ), xc = X(6.95);
  cuad([xa, 0, 0.15], [xc, 0, 6.95], [xc, 2.9, 6.95], [xa, 2.9, 0.15], 'concreto', MURO);
  cuad([xb, 2.9, 1.5], [xc, 2.9, 6.95], [xc, 5.5, 6.95], [xb, 5.5, 1.5], 'concreto', MURO);
  cuad([xb, 5.5, 1.5], [xc, 5.5, 6.95], [xr, RY, RZ], [xb, ry(1.5), 1.5], 'concreto', MURO);
  cuad([12.9, 2.9, 1.5], [xb, 2.9, 1.5], [xb, ry(1.5), 1.5], [12.9, ry(1.5), 1.5], 'concreto', MURO);
  cuad([12.9, 0, 6.95], [xc, 0, 6.95], [xc, 5.5, 6.95], [12.9, 5.5, 6.95], 'concreto', MURO);
  cuad([12.89, 2.9, 0.15], [xa, 2.9, 0.15], [xb, 2.9, 1.5], [12.89, 2.9, 1.5], 'concreto', 0xa85c40);
  // left gable
  cuad([2.5, 5.5, 1.5], [2.5, ry(1.5), 1.5], [2.5, RY, RZ], [2.5, 5.5, 6.95], 'concreto', MURO);

  // ---------- MAIN ROOF ----------
  tejado(2.5, 12.9, ry(0.9), 0.9, RY, RZ);
  tejado(2.5, 12.9, ry(7.08), 7.08, RY, RZ);
  tejado(5.1, 8.5, ry(0.15), 0.15, ry(0.92), 0.92);
  tejado(10.1, 12.9, ry(0.15), 0.15, ry(0.92), 0.92);
  cuad([12.89, ry(0.9), 0.9], [X(0.9), ry(0.9), 0.9], [xr, RY, RZ], [12.89, RY, RZ], 'concreto', 0xa85c40);
  cuad([12.89, ry(7.08), 7.08], [X(7.08), ry(7.08), 7.08], [xr, RY, RZ], [12.89, RY, RZ], 'concreto', 0xa85c40);
  caja(2.5, 13.33, RY - 0.06, RY + 0.12, RZ - 0.1, RZ + 0.1, 'concreto', 0xb87050);

  // roof of the recessed left wing
  tejado(0.22, 2.5, 5.25, 3.22, 6.25, 5.15);
  tejado(0.22, 2.5, 5.25, 7.08, 6.25, 5.15);
  caja(0.22, 2.5, 6.19, 6.36, 5.06, 5.24, 'concreto', 0xb87050);
  cuad([0.23, 5.3, 3.5], [0.23, 5.38, 3.5], [0.23, 6.25, 5.15], [0.23, 5.3, 6.95], 'concreto', MURO);

  // ---------- CHIMNEYS ----------
  for (const cx of [4.3, 9.4]) {
    caja(cx - 0.3, cx + 0.3, 6.4, 7.75, 3.5, 4.1, 'concreto', 0xd9c7a4);
    caja(cx - 0.38, cx + 0.38, 7.55, 7.65, 3.42, 4.18, 'concreto', 0xc9b48f);
    caja(cx - 0.2, cx + 0.2, 7.75, 7.98, 3.6, 4.0, 'liso', 0x4a3a30);
    for (const sx of [-0.27, 0.19]) for (const zz of [3.53, 3.99])
      caja(cx + sx, cx + sx + 0.08, 7.75, 7.98, zz, zz + 0.08, 'concreto', 0xd9c7a4);
    caja(cx - 0.4, cx + 0.4, 7.98, 8.08, 3.4, 4.2, 'concreto', 0xb5694a);
    caja(cx - 0.25, cx + 0.25, 8.08, 8.2, 3.55, 4.05, 'concreto', 0xa85c40);
  }

  // ---------- TILED CANOPY ABOVE THE GROUND FLOOR ----------
  tejado(2.5, 8.6, py(-0.45), -0.45, py(1.5), 1.5);
  tejado(8.6, 12.9, py(-0.12), -0.12, py(1.5), 1.5);
  cuad([2.5, 2.9, 0.15], [2.5, py(0.15), 0.15], [2.5, py(1.5), 1.5], [2.5, 2.9, 1.5], 'concreto', MURO);
  cuad([12.9, 2.9, 0.15], [12.9, py(0.15), 0.15], [12.9, py(1.5), 1.5], [12.9, 2.9, 1.5], 'concreto', MURO);
  // exposed rafters
  for (let i = 0; i < 11; i++) {
    const x = 2.62 + i * 0.58;
    caja(x, x + 0.08, 2.58, 2.72, -0.38, 0.6, 'liso', MADOSC);
  }

  // ---------- GARAGES ----------
  caja(2.5, 8.5, 2.55, 2.9, 0.15, 0.6, 'liso', MADOSC);
  caja(2.5, 2.75, 0, 2.55, 0.15, 0.6, 'concreto', MURO);
  caja(4.9, 5.35, 0, 2.55, 0.15, 0.6, 'concreto', MURO);
  caja(8.15, 8.5, 0, 2.55, 0.15, 0.6, 'concreto', MURO);
  function porton(a, b, col, fondo) {
    pano('frente', a, b, 0, 2.55, 0.58, 'liso', fondo);
    const n = Math.round((b - a) / 0.2), w = (b - a) / n;
    for (let i = 0; i < n; i++)
      caja(a + i * w + 0.025, a + (i + 1) * w - 0.025, 0.06, 2.45, 0.46, 0.6, 'liso', col);
    for (const y of [0.12, 1.25, 2.3]) caja(a, b, y, y + 0.09, 0.42, 0.6, 'liso', fondo);
    const m = (a + b) / 2;
    caja(m - 0.04, m + 0.04, 0.02, 2.5, 0.4, 0.6, 'metal', NEGRO);
  }
  porton(2.75, 4.9, PORTON, 0x4a1d16);
  porton(5.35, 8.15, PORTON2, 0x32170f);

  // ---------- WHITE WALL, RIGHT ----------
  caja(8.5, 12.9, 0, 0.25, 0.11, 0.2, 'concreto', ZOC);
  caja(8.62, 8.95, 1.75, 2.45, 0.09, 0.2, 'metal', NEGRO);
  caja(8.62, 9.0, 0.35, 0.8, 0.1, 0.2, 'metal', 0x35322e);
  ventana('frente', 9.55, 10.95, 1.15, 2.25, 0.15, {vidrio: 0x46524a, marco: 0xcfc8b8, nx: 2, ny: 1});
  for (let i = 0; i < 9; i++) {
    const x = 9.63 + i * 0.152;
    caja(x, x + 0.025, 1.15, 2.25, 0.06, 0.15, 'metal', NEGRO);
  }
  caja(9.5, 11.0, 1.05, 1.15, 0.03, 0.2, 'concreto', 0xd2cabb);
  caja(11.65, 12.65, 0, 2.3, 0.08, 0.2, 'liso', MADOSC);
  for (let i = 0; i < 5; i++)
    caja(11.72 + i * 0.175, 11.86 + i * 0.175, 0.08, 2.22, 0.04, 0.12, 'liso', MADERA);

  // ---------- ENCLOSED TIMBER BALCONIES ----------
  function mirador(a, b, n) {
    const F = 0.5;
    caja(a, b, 2.9, 5.15, F, 1.55, 'liso', MADERA);
    caja(a - 0.05, b + 0.03, 3.98, 4.08, F - 0.08, 1.5, 'liso', MADOSC);
    caja(a - 0.03, b + 0.03, 3.14, 3.26, F - 0.06, 1.5, 'liso', MADOSC);
    const w = (b - a - 0.1) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.05 + i * w;
      ventana('frente', x + 0.03, x + w - 0.03, 4.1, 5.03, F, {vidrio: VID, marco: MADERA, grosor: 0.06, nx: 1, ny: 1});
    }
    const m = n * 3, v = (b - a) / m;
    for (let i = 0; i < m; i++)
      caja(a + i * v + 0.03, a + (i + 1) * v - 0.03, 3.3, 3.94, F - 0.035, F + 0.02, 'liso', i % 2 ? 0x74402a : 0x7d452e);
    ventana('izq', F + 0.1, 1.42, 4.1, 5.03, a, {vidrio: VID, marco: MADERA, nx: 2});
    if (b < 12) ventana('der', F + 0.1, 1.42, 4.1, 5.03, b, {vidrio: VID, marco: MADERA, nx: 2});
  }
  mirador(5.3, 8.3, 5);
  mirador(10.3, 12.85, 4);

  // black ironwork beside the main balcony
  baranda('frente', 4.8, 5.3, 3.28, 0.9, {alto: 1.0, color: NEGRO, cada: 0.12});
  baranda('frente', 8.3, 8.65, 3.28, 0.9, {alto: 1.0, color: NEGRO, cada: 0.12});

  // ---------- UPPER WINDOWS ----------
  ventana('frente', 3.3, 4.7, 3.9, 4.98, 1.5, {vidrio: VID, marco: MADERA, grosor: 0.09, nx: 3});
  caja(3.22, 4.78, 3.8, 3.9, 1.4, 1.52, 'liso', MADOSC);
  ventana('frente', 8.85, 9.85, 3.9, 5.0, 1.5, {vidrio: VID, marco: MADERA, grosor: 0.09, nx: 2, ny: 2});
  caja(8.77, 9.93, 3.8, 3.9, 1.36, 1.52, 'liso', MADOSC);
  for (let i = 0; i < 7; i++)
    caja(8.88 + i * 0.152, 8.905 + i * 0.152, 3.9, 4.45, 1.38, 1.41, 'metal', NEGRO);
  caja(8.8, 9.9, 4.43, 4.47, 1.37, 1.5, 'metal', NEGRO);

  // ---------- RECESSED LEFT WING ----------
  caja(0.5, 1.4, 0, 2.2, 3.44, 3.55, 'liso', MADERA);
  ventana('frente', 1.6, 2.3, 1.0, 2.2, 3.5, {vidrio: VID, marco: MADERA});
  ventana('frente', 0.75, 2.0, 3.6, 4.75, 3.5, {vidrio: VID, marco: MADERA, nx: 2});

  // ---------- BACK ----------
  for (const x of [0.7, 3.3, 5.9, 8.5, 11.1]) {
    ventana('fondo', x, x + 1.3, 3.7, 4.85, 6.95, {vidrio: VID, marco: MADERA, nx: 2});
    if (x !== 5.9) ventana('fondo', x, x + 1.3, 1.0, 2.2, 6.95, {vidrio: VID, marco: MADERA, nx: 2});
  }
  caja(6.05, 7.05, 0, 2.2, 6.9, 7.01, 'liso', MADERA);
}
