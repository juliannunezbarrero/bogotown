export const medidas = { ancho: 16.4, fondo: 34.5, alto: 12.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c6b50, BR2 = 0x8a5c46, CO = 0x7d7d73, COD = 0x43443f, CAP = 0x3a3c3e;
  const GL = 0x2b3338, MK = 0x26282a, WH = 0xc9ccc8, GRID = 0x35342f;

  // tapered concrete box: top rectangle t, bottom rectangle b, each [x0,x1,z0,z1]
  function tolva(t, b, y0, y1, col) {
    const T = [[t[0], y1, t[2]], [t[1], y1, t[2]], [t[1], y1, t[3]], [t[0], y1, t[3]]];
    const B = [[b[0], y0, b[2]], [b[1], y0, b[2]], [b[1], y0, b[3]], [b[0], y0, b[3]]];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(B[i], B[j], T[j], T[i], 'concreto', col);
    }
    cuad(B[0], B[1], B[2], B[3], 'concreto', COD);
    techo(t[0], t[1], t[2], t[3], y1, 'concreto', col);
  }

  // ---------- main volumes ----------
  caja(2.6, 15, 0, 8.2, 1.2, 33, 'ladrillo', BR);
  caja(1.4, 9.2, 0, 8.2, 0, 1.2, 'ladrillo', BR);
  caja(13.4, 15, 0, 8.2, 0, 1.2, 'ladrillo', BR);
  const solidos = [[6.6, 12], [16.5, 22], [26.5, 33]];
  for (const s of solidos) caja(1.4, 2.6, 0, 8.2, s[0], s[1], 'ladrillo', BR);
  // brick tower on the right side
  caja(14.6, 16.35, 0, 10, 19.5, 22.5, 'ladrillo', BR2);
  caja(14.5, 16.4, 10, 10.12, 19.4, 22.6, 'concreto', CO);

  // ---------- large roof slab with sloping fascia ----------
  tolva([0.05, 16.3, -1.4, 34.2], [0.35, 16, -1.1, 33.9], 8.1, 9.2, CO);
  caja(0.02, 16.33, 9.2, 9.3, -1.43, -1.1, 'liso', CAP);
  caja(0.02, 16.33, 9.2, 9.3, 33.9, 34.23, 'liso', CAP);
  caja(0.02, 0.35, 9.2, 9.3, -1.1, 33.9, 'liso', CAP);
  caja(16, 16.33, 9.2, 9.3, -1.1, 33.9, 'liso', CAP);

  // ---------- front: balcony bay ----------
  ventana('frente', 9.3, 13.3, 3.0, 5.45, 1.2, {vidrio: GL, marco: MK, nx: 4, ny: 2});
  ventana('frente', 9.3, 13.3, 5.9, 8.05, 1.2, {vidrio: GL, marco: MK, nx: 4, ny: 1});
  // louvre lines on the middle window
  for (let i = 0; i < 6; i++) {
    const y = 4.0 + i * 0.23;
    pano('frente', 9.35, 13.25, y, y + 0.04, 1.12, 'metal', 0x6b6d6b);
  }
  caja(9.2, 9.3, 3.9, 5.5, 1.05, 1.2, 'metal', MK);
  caja(13.3, 13.4, 3.9, 5.5, 1.05, 1.2, 'metal', MK);

  tolva([8.95, 13.65, -1.0, 1.2], [9.2, 13.45, -1.0, 1.2], 2.7, 3.85, CO);
  caja(8.88, 13.72, 3.85, 3.95, -1.07, 0, 'liso', CAP);
  caja(9.2, 13.4, 3.85, 3.95, 0, 0.1, 'liso', CAP);
  tolva([8.95, 13.65, -1.0, 1.2], [9.3, 13.3, -0.75, 1.2], 5.5, 6.65, CO);
  caja(8.9, 13.7, 6.65, 6.73, -1.05, 0, 'liso', 0x55564f);
  aviso('frente', 11.7, 13.0, 2.95, 3.4, -1.03, '10-11', {fondo: CO, tinta: 0x151515});
  aviso('frente', 13.75, 14.3, 2.3, 2.5, -0.03, '10-11', {fondo: BR, tinta: 0x151515});

  // entrance: green gate with diamond lattice
  const VE = 0x1f8a74, VD = 0x12483e;
  ventana('frente', 9.25, 11.75, 0.05, 2.7, 0.9, {vidrio: VE, marco: VD, nx: 1, ny: 1});
  ventana('frente', 11.75, 13.35, 0.05, 2.7, 0.9, {vidrio: VE, marco: VD, nx: 2, ny: 1});
  caja(9.2, 13.4, 0, 2.7, 0.92, 1.2, 'liso', VD);
  function rombos(x0, w, h, z) {
    for (let c = -h + 0.3; c < w; c += 0.36) {
      const a = Math.max(0, -c), b = Math.min(h, w - c);
      if (b - a < 0.1) continue;
      cuad([x0 + c + a, 0.08 + a, z], [x0 + c + b, 0.08 + b, z],
           [x0 + c + b, 0.12 + b, z], [x0 + c + a, 0.12 + a, z], 'metal', VD);
      cuad([x0 + w - c - a, 0.08 + a, z], [x0 + w - c - b, 0.08 + b, z],
           [x0 + w - c - b, 0.12 + b, z], [x0 + w - c - a, 0.12 + a, z], 'metal', VD);
    }
  }
  rombos(9.32, 2.36, 2.5, 0.84);
  rombos(11.82, 1.46, 2.5, 0.84);
  caja(9.2, 13.4, 0, 0.06, 0, 0.92, 'concreto', 0x8f8d85);

  // plaques on the blank brick wall
  caja(3.3, 4.7, 5.0, 5.6, -0.04, 0, 'concreto', 0xc3a48d);
  caja(1.8, 2.4, 4.05, 4.3, -0.04, 0, 'liso', 0x1f5a3c);
  caja(2.43, 2.56, 4.05, 4.3, -0.04, 0, 'liso', 0xa03038);

  // ---------- left side ----------
  const huecos = [[1.2, 6.6], [12, 16.5], [22, 26.5]];
  for (const h of huecos) {
    const a = h[0], b = h[1];
    ventana('izq', a + 0.2, b - 0.2, 0.35, 2.6, 2.6, {vidrio: GL, marco: MK, nx: 5, ny: 1});
    ventana('izq', a + 0.2, b - 0.2, 3.0, 5.4, 2.6, {vidrio: GL, marco: MK, nx: 4, ny: 1});
    ventana('izq', a + 0.2, b - 0.2, 5.9, 8.0, 2.6, {vidrio: GL, marco: MK, nx: 4, ny: 1});
    caja(1.6, 2.6, 0, 0.3, a, b, 'ladrillo', BR2);
    for (const y of [2.7, 5.5]) {
      tolva([0.2, 2.6, a + 0.02, b - 0.02], [0.5, 2.6, a + 0.2, b - 0.2], y, y + 1.15, CO);
      caja(0.13, 1.4, y + 1.15, y + 1.25, a, b, 'liso', CAP);
    }
  }
  for (const s of solidos) {
    const a = s[0] + 0.3, b = s[0] + 3.9;
    ventana('izq', a, b, 0.4, 2.5, 1.4, {vidrio: GL, marco: MK, nx: 4, ny: 1});
    ventana('izq', a, b, 3.8, 5.3, 1.4, {vidrio: GL, marco: MK, nx: 4, ny: 2});
    ventana('izq', a, b, 6.6, 8.0, 1.4, {vidrio: GL, marco: MK, nx: 4, ny: 1});
    caja(1.34, 1.4, 2.6, 3.7, a, b, 'liso', WH);
    caja(1.34, 1.4, 5.4, 6.5, a, b, 'liso', 0xa9ada6);
  }

  // ---------- right side ----------
  ventana('der', 1.9, 6.3, 3.9, 5.35, 15, {vidrio: GL, marco: MK, nx: 4, ny: 2});
  ventana('der', 1.9, 6.3, 6.55, 8.0, 15, {vidrio: 0x59636a, marco: MK, nx: 4, ny: 1});
  caja(15, 15.06, 5.4, 6.5, 1.9, 6.3, 'liso', 0xd9dbd8);
  ventana('der', 1.9, 6.3, 0.9, 2.5, 15, {vidrio: GL, marco: MK, nx: 4, ny: 1});
  function ventanitas(z0, n) {
    for (let i = 0; i < n; i++) {
      const z = z0 + i * 1.15;
      ventana('der', z, z + 0.62, 4.1, 5.2, 15, {vidrio: GL, marco: MK});
      ventana('der', z, z + 0.62, 6.8, 7.9, 15, {vidrio: GL, marco: MK});
      if (i % 2 === 0) ventana('der', z, z + 0.62, 1.4, 2.4, 15, {vidrio: GL, marco: MK});
    }
  }
  ventanitas(7.3, 10);
  ventanitas(23.2, 8);
  // concrete floor lines
  for (const y of [2.95, 5.75]) {
    caja(15, 15.04, y, y + 0.12, 6.6, 19.5, 'concreto', BR2);
    caja(15, 15.04, y, y + 0.12, 22.5, 33, 'concreto', BR2);
  }

  // ---------- back ----------
  for (let f = 0; f < 3; f++) {
    const y = [0.9, 3.8, 6.5][f];
    for (let i = 0; i < 4; i++) {
      const x = 2.2 + i * 3.2;
      ventana('fondo', x, x + 2.2, y, y + 1.45, 33, {vidrio: GL, marco: MK, nx: 3, ny: 1});
    }
  }

  // ---------- set-back penthouse ----------
  caja(4, 14, 9.2, 11.6, 8, 30, 'ladrillo', BR);
  tolva([3.3, 14.8, 7, 30.7], [3.5, 14.6, 7.2, 30.5], 11.55, 11.95, CO);
  caja(3.27, 14.83, 11.95, 12.03, 6.97, 30.73, 'liso', CAP);
  ventana('frente', 4.5, 8.8, 9.35, 11.4, 8, {vidrio: GL, marco: MK, nx: 4, ny: 1});
  ventana('frente', 9.4, 13.5, 9.35, 11.4, 8, {vidrio: GL, marco: MK, nx: 4, ny: 1});
  for (let i = 0; i < 5; i++) {
    const z = 8.8 + i * 4.2;
    ventana('der', z, z + 3, 9.9, 11.3, 14, {vidrio: GL, marco: MK, nx: 3, ny: 1});
    ventana('izq', z, z + 3, 9.5, 11.3, 4, {vidrio: GL, marco: MK, nx: 3, ny: 1});
  }
  ventana('fondo', 6, 12, 9.5, 11.3, 30, {vidrio: GL, marco: MK, nx: 5, ny: 1});

  // terrace railings
  baranda('der', 6, 19.3, 9.3, 16.1, {alto: 0.75, color: MK, cada: 0.6});
  baranda('der', 22.7, 33.8, 9.3, 16.1, {alto: 0.75, color: MK, cada: 0.6});
  baranda('izq', 5, 33.8, 9.3, 0.25, {alto: 0.75, color: MK, cada: 0.6});
  baranda('fondo', 0.3, 16, 9.3, 34.05, {alto: 0.75, color: MK, cada: 0.6});

  // ---------- pergola / lattice on the front-left terrace ----------
  const px0 = 0.6, px1 = 9.8, pz0 = -0.8, pz1 = 4.6, py = 10.7;
  for (let i = 0; i <= 6; i++) {
    const x = px0 + (px1 - px0 - 0.08) * i / 6;
    caja(x, x + 0.08, 9.2, py, pz0, pz0 + 0.08, 'metal', GRID);
    caja(x, x + 0.08, 9.2, py, pz1 - 0.08, pz1, 'metal', GRID);
  }
  for (let i = 1; i < 4; i++) {
    const z = pz0 + (pz1 - pz0) * i / 4;
    caja(px0, px0 + 0.08, 9.2, py, z, z + 0.08, 'metal', GRID);
    caja(px1 - 0.08, px1, 9.2, py, z, z + 0.08, 'metal', GRID);
  }
  for (const y of [9.55, 9.9, 10.25]) {
    caja(px0, px1, y, y + 0.05, pz0, pz0 + 0.05, 'metal', GRID);
    caja(px0, px0 + 0.05, y, y + 0.05, pz0, pz1, 'metal', GRID);
  }
  for (let i = 0; i <= 22; i++) {
    const x = px0 + (px1 - px0 - 0.06) * i / 22;
    caja(x, x + 0.06, py - 0.06, py, pz0, pz1, 'metal', GRID);
  }
  for (let i = 0; i <= 10; i++) {
    const z = pz0 + (pz1 - pz0 - 0.06) * i / 10;
    caja(px0, px1, py - 0.02, py + 0.05, z, z + 0.06, 'metal', GRID);
  }

  // flower pots along the front right edge of the terrace
  for (let i = 0; i < 6; i++) {
    const x = 10.5 + i * 0.85;
    caja(x, x + 0.35, 9.2, 9.5, -0.95, -0.6, 'liso', 0xa4623f);
    caja(x - 0.05, x + 0.4, 9.5, 9.72 + (i % 3) * 0.1, -1.0, -0.55, 'liso', 0x4c6a35);
  }

  // ---------- hanging plants on the top-floor planters ----------
  const verdes = [0x4d6b34, 0x64803f, 0x3c5529, 0x758a4c];
  for (let i = 0; i < 70; i++) {
    const x = 9.0 + (i * 0.618034 % 1) * 4.5;
    const dx = ((i * 0.377) % 1 - 0.5) * 0.7;
    const h = 0.35 + ((i * 0.271) % 1) * 0.65;
    const z = -0.9 + ((i * 0.443) % 1) * 0.6;
    cuad([x, 6.6, z], [x + 0.12, 6.6, z], [x + dx + 0.2, 6.6 + h, z - 0.2],
         [x + dx - 0.05, 6.6 + h, z - 0.15], 'liso', verdes[i % 4]);
    if (i % 3 === 0) {
      const l = 0.3 + ((i * 0.53) % 1) * 0.7;
      cuad([x, 6.78, -1.09], [x + 0.18, 6.78, -1.09], [x + 0.14, 6.78 - l, -1.12],
           [x + 0.04, 6.78 - l, -1.12], 'liso', verdes[(i + 1) % 4]);
    }
  }
  for (let i = 0; i < 60; i++) {
    const z = 1.4 + (i * 0.618034 % 1) * 4.9;
    const dz = ((i * 0.377) % 1 - 0.5) * 0.7;
    const h = 0.3 + ((i * 0.271) % 1) * 0.6;
    const x = 0.35 + ((i * 0.443) % 1) * 0.6;
    cuad([x, 6.6, z], [x, 6.6, z + 0.12], [x - 0.15, 6.6 + h, z + dz + 0.2],
         [x - 0.12, 6.6 + h, z + dz - 0.05], 'liso', verdes[i % 4]);
    if (i % 3 === 0) {
      const l = 0.3 + ((i * 0.53) % 1) * 0.6;
      cuad([0.11, 6.78, z], [0.11, 6.78, z + 0.18], [0.08, 6.78 - l, z + 0.14],
           [0.08, 6.78 - l, z + 0.04], 'liso', verdes[(i + 1) % 4]);
    }
  }
}
