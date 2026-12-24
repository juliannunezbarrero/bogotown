export const medidas = { ancho: 12.1, fondo: 21.3, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1, D = 21.3;
  const blanco = 0xdcdad4, blancoS = 0xc9c7c0, oscuro = 0x1f2022, panel = 0x2b2c2e;
  const amarillo = 0xe5a63c, rojo = 0xb3262a, gris = 0x6f6f6d, tinta = 0x231f1c;

  // ---------- MASSING ----------
  caja(0, W, 0, 4.7, 5.2, D, 'concreto', blancoS);        // rear ground floor
  caja(0, W, 4.7, 8.3, 0.5, D, 'liso', blanco);           // upper floor
  caja(0, 0.9, 0, 4.8, 0, 5.2, 'liso', blanco);           // left wall and pier
  caja(11.85, W, 0, 4.8, 0, 5.2, 'liso', blancoS);        // right wall
  caja(0, 1.1, 4.7, 7.75, 0, 0.5, 'liso', blanco);        // upper left pier
  caja(6.05, 6.5, 4.7, 7.75, 0.1, 0.5, 'liso', blanco);   // middle pier
  caja(11.7, W, 4.7, 7.75, 0, 0.5, 'liso', blanco);       // right pier

  // ---------- OPEN WORKSHOP BAYS ----------
  pano('frente', 0.9, 11.85, 0, 4.7, 5.17, 'liso', oscuro);
  pano('der', 0.3, 5.2, 0, 3, 0.92, 'liso', 0x8f8d88);
  pano('izq', 0.3, 5.2, 0, 3, 11.83, 'liso', 0x3a3a3b);
  techo(0.9, 11.85, 0, 5.2, 0.02, 'concreto', 0x55544f);
  cuad([0.9, 3, 0], [11.85, 3, 0], [11.85, 3, 5.2], [0.9, 3, 5.2], 'liso', 0x2a2a2b);
  caja(2.2, 2.32, 0, 3, 0.3, 5.2, 'liso', 0x77756f);
  // staircase to the upper floor
  for (let i = 0; i < 15; i++) {
    caja(0.9, 2.2, 0, 0.18 * (i + 1), 0.7 + i * 0.3, 0.7 + (i + 1) * 0.3, 'concreto', i % 2 ? 0x9b9993 : 0xa9a7a1);
  }
  baranda('der', 0.7, 1.6, 0.18, 2.12, { alto: 0.9, color: 0x3a3a3a, cada: 0.2 });

  // red vehicle lift
  for (const x of [2.5, 5.7]) {
    caja(x, x + 0.2, 0, 2.8, 0.8, 1.05, 'metal', rojo);
    caja(x, x + 0.2, 0, 2.8, 3.6, 3.85, 'metal', rojo);
    caja(x, x + 0.2, 0, 0.3, 1.05, 3.6, 'metal', rojo);
  }
  caja(2.7, 5.7, 0, 0.22, 0.8, 1.05, 'metal', rojo);
  caja(2.7, 5.7, 2.6, 2.8, 3.6, 3.85, 'metal', rojo);
  inclinado(4.6, 5.2, 0.03, 0, 0.22, 0.8, 'metal', 0x7d2a27);
  caja(2.32, 2.42, 0, 3, 0.1, 0.4, 'metal', rojo);
  caja(6.05, 6.15, 0, 3, 0.1, 0.4, 'metal', 0x2d2d2f);

  // rear openings of the right bay
  rejilla(7.2, 11.6, 0.9, 2.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.15, { vidrio: 0x3b4650, marco: 0x444444, nx: 2 });
  }, { margenX: 0.15, margenY: 0 });

  // red central pillar
  caja(6.15, 6.85, 0, 4.8, -0.06, 0.6, 'liso', rojo);
  aviso('frente', 6.2, 6.8, 2.75, 3.05, -0.08, 'elf', { fondo: rojo, tinta: 0xffffff });
  pano('frente', 6.28, 6.72, 2.2, 2.6, -0.08, 'liso', 0x2a2a2c);

  // product display in front of the pillar
  caja(6.2, 6.9, 0, 2.05, -0.4, -0.06, 'liso', 0xe4e2dc);
  for (let i = 0; i < 4; i++) {
    const y = 0.18 + i * 0.42;
    pano('frente', 6.26, 6.84, y, y + 0.34, -0.415, 'liso', 0x8b8579);
    pano('frente', 6.3, 6.54, y, y + 0.24, -0.43, 'liso', i % 2 ? 0xe0b02c : 0xc9682c);
    pano('frente', 6.57, 6.8, y, y + 0.2, -0.43, 'liso', i % 2 ? 0xd8d4c6 : 0xe0b02c);
  }
  aviso('frente', 6.24, 6.86, 1.84, 2.02, -0.42, 'MOTUL', { fondo: 0xe4e2dc, tinta: rojo });

  // small signs on the left pier
  pano('frente', 0.4, 0.78, 1.3, 2.7, -0.02, 'liso', 0x3a3b3d);
  for (let i = 0; i < 5; i++) pano('frente', 0.45, 0.73, 1.4 + i * 0.25, 1.52 + i * 0.25, -0.035, 'liso', 0xcfcdc6);

  // ---------- DARK ADVERTISING FASCIA ----------
  caja(0.9, 6.15, 3, 4.8, 0, 0.5, 'liso', oscuro);
  caja(6.85, 11.85, 3, 4.8, 0, 0.5, 'liso', oscuro);
  // left bay, upper row
  rejilla(0.95, 6.1, 3.65, 4.6, 4, 1, (a0, a1, y0, y1, i) => {
    pano('frente', a0, a1, y0, y1, -0.015, 'liso', panel);
    const m = (a0 + a1) / 2;
    if (i === 1) {
      aviso('frente', a0 + 0.1, a1 - 0.1, 4.12, 4.38, -0.03, 'CONOCE', { fondo: panel, tinta: 0xe8e8e8 });
      aviso('frente', a0 + 0.1, a1 - 0.1, 3.86, 4.12, -0.03, 'Y APRUEBA', { fondo: panel, tinta: 0xe8e8e8 });
    } else if (i === 3) {
      aviso('frente', a0 + 0.08, a1 - 0.08, 3.98, 4.28, -0.03, 'MOTUL', { fondo: 0xc8242b, tinta: 0xffffff });
    } else {
      // mechanical part artwork
      for (let k = 0; k < 4; k++) {
        pano('frente', m - 0.42 + k * 0.21, m - 0.26 + k * 0.21, 3.88 + (k % 2) * 0.1, 4.2 + (k % 3) * 0.09, -0.03, 'metal', k % 2 ? 0x77787a : 0x9a9b9c);
      }
    }
  }, { margenX: 0.03, margenY: 0.02 });
  // left bay, lower strip
  pano('frente', 0.95, 6.1, 3.06, 3.58, -0.015, 'liso', 0x3b3c3e);
  aviso('frente', 1.0, 1.28, 3.14, 3.4, -0.03, 'P', { fondo: 0xd9b52e, tinta: tinta });
  aviso('frente', 2.35, 3.45, 3.14, 3.5, -0.03, 'MOTUL', { fondo: 0xc8242b, tinta: 0xffffff });
  for (let k = 0; k < 8; k++) {
    pano('frente', 3.58 + k * 0.19, 3.73 + k * 0.19, 3.14, 3.34 + (k % 3) * 0.06, -0.03, 'liso', [0xa9a9a6, 0x8a2f2d, 0xc5c2ba][k % 3]);
  }
  cuad([5.2, 3.16, -0.03], [6.02, 3.16, -0.03], [5.85, 3.44, -0.03], [5.4, 3.44, -0.03], 'liso', 0xb83a32);
  // right bay, upper row
  rejilla(6.9, 11.8, 3.65, 4.6, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.015, 'liso', panel);
    aviso('frente', a0 + 0.1, a0 + 0.76, 3.92, 4.32, -0.03, 'elf', { fondo: panel, tinta: 0xf2f2f2 });
    cuad([a0 + 0.8, 4.12, -0.03], [a0 + 0.95, 3.96, -0.03], [a0 + 1.1, 4.12, -0.03], [a0 + 0.95, 4.28, -0.03], 'liso', 0xc73a3c);
    cuad([a0 + 0.8, 4.12, -0.04], [a0 + 0.95, 3.96, -0.04], [a0 + 0.98, 4.08, -0.04], [a0 + 0.9, 4.2, -0.04], 'liso', 0x3e5fae);
  }, { margenX: 0.03, margenY: 0.02 });
  // right bay, lower strip
  pano('frente', 6.9, 11.8, 3.06, 3.58, -0.015, 'liso', 0x4a4b4d);
  cuad([6.95, 3.12, -0.03], [7.85, 3.12, -0.03], [7.65, 3.46, -0.03], [7.15, 3.46, -0.03], 'liso', 0x53407c);
  cuad([7.15, 3.14, -0.04], [7.6, 3.14, -0.04], [7.5, 3.32, -0.04], [7.25, 3.32, -0.04], 'liso', 0xc24a35);
  aviso('frente', 8.1, 8.9, 3.14, 3.5, -0.03, 'elf', { fondo: 0x4a4b4d, tinta: 0xffffff });
  aviso('frente', 9.35, 10.65, 3.14, 3.5, -0.03, 'OIL & TIRES', { fondo: 0x4a4b4d, tinta: 0xe9c63d });
  aviso('frente', 10.9, 11.7, 3.14, 3.5, -0.03, 'elf', { fondo: 0x4a4b4d, tinta: 0xffffff });

  // ---------- BIG YELLOW SIGN ----------
  caja(0, W, 4.8, 6.95, -0.35, 0.5, 'liso', amarillo);
  cuad([0, 4.795, -0.35], [W, 4.795, -0.35], [W, 4.795, 0], [0, 4.795, 0], 'liso', 0x5b4a2c);
  for (let i = 1; i < 6; i++) pano('frente', i * 2.02 - 0.008, i * 2.02 + 0.008, 4.8, 6.95, -0.356, 'liso', 0xd2952f);
  aviso('frente', 0.65, 7.3, 5.83, 6.68, -0.37, 'Tullanta.com', { fondo: amarillo, tinta: tinta });
  pano('frente', 0.7, 7.25, 5.72, 5.76, -0.37, 'liso', 0xf6efe0);
  aviso('frente', 0.65, 7.3, 5.2, 5.64, -0.37, 'Profesionales en llantas y servicios', { fondo: amarillo, tinta: tinta });
  // crescent logo
  const cx = 8.4, cy = 5.9;
  for (let i = 0; i < 12; i++) {
    const t0 = 0.6 + i * 0.4, t1 = t0 + 0.4;
    const g0 = 0.3 * Math.sin(Math.PI * i / 12), g1 = 0.3 * Math.sin(Math.PI * (i + 1) / 12);
    const pt = (t, r) => [cx + r * Math.cos(t), cy + r * Math.sin(t), -0.37];
    cuad(pt(t0, 0.62), pt(t1, 0.62), pt(t1, 0.6 - g1), pt(t0, 0.6 - g0), 'liso', tinta);
  }
  aviso('frente', 8.95, 11.9, 5.85, 6.4, -0.37, 'OIL & TIRES', { fondo: amarillo, tinta: tinta });
  aviso('frente', 8.95, 11.9, 5.42, 5.76, -0.37, 'SERVICES', { fondo: amarillo, tinta: tinta });

  // projecting blade sign at the left end
  caja(0.05, 0.17, 5.9, 7.1, -1.3, -0.35, 'liso', 0xe9e9e6);
  for (const [cara, p] of [['izq', 0.035], ['der', 0.185]]) {
    aviso(cara, -1.26, -0.39, 6.68, 7.05, p, 'LIQUI', { fondo: 0x24489c, tinta: 0xffffff });
    aviso(cara, -1.26, -0.39, 6.32, 6.68, p, 'MOLY', { fondo: 0xc8242b, tinta: 0xffffff });
    aviso(cara, -1.26, -0.39, 5.95, 6.3, p, 'LLANTAS', { fondo: 0xe9e9e6, tinta: tinta });
  }

  // ---------- UPPER FLOOR: RECESSED STRIP WINDOWS ----------
  const vid = { vidrio: 0x34414a, marco: 0x2b2b2c, grosor: 0.06 };
  const vent = (a, b, n) => ventana('frente', a, b, 6.75, 7.72, 0.5, { ...vid, nx: n });
  vent(1.12, 3.35, 2);
  vent(3.4, 3.88, 1);
  vent(3.93, 6.03, 2);
  vent(6.52, 8.75, 2);
  vent(8.8, 9.3, 1);
  vent(9.35, 11.68, 2);

  // ---------- WHITE CONCRETE EAVE / PARAPET ----------
  caja(0, W, 7.75, 8.6, -0.35, 0.75, 'concreto', 0xd8d7d2);
  cuad([0, 7.745, -0.35], [W, 7.745, -0.35], [W, 7.745, 0.5], [0, 7.745, 0.5], 'liso', 0xa5a39d);
  caja(0, W, 8.6, 8.66, -0.4, 0.8, 'concreto', 0xb9b7b0);
  for (const x of [4.03, 8.06]) pano('frente', x, x + 0.02, 7.75, 8.6, -0.36, 'liso', 0xaaa8a1);

  // ---------- ROOF ----------
  techo(0.2, 11.85, 0.75, D - 0.2, 8.32, 'concreto', gris);
  caja(0, 0.2, 8.3, 8.6, 0.75, D, 'liso', blancoS);
  caja(0.2, W, 8.3, 8.6, D - 0.2, D, 'liso', blancoS);
  // right party parapet with mural
  caja(11.88, W, 8.3, 9.55, 0.8, D - 0.2, 'liso', 0xd4d6d7);
  for (let i = 0; i < 14; i++) {
    const z = 1.1 + i * 1.35, h = (i % 3) * 0.12;
    cuad([11.865, 8.45, z], [11.865, 8.6 + h, z + 1.05], [11.865, 9.4 - h, z + 0.85], [11.865, 9.1, z + 0.12], 'liso', i % 2 ? 0x8fa9b8 : 0x59636b);
    cuad([11.85, 8.68, z + 0.25], [11.85, 8.76, z + 0.75], [11.85, 9.05, z + 0.68], [11.85, 9.0, z + 0.3], 'liso', 0xe8ebec);
  }
  // skylights
  for (let i = 0; i < 4; i++) {
    const z = 4 + i * 4;
    caja(3, 8.8, 8.3, 8.55, z, z + 1.3, 'metal', 0x8f9294);
    techo(3.1, 8.7, z + 0.1, z + 1.2, 8.57, 'vidrio', 0x8ba0a8);
  }
  // roof access hatch and ventilation unit
  caja(1, 2.4, 8.3, 9.3, 15.5, 17.5, 'liso', blancoS);
  caja(9.6, 10.7, 8.3, 9.1, 10, 11.2, 'metal', 0xa3a5a5);

  // ---------- PARTY WALLS ----------
  for (const [cara, p] of [['izq', 0], ['der', W]]) {
    const q = cara === 'izq' ? p + 0.004 : p - 0.004;
    for (let i = 1; i < 4; i++) {
      // structural frame shown as slightly proud-coloured strips
      const z = i * 5.3;
      caja(cara === 'izq' ? 0 : q - 0.1, cara === 'izq' ? 0.1 : W, 8.6, 8.64, z, z + 0.3, 'concreto', 0xa9a7a0);
    }
  }

  // ---------- BACK FACADE ----------
  rejilla(0.6, 11.5, 5.5, 7.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.08, { vidrio: 0x46545c, marco: 0x55575a, nx: 3, saliente: 0.05 });
    pano('fondo', a0, a1, y0, y1, D - 0.001, 'vidrio', 0x46545c);
  }, { margenX: 0.35, margenY: 0 });
  pano('fondo', 1.2, 2.2, 0, 2.2, D - 0.001, 'metal', 0x5b5d5f);
  rejilla(3.2, 11.5, 2.2, 3.4, 3, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, D - 0.001, 'vidrio', 0x46545c);
  }, { margenX: 0.4, margenY: 0 });
}
