export const medidas = { ancho: 12.3, fondo: 19.2, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd3d6dc, BL2 = 0xc6c9cf, GRIS = 0x85888b, MARR = 0x4a2a24, OSC = 0x3a2b28;
  const CORT = 0xb4babb, VID = 0x39444a, NEG = 0x1d1f22, TECHO = 0x8b8a86;
  const F = 0.1, W = 12.2;

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.7, 0.7, 9.8, 'liso', BL);        // recessed ground floor
  caja(0, W, 2.7, 5.6, 0.32, 9.8, 'liso', BL);     // upper floor
  caja(7.72, W, 0, 5.6, 9.8, 12.25, 'liso', BL2);  // rear right wing
  caja(0, 3.48, 0, 5.6, 9.8, 19.15, 'liso', BL2);  // rear left wing

  // ---------- Front frame of the upper floor ----------
  caja(0, W, 2.7, 3.78, F, 0.75, 'liso', BL);      // spandrel
  caja(0, W, 5.2, 5.8, F, 0.4, 'liso', BL);        // parapet
  caja(0, 1.2, 3.78, 5.2, F, 0.4, 'liso', BL);     // left wall
  caja(11.9, W, 3.78, 5.2, F, 0.4, 'liso', BL);    // right wall
  caja(0, W, 5.8, 5.87, 0.03, 0.45, 'metal', GRIS); // flashing
  caja(1.15, 11.95, 3.68, 3.8, 0.0, 0.34, 'concreto', 0x6d6e6c); // sill

  // ---------- Upper ribbon window ----------
  const grupos = [
    [1.2, 1.62, 2.75, 3.9, 5.02, 5.65],
    [5.9, 6.95, 8.0, 9.05, 9.6],
    [9.95, 11.15, 11.9]
  ];
  for (const g of grupos) {
    for (let i = 0; i < g.length - 1; i++) {
      ventana('frente', g[i], g[i + 1], 3.8, 5.2, 0.32, {vidrio: CORT, marco: OSC, grosor: 0.045, saliente: 0.06});
    }
  }
  caja(5.65, 5.9, 3.8, 5.2, 0.16, 0.34, 'liso', MARR);
  caja(9.6, 9.95, 3.8, 5.2, 0.16, 0.34, 'liso', MARR);
  aviso('frente', 8.12, 8.95, 4.5, 5.1, 0.25, 'SE VENDE', {fondo: 0xd8c65a, tinta: 0x6b5a20});

  // ---------- Ground floor ----------
  caja(0, 0.45, 0, 2.7, F, 0.72, 'liso', BL);
  caja(4.05, 4.6, 0, 2.7, F, 0.72, 'liso', BL);
  caja(11.85, W, 0, 2.7, F, 0.72, 'liso', BL);
  caja(0.45, 11.85, 0, 0.12, F, 0.72, 'concreto', 0x8f8d87);

  // Garage door with glazed strip above
  caja(0.45, 4.05, 0.12, 2.02, 0.6, 0.72, 'metal', 0x50302b);
  for (let i = 1; i < 18; i++) {
    const x = 0.45 + i * 0.2;
    pano('frente', x - 0.012, x + 0.012, 0.15, 1.98, 0.59, 'liso', 0x321c19);
  }
  caja(0.45, 4.05, 2.0, 2.08, 0.55, 0.72, 'metal', MARR);
  for (let i = 0; i < 4; i++) {
    ventana('frente', 0.45 + i * 0.9, 1.35 + i * 0.9, 2.08, 2.7, 0.7, {vidrio: VID, marco: MARR, grosor: 0.05});
  }

  // Living-room windows
  ventana('frente', 4.6, 7.4, 0.95, 2.7, 0.7, {vidrio: VID, marco: OSC, grosor: 0.06, nx: 3, ny: 2});
  caja(4.6, 7.4, 0.85, 0.95, 0.58, 0.72, 'concreto', GRIS);

  // Entrance
  caja(8.0, 9.05, 0.12, 2.25, 0.62, 0.72, 'liso', MARR);
  pano('frente', 8.12, 8.93, 0.3, 1.1, 0.61, 'liso', 0x5d3830);
  pano('frente', 8.12, 8.93, 1.22, 2.12, 0.61, 'liso', 0x5d3830);
  caja(8.88, 8.94, 1.08, 1.25, 0.56, 0.62, 'metal', 0xb0a890);
  ventana('frente', 8.0, 9.05, 2.25, 2.7, 0.7, {vidrio: VID, marco: MARR, grosor: 0.05});
  ventana('frente', 9.05, 9.5, 0.12, 2.7, 0.7, {vidrio: VID, marco: MARR, grosor: 0.05, ny: 3});

  // Right window behind a white security grille
  ventana('frente', 10.0, 11.85, 0.6, 2.7, 0.7, {vidrio: VID, marco: OSC, grosor: 0.06, nx: 2});
  for (let i = 0; i <= 12; i++) {
    const x = 10.03 + i * 0.148;
    caja(x, x + 0.022, 0.55, 2.7, 0.52, 0.545, 'metal', 0xd0d2d2);
  }
  for (let j = 0; j < 5; j++) {
    const y = 0.6 + j * 0.5;
    caja(10.0, 11.85, y, y + 0.03, 0.51, 0.72, 'metal', 0xd0d2d2);
  }

  // Downpipe and meter box
  caja(0.16, 0.24, 0.1, 5.2, 0.02, 0.12, 'metal', 0xb6b9bd);
  caja(0.08, 0.4, 1.3, 1.75, 0.02, 0.12, 'metal', 0x9a9c9c);

  // ---------- Roof and parapets ----------
  techo(0.15, W - 0.15, 0.4, 9.7, 5.62, 'concreto', TECHO);
  techo(7.85, W - 0.15, 9.7, 12.1, 5.62, 'concreto', TECHO);
  techo(0.15, 3.35, 9.7, 19.0, 5.62, 'concreto', TECHO);
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, 5.58, 5.8, z0, z1, 'liso', BL2);
    caja(x0, x1, 5.8, 5.84, z0, z1, 'concreto', GRIS);
  };
  pret(0, 0.15, 0.45, 19.15);
  pret(W - 0.15, W, 0.45, 12.25);
  pret(3.48, 7.72, 9.65, 9.8);
  pret(7.72, 7.87, 9.65, 12.25);
  pret(7.87, W - 0.15, 12.1, 12.25);
  pret(3.33, 3.48, 9.65, 19.15);
  pret(0.15, 3.33, 19.0, 19.15);

  // Water tank on its masonry base
  caja(8.35, 9.75, 5.55, 6.3, 2.5, 3.9, 'concreto', 0x9b9a95);
  caja(8.2, 10.0, 6.3, 6.4, 2.35, 4.05, 'concreto', 0x55565a);
  const cx = 9.0, cz = 3.2, N = 14;
  const anillo = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)],
           [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)],
           [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  anillo(0.5, 6.4, 0.6, 7.3, NEG);
  anillo(0.64, 7.3, 0.64, 7.4, 0x2a2c30);
  anillo(0.64, 7.4, 0.12, 7.55, 0x25272a);
  caja(8.86, 9.14, 7.5, 7.58, 3.06, 3.34, 'liso', NEG);

  // TV antenna
  caja(9.78, 9.82, 6.35, 8.76, 3.18, 3.22, 'metal', 0x77797b);
  caja(9.1, 10.4, 8.6, 8.63, 3.18, 3.21, 'metal', 0x77797b);
  for (let i = 0; i < 6; i++) {
    const x = 9.14 + i * 0.24;
    caja(x, x + 0.02, 8.6, 8.62, 2.9, 3.5, 'metal', 0x77797b);
  }

  // ---------- Rear and courtyard openings ----------
  for (const y of [0.95, 3.8]) {
    ventana('fondo', 4.2, 7.0, y, y + 1.3, 9.8, {vidrio: VID, marco: OSC, nx: 3});
    ventana('fondo', 8.6, 11.3, y, y + 1.3, 12.25, {vidrio: VID, marco: OSC, nx: 3});
    ventana('fondo', 0.8, 2.7, y, y + 1.3, 19.15, {vidrio: VID, marco: OSC, nx: 2});
    ventana('der', 11.0, 13.0, y, y + 1.3, 3.48, {vidrio: VID, marco: OSC, nx: 2});
    ventana('der', 15.0, 17.0, y, y + 1.3, 3.48, {vidrio: VID, marco: OSC, nx: 2});
  }
  // Courtyard door
  caja(3.46, 3.53, 0, 2.1, 13.6, 14.5, 'liso', MARR);
}
