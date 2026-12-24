export const medidas = { ancho: 24.7, fondo: 22.7, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const D = 22.6;
  const BL = 0xe9e6df, BL2 = 0xdedad1, ZOC = 0xbdb8ac, NEG = 0x24262b, NEG2 = 0x17181b;
  const BRO = 0x8f8068, VID = 0x2c3438, ROJO = 0xd3222f, TEJA = 0xa8583c, GRIS = 0x8b8c8a;

  // Two-slope roof with closed gables
  const dosAguas = (x0, x1, z0, z1, yb, ya, yc, mat, col, colG) => {
    const zm = (z0 + z1) / 2;
    inclinado(x0, x1, ya, z0, yc, zm, mat, col);
    inclinado(x0, x1, yc, zm, ya, z1, mat, col);
    for (const x of [x0, x1]) {
      cuad([x, yb, z0], [x, yb, zm], [x, yc, zm], [x, ya, z0], 'liso', colG);
      cuad([x, yb, zm], [x, yb, z1], [x, ya, z1], [x, yc, zm], 'liso', colG);
    }
    if (ya - yb > 0.02) {
      pano('frente', x0, x1, yb, ya, z0, 'liso', colG);
      pano('fondo', x0, x1, yb, ya, z1, 'liso', colG);
    }
  };
  const columna = (cx, cz, r, y0, y1) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', BL);
    }
  };

  // ---------- 1. Tall white party wall at the left end ----------
  caja(0, 1.3, 0, 6.1, 0, 7, 'liso', BL);
  caja(0, 1.3, 0, 4.6, 7, D, 'liso', BL2);
  caja(0, 1.3, 6.1, 6.16, 0, 7, 'concreto', 0xc9c5bb);
  caja(1.3, 1.4, 0, 5.6, 0.12, 0.22, 'liso', 0xd6d3cb); // downpipe
  caja(1.3, 1.4, 0, 5.6, 0.22, 1.1, 'liso', BL);

  // ---------- 2. ENVIA shop ----------
  caja(1.3, 6.6, 0, 4.4, 1.1, D, 'liso', BL);
  caja(1.4, 6.6, 0, 0.12, 0, 1.1, 'concreto', 0xb5b0a6);
  columna(1.86, 0.42, 0.32, 0.1, 4.36);
  columna(6.16, 0.42, 0.32, 0.1, 4.36);
  // canopy, soffit and corrugated edge
  caja(1.4, 6.6, 4.34, 4.66, -0.1, 1.1, 'liso', 0xd5d1c8);
  dosAguas(1.4, 6.6, -0.18, D, 4.4, 4.72, 5.35, 'metal', 0x77756f, BL2);
  for (let x = 1.42; x < 6.45; x += 0.24) {
    caja(x, x + 0.13, 4.65, 4.79, -0.25, 0.1, 'metal', 0x4b4a47);
  }
  // red sign
  caja(2.3, 5.85, 2.98, 4.0, 0.92, 1.1, 'metal', 0xc9c9c9);
  pano('frente', 2.35, 5.8, 3.03, 3.95, 0.91, 'liso', ROJO);
  aviso('frente', 2.5, 3.5, 3.1, 3.92, 0.9, 'e', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 3.6, 5.7, 3.33, 3.9, 0.9, 'envia', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 3.75, 5.6, 3.09, 3.29, 0.9, 'pasión por lo que hacemos', { fondo: ROJO, tinta: 0xffffff });
  // glazing behind the white grille
  ventana('frente', 2.3, 4.95, 0.4, 2.55, 1.1, { vidrio: 0x353b3e, marco: 0xf0efeb, grosor: 0.07, nx: 2 });
  caja(2.28, 5.85, 0.1, 0.4, 0.98, 1.1, 'liso', 0xdad7cf);
  const nb = 14, bw = 2.65 / nb;
  for (let i = 0; i <= nb; i++) {
    const x = 2.3 + i * bw;
    caja(x - 0.014, x + 0.014, 0.4, 2.55, 0.98, 1.01, 'metal', 0xf4f3ef);
  }
  for (let i = 0; i < nb; i++) {
    const off = [0, 0.28, 0.12][i % 3];
    for (let k = 0; k < 4; k++) {
      const y = 0.58 + off + k * 0.48;
      if (y < 2.5) pano('frente', 2.3 + i * bw, 2.3 + (i + 1) * bw, y, y + 0.03, 0.975, 'metal', 0xf4f3ef);
    }
  }
  caja(2.27, 4.98, 0.38, 0.44, 0.96, 1.1, 'metal', 0xf4f3ef);
  caja(2.27, 4.98, 2.5, 2.56, 0.96, 1.1, 'metal', 0xf4f3ef);
  // open entrance on the right
  ventana('frente', 5.02, 5.8, 0.4, 2.55, 1.1, { vidrio: 0x4b4744, marco: 0xe4e2dc, grosor: 0.06 });
  inclinado(4.95, 5.85, 0.13, 0.0, 0.41, 0.98, 'concreto', 0xb9b6ae);
  aviso('frente', 5.3, 5.62, 2.66, 2.8, 1.08, '106-37', { fondo: 0x202020, tinta: 0xffffff });
  // masonry chimney behind the roof
  caja(3.2, 4.4, 4.4, 6.05, 5.0, 6.0, 'concreto', 0x77736b);
  caja(3.1, 4.5, 6.05, 6.2, 4.9, 6.1, 'concreto', 0x5f5c56);

  // ---------- 3. Central white premises (240 m2, for rent) ----------
  caja(6.6, 17.1, 0, 4.25, 0.25, D, 'liso', BL);
  techo(6.75, 16.95, 0.3, D - 0.15, 4.27, 'concreto', 0x99968e);
  caja(6.6, 17.1, 4.25, 4.6, 0.25, 0.45, 'liso', BL);
  caja(6.6, 17.1, 4.25, 4.5, D - 0.15, D, 'liso', BL2);
  caja(6.6, 6.75, 4.25, 4.6, 0.45, D - 0.15, 'liso', BL2);
  caja(16.95, 17.1, 4.25, 4.6, 0.45, D - 0.15, 'liso', BL2);
  // front wall skin, leaving openings recessed
  caja(6.6, 17.1, 2.42, 4.6, 0, 0.25, 'liso', BL);
  caja(6.6, 7.2, 0, 2.42, 0, 0.25, 'liso', BL);
  caja(15.95, 17.1, 0, 2.42, 0, 0.25, 'liso', BL);
  caja(11.8, 15.95, 0, 0.3, 0, 0.25, 'liso', BL2);
  // left projecting frame with its ledge
  caja(7.2, 11.8, 2.42, 3.0, -0.2, 0, 'liso', 0xefece5);
  caja(7.2, 7.45, 0, 2.42, -0.2, 0.25, 'liso', BL);
  caja(7.45, 9.25, 0, 0.3, -0.2, 0.25, 'liso', BL2);
  caja(9.25, 9.7, 0, 2.42, -0.2, 0.25, 'liso', BL);
  caja(11.45, 11.8, 0, 2.42, -0.2, 0.25, 'liso', BL);
  caja(9.7, 11.45, 0, 0.18, -0.2, 0.25, 'concreto', ZOC);
  caja(9.6, 11.5, 0, 0.09, -0.55, -0.2, 'concreto', ZOC);
  // plinth
  caja(6.6, 7.2, 0, 0.2, -0.04, 0, 'concreto', ZOC);
  caja(11.8, 17.1, 0, 0.17, -0.05, 0, 'concreto', ZOC);
  // openings
  ventana('frente', 7.45, 9.25, 0.3, 2.42, 0.25, { vidrio: VID, marco: BRO, grosor: 0.06 });
  aviso('frente', 7.76, 9.08, 0.98, 2.1, 0.17, '240 MTS', { fondo: 0xf5f5f2, tinta: 0x1b1b1b });
  ventana('frente', 9.7, 10.15, 0.18, 2.42, 0.25, { vidrio: VID, marco: BRO, grosor: 0.05 });
  ventana('frente', 10.15, 10.98, 0.18, 2.42, 0.25, { vidrio: 0x343d40, marco: BRO, grosor: 0.04 });
  ventana('frente', 10.98, 11.45, 0.18, 2.42, 0.25, { vidrio: VID, marco: BRO, grosor: 0.05 });
  caja(10.6, 10.64, 0.3, 2.3, 0.13, 0.25, 'metal', 0xc9ccca);
  caja(10.78, 10.82, 0.3, 2.3, 0.13, 0.25, 'metal', 0xc9ccca);
  const cortes = [11.8, 12.8, 13.82, 14.86, 15.95];
  for (let i = 0; i < 4; i++) {
    ventana('frente', cortes[i], cortes[i + 1], 0.3, 2.42, 0.25,
      { vidrio: i === 3 ? 0x7f8f8f : VID, marco: BRO, grosor: 0.06 });
  }
  aviso('frente', 13.45, 14.5, 1.2, 1.98, 0.16, 'ARRIENDA 321 338 5450 310 771 8191', { fondo: 0xf3f5f6, tinta: 0x1d4f8c });
  // green banner
  caja(12.58, 13.24, 3.42, 3.46, -0.05, 0, 'metal', 0x4a4a48);
  aviso('frente', 12.62, 13.2, 2.56, 3.43, -0.03, 'NOS TRASLADAMOS AL FRENTE', { fondo: 0x4fa54a, tinta: 0xffffff });
  aviso('frente', 10.45, 10.75, 2.55, 2.68, -0.215, '106-45', { fondo: 0xd8d5cc, tinta: 0x222222 });
  // louvred vent
  caja(16.26, 16.68, 0.35, 1.36, -0.03, 0, 'metal', 0xdedcd6);
  pano('frente', 16.31, 16.63, 0.4, 1.31, -0.035, 'liso', 0x2a2a2a);
  for (let i = 0; i < 9; i++) {
    const y = 0.43 + i * 0.1;
    caja(16.31, 16.63, y, y + 0.03, -0.06, -0.03, 'metal', 0xc8c6c0);
  }
  // low vents in the plinth
  pano('frente', 11.95, 12.1, 0.03, 0.14, -0.056, 'liso', 0x2a2623);
  pano('frente', 12.45, 12.6, 0.03, 0.14, -0.056, 'liso', 0x2a2623);
  // tiled roof showing over the parapet
  dosAguas(9.4, 14.2, 3, 11.4, 4.25, 4.4, 5.85, 'ladrillo', TEJA, BL2);
  caja(9.35, 14.25, 5.8, 5.92, 7.1, 7.3, 'ladrillo', 0x8f4a33);
  caja(8, 9.6, 4.25, 4.55, 14, 15.6, 'metal', GRIS);
  techo(8.1, 9.5, 14.1, 15.5, 4.57, 'vidrio', 0x8fa3a8);
  caja(11.6, 13.2, 4.25, 4.55, 14, 15.6, 'metal', GRIS);
  techo(11.7, 13.1, 14.1, 15.5, 4.57, 'vidrio', 0x8fa3a8);

  // ---------- 4. LUVANIA ----------
  caja(17.1, 22.25, 0, 4.3, 0.35, D, 'liso', BL2);
  techo(17.2, 22.15, 0.4, D - 0.1, 4.32, 'concreto', 0x8f8d87);
  caja(17.1, 22.25, 2.34, 4.64, -0.1, 0.35, 'liso', NEG);
  caja(17.1, 22.25, 2.26, 2.36, -0.16, 0.35, 'metal', NEG2);
  caja(17.1, 17.22, 0, 2.3, -0.05, 0.35, 'liso', NEG);
  caja(22.13, 22.25, 0, 2.3, -0.05, 0.35, 'liso', NEG);
  caja(17.22, 22.13, 0, 0.08, -0.05, 0.35, 'concreto', 0xc6c8c8);
  for (const x of [18.85, 20.55]) caja(x, x + 0.015, 2.36, 4.64, -0.105, -0.1, 'liso', 0x1b1d21);
  aviso('frente', 17.95, 21.45, 3.3, 4.12, -0.12, 'Luvania', { fondo: NEG, tinta: 0xf4f2ee });
  aviso('frente', 18.35, 21.2, 3.02, 3.22, -0.12, 'INNOVACION ESTETICA', { fondo: NEG, tinta: 0xe6e4e0 });
  aviso('frente', 18.95, 20.85, 2.68, 2.92, -0.12, 'www.luvania.com', { fondo: NEG, tinta: 0xf4f2ee });
  // orange flower logo
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2 + Math.PI / 8, c = Math.cos(a), s = Math.sin(a);
    const fx = 20.78, fy = 4.2, r = 0.27, w = 0.06, m = 0.14;
    cuad([fx, fy, -0.13], [fx + c * m - s * w, fy + s * m + c * w, -0.13],
      [fx + c * r, fy + s * r, -0.13], [fx + c * m + s * w, fy + s * m - c * w, -0.13], 'liso', i % 2 ? 0xe58a5c : 0xf0b08a);
  }
  // shopfront
  pano('frente', 17.22, 18.0, 0.08, 2.26, 0.34, 'liso', NEG2);
  ventana('frente', 18.0, 18.95, 0.08, 2.26, 0.35, { vidrio: 0x7f8d8c, marco: 0xb9bcbc, grosor: 0.05 });
  ventana('frente', 18.95, 19.5, 0.08, 2.26, 0.35, { vidrio: 0x8b9896, marco: 0xb9bcbc, grosor: 0.05 });
  caja(18.84, 18.88, 0.8, 1.5, 0.24, 0.35, 'metal', 0xd8d8d8);
  caja(19.5, 19.62, 0.08, 2.3, 0.05, 0.35, 'liso', NEG);
  caja(19.62, 22.13, 0.08, 0.28, 0.05, 0.35, 'liso', NEG);
  ventana('frente', 19.62, 22.13, 0.28, 2.26, 0.35, { vidrio: 0x7c8b88, marco: NEG2, grosor: 0.08, saliente: 0.1 });
  // folded black security gates
  const reja = (x0, x1, n) => {
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      const z = i % 2 ? -0.32 : -0.12;
      caja(x - 0.015, x + 0.015, 0, 2.3, z - 0.015, z + 0.015, 'metal', NEG2);
    }
    for (const y of [0.12, 1.1, 2.24]) caja(x0, x1, y, y + 0.05, -0.33, -0.05, 'metal', NEG2);
  };
  reja(17.14, 17.92, 9);
  reja(21.85, 22.24, 5);
  // floodlight and camera
  caja(19.95, 20.0, 4.6, 4.76, -0.3, 0.05, 'metal', 0x55575a);
  caja(19.8, 20.15, 4.66, 4.84, -0.42, -0.26, 'metal', 0x6d706f);
  caja(22.12, 22.24, 2.55, 2.67, -0.28, -0.1, 'liso', 0xf0f0ee);

  // ---------- 5. White unit at the right end ----------
  caja(22.25, 24.7, 0, 4.25, 0.35, D, 'liso', BL);
  techo(22.35, 24.55, 0.4, D - 0.1, 4.27, 'concreto', 0x99968e);
  caja(22.25, 24.7, 2.32, 4.56, 0, 0.35, 'liso', 0xeceae5);
  caja(22.25, 22.48, 0, 2.32, 0, 0.35, 'liso', BL);
  caja(24.42, 24.7, 0, 2.32, 0, 0.35, 'liso', BL);
  caja(22.48, 24.42, 0, 0.26, 0, 0.35, 'concreto', 0xcfccc4);
  caja(24.55, 24.7, 4.25, 4.56, 0.35, D, 'liso', BL2);
  ventana('frente', 22.48, 24.42, 0.26, 2.32, 0.35, { vidrio: 0x89938f, marco: 0xc4c3bd, grosor: 0.05 });
  aviso('frente', 23.05, 23.95, 1.35, 2.1, 0.26, 'ARRIENDA 321 338 5450 310 771 8191', { fondo: 0xf3f5f6, tinta: 0x1d4f8c });
  // weathered plaster above the opening
  pano('frente', 22.5, 24.2, 2.42, 2.72, -0.008, 'concreto', 0xd3d0c8);
  pano('frente', 22.8, 23.7, 2.72, 2.86, -0.008, 'concreto', 0xdbd8d0);

  // ---------- 6. Rear facade (inferred) ----------
  for (const [a, b] of [[2.2, 3.6], [7.6, 9.4], [13.6, 15.4], [18, 19.6], [22.9, 24.1]]) {
    ventana('fondo', a, b, 1.1, 2.4, D, { vidrio: 0x46525a, marco: 0xb5b3ac, grosor: 0.06, nx: 2 });
  }
  for (const [a, b] of [[4.6, 5.5], [11, 12], [20.5, 21.4]]) {
    pano('fondo', a, b, 0, 2.2, D + 0.02, 'metal', 0x6f706c);
  }
}
