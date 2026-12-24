export const medidas = { ancho: 22.1, fondo: 22.8, alto: 40 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xb0a99b, CL = 0xc0b9aa, CD = 0x8d8679, DK = 0x5f594f, BG = 0xb5ab94;
  const LA = 0xa8623f, NG = 0x23262b, NG2 = 0x343940, VD = 0x2a3034;
  const H0 = 5.2, H = 2.9, N = 12;
  const Y = k => H0 + H * k;
  const top = Y(N - 1);

  // ---------- base and inner mass ----------
  caja(4.3, 16, 0, 0.08, 0.05, 6, 'concreto', CD);
  caja(0.1, 4.6, 0, 0.08, 1.8, 2.6, 'concreto', CD);
  caja(15.9, 22, 0, 0.08, 1.75, 6, 'concreto', CD);
  caja(4.6, 16.2, 0, top - 0.35, 6, 21.3, 'concreto', DK);
  // low rear volumes
  caja(0.1, 4.6, 0, H0, 14.8, 22.7, 'concreto', CD);
  caja(16.2, 21.9, 0, H0, 14.8, 22.7, 'concreto', CD);
  caja(4.6, 16.2, 0, 3.2, 21.3, 22.7, 'concreto', CD);
  for (let i = 0; i < 6; i++) {
    const a = 1.2 + i * 3.6;
    ventana('fondo', a, a + 1.6, 1, 2.4, 22.7, {vidrio: VD, marco: 0x55585a});
  }

  // ---------- tower slabs and front balconies ----------
  for (let k = 0; k < N; k++) {
    const y = Y(k);
    const xl = k < 2 ? 5.0 : (k > 8 ? 4.4 : 3.5);
    caja(xl, 18.9, y - 0.35, y, 1.5, 21.5, 'concreto', C);
    // balcony tray with its edge beam
    caja(6.0, 15.8, y - 0.3, y - 0.02, 0.35, 1.5, 'concreto', CD);
    caja(6.0, 15.8, y - 0.42, y + 0.12, 0.1, 0.35, 'concreto', CL);
    // paired beam ends at each side
    [6.0, 7.15, 14.35, 15.45].forEach(x => {
      caja(x - 0.02, x + 0.37, y - 0.5, y + 0.36, 0.02, 1.52, 'concreto', CL);
    });
    // dark beams under the slab
    if (k > 0) {
      caja(7, 14.6, y - 0.6, y - 0.35, 3.6, 3.95, 'concreto', CD);
      caja(10.6, 10.95, y - 0.6, y - 0.35, 1.6, 6, 'concreto', CD);
    }
  }

  // ---------- main columns ----------
  caja(5.35, 6.85, 0, top, 1.42, 2.5, 'concreto', CL);
  caja(14.7, 16.0, 0, top, 1.42, 2.5, 'concreto', CL);
  [1.6, 6.4, 11.8, 16.4, 20.4].forEach(z => {
    caja(18.0, 18.85, 0, top - 0.35, z, z + 0.95, 'concreto', C);
  });

  // ---------- open storeys: partitions and recessed panes ----------
  for (let k = 0; k < N - 1; k++) {
    const y = Y(k), t = y + H - 0.35;
    ventana('frente', 8.6, 10.5, y + 0.05, y + 2.3, 6, {vidrio: VD, marco: 0x6c675e});
    ventana('frente', 11.4, 13.7, y + 0.05, y + 2.3, 6, {vidrio: VD, marco: 0x6c675e});
    if (k > 1) pano('frente', 4.7, 6.6, y, t, 5.97, 'concreto', BG);
    if (k < 3) {
      caja(8.2, 8.4, y, t, 1.9, 6, 'concreto', BG);
      caja(8.16, 8.44, y, t, 1.7, 1.9, 'ladrillo', LA);
    }
    // right flank of the tower
    if (k > 1) {
      caja(16.2, 18.4, y, t, 9, 9.2, 'concreto', BG);
      caja(16.2, 18.4, y, t, 17.8, 18, 'concreto', BG);
    }
    ventana('der', 10.2, 11.6, y + 0.8, y + 2.2, 16.2, {vidrio: VD, marco: 0x6c675e});
    ventana('der', 13.4, 15.6, y + 0.8, y + 2.2, 16.2, {vidrio: VD, marco: 0x6c675e});
    // rear facade
    rejilla(5, 16, y + 0.8, y + 2.2, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 21.3, {vidrio: VD, marco: 0x77736a, nx: 2});
    }, {margenX: 0.5, margenY: 0});
    caja(16.2, 18.8, y, y + 0.9, 21.15, 21.4, 'concreto', C);
  }

  // second storey: brick rooms and the steel frame
  caja(11.2, 14.7, H0, Y(1) - 0.35, 4.2, 4.4, 'ladrillo', LA);
  caja(11.1, 11.3, H0, Y(1) - 0.35, 1.7, 4.4, 'ladrillo', LA);
  caja(13.1, 13.3, H0, Y(1) - 0.35, 1.7, 4.2, 'ladrillo', LA);
  caja(8.6, 8.68, H0, Y(1) - 0.35, 1.52, 1.6, 'metal', 0x3a3e42);
  caja(11.0, 11.08, H0, Y(1) - 0.35, 1.52, 1.6, 'metal', 0x3a3e42);
  caja(8.68, 11.0, H0 + 0.02, H0 + 0.1, 1.52, 1.6, 'metal', 0x3a3e42);
  caja(8.68, 11.0, Y(1) - 0.43, Y(1) - 0.35, 1.52, 1.6, 'metal', 0x3a3e42);
  // brick rubble and infill visible on upper floors
  caja(9, 10.6, Y(4), Y(4) + 0.4, 1.8, 2.6, 'ladrillo', LA);
  caja(10.6, 12.4, Y(5), Y(5) + 0.4, 1.8, 2.6, 'ladrillo', LA);

  // ---------- ground floor behind the hoarding ----------
  caja(6.85, 8.7, 0, H0 - 0.35, 1.7, 1.95, 'ladrillo', 0xa39a8b);
  caja(10.3, 11.6, 0, H0 - 0.35, 1.8, 2.8, 'concreto', BG);
  caja(12.8, 13.8, 0, H0 - 0.35, 1.8, 2.8, 'concreto', BG);
  ventana('frente', 8.7, 14.6, 0.3, 4.6, 6, {vidrio: VD, marco: 0x4b4842, nx: 4});
  caja(5.0, 5.35, 0, 4.85, 2.0, 2.2, 'liso', 0xb98d5c);

  // ---------- left flank wall of the tower ----------
  caja(3.5, 3.9, 0, Y(1), 11.4, 21.5, 'concreto', C);
  caja(3.9, 4.6, 0, Y(1) - 0.35, 21.0, 21.3, 'concreto', C);
  caja(3.9, 4.6, 0, Y(1) - 0.35, 11.4, 11.7, 'concreto', C);
  caja(3.5, 5.0, Y(1) - 0.35, Y(1), 11.4, 21.5, 'concreto', C);
  const piers = [[1.5, 2.3], [5.6, 7.4], [8.6, 11.2], [12.4, 15], [16.2, 18], [19.2, 21.5]];
  for (let k = 1; k < 8; k++) {
    const y = Y(k);
    caja(3.5, 3.9, y, y + 0.7, 1.5, 21.5, 'concreto', C);
    piers.forEach(p => caja(3.5, 3.9, y + 0.7, y + H - 0.35, p[0], p[1], 'concreto', C));
  }
  // toothed vertical edge at the front of that wall
  for (let y = Y(1) + 0.15; y < Y(8) - 0.2; y += 0.36) {
    caja(3.86, 4.06, y, y + 0.18, 1.42, 1.65, 'concreto', 0x6a645b);
  }
  // upper floors, set in from the wall
  for (let k = 8; k < N - 1; k++) {
    caja(4.4, 4.75, Y(k), Y(k) + H - 0.35, 1.6, 2.4, 'concreto', C);
    caja(4.4, 4.75, Y(k), Y(k) + H - 0.35, 5.6, 7.4, 'concreto', C);
    ventana('izq', 9, 11, Y(k) + 0.8, Y(k) + 2.2, 4.6, {vidrio: VD, marco: 0x6c675e});
    ventana('izq', 14, 16, Y(k) + 0.8, Y(k) + 2.2, 4.6, {vidrio: VD, marco: 0x6c675e});
  }

  // ---------- left annex ----------
  caja(0.1, 4.9, 0, H0 - 0.4, 2.4, 11.4, 'concreto', C);
  caja(0.1, 5.0, H0 - 0.4, H0 + 0.1, 2.1, 11.4, 'concreto', CL);
  caja(0.2, 0.6, 0, H0 - 0.4, 2.2, 2.4, 'concreto', C);
  caja(4.55, 5.0, 0, H0 + 0.6, 2.05, 2.4, 'concreto', CL);
  pano('frente', 0.6, 0.95, 2.6, H0 - 0.4, 2.37, 'ladrillo', LA);
  pano('frente', 4.2, 4.55, 2.6, H0 - 0.4, 2.37, 'ladrillo', LA);
  pano('frente', 0.95, 4.2, 2.4, 2.8, 2.37, 'ladrillo', LA);
  ventana('frente', 0.95, 4.2, 2.8, H0 - 0.45, 2.37, {vidrio: 0xd3d8dc, marco: 0x8e8c86, nx: 2});
  // open upper storey
  caja(0.1, 0.35, H0 + 0.1, 7.8, 2.7, 11.4, 'concreto', C);
  caja(0.1, 0.6, H0 + 0.1, 7.8, 2.2, 2.7, 'concreto', CL);
  caja(0.35, 5.0, H0 + 0.1, 7.8, 6, 11.4, 'concreto', DK);
  caja(3.7, 3.9, H0 + 0.1, 7.8, 2.6, 6, 'concreto', BG);
  caja(3.66, 3.94, H0 + 0.1, 7.8, 2.4, 2.6, 'ladrillo', LA);
  caja(0.1, 5.2, 7.75, 8.2, 1.85, 11.4, 'concreto', C);
  caja(4.4, 4.75, 7.65, 8.5, 1.75, 2.9, 'concreto', CL);
  caja(0.1, 0.3, 8.2, 8.9, 1.85, 11.4, 'metal', 0x7f8a93);

  // ---------- right annex ----------
  caja(21.3, 22, 0, 8.1, 1.95, 11.4, 'concreto', CL);
  caja(16.2, 21.3, 0, 7.75, 6.2, 11.4, 'concreto', DK);
  caja(16.0, 21.3, 0, 2.6, 2.4, 2.65, 'ladrillo', LA);
  caja(16.0, 21.3, 2.6, 3.15, 2.2, 6.2, 'concreto', CL);
  caja(16.0, 22, 4.78, 5.24, 1.82, 11.4, 'concreto', CL);
  caja(16.0, 22, 7.68, 8.14, 1.82, 11.4, 'concreto', CL);
  [5.24, 8.14].forEach(y => caja(21.5, 22, y - 0.55, y + 0.25, 1.8, 2.8, 'concreto', CL));
  caja(17.3, 17.5, 5.24, 7.68, 2.6, 6.2, 'concreto', BG);
  caja(17.26, 17.54, 5.24, 7.68, 2.4, 2.6, 'ladrillo', LA);
  pano('frente', 16.3, 19.4, 3.15, 4.78, 6.17, 'concreto', BG);
  ventana('frente', 19.7, 21.1, 3.2, 4.7, 6.17, {vidrio: VD, marco: 0x6c675e});
  ventana('frente', 18.2, 20.8, 5.3, 7.4, 6.17, {vidrio: VD, marco: 0x6c675e});
  caja(21.7, 22, 8.14, 10.6, 2.8, 11.4, 'ladrillo', LA);
  caja(21.65, 22, 8.14, 10.75, 2.4, 2.8, 'concreto', CL);

  // ---------- black corrugated hoarding ----------
  caja(4.3, 16, 0, 2.7, 0.08, 0.14, 'metal', NG);
  for (let y = 0.15; y < 2.65; y += 0.25) {
    caja(4.45, 11.8, y, y + 0.08, 0.03, 0.08, 'metal', NG2);
  }
  for (let x = 12; x < 16; x += 1) {
    caja(x, x + 0.06, 0, 2.75, 0.03, 0.08, 'metal', NG2);
  }
  caja(4.3, 4.42, 0, 2.85, 0.02, 0.2, 'metal', NG);
  caja(15.88, 16, 0, 3.0, 0.02, 1.8, 'metal', NG);
  cuad([0.1, 0, 1.82], [4.3, 0, 0.12], [4.3, 2.8, 0.12], [0.1, 2.8, 1.82], 'metal', NG);
  // razor wire
  baranda('frente', 4.4, 15.9, 2.7, 0.11, {alto: 0.4, color: 0x9a9d9e, cada: 0.35});

  // ---------- black gate at the right ----------
  caja(16, 22, 0, 0.8, 1.76, 1.84, 'metal', NG);
  for (let i = 0; i < 6; i++) {
    caja(16.15 + i, 16.85 + i, 0.18, 0.65, 1.72, 1.76, 'metal', NG2);
  }
  baranda('frente', 16, 22, 0.8, 1.8, {alto: 1.75, color: NG, cada: 0.17});
  caja(16, 22, 2.45, 2.65, 1.75, 1.85, 'metal', NG);
  [16, 18.95, 21.88].forEach(x => caja(x, x + 0.12, 0, 2.7, 1.74, 1.86, 'metal', NG));
  for (let x = 16.15; x < 21.9; x += 0.24) {
    caja(x, x + 0.04, 2.65, 2.85, 1.78, 1.82, 'metal', NG);
  }

  // ---------- roof ----------
  caja(4.4, 4.6, top, top + 0.6, 1.6, 21.4, 'concreto', C);
  caja(18.7, 18.9, top, top + 0.6, 1.6, 21.4, 'concreto', C);
  caja(4.6, 18.7, top, top + 0.6, 21.2, 21.4, 'concreto', C);
  caja(10.5, 16.4, top, 39.75, 8, 14, 'concreto', C);
  caja(10.3, 16.6, 39.75, 40, 7.8, 14.2, 'concreto', CL);
  ventana('frente', 11.5, 13, top + 0.9, top + 2.1, 8, {vidrio: VD, marco: 0x6c675e});
  // starter bars left above the columns
  [5.5, 6.1, 6.7, 14.8, 15.3, 15.8].forEach(x => {
    caja(x, x + 0.04, top, top + 0.9, 1.7, 1.74, 'metal', 0x6b4a38);
    caja(x, x + 0.04, top, top + 0.8, 2.3, 2.34, 'metal', 0x6b4a38);
  });
}
