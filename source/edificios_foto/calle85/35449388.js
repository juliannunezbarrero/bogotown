export const medidas = { ancho: 16.1, fondo: 14.7, alto: 23 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb9b1a2, CON2 = 0xa39c8f, LAD = 0xa0664e, BLA = 0xdedcd5;
  const VID = 0x5d6b72, CORT = 0x98a0a0, MAR = 0xd2d0c8, OSC = 0x2c2d30;
  const H = 14.1;

  // ---------- Main volumes ----------
  caja(0, 15.9, 0, 4.4, 0.8, 9.0, 'concreto', CON2);
  caja(0, 15.9, 4.4, H, 0.25, 9.0, 'concreto', CON);
  caja(12.2, 15.9, 0, H, 9.0, 14.2, 'concreto', CON);

  // Oblique rear part following the lot line
  const zb = x => 11.1 - (2.1 / 12.2) * x;
  cuad([0, 0, zb(0)], [12.2, 0, 9.0], [12.2, H, 9.0], [0, H, zb(0)], 'concreto', CON);
  cuad([0, 0, 8.95], [0, 0, zb(0)], [0, H, zb(0)], [0, H, 8.95], 'concreto', CON);
  cuad([0, H, 8.95], [0, H, zb(0)], [12.2, H, 9.0], [12.2, H, 8.95], 'concreto', 0x8d8a84);

  // ---------- Roof surface and parapets ----------
  techo(0.15, 15.75, 0.4, 9.0, H + 0.02, 'concreto', 0x8d8a84);
  techo(12.35, 15.75, 9.0, 14.05, H + 0.02, 'concreto', 0x8d8a84);
  caja(0, 0.15, H, 14.5, 0.25, 11.0, 'concreto', CON2);
  caja(15.75, 15.9, H, 14.5, 0.25, 14.2, 'concreto', CON2);
  caja(12.2, 15.9, H, 14.5, 14.05, 14.2, 'concreto', CON2);
  caja(12.2, 12.35, H, 14.5, 9.0, 14.2, 'concreto', CON2);
  cuad([0, H, zb(0)], [12.2, H, 9.0], [12.2, 14.5, 9.0], [0, 14.5, zb(0)], 'concreto', CON2);

  // ---------- Main facade: slabs and cornice ----------
  caja(0, 16.1, 13.85, 14.5, -0.45, 0.4, 'concreto', 0xc4bcab);
  caja(0, 16.1, 14.5, 14.56, -0.5, 0.45, 'metal', 0x8b8780);
  for (const y of [4.4, 7.55, 10.65]) {
    caja(0, 16.0, y, y + 0.35, -0.35, 0.3, 'concreto', 0xc0b8a8);
  }

  // Three upper storeys: [spandrel base, window base, window top, storey top]
  const pisos = [
    [4.75, 5.7, 7.4, 7.55],
    [7.9, 8.8, 10.5, 10.65],
    [11.0, 12.0, 13.7, 13.85]
  ];
  const grupos = [[0.4, 3.0], [3.1, 5.7], [5.8, 8.3], [9.5, 12.4], [12.5, 15.4]];
  pisos.forEach((p, k) => {
    // brick piers
    caja(0, 0.35, p[0], p[3], 0, 0.3, 'ladrillo', LAD);
    caja(8.35, 9.45, p[0], p[3], 0, 0.3, 'ladrillo', LAD);
    caja(15.45, 15.95, p[0], p[3], 0, 0.3, 'ladrillo', LAD);
    // brick spandrels with concrete sills
    caja(0.35, 8.35, p[0], p[1] - 0.08, 0.02, 0.3, 'ladrillo', LAD);
    caja(9.45, 15.45, p[0], p[1] - 0.08, 0.02, 0.3, 'ladrillo', LAD);
    caja(0.35, 8.35, p[1] - 0.08, p[1], -0.06, 0.3, 'concreto', CON);
    caja(9.45, 15.45, p[1] - 0.08, p[1], -0.06, 0.3, 'concreto', CON);
    // continuous window bands, recessed
    grupos.forEach((g, i) => {
      const claro = k === 1 || (i + k) % 4 === 0;
      ventana('frente', g[0], g[1], p[1], p[2], 0.25,
        {vidrio: claro ? CORT : VID, marco: MAR, grosor: 0.06, nx: k === 1 ? 4 : 3, ny: 1});
    });
    // slender mullion posts between window groups
    for (const x of [3.0, 5.7, 12.4]) {
      caja(x, x + 0.1, p[1], p[3], 0.08, 0.3, 'concreto', CON);
    }
  });

  // Downpipe on the left edge
  caja(0.08, 0.2, 0, 14.0, -0.12, 0.02, 'metal', 0xb9bcbc);

  // ---------- Ground floor ----------
  for (const c of [[0, 0.35], [2.75, 3.05], [4.05, 4.35], [8.4, 9.3], [12.25, 12.6], [15.5, 15.95]]) {
    caja(c[0], c[1], 0, 4.4, 0, 0.85, 'concreto', c[0] === 8.4 ? 0x8f887c : CON);
  }
  caja(0.35, 15.5, 3.45, 4.4, 0.08, 0.85, 'concreto', 0x9b9588);

  // White barred garage gate
  pano('frente', 0.35, 2.75, 0, 3.45, 0.72, 'metal', 0x77736d);
  for (let i = 0; i <= 14; i++) {
    const x = 0.36 + i * 0.165;
    caja(x, x + 0.08, 0, 3.45, 0.45, 0.52, 'metal', BLA);
  }
  for (const y of [0.05, 1.15, 2.25, 3.32]) {
    caja(0.35, 2.75, y, y + 0.1, 0.42, 0.55, 'metal', BLA);
  }

  // Narrow entrance to the upper floors
  caja(3.05, 4.05, 0, 2.45, 0.6, 0.85, 'metal', 0x7d3b35);
  ventana('frente', 3.05, 4.05, 2.5, 3.4, 0.75, {vidrio: VID, marco: OSC, nx: 2});
  caja(3.85, 3.9, 0.95, 1.25, 0.54, 0.62, 'metal', 0xc9c6bb);

  // Shop 1: food shop with counter and dark awning
  ventana('frente', 4.35, 6.9, 1.05, 3.4, 0.75, {vidrio: 0x39434a, marco: OSC, nx: 3, ny: 2});
  ventana('frente', 6.95, 8.4, 0.05, 3.4, 0.75, {vidrio: 0x2e363b, marco: OSC, nx: 2});
  caja(4.4, 6.85, 0, 1.05, 0.2, 0.85, 'liso', 0xb5472f);
  caja(4.4, 6.85, 1.05, 1.13, 0.14, 0.85, 'metal', 0xc9c9c4);
  caja(4.4, 6.85, 0.5, 0.68, 0.17, 0.25, 'liso', 0xe0a63c);
  inclinado(4.3, 8.5, 2.85, -1.15, 3.6, 0.08, 'liso', 0x34363a);
  pano('frente', 4.3, 8.5, 2.6, 2.85, -1.15, 'liso', 0x26282b);

  // Shop 2: grey corrugated canopy
  ventana('frente', 9.3, 11.0, 0.7, 3.4, 0.75, {vidrio: 0x364047, marco: 0x55585a, nx: 2, ny: 2});
  ventana('frente', 11.05, 12.25, 0.05, 3.4, 0.75, {vidrio: 0x2b3236, marco: 0x55585a, nx: 2});
  caja(9.3, 11.0, 0, 0.7, 0.55, 0.85, 'liso', 0x4e6b52);
  inclinado(9.2, 12.35, 2.95, -1.15, 3.6, 0.08, 'metal', 0x8d9796);
  pano('frente', 9.2, 12.35, 2.83, 2.95, -1.15, 'metal', 0x737c7c);
  for (let i = 0; i < 16; i++) {
    const x = 9.23 + i * 0.2;
    inclinado(x, x + 0.06, 2.975, -1.15, 3.625, 0.08, 'metal', 0xaab2b0);
  }

  // Shop 3
  ventana('frente', 12.6, 14.2, 0.05, 3.4, 0.75, {vidrio: 0x2f383d, marco: OSC, nx: 2, ny: 2});
  ventana('frente', 14.25, 15.5, 0.7, 3.4, 0.75, {vidrio: 0x3b464c, marco: OSC, nx: 2, ny: 2});
  caja(14.25, 15.5, 0, 0.7, 0.55, 0.85, 'concreto', 0x77736b);
  inclinado(12.5, 15.7, 2.95, -1.0, 3.6, 0.08, 'liso', 0x55605e);
  pano('frente', 12.5, 15.7, 2.75, 2.95, -1.0, 'liso', 0x434d4b);

  // ---------- Rear facades ----------
  const pisosAtras = [[1.2, 2.8], [5.7, 7.2], [8.8, 10.3], [12.0, 13.4]];
  for (const [y0, y1] of pisosAtras) {
    // right rear wing
    ventana('fondo', 12.7, 13.9, y0, y1, 14.2, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 14.3, 15.4, y0, y1, 14.2, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', 10.6, 12.4, y0, y1, 12.2, {vidrio: VID, marco: MAR, nx: 3});
    // windows on the oblique wall
    for (const x of [1.2, 4.0, 6.8, 9.3]) {
      const x1 = x + 1.7;
      const q = (a0, a1, b0, b1, d, m, c) => cuad(
        [a0, b0, zb(a0) + d], [a1, b0, zb(a1) + d],
        [a1, b1, zb(a1) + d], [a0, b1, zb(a0) + d], m, c);
      q(x - 0.07, x1 + 0.07, y0 - 0.07, y1 + 0.07, 0.025, 'metal', MAR);
      q(x, x + 0.82, y0, y1, 0.05, 'vidrio', VID);
      q(x + 0.88, x1, y0, y1, 0.05, 'vidrio', VID);
    }
  }
  // Floor bands on the rear wing
  for (const y of [4.4, 7.55, 10.65]) {
    caja(12.2, 15.9, y, y + 0.25, 14.15, 14.24, 'concreto', CON2);
  }

  // ---------- White rooftop room, set back ----------
  caja(5.9, 9.3, H, 16.7, 4.2, 8.2, 'liso', BLA);
  caja(5.75, 9.45, 16.7, 16.88, 4.0, 8.35, 'concreto', 0xc9c7c0);
  ventana('frente', 6.1, 9.1, 15.3, 16.4, 4.2, {vidrio: VID, marco: 0xf0efea, nx: 5});
  ventana('izq', 5.0, 7.4, 15.3, 16.4, 5.9, {vidrio: VID, marco: 0xf0efea, nx: 3});
  caja(9.27, 9.33, H, 16.1, 4.6, 5.4, 'metal', 0x6d6f70);
  // Low service block and vents
  caja(1.4, 3.0, H, 15.0, 5.5, 7.2, 'concreto', CON2);
  caja(13.2, 14.6, H, 15.2, 6.2, 7.8, 'concreto', CON2);

  // ---------- Red and white lattice mast ----------
  const tx = 9.75, tz = 6.6, w = 0.5, g = 0.06;
  caja(tx - 0.15, tx + w + 0.15, H, 14.35, tz - 0.15, tz + w + 0.15, 'concreto', CON2);
  const base = 14.35, paso = 0.75;
  for (let i = 0; i < 10; i++) {
    const y0 = base + i * paso, y1 = y0 + paso;
    const c = Math.floor(i / 2) % 2 ? 0xd8d6d2 : 0xa84f45;
    for (const dx of [0, w - g]) for (const dz of [0, w - g]) {
      caja(tx + dx, tx + dx + g, y0, y1, tz + dz, tz + dz + g, 'metal', c);
    }
    for (const dz of [0, w - g]) {
      caja(tx, tx + w, y1 - 0.05, y1, tz + dz, tz + dz + g, 'metal', c);
      const a = i % 2 ? y1 : y0, b = i % 2 ? y0 : y1;
      const s = i % 2 ? -0.06 : 0.06;
      cuad([tx, a, tz + dz + 0.03], [tx + w, b - s, tz + dz + 0.03],
        [tx + w, b, tz + dz + 0.03], [tx, a + s, tz + dz + 0.03], 'metal', c);
    }
    for (const dx of [0, w - g]) {
      caja(tx + dx, tx + dx + g, y1 - 0.05, y1, tz, tz + w, 'metal', c);
    }
  }
  // Mast tip and small antennas
  caja(tx, tx + w, 21.79, 21.87, tz, tz + w, 'metal', 0xb8b8b4);
  caja(tx + 0.22, tx + 0.28, 21.85, 23, tz + 0.22, tz + 0.28, 'metal', 0xb8b8b4);
  caja(tx - 0.4, tx + 0.9, 20.9, 20.96, tz, tz + 0.06, 'metal', 0xb8b8b4);
  caja(tx - 0.4, tx - 0.33, 20.6, 21.5, tz, tz + 0.06, 'metal', 0xd8d6d2);
  caja(tx + 0.83, tx + 0.9, 20.6, 21.5, tz, tz + 0.06, 'metal', 0xd8d6d2);
}
