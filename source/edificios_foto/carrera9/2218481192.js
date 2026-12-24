export const medidas = { ancho: 26.6, fondo: 22.9, alto: 9.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694a, BR2 = 0x8f5238, BRD = 0x7d4a38, CR = 0xd8d0b8, JN = 0x9c9582;
  const VD = 0x4a555c, MK = 0x25282b, CAP = 0x5a514a, GR = 0xd9d9d2, ROOF = 0x8b8a86;

  // point on a wall: u along the wall, d outwards
  const pt = (c, u, y, p, d) =>
    c === 'frente' ? [u, y, p - d] :
    c === 'fondo' ? [u, y, p + d] :
    c === 'izq' ? [p - d, y, u] : [p + d, y, u];
  const off = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;

  const banda = (c, a0, a1, y0, y1, p, col) =>
    pano(c, a0, a1, y0, y1, off(c, p, 0.015), 'ladrillo', col);
  // joints of the cream cladding
  const juntas = (c, a0, a1, p, ys, y0, y1, paso) => {
    for (const y of ys) pano(c, a0, a1, y - 0.02, y + 0.02, off(c, p, 0.012), 'liso', JN);
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    for (let i = 1; i < n; i++) {
      const u = a0 + (a1 - a0) * i / n;
      pano(c, u - 0.008, u + 0.008, y0, y1, off(c, p, 0.01), 'liso', 0xbdb59e);
    }
  };
  // diamond security grille
  const rombos = (c, a0, a1, y0, y1, p) => {
    const nx = Math.max(2, Math.round((a1 - a0) / 0.34)), t = 0.016;
    rejilla(a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, nx, 2, (u0, u1, v0, v1) => {
      cuad(pt(c, u0 - t, v0, p, 0.08), pt(c, u0 + t, v0, p, 0.08), pt(c, u1 + t, v1, p, 0.08), pt(c, u1 - t, v1, p, 0.08), 'metal', GR);
      cuad(pt(c, u1 - t, v0, p, 0.08), pt(c, u1 + t, v0, p, 0.08), pt(c, u0 + t, v1, p, 0.08), pt(c, u0 - t, v1, p, 0.08), 'metal', GR);
    }, { margenX: 0, margenY: 0 });
  };
  const vent = (c, a0, a1, y0, y1, p, nx, reja) => {
    ventana(c, a0, a1, y0, y1, p, { vidrio: VD, marco: MK, nx: nx || 1, ny: 1 });
    if (reja) rombos(c, a0, a1, y0, y1, p);
  };
  // brick window with soldier courses above and below
  const ventBR = (c, a0, a1, y0, y1, p, nx, reja) => {
    banda(c, a0, a1, y1, y1 + 0.28, p, BR2);
    banda(c, a0, a1, y0 - 0.28, y0, p, BR2);
    vent(c, a0, a1, y0, y1, p, nx, reja);
  };
  const remate = (x0, x1, z0, z1, y) => {
    caja(x0 - 0.04, x1 + 0.04, y, y + 0.07, z0 - 0.04, z1 + 0.04, 'liso', CAP);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, y + 0.085, 'concreto', ROOF);
  };

  const L0 = 1.95, L1 = 3.35, U0 = 5.05, U1 = 6.3;

  // ---------- A: brick, left end ----------
  caja(0.1, 5, 0, 7.5, 0, 17, 'ladrillo', BR);
  remate(0.1, 5, 0, 17, 7.5);
  ventBR('frente', 2.6, 5, U0, U1, 0, 2);
  ventBR('der', 0, 0.95, U0, U1, 5, 1);
  ventBR('frente', 2.6, 5, L0, L1, 0, 2, true);
  ventBR('der', 0, 0.95, L0, L1, 5, 1, true);
  caja(0.25, 0.37, 0, 7.4, -0.12, 0, 'metal', 0x6b4034);

  // ---------- B: cream volume, upper floor flying over the entrance ----------
  caja(5, 9, 0, 3.7, 1, 17, 'liso', 0xd2bfa8);
  caja(9, 10, 0, 3.7, 5, 17, 'ladrillo', BR);
  caja(5, 10, 3.7, 7.9, 1, 17, 'liso', CR);
  remate(5, 10, 1, 17, 7.9);
  juntas('frente', 5, 10, 1, [4.4, 5.0, 6.35, 7.1], 3.7, 7.9, 1.2);
  juntas('der', 1, 5, 10, [4.4, 5.0, 6.35, 7.1], 3.7, 7.9, 1.0);
  vent('frente', 7.6, 10, U0, U1, 1, 2);
  vent('der', 1, 2.4, U0, U1, 10, 1);
  vent('frente', 6.4, 9, L0, L1, 1, 2, true);
  vent('der', 1, 2.3, L0, L1, 9, 1, true);
  // entrance: landing, brick stair, door and glazing
  caja(9, 10.6, 0, 1.3, 2.9, 5, 'ladrillo', BRD);
  for (let i = 0; i < 7; i++) {
    caja(10.6 + i * 0.3, 10.9 + i * 0.3, 0, 1.3 - (i + 1) * 0.165, 3.4, 5, 'ladrillo', BRD);
  }
  ventana('der', 3.6, 4.8, 1.3, 3.5, 9, { vidrio: 0x3b444a, marco: MK, nx: 2, ny: 1 });
  ventana('frente', 9.08, 10, 1.3, 3.5, 5, { vidrio: VD, marco: MK, nx: 2, ny: 1 });
  baranda('frente', 9, 10.6, 1.3, 2.95, { alto: 0.85, color: MK, cada: 0.2 });
  cuad([10.6, 2.1, 3.42], [10.6, 2.16, 3.42], [12.7, 1.0, 3.42], [12.7, 0.94, 3.42], 'metal', MK);
  for (let i = 0; i <= 7; i++) {
    const x = 10.62 + i * 0.29;
    caja(x, x + 0.03, 0, 2.12 - i * 0.16, 3.4, 3.43, 'metal', MK);
  }

  // ---------- C: brick wall with three windows per floor ----------
  caja(10, 16.5, 0, 8.2, 5, 22.8, 'ladrillo', BR);
  remate(10, 16.5, 5, 22.8, 8.2);
  for (let i = 0; i < 3; i++) {
    const a = 10.55 + i * 1.72;
    ventBR('frente', a, a + 1.2, U0, U1, 5, 1);
    ventBR('frente', a, a + 1.2, L0, L1, 5, 1);
    // blinds
    for (let k = 1; k < 6; k++) {
      pano('frente', a + 0.08, a + 1.12, U0 + k * 0.2, U0 + k * 0.2 + 0.03, 4.95, 'liso', 0xb9bdb9);
    }
  }
  ventana('frente', 13.2, 15.6, 0.25, 0.85, 5, { vidrio: 0x2f3638, marco: 0xc9c2ae, nx: 3, ny: 1 });
  banda('frente', 10, 16.5, 1.05, 1.3, 5, BR2);

  // ---------- D: tall brick volume with corner windows ----------
  caja(16.5, 20, 0, 8.3, 6.2, 22.8, 'ladrillo', BR);
  remate(16.5, 20, 6.2, 22.8, 8.3);
  ventBR('frente', 17.4, 20, U0, U1, 6.2, 2);
  ventBR('der', 6.2, 8.0, U0, U1, 20, 1);
  ventBR('frente', 17.4, 20, L0, L1, 6.2, 2, true);
  ventBR('der', 6.2, 8.0, L0, L1, 20, 1, true);
  banda('frente', 16.5, 20, 0.95, 1.2, 6.2, BR2);
  banda('der', 6.2, 8.2, 0.95, 1.2, 20, BR2);
  // brick vent
  pano('frente', 18.2, 18.65, 6.85, 7.25, 6.18, 'liso', 0x5a2f22);
  for (let k = 0; k < 4; k++) caja(18.2, 18.65, 6.88 + k * 0.1, 6.92 + k * 0.1, 6.14, 6.2, 'ladrillo', BR2);
  // floodlight
  caja(20, 20.25, 3.72, 3.88, 7.0, 7.25, 'metal', 0x4a4a48);

  // ---------- E: cream corner ----------
  caja(20, 25.4, 0, 0.75, 8.35, 12.2, 'ladrillo', BRD);
  caja(20, 25.5, 0.75, 7.0, 8.2, 12.2, 'liso', CR);
  remate(20, 25.5, 8.2, 12.2, 7.0);
  const jy = [1.35, 3.62, 4.25, 4.85, 6.55];
  juntas('frente', 20, 25.5, 8.2, jy, 0.75, 7.0, 1.1);
  juntas('der', 8.2, 12.2, 25.5, jy, 0.75, 7.0, 1.0);
  vent('frente', 20.9, 25.5, U0, U1, 8.2, 1);
  caja(21.3, 21.37, U0, U1, 8.12, 8.2, 'metal', MK);
  vent('der', 8.2, 9.9, U0, U1, 25.5, 1);
  vent('frente', 20.9, 25.5, L0, L1, 8.2, 1, true);
  vent('der', 8.2, 9.9, L0, L1, 25.5, 1, true);
  aviso('frente', 23.2, 24.1, 5.45, 5.95, 8.11, 'SE VENDE', { fondo: 0xf2f2ee, tinta: 0x555555 });
  aviso('frente', 24.6, 25.4, 3.42, 3.72, 8.17, 'Calle 134', { fondo: 0x2f6b52, tinta: 0xffffff });
  aviso('der', 8.3, 9.1, 3.42, 3.72, 25.53, 'Carrera 9', { fondo: 0x2f6b52, tinta: 0xffffff });
  aviso('frente', 17.8, 18.8, 5.5, 6.05, 6.11, 'VENDO', { fondo: 0xf0eeee, tinta: 0xb03040 });
  // downpipe between cream and brick
  caja(25.5, 25.62, 0, 6.9, 12.06, 12.18, 'metal', 0x4a2c28);

  // ---------- F: brick volume on the right side ----------
  caja(20, 26.2, 0, 1.1, 12.2, 18.4, 'ladrillo', BRD);
  caja(20, 26.5, 1.1, 6.9, 12.2, 18.4, 'ladrillo', BR);
  banda('der', 12.2, 18.4, 1.1, 1.36, 26.5, BR2);
  banda('der', 12.2, 18.4, 6.65, 6.9, 26.5, BR2);
  for (const a of [12.95, 15.8]) {
    ventBR('der', a, a + 2.2, U0, U1, 26.5, 2);
    ventBR('der', a, a + 2.2, L0, L1, 26.5, 2, true);
    pano('der', a + 0.1, a + 2.1, 0.35, 0.85, 26.215, 'vidrio', 0x2a3032);
  }
  aviso('der', 13.15, 14.3, 5.25, 6.15, 26.58, 'VENDO', { fondo: 0x8fa3c4, tinta: 0xa82c44 });

  // ---------- G: cream bay ----------
  caja(20, 26.2, 0, 6.9, 18.4, 20.4, 'liso', CR);
  juntas('der', 18.4, 20.4, 26.2, [1.35, 3.62, 4.25, 4.85, 6.55], 0, 6.9, 1.0);
  vent('der', 18.55, 20.25, U0, U1, 26.2, 2);
  vent('der', 18.55, 20.25, L0, L1, 26.2, 2, true);

  // ---------- H: brick, back right ----------
  caja(20, 26.4, 0, 6.9, 20.4, 22.8, 'ladrillo', BR);
  ventBR('der', 20.75, 22.45, U0, U1, 26.4, 2);
  ventBR('der', 20.75, 22.45, L0, L1, 26.4, 2, true);

  // white metal roof over the right side
  cuad([26.55, 6.95, 12.2], [26.55, 6.95, 22.8], [20, 7.75, 22.8], [20, 7.75, 12.2], 'metal', 0xd5d5d0);
  cuad([26.5, 6.88, 12.2], [20, 6.88, 12.2], [20, 7.75, 12.2], [26.5, 6.95, 12.2], 'ladrillo', BR);
  cuad([26.5, 6.88, 22.8], [20, 6.88, 22.8], [20, 7.75, 22.8], [26.5, 6.95, 22.8], 'ladrillo', BR);
  caja(26.38, 26.58, 6.86, 6.97, 12.2, 22.8, 'metal', 0xcfcfca);
  for (let i = 1; i < 14; i++) {
    const z = 12.2 + i * 0.757;
    cuad([26.5, 6.97, z], [26.5, 6.97, z + 0.05], [20, 7.77, z + 0.05], [20, 7.77, z], 'metal', 0xa9aaa6);
  }

  // ---------- set-back upper brick volume, with small openings ----------
  caja(3, 19.7, 7.4, 8.8, 9.5, 16.8, 'ladrillo', BR);
  caja(10.2, 19.7, 8.1, 8.8, 16.8, 21.5, 'ladrillo', BR);
  remate(3, 19.7, 9.5, 16.8, 8.8);
  remate(10.2, 19.7, 16.8, 21.5, 8.8);
  for (const z of [11, 13.2, 15.4, 17.6]) {
    pano('der', z, z + 0.5, 8.42, 8.7, 19.715, 'vidrio', 0x2c3236);
  }
  ventana('der', 19.7, 20.8, 8.4, 8.75, 19.7, { vidrio: VD, marco: MK });
  // stair / tank box
  caja(13.2, 17.4, 8.8, 9.75, 12.5, 16.3, 'ladrillo', 0xb57a55);
  remate(13.24, 17.36, 12.54, 16.26, 9.75);
  // sloping brick parapet of the left side
  cuad([0.12, 7.5, 0.3], [0.12, 7.5, 5], [0.12, 8.5, 5], [0.12, 7.6, 0.3], 'ladrillo', BR);
  cuad([0.12, 7.5, 5], [0.12, 7.5, 16.8], [0.12, 7.6, 16.8], [0.12, 8.5, 5], 'ladrillo', BR);
  cuad([0.12, 7.6, 0.3], [0.12, 8.5, 5], [3, 8.5, 5], [3, 7.6, 0.3], 'liso', ROOF);
  cuad([0.12, 8.5, 5], [0.12, 7.6, 16.8], [3, 7.6, 16.8], [3, 8.5, 5], 'liso', ROOF);
  cuad([3, 7.5, 0.3], [3, 7.5, 5], [3, 8.5, 5], [3, 7.6, 0.3], 'ladrillo', BR);
  cuad([3, 7.5, 5], [3, 7.5, 16.8], [3, 7.6, 16.8], [3, 8.5, 5], 'ladrillo', BR);
  // rooftop equipment
  caja(11.2, 12.2, 8.8, 9.35, 17.5, 18.6, 'metal', 0xb8bcbc);
  caja(22, 23.6, 7.0, 7.65, 9.6, 11.6, 'liso', 0x4b5054);

  // ---------- left side ----------
  ventBR('izq', 3.4, 6.4, U0, U1, 0.1, 3);
  ventBR('izq', 7.4, 10.6, U0, U1, 0.1, 3);
  ventBR('izq', 11.7, 13.3, U0, U1, 0.1, 2);
  ventBR('izq', 1, 3.2, L0, L1, 0.1, 2, true);
  pano('izq', 0.4, 0.9, 4.1, 4.4, 0.085, 'liso', 0x5a2f22);
  banda('izq', 0, 17, 4.25, 4.5, 0.1, 0x9a4a3a);
  banda('izq', 0, 17, 6.95, 7.2, 0.1, 0x9a4a3a);
  ventBR('izq', 18.2, 20.4, U0, U1, 10, 2);
  ventBR('izq', 18.2, 20.4, L0, L1, 10, 2);

  // ---------- back ----------
  for (const a of [1.2, 6.2]) {
    ventBR('fondo', a, a + 2.2, U0, U1, 17, 2);
    ventBR('fondo', a, a + 2.2, L0, L1, 17, 2);
  }
  for (const a of [11.2, 14.0, 17.1, 21.0, 23.6]) {
    ventBR('fondo', a, a + 1.8, U0, U1, 22.8, 2);
    ventBR('fondo', a, a + 1.8, L0, L1, 22.8, 2);
  }
  pano('fondo', 19.0, 19.95, 0, 2.2, 22.815, 'metal', 0x3a3d3f);
}
