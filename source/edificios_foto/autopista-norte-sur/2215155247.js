export const medidas = { ancho: 26.1, fondo: 33.9, alto: 20.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa39d92, CON2 = 0xb0aa9d, CREMA = 0xc2b9a2, LAD = 0xb26c4c, LAD2 = 0x97573c;
  const NEG = 0x272a30, MAR = 0x1b1d21, VID = 0x46535a, VID2 = 0x38444b, MET = 0xb4b6b4, BLA = 0xe6e0d6;
  const W = (cara, a0, a1, y0, y1, p, nx, ny, g) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MAR, nx: nx || 1, ny: ny || 1, grosor: g || 0.07 });
  // horizontal face, visible from below
  const sof = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  // window with a wide fixed pane and a narrow opening sash
  const VS = (cara, a0, a1, y0, y1, p) => {
    const m = a0 + (a1 - a0) * 0.68;
    W(cara, a0, m, y0, y1, p);
    W(cara, m, a1, y0, y1, p);
  };

  // ---------- MASSING ----------
  caja(0.7, 5.4, 0, 9.7, 0, 6.2, 'concreto', CON);            // glazed corner, lower floors
  caja(5.4, 26, 0, 6.8, 0, 6.2, 'ladrillo', LAD);             // brick base
  caja(0.5, 26, 0, 6.8, 6.2, 19.7, 'ladrillo', LAD);
  caja(0.35, 5.2, 6.8, 17.3, 6.2, 19.7, 'concreto', CON);     // concrete body, side street
  caja(5.2, 19.2, 6.8, 17.3, -0.95, 19.7, 'concreto', CON);   // concrete body, main street
  caja(19.2, 26, 6.8, 17.3, -0.8, 19.7, 'ladrillo', LAD);     // brick body on the right
  caja(1, 8, 0, 19.6, 19.7, 24.5, 'ladrillo', LAD);           // stair tower
  caja(8, 26, 0, 10.5, 19.7, 24.5, 'ladrillo', LAD);          // lower rear
  caja(1, 26, 0, 10.5, 24.5, 33.9, 'ladrillo', LAD);
  techo(1.2, 25.8, 24.7, 33.7, 10.53, 'concreto', 0x77736c);
  techo(5.4, 25.8, 0.9, 19.5, 17.33, 'concreto', 0x77736c);
  caja(10, 15, 17.3, 19.2, 11, 16, 'concreto', CON);          // rooftop machine room

  // soffits of the overhangs
  sof(5.2, 26, -0.95, 0, 6.79, 'liso', NEG);
  caja(5.3, 25.9, 6.6, 6.79, -0.12, 0, 'liso', NEG);
  sof(0.05, 0.5, 6.2, 19.7, 6.8, 'concreto', CON);

  // ---------- CORNER BAY ----------
  W('frente', 0.75, 5.35, 0.08, 3.05, 0, 4, 1, 0.09);
  W('izq', 0.05, 6.1, 0.08, 3.05, 0.7, 4, 1, 0.09);
  W('frente', 0.75, 4.75, 4.2, 6.5, 0, 3, 1, 0.09);
  W('frente', 4.75, 5.35, 4.2, 6.5, 0, 1, 2, 0.08);
  W('izq', 0.05, 6.1, 4.2, 6.5, 0.7, 4, 1, 0.09);
  W('frente', 0.85, 4.6, 7.7, 9.68, 0, 4, 1, 0.08);
  W('frente', 4.6, 5.15, 7.7, 9.68, 0, 1, 2, 0.07);
  W('izq', 0.1, 6.1, 7.7, 9.68, 0.7, 4, 1, 0.08);
  pano('frente', 0.95, 1.45, 3.65, 3.87, -0.02, 'liso', 0x4f7f78); // street name plate

  // brick bands
  for (const y of [9.7, 13.1]) {
    caja(0, 5.2, y, y + 1.6, -1.1, 6.2, 'ladrillo', LAD);
    sof(0, 5.2, -1.1, 6.2, y, 'concreto', CON2);
    for (const h of [y + 0.02, y + 1.42]) {
      pano('frente', 0, 5.2, h, h + 0.16, -1.115, 'ladrillo', LAD2);
    }
  }
  // fourth floor strip window
  caja(0.35, 5.2, 11.3, 13.1, -0.7, 6.2, 'liso', MAR);
  W('frente', 0.4, 4.6, 11.32, 13.08, -0.7, 2, 1, 0.09);
  W('frente', 4.6, 5.15, 11.32, 13.08, -0.7, 1, 1, 0.08);
  W('izq', -0.65, 6.1, 11.32, 13.08, 0.35, 4, 1, 0.09);

  // round balcony on the third floor
  {
    const cx = 2.85, r = 1.35, n = 12, y0 = 6.7, y1 = 7.5;
    const pt = i => {
      const a = Math.PI * i / n;
      return [cx - r * Math.cos(a), -r * Math.sin(a)];
    };
    for (let i = 0; i < n; i++) {
      const [xa, za] = pt(i), [xb, zb] = pt(i + 1);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', CON2);
      for (const y of [y0, y1]) {
        cuad([xb, y, zb], [xb, y, 0.1], [xa, y, 0.1], [xa, y, za], 'concreto', y === y0 ? 0x5a5854 : CON2);
      }
      for (const y of [7.72, 7.92, 8.12, 8.36]) {
        cuad([xa, y, za], [xb, y, zb], [xb, y + 0.04, zb], [xa, y + 0.04, za], 'metal', MET);
      }
    }
    for (let i = 1; i < n; i += 2) {
      const [x, z] = pt(i);
      caja(x - 0.025, x + 0.025, y1 - 0.05, 8.4, z - 0.02, z + 0.03, 'metal', MET);
    }
  }

  // set-back top floor with curved glass and curved beam
  caja(1.5, 5.2, 14.7, 17, 3, 6.2, 'concreto', CON);
  W('izq', 3.05, 6.15, 14.75, 17, 1.5, 3, 1, 0.08);
  caja(0.7, 5.2, 17, 17.9, 3, 6.2, 'concreto', CON);
  sof(0.7, 5.2, 3, 6.2, 17, 'concreto', CON2);
  caja(0.8, 1.25, 14.7, 17, 2.85, 3.3, 'concreto', CON2);
  {
    const n = 10;
    const pt = (i, rx, rz) => {
      const a = Math.PI / 2 * i / n;
      return [5.2 - rx * Math.cos(a), 3 - rz * Math.sin(a)];
    };
    for (let i = 0; i < n; i++) {
      const [xa, za] = pt(i, 4.5, 3.6), [xb, zb] = pt(i + 1, 4.5, 3.6);
      cuad([xa, 17, za], [xb, 17, zb], [xb, 17.9, zb], [xa, 17.9, za], 'concreto', CREMA);
      for (const y of [17, 17.9]) {
        cuad([xb, y, zb], [xb, y, 3.1], [xa, y, 3.1], [xa, y, za], 'concreto', CON2);
      }
      const [ga, ha] = pt(i, 3.7, 2.9), [gb, hb] = pt(i + 1, 3.7, 2.9);
      cuad([ga, 14.7, ha], [gb, 14.7, hb], [gb, 17, hb], [ga, 17, ha], 'vidrio', VID);
      if (i % 2 === 0) caja(ga - 0.05, ga + 0.05, 14.7, 17, ha - 0.05, ha + 0.05, 'metal', MAR);
    }
  }
  baranda('frente', 0.1, 5.2, 14.7, -1.0, { alto: 0.9, color: MET, cada: 1.0 });
  baranda('izq', -1.0, 6.2, 14.7, 0.1, { alto: 0.9, color: MET, cada: 1.0 });
  for (const y of [14.95, 15.17, 15.39]) {
    caja(0.1, 5.2, y, y + 0.03, -1.02, -0.98, 'metal', MET);
    caja(0.08, 0.12, y, y + 0.03, -1.0, 6.2, 'metal', MET);
  }

  // ---------- CONCRETE GRID ----------
  const filas = [[8.0, 9.9], [11.3, 13.1], [14.6, 16.4]];
  const antep = [[6.8, 8.0], [9.9, 11.3], [13.1, 14.6], [16.4, 17.6]];
  // main street: 4 columns
  for (const [y0, y1] of antep) {
    caja(5.2, 19.2, y0, y1, -1.13, -0.95, 'concreto', CON);
    sof(5.2, 19.2, -1.13, -0.95, y0, 'concreto', CON);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 5.2 + i * 3.5;
    const a = i === 0 ? x : x - 0.32, b = i === 4 ? x : x + 0.32;
    caja(a, b, 6.8, 17.6, -1.25, -0.95, 'concreto', CON2);
    if (i < 4) for (const [y0, y1] of filas) VS('frente', x + 0.5, x + 3.0, y0, y1, -0.95);
  }
  caja(5.2, 19.2, 17.3, 18.9, -1.13, 0.7, 'concreto', CON);
  // side street: 5 columns
  const P = 2.7;
  for (const [y0, y1] of antep) {
    caja(0.18, 0.35, y0, y1, 6.2, 19.7, 'concreto', CON);
    sof(0.18, 0.35, 6.2, 19.7, y0, 'concreto', CON);
  }
  for (let i = 0; i <= 5; i++) {
    const z = 6.2 + i * P;
    const a = i === 0 ? z : z - 0.28, b = i === 5 ? z : z + 0.28;
    caja(0.05, 0.35, 6.8, 17.6, a, b, 'concreto', CON2);
    caja(0.18, 0.5, 17.3, 18.3, i === 0 ? z : z - 0.4, i === 5 ? z : z + 0.4, 'concreto', CON);
    if (i < 5) for (const [y0, y1] of filas) VS('izq', z + 0.42, z + P - 0.42, y0, y1, 0.35);
  }
  // open parapet with sky slots
  caja(0.35, 0.5, 17.3, 17.6, 6.2, 19.7, 'concreto', CON);
  caja(0.18, 0.5, 18.25, 19.2, 6.2, 19.7, 'concreto', CON);
  sof(0.18, 0.5, 6.2, 19.7, 18.25, 'concreto', CON);

  // ---------- BRICK BODY, RIGHT ----------
  for (const c of [21.0, 24.4]) {
    for (const [y0, y1] of filas) {
      VS('frente', c - 0.85, c + 0.85, y0, y1, -0.8);
      caja(c - 0.95, c + 0.95, y0 - 0.12, y0, -0.88, -0.8, 'ladrillo', LAD2);
    }
  }
  caja(19.2, 26, 17.3, 18.6, -0.3, 0.7, 'concreto', CON2);
  baranda('frente', 19.3, 25.9, 17.3, -0.7, { alto: 0.6, color: MET, cada: 1.1 });

  // ---------- CURVED BLACK VISOR ----------
  {
    // d: distance inward from the outer edge, y: height
    const Q = [[2.2, 17.9], [1.3, 18.1], [0.7, 18.5], [0.25, 19.3], [0, 20.5], [2.2, 19.9]];
    const X1 = 26, Z1 = 6.4, Z0 = -1.5;
    for (let i = 0; i < 6; i++) {
      const [d, y] = Q[i], [e, w] = Q[(i + 1) % 6];
      const col = i < 4 ? NEG : 0x33363c;
      cuad([d, y, Z0 + d], [X1, y, Z0 + d], [X1, w, Z0 + e], [e, w, Z0 + e], 'metal', col);
      cuad([d, y, Z1], [d, y, Z0 + d], [e, w, Z0 + e], [e, w, Z1], 'metal', col);
    }
    for (const q of [[0, 1, 2, 3], [0, 3, 4, 5]]) {
      const c = q.map(k => [X1, Q[k][1], Z0 + Q[k][0]]);
      cuad(c[0], c[1], c[2], c[3], 'metal', NEG);
      const f = q.map(k => [Q[k][0], Q[k][1], Z1]);
      cuad(f[0], f[1], f[2], f[3], 'metal', NEG);
    }
  }

  // ---------- GROUND FLOORS, MAIN STREET ----------
  // second floor picture window
  W('frente', 7.6, 8.2, 4.0, 6.55, 0, 1, 2, 0.08);
  W('frente', 8.2, 14.6, 4.0, 6.55, 0, 4, 1, 0.09);
  // projecting glass entrance
  caja(7.3, 14.7, 0, 2.95, -0.9, 0, 'liso', VID2);
  W('frente', 7.3, 9.9, 0.06, 2.95, -0.9, 2, 1, 0.08);
  W('frente', 9.9, 12.1, 0.06, 2.3, -0.9, 2, 1, 0.09);
  W('frente', 9.9, 12.1, 2.3, 2.95, -0.9, 1, 1, 0.08);
  W('frente', 12.1, 14.7, 0.06, 2.95, -0.9, 2, 1, 0.08);
  W('izq', -0.88, -0.02, 0.06, 2.95, 7.3);
  W('der', -0.88, -0.02, 0.06, 2.95, 14.7);
  caja(10.88, 10.94, 0.9, 1.5, -1.0, -0.9, 'metal', MET);
  caja(11.06, 11.12, 0.9, 1.5, -1.0, -0.9, 'metal', MET);
  // sloped canopy
  cuad([7.1, 2.96, -1.4], [14.9, 2.96, -1.4], [14.9, 3.4, 0], [7.1, 3.4, 0], 'metal', 0x55585c);
  caja(7.1, 14.9, 2.9, 2.98, -1.42, -1.36, 'metal', MAR);
  for (let i = 0; i <= 8; i++) {
    const x = 7.1 + i * 0.965;
    cuad([x, 2.99, -1.4], [x + 0.05, 2.99, -1.4], [x + 0.05, 3.43, 0], [x, 3.43, 0], 'metal', MAR);
  }
  for (const x of [7.1, 14.9]) {
    cuad([x, 2.92, -1.4], [x, 2.92, 0], [x, 3.4, 0], [x, 2.98, -1.4], 'metal', MAR);
  }
  // double-height glazing on the right
  W('frente', 16.1, 24.6, 0.06, 3.1, 0, 6, 1, 0.09);
  W('frente', 16.1, 24.6, 3.45, 6.5, 0, 6, 1, 0.09);
  caja(16.1, 24.6, 3.1, 3.45, -0.08, 0, 'liso', NEG);
  // white stripes on the brick piers
  for (const y of [0.32, 0.56, 0.8, 1.04]) {
    pano('frente', 5.42, 7.28, y, y + 0.09, -0.015, 'liso', BLA);
    pano('frente', 14.75, 16.05, y, y + 0.09, -0.015, 'liso', BLA);
    pano('frente', 24.7, 26, y, y + 0.09, -0.015, 'liso', BLA);
  }
  const sig = { fondo: 0xf1f1ef, tinta: 0xa3262a };
  aviso('frente', 6.0, 6.7, 2.1, 2.8, -0.03, 'PROHIBIDO PARQUEAR', sig);
  aviso('frente', 15.1, 15.75, 2.1, 2.8, -0.03, 'PROHIBIDO PARQUEAR', sig);

  // ---------- GROUND FLOORS, SIDE STREET ----------
  for (let i = 0; i < 4; i++) {
    const z = 6.2 + i * P;
    const a = z + (i === 0 ? 0.95 : 0.45), b = z + P - 0.4;
    W('izq', a, b, 0.08, 2.75, 0.5, 2, 1);
    VS('izq', a, b, 3.8, 6.1, 0.5);
    caja(0.42, 0.5, 3.66, 3.8, a - 0.08, b + 0.08, 'ladrillo', LAD2);
  }
  aviso('izq', 6.3, 6.95, 2.0, 2.7, 0.47, 'PROHIBIDO PARQUEAR', sig);
  aviso('izq', 17.7, 18.35, 2.0, 2.7, 0.47, 'PROHIBIDO PARQUEAR', sig);

  // stair tower: tall glazing, porthole
  W('izq', 19.9, 23.2, 3.4, 12.2, 1, 3, 6, 0.08);
  W('izq', 20.2, 22.6, 0.05, 2.6, 1, 2, 1, 0.09);
  {
    const cz = 21.6, cy = 14.6, r = 0.75, n = 12;
    const q = i => {
      const a = Math.PI * 2 * i / n;
      return [cz + r * Math.cos(a), cy + r * Math.sin(a)];
    };
    for (let i = 0; i < n / 2; i++) {
      const [a, b] = q(i), [c, d] = q(i + 1);
      cuad([0.96, b, a], [0.96, d, c], [0.96, cy - 0.02, c], [0.96, cy - 0.02, a], 'vidrio', VID2);
      cuad([0.96, 2 * cy - b, a], [0.96, 2 * cy - d, c], [0.96, cy + 0.02, c], [0.96, cy + 0.02, a], 'vidrio', VID2);
      // white hood over the porthole
      cuad([1, b, a], [1, d, c], [0.45, d, c], [0.45, b, a], 'liso', BLA);
    }
  }
  caja(1, 8, 19.6, 19.75, 19.7, 24.5, 'ladrillo', LAD2);

  // lower rear volume, side street
  rejilla(25.2, 33.4, 0.4, 10.1, 3, 3, (a0, a1, y0, y1) => {
    W('izq', a0 + 0.6, a1 - 0.6, y0 + 0.8, y1 - 0.6, 1, 2, 1);
  });

  // ---------- BACK ----------
  rejilla(1.6, 25.4, 0.4, 10.1, 7, 3, (a0, a1, y0, y1) => {
    W('fondo', a0 + 0.7, a1 - 0.7, y0 + 0.8, y1 - 0.6, 33.9, 2, 1);
  });
  for (let i = 0; i < 5; i++) {
    const x = 8.8 + i * 3.4;
    for (const [y0, y1] of [filas[1], filas[2]]) W('fondo', x, x + 1.9, y0, y1, 19.7, 2, 1);
  }
  W('fondo', 3.4, 5.6, 11.6, 13.2, 24.5, 2, 1);
  W('fondo', 3.4, 5.6, 15, 16.6, 24.5, 2, 1);
}
