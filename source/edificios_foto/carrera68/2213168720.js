export const medidas = { ancho: 10.2, fondo: 28.0, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x7d4a38, BLANCO = 0xd9d6cc, GRIS = 0xa3a19a, HIERRO = 0xb9b5a8;
  const OSC = 0x3a2a26, VID = 0x39444a, MARRON = 0x6a4030, CEM = 0x8f8d86;
  const F = 4.55; // upper facade plane, set back behind the shop

  // ---------- MASSING ----------
  caja(0, 10.1, 2.7, 5.6, F, 12, 'ladrillo', LAD);
  caja(0, 9.9, 2.7, 5.6, 12, 18, 'ladrillo', LAD);
  caja(0, 10.1, 0, 2.7, 5.2, 12, 'concreto', 0x9a8f84);
  caja(0, 9.9, 0, 2.7, 12, 18, 'ladrillo', LAD);
  caja(0, 9.9, 0, 3.0, 18, 27.85, 'ladrillo', 0x8a5a46);
  caja(0, 4.9, 0, 2.95, 0.35, 5.2, 'liso', 0xb4b4b0);
  // brick piers framing the recessed ground floor
  caja(4.9, 5.08, 0, 2.7, F, 5.2, 'ladrillo', LAD);
  caja(9.85, 10.1, 0, 2.7, F, 5.2, 'ladrillo', LAD);

  // ---------- UPPER FLOOR ----------
  // white corrugated fascia / parapet
  caja(0, 10.1, 5.3, 5.9, 4.38, 4.7, 'liso', 0xc9c8c1);
  caja(0, 10.1, 5.9, 5.97, 4.34, 4.76, 'concreto', 0x77756f);
  caja(0, 10.1, 5.19, 5.3, 4.44, F, 'liso', 0xaaa496);
  for (let x = 0.2; x < 10.05; x += 0.2) {
    pano('frente', x, x + 0.03, 5.32, 5.88, 4.37, 'liso', 0xaeada7);
  }
  // white bands under the windows
  caja(0.35, 7.1, 3.2, 3.7, 4.42, F, 'liso', BLANCO);
  caja(7.35, 9.9, 3.2, 3.7, 4.42, F, 'liso', BLANCO);

  const vent = [[0.5, 2.7, 4], [3.1, 4.05, 2], [4.5, 7.0, 4], [7.45, 9.8, 4]];
  for (const [a, b, n] of vent) {
    const y0 = 3.7, y1 = 5.19, g = 0.12;
    caja(a, a + g, y0, y1, 4.37, F, 'liso', BLANCO);
    caja(b - g, b, y0, y1, 4.37, F, 'liso', BLANCO);
    caja(a + g, b - g, y0, y0 + 0.12, 4.37, F, 'liso', BLANCO);
    caja(a + g, b - g, y1 - 0.1, y1, 4.37, F, 'liso', BLANCO);
    const wa = a + g, wb = b - g, wy0 = y0 + 0.12, wy1 = y1 - 0.1;
    ventana('frente', wa, wb, wy0, wy1, F, {vidrio: VID, marco: MARRON, grosor: 0.07, saliente: 0.04, nx: n, ny: 1});
    // ornamental ironwork
    const zr = 4.43, m = Math.round((wb - wa) / 0.2), s = (wb - wa) / m;
    for (const y of [wy0 + 0.1, wy0 + 0.62, wy1 - 0.13]) {
      pano('frente', wa, wb, y, y + 0.025, zr, 'metal', HIERRO);
    }
    for (let i = 1; i < m; i++) {
      const x = wa + i * s;
      pano('frente', x - 0.01, x + 0.01, wy0, wy1, zr, 'metal', HIERRO);
    }
    for (let i = 0; i < m; i++) {
      const l = wa + i * s, r = l + s, c = (l + r) / 2;
      const yb = wy0 + 0.3, ym = wy0 + 0.5, yt = wy0 + 0.75;
      const seg = [[l, ym, c, yb], [c, yb, r, ym], [l, ym, c, yt], [c, yt, r, ym]];
      for (const [xa, ya, xb, yc] of seg) {
        cuad([xa, ya, zr], [xb, yc, zr], [xb, yc + 0.025, zr], [xa, ya + 0.025, zr], 'metal', HIERRO);
      }
    }
  }
  // For-sale banner hanging from the fascia
  caja(2.45, 7.05, 4.93, 5.77, 4.33, 4.39, 'liso', 0xb3202c);
  aviso('frente', 2.45, 7.05, 5.35, 5.77, 4.32, 'VENDO', {fondo: 0xb3202c, tinta: 0xf0e8e6});
  aviso('frente', 2.45, 7.05, 4.93, 5.35, 4.32, '310 696 4488', {fondo: 0xb3202c, tinta: 0xf0e8e6});

  // ---------- RECESSED GROUND FLOOR (RIGHT) ----------
  caja(4.95, 10.1, 2.6, 2.85, 4.33, 5.2, 'liso', 0xcfccc2);
  caja(7.1, 10.1, 2.85, 2.93, 4.3, F, 'metal', 0xc5c6c3);
  // brown entrance door
  caja(5.2, 6.25, 0, 2.3, 5.12, 5.2, 'liso', 0x7a4526);
  caja(5.12, 5.2, 0, 2.38, 5.08, 5.2, 'liso', 0x4c2c1c);
  caja(6.25, 6.33, 0, 2.38, 5.08, 5.2, 'liso', 0x4c2c1c);
  caja(5.12, 6.33, 2.3, 2.38, 5.07, 5.2, 'liso', 0x4c2c1c);
  caja(6.08, 6.14, 1.0, 1.12, 5.07, 5.12, 'metal', 0xb8a878);
  // white pier between door and garage
  caja(6.38, 6.58, 0, 2.6, 4.6, 5.2, 'liso', BLANCO);
  // garage: dark backing and vertical brown bars
  pano('frente', 6.58, 9.85, 0, 2.6, 5.18, 'liso', 0x2b211f);
  for (const y of [0.05, 1.25, 2.5]) {
    caja(6.58, 9.85, y, y + 0.07, 4.66, 4.72, 'metal', OSC);
  }
  for (let i = 0; i <= 26; i++) {
    const x = 6.6 + i * 0.124;
    caja(x, x + 0.045, 0, 2.6, 4.63, 4.67, 'metal', 0x4b3430);
  }
  caja(8.18, 8.27, 0, 2.6, 4.61, 4.73, 'metal', OSC);

  // ---------- PROJECTING SHOP (LEFT) ----------
  caja(0, 4.95, 2.93, 3.02, 0.25, F, 'metal', 0x8b8d8c);
  // illustrated blue sign
  caja(0.05, 4.5, 2.42, 3.2, 0.16, 0.35, 'liso', 0x3f86ad);
  aviso('frente', 0.05, 4.5, 2.58, 3.2, 0.15, 'Pacifyco', {fondo: 0x7fb9d2, tinta: 0xc0262b});
  pano('frente', 0.05, 4.5, 2.42, 2.58, 0.15, 'liso', 0x2a6d98);
  // roller shutter
  caja(0.12, 3.5, 1.05, 2.3, 0.3, 0.35, 'metal', 0xb9bab8);
  for (let y = 1.13; y < 2.28; y += 0.1) {
    pano('frente', 0.14, 3.48, y, y + 0.025, 0.29, 'metal', 0x858786);
  }
  caja(0.05, 3.55, 2.3, 2.42, 0.25, 0.35, 'metal', 0x969893);
  // blue wall with white geometric lines
  caja(0, 3.58, 0, 1.0, 0.29, 0.35, 'liso', 0x4c86bd);
  caja(0, 3.58, 1.0, 1.05, 0.27, 0.35, 'liso', 0xa9b8c0);
  const lin = [
    [0.05, 0.75, 0.6, 0.2], [0.6, 0.2, 1.2, 0.95], [0.3, 0.05, 0.6, 0.2],
    [0.35, 0.45, 1.0, 0.7], [1.0, 0.7, 1.75, 0.3], [1.75, 0.3, 1.45, 0.05],
    [1.75, 0.3, 2.15, 0.95], [1.95, 0.62, 2.7, 0.45], [2.7, 0.45, 2.4, 0.05],
    [2.7, 0.45, 3.05, 0.95], [2.9, 0.7, 3.52, 0.4], [2.55, 0.25, 3.5, 0.08]
  ];
  for (const [xa, ya, xb, yb] of lin) {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * 0.013, ny = dx / L * 0.013;
    cuad([xa - nx, ya - ny, 0.28], [xb - nx, yb - ny, 0.28], [xb + nx, yb + ny, 0.28], [xa + nx, ya + ny, 0.28], 'liso', 0xe4ecef);
  }
  // white metal door with transom and embossed panels
  caja(3.62, 4.78, 0, 2.12, 0.29, 0.35, 'metal', 0xc9cbca);
  ventana('frente', 3.62, 4.78, 2.12, 2.42, 0.35, {vidrio: 0x2c3234, marco: 0xc9cbca, grosor: 0.05, nx: 4, ny: 1});
  caja(3.62, 3.69, 0, 2.12, 0.26, 0.29, 'metal', 0xb0b2b1);
  caja(4.71, 4.78, 0, 2.12, 0.26, 0.29, 'metal', 0xb0b2b1);
  caja(3.69, 4.71, 2.05, 2.12, 0.26, 0.29, 'metal', 0xb0b2b1);
  for (const [y0, y1] of [[0.2, 0.85], [0.95, 1.4], [1.5, 1.92]]) {
    caja(3.9, 4.5, y0, y1, 0.27, 0.29, 'metal', 0xd6d8d7);
    const c = 4.2, m = (y0 + y1) / 2, h = (y1 - y0) * 0.36;
    cuad([c - 0.2, m, 0.265], [c, m - h, 0.265], [c + 0.2, m, 0.265], [c, m + h, 0.265], 'metal', 0xb4b7b6);
  }
  caja(4.62, 4.67, 0.95, 1.1, 0.23, 0.29, 'metal', 0x55585a);

  // ---------- ROOF ----------
  // low pitched fibre-cement roof behind the parapet
  const TE = 0x8a7d72;
  inclinado(0.1, 9.8, 5.62, 4.7, 6.75, 11.2, 'concreto', TE);
  inclinado(0.1, 9.8, 6.75, 11.4, 5.62, 17.95, 'concreto', TE);
  caja(0.1, 9.8, 6.68, 6.8, 11.15, 11.45, 'concreto', 0x74685f);
  for (const x of [0.1, 9.8]) {
    cuad([x, 5.6, 4.7], [x, 5.6, 17.95], [x, 6.75, 11.4], [x, 6.75, 11.2], 'ladrillo', LAD);
  }
  for (let x = 0.7; x < 9.7; x += 0.6) {
    cuad([x, 5.64, 4.7], [x + 0.05, 5.64, 4.7], [x + 0.05, 6.77, 11.2], [x, 6.77, 11.2], 'concreto', 0x6f655d);
    cuad([x, 6.77, 11.4], [x + 0.05, 6.77, 11.4], [x + 0.05, 5.64, 17.95], [x, 5.64, 17.95], 'concreto', 0x6f655d);
  }

  // ---------- PARTY WALLS ----------
  // concrete slab lines on the blank sides
  pano('izq', F, 18, 2.6, 2.85, -0.0, 'concreto', CEM);
  pano('der', F, 12, 2.7, 2.9, 10.11, 'concreto', CEM);
  pano('der', 12, 18, 2.7, 2.9, 9.91, 'concreto', CEM);

  // ---------- REAR ----------
  techo(0.15, 9.75, 18, 27.7, 3.02, 'concreto', GRIS);
  caja(0, 9.9, 3.0, 3.4, 27.7, 27.85, 'ladrillo', 0x8a5a46);
  caja(0, 0.15, 3.0, 3.4, 18, 27.7, 'ladrillo', 0x8a5a46);
  caja(9.75, 9.9, 3.0, 3.4, 18, 27.7, 'ladrillo', 0x8a5a46);
  rejilla(0.6, 9.3, 3.85, 5.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 1.2, 3.2, 1.1, 2.3, 27.85, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 6.7, 8.7, 1.1, 2.3, 27.85, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  caja(4.4, 5.4, 0, 2.15, 27.85, 27.9, 'metal', 0x6b6e6d);
}
