export const medidas = { ancho: 17.0, fondo: 17.7, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xd9682c, NAR2 = 0xc75a22, BLA = 0xe6e6e3, SOF = 0xd2d2ce, GRIS = 0xb5b3ac;
  const BEI = 0xc9c5b8, MURO = 0x8f897e, PISO = 0x77716a, ESC = 0xc79f72, ESC2 = 0xa98258;
  const PIZ = 0x57555a, PIZ2 = 0x6a686c, OSC = 0x30282a, MARCO = 0xdcdcd8, VID = 0x5d6f78;
  const F = 1.5;    // raised floor level
  const S = 5.5;    // canopy soffit
  const T = 6.8;    // top of fascia

  // ---------- MAIN VOLUMES ----------
  caja(8.5, 17, 0, 6.4, 6.2, 17.7, 'liso', BLA);
  caja(0, 8.5, 0, 6.2, 7.7, 14.6, 'liso', BLA);
  techo(8.7, 16.8, 6.4, 17.5, 6.42, 'concreto', 0x8b8984);
  techo(0.2, 8.4, 7.9, 14.4, 6.22, 'concreto', 0x8b8984);
  // rear parapets
  caja(8.5, 8.7, 6.4, T, 6.2, 17.7, 'liso', BLA);
  caja(16.8, 17, 6.4, T, 6.2, 17.7, 'concreto', GRIS);
  caja(8.7, 16.8, 6.4, T, 17.5, 17.7, 'liso', BLA);
  caja(0, 0.2, 6.2, T, 7.7, 14.6, 'liso', BLA);
  caja(0.2, 8.5, 6.2, T, 14.4, 14.6, 'liso', BLA);
  // rooftop equipment
  caja(11, 12.4, 6.4, 7.2, 12, 13.2, 'metal', 0xa7aaab);
  caja(13.4, 14.3, 6.4, 7.1, 12.2, 13.1, 'metal', 0x9a9d9e);

  // ---------- FRONT CANOPY ----------
  caja(8.5, 17, S, T, 0, 0.3, 'liso', NAR);
  caja(8.5, 8.75, S, T, 0.3, 6.2, 'liso', NAR);
  caja(16.75, 17, S, T, 0.3, 6.2, 'concreto', GRIS);
  caja(8.75, 16.75, S, 6.4, 0.3, 6.2, 'liso', SOF);
  techo(8.75, 16.75, 0.3, 6.2, 6.42, 'concreto', 0x8b8984);
  caja(8.5, 17, T, T + 0.05, -0.03, 0.33, 'metal', 0x6b4a38);
  // panel joints on the fascia
  for (const x of [11.7, 14.3]) pano('frente', x, x + 0.025, S, T, -0.008, 'liso', NAR2);
  // recessed-looking downlights in the soffit
  for (const x of [9.9, 11.6, 13.7, 15.8]) {
    caja(x - 0.3, x + 0.3, S - 0.04, S + 0.02, 1.0, 1.3, 'metal', 0x4a4a48);
    caja(x - 0.3, x + 0.3, S - 0.04, S + 0.02, 3.8, 4.1, 'metal', 0x4a4a48);
  }

  // ---------- QBANO SIGN ----------
  aviso('frente', 8.72, 9.62, 5.62, 6.7, -0.03, 'Q', { fondo: NAR, tinta: 0xf3b52a });
  aviso('frente', 9.62, 10.08, 5.95, 6.58, -0.03, 'B', { fondo: NAR, tinta: 0x2f8a4c });
  aviso('frente', 10.08, 10.54, 5.95, 6.58, -0.03, 'A', { fondo: NAR, tinta: 0xb3203a });
  aviso('frente', 10.54, 11.0, 5.95, 6.58, -0.03, 'N', { fondo: NAR, tinta: 0x3b5fa8 });
  aviso('frente', 11.0, 11.46, 5.95, 6.58, -0.03, 'O', { fondo: NAR, tinta: 0xf1eee6 });
  aviso('frente', 10.2, 11.46, 5.63, 5.93, -0.03, 'Delicioso!', { fondo: NAR, tinta: 0xffffff });

  // floodlight on the right corner of the roof
  caja(16.3, 16.38, T, 7.05, 0.1, 0.18, 'metal', 0x333333);
  caja(16.05, 16.65, 7.0, 7.38, -0.05, 0.25, 'metal', 0x3b3b3b);
  pano('frente', 16.1, 16.6, 7.05, 7.33, -0.07, 'vidrio', 0x8d9498);

  // ---------- RIGHT PARTY WALL ----------
  caja(16.6, 17, 0, S, 0.05, 6.2, 'liso', BEI);

  // ---------- RAISED FLOOR AND STAIRS ----------
  caja(8.5, 16.6, 0, F, 2.9, 6.2, 'concreto', PISO);
  const n = 9;
  for (let i = 0; i < n; i++) {
    const y = (i + 1) * F / n, z = 0.2 + i * 0.3;
    caja(8.85, 12.2, 0, y, z, 2.9, 'liso', ESC);
    pano('frente', 8.85, 12.2, y - 0.035, y - 0.005, z - 0.01, 'liso', ESC2);
  }
  // low wall flanking the stairs
  caja(8.5, 8.85, 0, 1.7, 0.1, 3.1, 'concreto', MURO);
  caja(8.5, 8.85, 1.7, 1.75, 0.08, 3.12, 'liso', 0x6e6961);

  // ---------- TIERED SLATE PLANTERS ----------
  caja(12.2, 16.6, 0, 0.42, 0.05, 0.3, 'concreto', PIZ);
  caja(12.2, 16.6, 0, 0.36, 0.3, 1.4, 'liso', 0x4a4030);
  caja(12.2, 12.45, 0, 1.0, 0.3, 2.9, 'concreto', PIZ);
  caja(12.45, 15.1, 0, 0.95, 1.4, 2.3, 'concreto', PIZ);
  caja(12.45, 15.1, 0, 1.95, 2.3, 2.9, 'concreto', PIZ);
  caja(15.1, 16.6, 0, 0.9, 0.75, 1.3, 'concreto', PIZ);
  caja(15.1, 16.6, 0, 1.5, 1.3, 1.9, 'concreto', PIZ);
  caja(15.1, 16.6, 0, 2.05, 1.9, 2.9, 'concreto', PIZ);
  caja(12.2, 16.6, F, 1.95, 2.9, 3.3, 'concreto', PIZ);
  // tile joints on the slate walls
  for (const y of [0.45, 0.88]) pano('frente', 15.1, 16.6, y - 0.02, y, 0.74, 'liso', PIZ2);
  pano('frente', 15.1, 16.6, 1.18, 1.2, 1.29, 'liso', PIZ2);
  pano('frente', 15.1, 16.6, 1.76, 1.78, 1.89, 'liso', PIZ2);
  pano('frente', 12.45, 15.1, 1.42, 1.44, 2.29, 'liso', PIZ2);
  // planting that belongs to the entrance
  const verdes = [0x5f7a3e, 0x7f9456, 0x4c6a34];
  for (let i = 0; i < 26; i++) {
    const a = i * 2.39996, r = 0.35 + (i % 5) * 0.13, h = 2.35 - (i % 5) * 0.24;
    const cx = 13.8, cz = 1.05, dx = Math.cos(a), dz = Math.sin(a);
    const w = 0.045;
    cuad([cx - dz * w, 0.33, cz + dx * w], [cx + dz * w, 0.33, cz - dx * w],
         [cx + dx * r + dz * 0.012, h, cz + dz * r - dx * 0.012],
         [cx + dx * r - dz * 0.012, h, cz + dz * r + dx * 0.012], 'liso', verdes[i % 3]);
  }
  for (let i = 0; i < 9; i++) {
    const x = 12.5 + i * 0.44;
    caja(x, x + 0.36, 0.3, 0.55 + (i % 3) * 0.08, 0.32, 0.65, 'liso', verdes[i % 3]);
  }

  // ---------- COLUMNS ----------
  const col = (x, z, y0) => caja(x - 0.12, x + 0.12, y0, S, z - 0.12, z + 0.12, 'liso', BLA);
  col(9.25, 3.1, F);
  col(14.6, 3.1, 1.95);
  col(10.8, 4.8, F);
  col(15.6, 4.7, F);

  // ---------- RECESSED SHOPFRONT ----------
  ventana('frente', 8.75, 10.4, F + 0.45, 5.3, 6.2, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  ventana('frente', 10.5, 12.25, F + 0.03, 4.0, 6.2, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 10.5, 12.25, 4.08, 5.3, 6.2, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 12.4, 16.5, F + 0.1, 5.3, 6.2, { vidrio: 0x3c4448, marco: 0x55504c, nx: 4 });
  pano('frente', 8.75, 10.4, F + 0.3, F + 0.42, 6.18, 'liso', 0xe2b13c);
  // food posters on the glass
  pano('frente', 8.85, 9.5, 2.1, 3.3, 6.12, 'liso', 0x55703c);
  pano('frente', 9.65, 10.3, 2.1, 3.3, 6.12, 'liso', 0x6d8a45);
  pano('frente', 8.98, 9.37, 2.4, 2.85, 6.11, 'liso', 0xc3cc84);
  pano('frente', 9.78, 10.17, 2.55, 3.0, 6.11, 'liso', 0xc3cc84);

  // dark louvre screen in front of the dining room
  for (const x of [12.3, 13.35, 14.4, 15.45, 16.5])
    caja(x, x + 0.08, F, S, 5.2, 5.3, 'metal', OSC);
  for (let i = 0; i < 27; i++) {
    const y = 1.6 + i * 0.144;
    caja(12.3, 16.6, y, y + 0.085, 5.14, 5.2, 'liso', i % 2 ? 0x3d3031 : 0x46383a);
  }

  // ---------- LEFT WING (set back): fascia, logo wall, gate ----------
  caja(0, 8.5, S, T, 6.1, 6.35, 'liso', NAR);
  caja(0, 8.5, S, 6.2, 6.35, 7.7, 'liso', SOF);
  techo(0, 8.5, 6.35, 7.9, 6.22, 'concreto', 0x8b8984);
  caja(0, 8.5, T, T + 0.05, 6.1, 6.38, 'metal', 0x6b4a38);
  caja(0, 3.2, 0, S, 6.2, 7.7, 'liso', 0xeeeeec);
  aviso('frente', 0.8, 2.4, 3.5, 5.1, 6.17, 'Q', { fondo: 0xeeeeec, tinta: 0x77787a });
  aviso('frente', 0.4, 2.8, 2.95, 3.35, 6.17, 'BIENVENIDOS', { fondo: 0xeeeeec, tinta: 0x55575a });
  aviso('frente', 1.1, 2.1, 1.75, 2.75, 6.17, 'P', { fondo: 0x7fb83c, tinta: 0xffffff });
  aviso('frente', 0.7, 2.5, 1.2, 1.65, 6.17, 'Parking', { fondo: 0xeeeeec, tinta: 0x7fb83c });
  // white slatted vehicle gate
  for (const x of [3.2, 5.75, 8.3]) caja(x, x + 0.12, 0, 2.5, 6.4, 6.52, 'metal', 0xd5d7d7);
  for (let i = 0; i < 14; i++) {
    const y = 0.1 + i * 0.17;
    caja(3.2, 8.42, y, y + 0.13, 6.36, 6.42, 'metal', 0xe9ebeb);
  }
  ventana('frente', 3.7, 8.1, 3.1, 4.9, 7.7, { vidrio: VID, marco: MARCO, nx: 4 });

  // ---------- BACK ----------
  rejilla(8.9, 16.6, 1.8, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.8, y1 - 0.4, 17.7, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.35, margenY: 0 });
  rejilla(0.4, 8.0, 2.2, 4.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.3, 14.6, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.4, margenY: 0 });
  // side walls: blank party walls with a dark base course
  pano('izq', 7.7, 14.6, 0, 0.4, -0.0 + 0.0, 'concreto', GRIS);
}
