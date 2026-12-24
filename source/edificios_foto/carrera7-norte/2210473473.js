export const medidas = { ancho: 24.7, fondo: 14, alto: 4.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9cfba, ZOCALO = 0x8f7a68, TEJA = 0xa9654f, TEJA2 = 0x8a4d3c;
  const BLANCO = 0xe8e4da, NEGRO = 0x20242b, VID = 0x3b4a55;
  const SETO = 0x43522c, SETO2 = 0x596b35, SETO3 = 0x35422a;

  // Ground slab joining house and street enclosure
  caja(0, 24.7, 0, 0.06, 0, 14, 'concreto', 0x8b8a86);
  techo(0.9, 14.4, 1.5, 4.2, 0.075, 'liso', 0x6f9438);

  // ---------- Single-storey house ----------
  const X0 = 1, X1 = 23.7, Z0 = 5.2, Z1 = 13.4, H = 2.65;
  caja(X0, X1, 0, H, Z0, Z1, 'liso', CREMA);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.45, Z0 - 0.05, Z1 + 0.05, 'ladrillo', ZOCALO);

  // Eaves and hipped tile roof
  const ex0 = 0.4, ex1 = 24.3, ez0 = 4.4, ez1 = 14, ye = 2.8, yr = 4.4;
  const zr = (ez0 + ez1) / 2, run = zr - ez0, rx0 = ex0 + run, rx1 = ex1 - run;
  caja(ex0, ex1, H - 0.03, ye, ez0, ez1, 'liso', BLANCO);
  cuad([ex0, ye, ez0], [ex1, ye, ez0], [rx1, yr, zr], [rx0, yr, zr], 'liso', TEJA);
  cuad([ex1, ye, ez1], [ex0, ye, ez1], [rx0, yr, zr], [rx1, yr, zr], 'liso', TEJA);
  cuad([ex0, ye, ez1], [ex0, ye, ez0], [rx0, yr, zr], [rx0, yr, zr + 0.01], 'liso', TEJA);
  cuad([ex1, ye, ez0], [ex1, ye, ez1], [rx1, yr, zr + 0.01], [rx1, yr, zr], 'liso', TEJA);

  // Tile courses following the slope
  const e = 0.025, w = 0.16;
  for (let x = ex0 + 0.4; x < ex1 - 0.4; x += 0.42) {
    const t = Math.min(1, (x - ex0) / run, (ex1 - x - w) / run);
    if (t <= 0.03) continue;
    const y = ye + (yr - ye) * t;
    inclinado(x, x + w, ye + e, ez0, y + e, ez0 + run * t, 'liso', TEJA2);
    cuad([x, ye + e, ez1], [x + w, ye + e, ez1], [x + w, y + e, ez1 - run * t], [x, y + e, ez1 - run * t], 'liso', TEJA2);
  }
  for (let z = ez0 + 0.4; z < ez1 - 0.4; z += 0.42) {
    const t = Math.min(1, (z - ez0) / run, (ez1 - z - w) / run);
    if (t <= 0.03) continue;
    const y = ye + (yr - ye) * t + e;
    cuad([ex0, ye + e, z], [ex0, ye + e, z + w], [ex0 + run * t, y, z + w], [ex0 + run * t, y, z], 'liso', TEJA2);
    cuad([ex1, ye + e, z], [ex1, ye + e, z + w], [ex1 - run * t, y, z + w], [ex1 - run * t, y, z], 'liso', TEJA2);
  }
  caja(rx0 - 0.1, rx1 + 0.1, yr - 0.1, 4.5, zr - 0.12, zr + 0.12, 'liso', TEJA2);

  // House front: windows, entrance and porch posts
  const vf = [[1.8, 3.8], [4.9, 6.9], [8, 10], [14.6, 16.6], [17.7, 19.7], [20.8, 22.8]];
  for (const [a, b] of vf) {
    ventana('frente', a, b, 0.75, 2.25, Z0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
    caja(a - 0.1, b + 0.1, 0.65, 0.75, Z0 - 0.12, Z0 + 0.02, 'concreto', 0xb8b0a0);
  }
  ventana('frente', 10.9, 11.6, 0.1, 2.3, Z0 - 0.06, {vidrio: VID, marco: BLANCO, nx: 1, ny: 2});
  caja(11.65, 12.75, 0.06, 2.3, Z0 - 0.1, Z0 + 0.02, 'liso', 0x5b3b28);
  ventana('frente', 12.8, 13.5, 0.1, 2.3, Z0 - 0.06, {vidrio: VID, marco: BLANCO, nx: 1, ny: 2});
  for (const x of [1.1, 4.3, 7.4, 10.4, 14, 17.1, 20.2, 23.4]) {
    caja(x, x + 0.18, 0, H, 4.55, 4.73, 'liso', BLANCO);
  }

  // House back and sides
  rejilla(X0 + 0.5, X1 - 0.5, 0.9, 2.2, 7, 1, (a, b, y0, y1, i) => {
    if (i === 3) caja(a + 0.6, a + 1.6, 0.06, 2.2, Z1 - 0.02, Z1 + 0.08, 'liso', 0x5b3b28);
    else ventana('fondo', a, b, y0, y1, Z1, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});
  for (const [a, b] of [[6.2, 7.8], [10.6, 12.2]]) {
    ventana('izq', a, b, 0.85, 2.2, X0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('der', a, b, 0.85, 2.2, X1, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  }

  // ---------- Clipped hedge along the street ----------
  caja(0, 14.4, 0, 2.3, 0.15, 1.4, 'liso', SETO);
  caja(0.05, 14.35, 2.28, 2.42, 0.22, 1.33, 'liso', SETO2);
  caja(0, 0.8, 0, 2.3, 1.4, 5.2, 'liso', SETO);
  for (let i = 0; i < 36; i++) {
    for (let j = 0; j < 5; j++) {
      const k = (i * 7 + j * 11 + i * j * 3) % 9;
      const a = i * 0.4, y = 0.05 + j * 0.45;
      const d = 0.02 + k * 0.008;
      const c = k < 3 ? SETO3 : (k < 6 ? SETO : (j > 2 ? SETO2 : 0x4b5a30));
      caja(a, a + 0.4, y, y + 0.45, 0.15 - d, 0.17, 'liso', c);
    }
    const h = 2.42 + ((i * 5) % 7) * 0.012;
    caja(i * 0.4, i * 0.4 + 0.38, 2.38, h, 0.25, 1.3, 'liso', i % 3 ? SETO2 : 0x667a3c);
  }

  // Dog house billboard on the hedge
  const bx = 7.6, bz = -0.02;
  caja(bx - 0.05, bx + 3.05, 0.35, 2.05, bz, 0.17, 'metal', 0x25282c);
  pano('frente', bx, bx + 1.6, 0.7, 2, bz - 0.01, 'liso', 0x6d9a55);
  pano('frente', bx + 1.6, bx + 3, 0.7, 2, bz - 0.01, 'liso', 0x2f5fa6);
  pano('frente', bx + 1.6, bx + 3, 1.45, 2, bz - 0.015, 'liso', 0x26333a);
  // Husky
  const q = bz - 0.02;
  pano('frente', bx + 0.3, bx + 1.2, 0.7, 1.2, q, 'liso', 0xc89a78);
  pano('frente', bx + 0.45, bx + 1.15, 1.05, 1.6, q - 0.005, 'liso', 0xc08a66);
  pano('frente', bx + 0.62, bx + 1.1, 0.8, 1.35, q - 0.01, 'liso', 0xeee6dc);
  cuad([bx + 0.45, 1.55, q], [bx + 0.7, 1.55, q], [bx + 0.52, 1.88, q], [bx + 0.5, 1.88, q], 'liso', 0xa87556);
  cuad([bx + 0.88, 1.55, q], [bx + 1.13, 1.55, q], [bx + 1.1, 1.88, q], [bx + 1.08, 1.88, q], 'liso', 0xa87556);
  pano('frente', bx + 0.62, bx + 0.7, 1.38, 1.44, q - 0.015, 'liso', 0x1c1c1c);
  pano('frente', bx + 0.95, bx + 1.03, 1.38, 1.44, q - 0.015, 'liso', 0x1c1c1c);
  pano('frente', bx + 0.8, bx + 0.96, 1.16, 1.27, q - 0.015, 'liso', 0x1c1c1c);
  // Beagle
  pano('frente', bx + 2.05, bx + 2.6, 0.7, 1.35, q, 'liso', 0xe6e0d6);
  pano('frente', bx + 2.4, bx + 2.65, 0.7, 1.25, q - 0.005, 'liso', 0x2a2422);
  pano('frente', bx + 2, bx + 2.45, 1.3, 1.7, q - 0.005, 'liso', 0x9a6540);
  pano('frente', bx + 1.92, bx + 2.1, 1.15, 1.6, q - 0.01, 'liso', 0x75452b);
  aviso('frente', bx, bx + 3, 0.4, 0.7, bz - 0.02, 'INTERNATIONAL DOG HOUSE', {fondo: 0x2d4f96, tinta: 0xffffff});

  // ---------- Dark steel entrance gate ----------
  const gz0 = 0.3, gz1 = 0.42;
  for (const x of [14.4, 19.4, 24.45]) {
    caja(x, x + 0.22, 0, 2.5, gz0 - 0.06, gz1 + 0.06, 'metal', NEGRO);
  }
  for (const [a, b] of [[14.62, 19.4], [19.62, 24.45]]) {
    caja(a, b, 0.06, 1.05, gz0, gz1, 'metal', NEGRO);
    caja(a, b, 1.03, 1.12, gz0 - 0.03, gz1 + 0.03, 'metal', 0x2b3038);
    caja(a, b, 2.3, 2.38, gz0, gz1, 'metal', NEGRO);
    // Raised lower panels
    rejilla(a, b, 0.12, 1, 6, 1, (u0, u1, y0, y1) => {
      caja(u0, u1, y0, y1, gz0 - 0.035, gz0 + 0.01, 'metal', 0x303640);
      caja(u0 + 0.12, u1 - 0.12, y0 + 0.12, y1 - 0.12, gz0 - 0.055, gz0, 'metal', 0x1a1e25);
    }, {margenX: 0.07, margenY: 0.04});
    // Bars with spear tips
    const n = 24;
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.015, x + 0.015, 1.08, 2.55, 0.345, 0.375, 'metal', NEGRO);
      cuad([x - 0.04, 2.53, 0.36], [x, 2.48, 0.36], [x + 0.04, 2.53, 0.36], [x, 2.66, 0.36], 'metal', NEGRO);
    }
  }
  // Opening-hours sign on the gate
  caja(15.3, 16.95, 1.15, 2.2, 0.25, 0.36, 'liso', 0x7f8fc0);
  aviso('frente', 15.4, 16.85, 1.72, 2.12, 0.24, 'HORARIO DE ATENCIÓN AL PÚBLICO', {fondo: 0xe9ebf2, tinta: 0x20243a});
  aviso('frente', 15.4, 16.85, 1.45, 1.69, 0.24, 'Lunes a Viernes', {fondo: 0xe9ebf2, tinta: 0x20243a});
  pano('frente', 15.4, 16.85, 1.22, 1.41, 0.24, 'liso', 0xcfd5e6);

  // Yellow and black threshold in front of the gate
  for (let i = 0; i < 40; i++) {
    const x = 14.65 + i * 0.245;
    caja(x, x + 0.245, 0.04, 0.1, 0.02, 0.22, 'liso', i % 2 ? 0x25262a : 0xb9a65a);
  }

  // Low side wall and railing on the right boundary
  caja(24.5, 24.67, 0, 0.7, 0.42, 14, 'ladrillo', ZOCALO);
  baranda('der', 0.5, 13.9, 0.7, 24.6, {alto: 1.4, color: NEGRO, cada: 0.3});
}
