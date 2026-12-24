export const medidas = { ancho: 18.0, fondo: 34.7, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa65a3e, LAD2 = 0x96503a, CON = 0xb9b09c, PIE = 0xc9b592, BLA = 0xe6e6e1;
  const VID = 0x5d6b70, VOS = 0x46575a, GRIS = 0x8d8f8c, MAR = 0xdcdcd6, OSC = 0x6b5a4c;
  const vent = (c, a0, a1, y0, y1, p, nx, v) =>
    ventana(c, a0, a1, y0, y1, p, {vidrio: v || VID, marco: MAR, grosor: 0.07, saliente: 0.05, nx: nx || 1, ny: 1});

  // ---------- lower two storeys: full width of the lot ----------
  caja(0, 18, 0, 5.0, 1.1, 19.15, 'ladrillo', LAD);
  caja(0, 14.4, 0, 5.0, 19.15, 30.3, 'ladrillo', LAD);
  caja(2.6, 9, 0, 5.0, 30.3, 34.6, 'ladrillo', LAD);
  // front skin with real openings for the door and the garage
  caja(0, 18, 2.2, 5.0, 0.7, 1.1, 'ladrillo', LAD);
  caja(0, 3.0, 0, 2.2, 0.7, 1.1, 'ladrillo', LAD);
  caja(4.7, 8.3, 0, 2.2, 0.7, 1.1, 'ladrillo', LAD);
  caja(13.6, 18, 0, 2.2, 0.7, 1.1, 'ladrillo', LAD);
  // copings and roofs of the low wings
  caja(0, 2.6, 5.0, 5.12, 0.66, 30.3, 'concreto', OSC);
  caja(14.4, 18, 5.0, 5.12, 0.66, 19.15, 'concreto', OSC);
  techo(0.2, 2.6, 0.9, 30.1, 5.14, 'concreto', 0x8a8078);
  techo(14.4, 17.8, 0.9, 19.0, 5.14, 'concreto', 0x8a8078);
  caja(2.6, 9, 5.0, 5.12, 30.3, 34.6, 'concreto', OSC);

  // first floor windows
  const sill = (a0, a1, y, p) => caja(a0 - 0.05, a1 + 0.05, y - 0.08, y, p - 0.1, p, 'concreto', CON);
  [[0.3, 2.3, 2], [3.1, 7.2, 4], [8.6, 11.2, 3], [12.2, 14.0, 2], [14.7, 17.4, 1]].forEach(w => {
    vent('frente', w[0], w[1], 3.3, 4.65, 0.7, w[2], VOS);
    sill(w[0], w[1], 3.3, 0.7);
  });
  // narrow side lights of the right wing window
  caja(14.98, 15.03, 3.35, 4.6, 0.63, 0.7, 'metal', MAR);
  caja(17.07, 17.12, 3.35, 4.6, 0.63, 0.7, 'metal', MAR);

  // ---------- entrance ----------
  caja(2.7, 3.0, 0, 2.2, 0.58, 1.1, 'concreto', PIE);
  caja(4.7, 5.0, 0, 2.2, 0.58, 1.1, 'concreto', PIE);
  caja(2.6, 5.1, 2.2, 2.36, 0.5, 0.75, 'concreto', PIE);
  caja(2.5, 5.2, 2.36, 2.44, 0.42, 0.75, 'concreto', PIE);
  pano('frente', 3.0, 4.7, 0, 2.2, 1.08, 'vidrio', 0x39413f);
  for (let i = 0; i <= 12; i++) {
    const x = 3.02 + i * 0.135;
    caja(x, x + 0.03, 0, 2.2, 1.0, 1.04, 'metal', BLA);
  }
  [0.08, 0.95, 1.2, 2.1].forEach(y => caja(3.0, 4.7, y, y + 0.05, 0.98, 1.05, 'metal', BLA));

  // small framed windows at street level
  const bajo = (a0, a1, y0, y1, nx) => {
    caja(a0 - 0.2, a1 + 0.2, y1, y1 + 0.17, 0.56, 0.7, 'concreto', PIE);
    caja(a0 - 0.2, a1 + 0.2, y0 - 0.13, y0, 0.58, 0.7, 'concreto', PIE);
    caja(a0 - 0.2, a0, y0, y1, 0.6, 0.7, 'concreto', PIE);
    caja(a1, a1 + 0.2, y0, y1, 0.6, 0.7, 'concreto', PIE);
    vent('frente', a0, a1, y0, y1, 0.69, nx, 0x6f7f84);
  };
  bajo(5.5, 7.4, 1.15, 2.0, 1);
  bajo(14.6, 16.8, 1.25, 2.0, 3);
  bajo(0.5, 2.0, 1.25, 2.0, 2);

  // ---------- garage ----------
  caja(7.9, 8.3, 0, 2.2, 0.56, 1.1, 'concreto', PIE);
  caja(13.6, 14.0, 0, 2.2, 0.56, 1.1, 'concreto', PIE);
  caja(7.8, 14.1, 2.2, 2.36, 0.5, 0.75, 'concreto', PIE);
  caja(7.7, 14.2, 2.36, 2.45, 0.4, 0.75, 'concreto', PIE);
  pano('frente', 8.3, 13.6, 0, 2.2, 1.07, 'liso', 0xcfd1cf);
  for (let i = 0; i <= 32; i++) {
    const x = 8.3 + i * (5.27 / 32);
    caja(x, x + 0.03, 0, 2.2, 1.01, 1.07, 'metal', BLA);
  }
  [0.05, 0.75, 1.45, 2.12].forEach(y => caja(8.3, 13.6, y, y + 0.06, 0.99, 1.07, 'metal', BLA));
  [9.62, 10.93, 12.25].forEach(x => caja(x, x + 0.08, 0, 2.2, 0.97, 1.07, 'metal', 0xf0f0ec));
  // wrought ornament rows
  rejilla(8.35, 13.55, 0.25, 2.05, 16, 3, (a0, a1, y0, y1) => {
    const x = (a0 + a1) / 2, y = (y0 + y1) / 2, r = 0.11;
    cuad([x - r, y, 0.995], [x, y - r, 0.995], [x + r, y, 0.995], [x, y + r, 0.995], 'metal', 0xf4f4f0);
  });

  // stone plaque with irregular silhouette, and street number
  caja(6.25, 7.0, 2.65, 3.08, 0.62, 0.7, 'concreto', PIE);
  caja(6.2, 6.8, 3.0, 3.17, 0.63, 0.7, 'concreto', PIE);
  caja(6.4, 6.9, 2.52, 2.68, 0.63, 0.7, 'concreto', PIE);
  aviso('frente', 6.3, 6.95, 2.72, 3.02, 0.61, 'NEW ORLEANS', {fondo: PIE, tinta: 0x7b6b50});
  caja(5.25, 5.75, 2.65, 2.87, 0.66, 0.7, 'metal', BLA);
  aviso('frente', 5.27, 5.73, 2.67, 2.85, 0.65, '18-62', {fondo: 0xf0f0ea, tinta: 0x222222});
  // floodlights
  [3.7, 8.2, 11.6].forEach(x => caja(x, x + 0.18, 3.0, 3.12, 0.5, 0.7, 'metal', 0x3a3a3a));

  // ---------- upper tower ----------
  caja(2.6, 14.4, 5.0, 13.5, 0.95, 12.5, 'ladrillo', LAD);
  // projecting end piers, up to the terrace parapet
  caja(2.6, 3.9, 5.0, 13.95, 0.45, 0.95, 'ladrillo', LAD);
  caja(13.4, 14.4, 5.0, 13.95, 0.45, 0.95, 'ladrillo', LAD);
  caja(2.6, 14.4, 4.93, 5.03, 0.42, 1.0, 'concreto', 0x8c6a57);
  // concrete balcony bands
  for (let k = 0; k < 4; k++) {
    const y = 5.0 + k * 2.7, h = k === 3 ? 0.9 : 0.8;
    caja(3.4, 13.4, y, y + h, -0.2, 0.95, 'concreto', CON);
    caja(3.37, 13.43, y + h - 0.07, y + h, -0.23, 0.95, 'concreto', 0xa69d8a);
    for (let j = 1; j < 8; j++) {
      const x = 3.4 + j * 1.25;
      pano('frente', x, x + 0.015, y + 0.03, y + h - 0.08, -0.206, 'liso', 0x968d7b);
    }
    [5.4, 10.6].forEach(x => caja(x, x + 0.07, y + 0.22, y + 0.29, -0.3, -0.2, 'metal', 0x4a4540));
  }
  // recessed windows, three per floor: wide - medium - medium
  for (let k = 0; k < 3; k++) {
    const y0 = 5.82 + k * 2.7, y1 = 7.2 + k * 2.7;
    caja(3.9, 13.4, y1, y1 + 0.5, 0.45, 0.95, 'ladrillo', LAD);
    caja(3.9, 13.4, y1 - 0.05, y1, 0.43, 0.95, 'concreto', 0x7d6455);
    vent('frente', 4.3, 7.9, y0, y1 - 0.05, 0.95, 1);
    [4.85, 6.05, 6.2, 7.4].forEach(x => caja(x, x + 0.06, y0, y1 - 0.05, 0.88, 0.95, 'metal', MAR));
    [[8.8, 10.7], [11.5, 13.35]].forEach(w => {
      vent('frente', w[0], w[1], y0, y1 - 0.05, 0.95, 1);
      caja(w[0] + 0.38, w[0] + 0.44, y0, y1 - 0.05, 0.88, 0.95, 'metal', MAR);
      caja(w[1] - 0.44, w[1] - 0.38, y0, y1 - 0.05, 0.88, 0.95, 'metal', MAR);
    });
  }
  // planted balcony on the middle band
  for (let i = 0; i < 22; i++) {
    const x = 3.6 + i * 0.44, h = 0.14 + ((i * 7) % 5) * 0.07;
    caja(x, x + 0.4, 8.5, 8.5 + h, -0.12, 0.25, 'liso', i % 3 ? 0x4f6b35 : 0x65803f);
    if (i % 4 === 1) caja(x + 0.1, x + 0.22, 8.5 + h, 8.57 + h, -0.12, 0, 'liso', 0xb8485a);
  }

  // ---------- terrace ----------
  techo(2.85, 14.15, 0.95, 4.6, 13.52, 'concreto', 0x9a8b7c);
  caja(2.6, 2.85, 13.5, 13.95, 0.95, 3.6, 'ladrillo', LAD);
  caja(14.15, 14.4, 13.5, 13.95, 0.95, 3.6, 'ladrillo', LAD);
  baranda('frente', 2.65, 14.35, 13.95, 0.55, {alto: 0.75, color: 0xb9c4c8, vidrio: 0xa9c8d2});
  baranda('izq', 0.55, 3.6, 13.95, 2.7, {alto: 1.0, color: 0xb9c4c8, vidrio: 0xa9c8d2});
  baranda('der', 0.55, 3.6, 13.95, 14.3, {alto: 1.0, color: 0xb9c4c8, vidrio: 0xa9c8d2});
  // curved brick shoulder rising to the penthouse
  [2.6, 14.15].forEach(x => {
    for (let i = 0; i < 5; i++) {
      const t = (i + 1) / 5;
      caja(x, x + 0.25, 13.9, 13.95 + 1.5 * t * t, 2.6 + i * 0.2, 2.8 + i * 0.2, 'ladrillo', LAD);
    }
  });

  // ---------- penthouse ----------
  caja(2.6, 14.4, 13.5, 15.7, 4.6, 12.5, 'ladrillo', LAD);
  caja(2.6, 2.85, 13.5, 15.7, 3.6, 4.6, 'ladrillo', LAD);
  caja(14.15, 14.4, 13.5, 15.7, 3.6, 4.6, 'ladrillo', LAD);
  vent('frente', 3.4, 8.3, 13.55, 15.3, 4.6, 5);
  vent('frente', 8.8, 13.6, 13.55, 15.3, 4.6, 5);
  caja(2.55, 14.45, 15.7, 15.8, 4.55, 12.5, 'concreto', OSC);

  // glass pergola over the terrace
  const zf = 0.65, zb = 4.6, yf = 15.2, yb = 15.6;
  [3.4, 6.75, 10.1, 13.45].forEach(x => caja(x, x + 0.09, 13.5, 15.2, 0.8, 0.89, 'metal', 0xc3c8c8));
  caja(3.3, 13.65, 15.08, 15.19, 0.8, 0.9, 'metal', 0xb4babc);
  cuad([3.3, yf, zf], [13.65, yf, zf], [13.65, yb, zb], [3.3, yb, zb], 'vidrio', 0xa8c3cc);
  for (let i = 0; i <= 15; i++) {
    const x = 3.3 + i * 0.686, z0 = 0.35, y0 = 15.17;
    [x, x + 0.06].forEach(q =>
      cuad([q, y0 - 0.08, z0], [q, yb - 0.08, zb], [q, yb + 0.05, zb], [q, y0 + 0.05, z0], 'metal', 0x65737c));
    cuad([x, y0 - 0.08, z0], [x + 0.06, y0 - 0.08, z0], [x + 0.06, yb - 0.08, zb], [x, yb - 0.08, zb], 'metal', 0x65737c);
    cuad([x, y0 + 0.05, z0], [x + 0.06, y0 + 0.05, z0], [x + 0.06, yb + 0.05, zb], [x, yb + 0.05, zb], 'metal', 0x65737c);
  }

  // ---------- rear volumes ----------
  caja(1.4, 15.6, 5.0, 15.7, 12.5, 19.15, 'ladrillo', LAD2);
  caja(1.35, 15.65, 15.7, 15.8, 12.45, 19.2, 'concreto', OSC);
  caja(2.6, 14.35, 5.0, 15.7, 19.15, 30.3, 'ladrillo', LAD);
  caja(2.6, 14.35, 15.7, 15.8, 19.2, 30.3, 'concreto', OSC);
  techo(2.8, 14.2, 4.8, 30.1, 15.82, 'concreto', 0x8d8279);

  // brick pilasters on the side walls
  caja(14.4, 14.7, 5.0, 16.0, 6.6, 7.4, 'ladrillo', LAD2);
  caja(2.3, 2.6, 5.0, 16.0, 6.6, 7.4, 'ladrillo', LAD2);
  caja(15.6, 15.8, 5.0, 15.95, 15.5, 16.1, 'ladrillo', LAD);
  caja(1.2, 1.4, 5.0, 15.95, 15.5, 16.1, 'ladrillo', LAD);

  // side windows
  for (let k = 0; k < 4; k++) {
    const y0 = 6.0 + k * 2.7, y1 = y0 + 1.3;
    vent('der', 9.0, 10.7, y0, y1, 14.4, 2);
    vent('izq', 9.0, 10.7, y0, y1, 2.6, 2);
    [[13.3, 14.7], [16.8, 18.2]].forEach(w => {
      vent('der', w[0], w[1], y0, y1, 15.6, 2);
      vent('izq', w[0], w[1], y0, y1, 1.4, 2);
    });
    [[21, 22.8], [25, 26.8]].forEach(w => {
      vent('der', w[0], w[1], y0, y1, 14.35, 2);
      vent('izq', w[0], w[1], y0, y1, 2.6, 2);
    });
    // back facade
    [[3.4, 6.4, 3], [7.4, 9.4, 2], [10.4, 13.5, 3]].forEach(w => {
      vent('fondo', w[0], w[1], y0, y1, 30.3, w[2]);
      caja(w[0] - 0.05, w[1] + 0.05, y0 - 0.1, y0, 30.3, 30.38, 'concreto', CON);
    });
  }
  vent('der', 4.5, 6.0, 14.1, 15.4, 14.4, 2);
  vent('izq', 4.5, 6.0, 14.1, 15.4, 2.6, 2);
  // back windows of the lower storeys
  vent('fondo', 10.2, 13.6, 3.3, 4.6, 30.3, 3);
  vent('fondo', 10.2, 13.6, 0.9, 2.2, 30.3, 3);
  vent('fondo', 3.4, 8.2, 3.3, 4.6, 34.6, 4);
  vent('fondo', 3.4, 8.2, 0.9, 2.2, 34.6, 4);

  // ---------- roof elements ----------
  caja(12.6, 13.6, 15.7, 16.3, 9.2, 10.2, 'ladrillo', LAD2);
  caja(12.5, 13.7, 16.3, 16.4, 9.1, 10.3, 'concreto', OSC);
  caja(13.8, 14.8, 15.7, 16.3, 16.6, 17.6, 'ladrillo', LAD2);
  caja(13.7, 14.9, 16.3, 16.4, 16.5, 17.7, 'concreto', OSC);
  caja(3.6, 4.6, 15.7, 16.3, 16.6, 17.6, 'ladrillo', LAD2);
  caja(3.5, 4.7, 16.3, 16.4, 16.5, 17.7, 'concreto', OSC);
  caja(7, 10, 15.7, 16.35, 20.5, 24, 'concreto', GRIS);
}
