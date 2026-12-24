export const medidas = { ancho: 18.1, fondo: 28.7, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e3, W2 = 0xd6d6d2, SOF = 0xc4c4c0, FR = 0x3a332e, GL = 0x65737a, GL2 = 0x3d474c;
  const BR = 0x74503d, BR2 = 0x5c3d30, ROOF = 0x8d8b86, DK = 0x1d1d1f, MET = 0xb4b6b6;
  const Y1 = 4.5, H = 2.6, TOP = 15.1, PAR = 15.65;
  const sof = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', SOF);
  // window with main panes and a low strip, plus projecting sill
  const win = (a0, a1, b, p, nx, vidrio) => {
    ventana('frente', a0, a1, b + 0.95, b + 2.35, p, { vidrio: vidrio || GL, marco: FR, nx: nx, ny: 1 });
    ventana('frente', a0, a1, b + 0.6, b + 0.95, p, { vidrio: GL2, marco: FR, nx: Math.max(1, Math.round(nx / 2)), ny: 1 });
    caja(a0 - 0.03, a1 + 0.03, b + 0.54, b + 0.6, p - 0.09, p + 0.05, 'liso', FR);
  };

  // ---------- GROUND FLOOR ----------
  caja(0.1, 3.3, 1.9, Y1, 1.9, 12, 'liso', W);
  caja(0.1, 3.3, 0, 1.9, 2.7, 12, 'liso', DK);
  sof(0.1, 3.3, 1.9, 2.7, 1.9);
  caja(3.3, 9.3, 0, Y1, 1.9, 12, 'liso', W);
  caja(9.3, 12.5, 0, Y1, 3.0, 12, 'liso', W);
  caja(12.5, 18, 0, Y1, 1.9, 12, 'liso', W);
  caja(0.1, 0.25, 0, 1.9, 1.9, 2.7, 'liso', W);

  // garage door with white horizontal slats
  for (let i = 0; i < 11; i++) {
    const y = 0.1 + i * 0.16;
    caja(0.3, 3.15, y, y + (i % 3 === 0 ? 0.05 : 0.09), 2.64, 2.71, 'metal', 0xdededb);
  }
  caja(1.68, 1.74, 0, 1.88, 2.61, 2.71, 'metal', DK);

  // ground windows with security grilles
  const grille = (a0, a1) => {
    ventana('frente', a0, a1, 2.1, 4.15, 1.9, { vidrio: 0x2c3336, marco: FR, nx: 3, ny: 1 });
    baranda('frente', a0, a1, 2.1, 1.8, { alto: 2.05, color: 0xc4c2b8, cada: 0.16 });
    for (let k = 1; k < 4; k++)
      caja(a0, a1, 2.1 + k * 0.51, 2.125 + k * 0.51, 1.78, 1.91, 'metal', 0xc4c2b8);
  };
  grille(0.2, 1.1);
  grille(3.4, 5.6);
  grille(6.2, 8.5);
  caja(5.75, 6.05, 1.5, Y1, 1.8, 1.95, 'liso', W);
  ventana('frente', 12.7, 13.4, 2.0, 4.1, 1.9, { vidrio: GL, marco: FR, nx: 1, ny: 2 });
  ventana('frente', 13.75, 14.15, 3.55, 4.0, 1.9, { vidrio: GL2, marco: FR });
  ventana('frente', 14.9, 17.7, 2.0, 4.1, 1.9, { vidrio: GL, marco: FR, nx: 4, ny: 1 });

  // entrance: wooden doors, side glass, pier
  caja(9.45, 11.45, 1.5, 4.2, 2.9, 3.05, 'liso', 0x3b2219);
  ventana('frente', 9.55, 10.0, 1.65, 4.05, 2.9, { vidrio: 0x33302e, marco: 0x4a2a1e, nx: 1, ny: 4 });
  caja(10.1, 10.7, 1.55, 4.05, 2.84, 2.92, 'liso', 0x5a3021);
  caja(10.76, 11.36, 1.55, 4.05, 2.84, 2.92, 'liso', 0x5a3021);
  caja(10.6, 10.64, 2.3, 3.0, 2.78, 2.86, 'metal', MET);
  caja(10.82, 10.86, 2.3, 3.0, 2.78, 2.86, 'metal', MET);
  caja(11.75, 12.5, 1.5, Y1, 1.9, 3.0, 'liso', W);

  // ---------- BRICK PLANTERS AND STAIR ----------
  caja(3.3, 9.9, 0, 1.5, -1.45, 1.95, 'ladrillo', BR);
  techo(3.45, 9.75, -1.3, 1.9, 1.52, 'concreto', 0xb9b6b0);
  caja(3.3, 9.9, 1.5, 1.56, -1.45, -1.3, 'ladrillo', BR2);
  caja(3.3, 3.45, 1.5, 1.56, -1.3, 1.9, 'ladrillo', BR2);
  caja(9.75, 9.9, 1.5, 1.56, -1.3, 1.4, 'ladrillo', BR2);
  caja(12.2, 18, 0, 1.2, -1.45, 1.95, 'ladrillo', BR);
  techo(12.35, 17.9, -1.3, 1.9, 1.22, 'concreto', 0xb9b6b0);
  caja(12.2, 18, 1.2, 1.26, -1.45, -1.3, 'ladrillo', BR2);
  caja(12.2, 12.35, 1.2, 1.26, -1.3, 1.9, 'ladrillo', BR2);
  pano('frente', 9.2, 9.6, 0.35, 0.85, -1.47, 'metal', DK);
  caja(9.3, 12.5, 0, 1.5, 1.38, 3.05, 'ladrillo', 0x7a5b4c);
  for (let i = 0; i < 9; i++) {
    const z = -1.48 + i * 0.32;
    caja(9.9, 12.2, 0, (i + 1) * 1.5 / 9, z, 1.4, 'ladrillo', i % 2 ? 0x7a5b4c : 0x705244);
  }
  for (const x of [9.98, 12.1]) {
    for (let k = 0; k < 4; k++) {
      const z = -1.4 + k * 0.92, y = 0.17 + k * 0.44;
      caja(x - 0.02, x + 0.02, Math.max(0, y - 0.15), y + 0.9, z, z + 0.04, 'metal', MET);
    }
    for (let r = 0; r < 4; r++) {
      const d = 0.24 + r * 0.21;
      cuad([x, 0.17 + d, -1.4], [x, 1.49 + d, 1.36], [x, 1.53 + d, 1.36], [x, 0.21 + d, -1.4], 'metal', MET);
    }
  }
  baranda('frente', 8.7, 9.9, 1.5, 1.4, { alto: 0.9, color: MET, cada: 0.3 });

  // ---------- UPPER FRONT MASSES ----------
  // A: left projecting bay, stepped above the first upper floor
  caja(0.1, 1.5, Y1, 7.6, 0.02, 12, 'liso', W);
  caja(0.1, 0.75, 7.6, TOP, 0.02, 12, 'liso', W);
  caja(0.75, 1.5, 7.6, TOP, 0.6, 12, 'liso', W);
  // B: recessed bay
  caja(1.5, 4.0, Y1, TOP, 1.0, 12, 'liso', W);
  // C, D, E: facade stepping back to the right
  caja(4.0, 9.2, Y1, TOP, 0.5, 12, 'liso', W);
  caja(9.2, 12.0, Y1, TOP, 0.8, 12, 'liso', W);
  caja(12.0, 15.5, Y1, TOP, 1.1, 12, 'liso', W);
  // F: right bay, projecting from the second upper floor
  caja(15.5, 18, Y1, 7.2, 1.1, 12, 'liso', W);
  caja(15.5, 18, 7.2, TOP, 0.5, 12, 'liso', W);
  sof(15.5, 18, 0.5, 1.1, 7.2);
  // oblique return between B and C
  cuad([3.7, Y1, 1.0], [4.0, Y1, 0.5], [4.0, PAR, 0.5], [3.7, PAR, 1.0], 'liso', W2);
  cuad([3.7, Y1, 1.0], [4.0, Y1, 0.5], [4.0, Y1, 1.0], [3.7, Y1, 1.0], 'liso', SOF);
  cuad([3.7, PAR, 1.0], [4.0, PAR, 0.5], [4.0, PAR, 1.0], [3.7, PAR, 1.0], 'liso', W);
  // overhang soffits
  sof(0.1, 1.5, 0.02, 1.9, Y1);
  sof(1.5, 4.0, 1.0, 1.9, Y1);
  sof(4.0, 9.2, 0.5, 1.9, Y1);
  sof(9.2, 12.0, 0.8, 3.0, Y1);
  sof(12.0, 18, 1.1, 1.9, Y1);
  // entrance canopy
  caja(9.2, 13.0, 4.35, 4.8, -0.5, 1.95, 'liso', W);
  sof(9.2, 13.0, -0.5, 1.95, 4.35);
  caja(5.85, 6.1, 4.36, 4.5, 1.6, 1.8, 'metal', DK);

  // ---------- UPPER WINDOWS ----------
  // A: corner window on the first upper floor
  win(0.15, 1.46, Y1, 0.02, 2, 0x7d8890);
  ventana('der', 0.08, 0.92, Y1 + 0.6, Y1 + 2.35, 1.5, { vidrio: GL, marco: FR, nx: 1, ny: 1 });
  // brick flower box on the ledge
  for (let k = 0; k < 4; k++)
    caja(0.78 + k * 0.175, 0.93 + k * 0.175, 7.6, 7.8, 0.06, 0.26, 'ladrillo', 0x9a5f45);
  for (let f = 1; f < 4; f++) {
    const b = Y1 + f * H;
    ventana('frente', 0.14, 0.68, b + 0.65, b + 2.3, 0.02, { vidrio: 0x7d8890, marco: FR });
    ventana('frente', 0.85, 1.42, b + 0.75, b + 2.3, 0.6, { vidrio: GL2, marco: FR, nx: 1, ny: 1 });
  }
  // B: flush first floor, framed deep recesses above
  win(1.55, 3.65, Y1, 1.0, 3);
  caja(1.5, 3.7, 7.0, 7.7, 0.6, 1.02, 'liso', W);
  for (let f = 1; f < 4; f++) {
    const b = Y1 + f * H;
    const top = f === 3 ? PAR : b + H + 0.6;
    caja(1.5, 3.7, b + 2.4, top, 0.6, 1.02, 'liso', W);
    sof(1.5, 3.7, 0.6, 1.0, b + 2.4);
    caja(3.5, 3.7, b + 0.6, b + 2.4, 0.6, 1.02, 'liso', W);
    ventana('frente', 1.55, 3.48, b + 1.05, b + 2.38, 1.0, { vidrio: GL, marco: 0x2b2a2a, nx: 2, ny: 1, grosor: 0.09 });
    ventana('frente', 1.55, 3.48, b + 0.62, b + 1.05, 1.0, { vidrio: GL2, marco: 0x2b2a2a, nx: 1, ny: 1 });
  }
  // C, D, E
  for (let f = 0; f < 4; f++) {
    const b = Y1 + f * H;
    win(5.95, 8.85, b, 0.5, 4, 0x7b858a);
    win(9.5, 11.85, b, 0.8, 4, 0x7b858a);
    if (f === 3) win(12.4, 13.8, b, 1.1, 2);
    else win(12.4, 15.05, b, 1.1, f === 1 ? 3 : 4, 0x828c90);
  }
  // F
  ventana('frente', 16.1, 17.9, Y1 + 0.6, Y1 + 2.4, 1.1, { vidrio: 0x8a9294, marco: FR, nx: 3, ny: 1 });
  ventana('frente', 15.95, 17.9, Y1 + H + 0.7, Y1 + H + 2.35, 0.5, { vidrio: GL, marco: FR, nx: 3, ny: 1 });
  win(16.75, 17.9, Y1 + 2 * H, 0.5, 2, 0x828c90);
  win(16.75, 17.9, Y1 + 3 * H, 0.5, 2, 0x828c90);
  // dark expansion joint
  caja(15.42, 15.5, Y1, PAR, 1.05, 1.15, 'liso', 0x3a3a38);

  // ---------- MIDDLE AND BACK VOLUMES ----------
  caja(4.65, 13.4, 0, TOP, 12, 17.2, 'liso', W2);
  caja(0.15, 17.95, 0, TOP, 17.2, 28.55, 'liso', W);

  // light-well windows
  for (let f = 0; f < 5; f++) {
    const b = f === 0 ? 1.7 : Y1 + (f - 1) * H;
    ventana('izq', 13.2, 15.8, b + 0.8, b + 2.3, 4.65, { vidrio: GL, marco: FR, nx: 3, ny: 1 });
    ventana('der', 13.2, 15.8, b + 0.8, b + 2.3, 13.4, { vidrio: GL, marco: FR, nx: 3, ny: 1 });
    for (const a of [1.3, 14.6]) {
      ventana('fondo', a, a + 2.1, b + 0.8, b + 2.3, 12, { vidrio: GL, marco: FR, nx: 2, ny: 1 });
      ventana('frente', a, a + 2.1, b + 0.8, b + 2.3, 17.2, { vidrio: GL, marco: FR, nx: 2, ny: 1 });
    }
    // rear facade
    rejilla(0.6, 17.5, b + 0.7, b + 2.35, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 28.55, { vidrio: GL, marco: FR, nx: 4, ny: 1 });
    }, { margenX: 0.4, margenY: 0 });
  }

  // ---------- ROOF AND PARAPETS ----------
  techo(0.2, 17.9, 1.2, 11.9, TOP + 0.02, 'concreto', ROOF);
  techo(4.7, 13.3, 11.9, 17.3, TOP + 0.02, 'concreto', ROOF);
  techo(0.3, 17.8, 17.3, 28.4, TOP + 0.02, 'concreto', ROOF);
  const pp = (x0, x1, z0, z1) => caja(x0, x1, TOP, PAR, z0, z1, 'liso', W);
  pp(0.1, 0.75, 0.02, 0.22);
  pp(0.55, 0.75, 0.22, 0.8);
  pp(0.75, 1.5, 0.6, 0.8);
  pp(4.0, 9.2, 0.5, 0.7);
  pp(9.0, 9.2, 0.7, 1.0);
  pp(9.2, 12.0, 0.8, 1.0);
  pp(11.8, 12.0, 1.0, 1.3);
  pp(12.0, 15.5, 1.1, 1.3);
  pp(15.5, 18, 0.5, 0.7);
  pp(15.5, 15.7, 0.7, 1.3);
  pp(0.1, 0.3, 0.22, 12);
  pp(17.8, 18, 0.7, 12);
  pp(0.3, 4.65, 11.8, 12);
  pp(13.4, 17.8, 11.8, 12);
  pp(4.65, 4.85, 12, 17.2);
  pp(13.2, 13.4, 12, 17.2);
  pp(0.15, 4.85, 17.2, 17.4);
  pp(13.2, 17.95, 17.2, 17.4);
  pp(0.15, 0.35, 17.4, 28.35);
  pp(17.75, 17.95, 17.4, 28.35);
  pp(0.15, 17.95, 28.35, 28.55);

  // chimney
  caja(11.0, 12.6, TOP, 17.1, 2.6, 3.6, 'liso', W);
  caja(11.1, 12.5, 17.1, 17.22, 2.7, 3.5, 'liso', DK);
  caja(10.95, 12.65, 17.22, 17.36, 2.55, 3.65, 'liso', W2);
  // stair and lift head
  caja(7.2, 10.8, TOP, 17.3, 12.8, 16.4, 'liso', W2);
  techo(7.3, 10.7, 12.9, 16.3, 17.32, 'concreto', ROOF);
  pano('frente', 8.4, 9.3, TOP + 0.02, 17.1, 12.78, 'metal', 0x6d6f70);
}
