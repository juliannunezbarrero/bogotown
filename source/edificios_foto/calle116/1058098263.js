export const medidas = { ancho: 10.1, fondo: 27.2, alto: 20.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, F = 27.1;
  const BL = 0xe9e9e6, NE = 0x2b2c2f, MU = 0xe2e2de, MA = 0x22272b;
  const VI = 0x4d5e6c, AZ = 0x7da3c6, OSC = 0x2c353c;
  const XI = 0.15, XD = 9.95, ZF = 0.2, ZC = 1.8;

  // ---------- main volumes ----------
  caja(XI, XD, 3.9, 19.0, ZF, F, 'liso', MU);
  caja(XI, 4.7, 0, 3.9, 1.3, F, 'liso', MU);
  caja(4.7, XD, 0, 3.9, 9, F, 'liso', 0xb9bab8);
  caja(9.7, XD, 0, 3.9, 1.3, 9, 'liso', MU);

  // soffit of the overhang and garage ceiling, garage floor
  cuad([0, 3.89, 0], [W, 3.89, 0], [W, 3.89, 1.8], [0, 3.89, 1.8], 'liso', 0x55575a);
  cuad([4.7, 3.89, 1.8], [9.7, 3.89, 1.8], [9.7, 3.89, 9], [4.7, 3.89, 9], 'liso', 0x3a3c3f);
  techo(4.7, 9.7, 1.3, 9, 0.03, 'concreto', 0x77777a);
  for (let i = 0; i < 4; i++) {
    const z = 2.3 + i * 1.7;
    cuad([5.4, 3.86, z], [9.0, 3.86, z], [9.0, 3.86, z + 0.12], [5.4, 3.86, z + 0.12], 'liso', 0xf6f8ff);
  }

  // ---------- striped bands wrapping the front volume ----------
  const banda = (y0, y1, blanca) => {
    const r = blanca ? 0 : 0.06;
    caja(r, W - r, y0, y1, r, ZC, 'liso', blanca ? BL : NE);
    // underside, seen from the street
    cuad([r, y0, r], [W - r, y0, r], [W - r, y0, ZC], [r, y0, ZC], 'liso', blanca ? 0xc4c4c1 : 0x222326);
  };
  [
    [3.9, 4.45, 0], [4.45, 4.95, 1], [4.95, 5.35, 0], [5.35, 5.8, 1],
    [7.85, 8.25, 0], [8.25, 8.7, 1], [8.7, 9.08, 0], [9.08, 9.5, 1],
    [11.4, 11.8, 0], [11.8, 12.25, 1], [12.25, 12.65, 0], [12.65, 13.1, 1],
    [14.9, 15.2, 0], [15.2, 15.55, 1], [15.55, 15.85, 0], [15.85, 16.2, 1],
    [17.9, 18.3, 0], [18.3, 19.0, 1]
  ].forEach(b => banda(b[0], b[1], b[2]));

  // thin vertical panel joints on the black stripes
  [[4.95, 5.35], [8.7, 9.08], [12.25, 12.65], [15.55, 15.85], [17.9, 18.3]].forEach(b => {
    for (let i = 1; i < 6; i++) {
      const x = i * W / 6;
      pano('frente', x - 0.015, x + 0.015, b[0], b[1], 0.05, 'liso', 0x8b8d8f);
    }
  });

  // ---------- front glazing ----------
  const paño = (x0, x1, y0, y1, col) =>
    ventana('frente', x0, x1, y0, y1, ZF, { vidrio: col, marco: MA, grosor: 0.05, saliente: 0.05 });
  const fila = (edges, y0, y1, col) => {
    for (let i = 0; i < edges.length - 1; i++) paño(edges[i], edges[i + 1], y0, y1, col);
  };

  // floors 2 and 3: seven panes with an upper transom
  const e7 = [0.15, 1.65, 3.15, 4.6, 5.65, 7.05, 8.5, 9.95];
  [[5.8, 7.85], [9.5, 11.4]].forEach(f => {
    fila(e7, f[0], f[1], VI);
    caja(XI, XD, f[1] - 0.45, f[1] - 0.4, 0.13, ZF, 'metal', MA);
  });
  // floor 4: six panes
  const e6 = [0.15, 1.7, 3.4, 5.0, 6.6, 8.2, 9.95];
  fila(e6, 13.1, 14.9, VI);
  // floor 5: two panes, white post, four panes
  fila([0.15, 1.6, 3.15], 16.2, 17.9, VI);
  caja(3.15, 3.5, 16.2, 17.9, 0.08, ZF, 'liso', BL);
  fila([3.5, 5.1, 6.65, 8.2, 9.95], 16.2, 17.9, VI);
  // open sash on floor 5
  pano('frente', 5.2, 6.55, 16.85, 17.82, 0.13, 'liso', 0x17191b);

  // low railings in front of the opening panes
  const rail = (x0, x1, y) => baranda('frente', x0, x1, y, 0.1, { alto: 0.6, color: MA, cada: 0.5 });
  rail(0.2, 1.7, 13.1);
  rail(5.0, 8.2, 13.1);
  rail(1.6, 3.1, 16.2);
  rail(5.1, 8.2, 16.2);

  // glazing returning around both corners
  [[5.8, 7.85], [9.5, 11.4], [13.1, 14.9], [16.2, 17.9]].forEach((f, i) => {
    const c = i > 1 ? AZ : VI;
    ventana('der', ZF, ZC, f[0], f[1], XD, { vidrio: c, marco: MA, grosor: 0.05, nx: 2 });
    ventana('izq', ZF, ZC, f[0], f[1], XI, { vidrio: c, marco: MA, grosor: 0.05, nx: 2 });
  });

  // ---------- sign ----------
  aviso('frente', 2.8, 6.9, 11.82, 12.63, -0.03, 'Chevillott', { fondo: NE, tinta: 0x7fc21f });

  // ---------- ground floor ----------
  caja(0.15, 0.95, 0, 3.9, 0.9, 1.3, 'liso', BL);
  pano('frente', 0.95, 4.7, 0, 3.9, 1.28, 'liso', 0x25282b);
  ventana('frente', 1.0, 3.45, 0.15, 2.75, 1.27, { vidrio: OSC, marco: MA, nx: 3 });
  ventana('frente', 1.0, 3.45, 2.75, 3.8, 1.27, { vidrio: OSC, marco: MA, nx: 3 });
  // horizontal louvres beside the garage
  for (let i = 0; i < 17; i++) {
    const y = 0.12 + i * 0.22;
    caja(3.5, 4.7, y, y + 0.1, 1.15, 1.3, 'metal', 0x303337);
  }
  caja(3.45, 3.55, 0, 3.9, 1.12, 1.3, 'metal', MA);
  caja(4.62, 4.72, 0, 3.9, 1.12, 1.3, 'metal', MA);
  // garage back wall details
  pano('frente', 6.3, 7.3, 1.5, 2.5, 8.97, 'liso', 0xe0b23a);
  pano('frente', 8.0, 9.0, 0.03, 2.2, 8.97, 'liso', 0x4a4c4f);
  // full height bars at the right corner
  for (let i = 0; i < 9; i++) {
    const x = 8.3 + i * 0.18;
    caja(x, x + 0.05, 0, 3.9, 1.0, 1.05, 'metal', MA);
  }
  for (let i = 0; i < 6; i++) {
    const z = 0.12 + i * 0.18;
    caja(9.87, 9.92, 0, 3.9, z, z + 0.05, 'metal', MA);
  }
  caja(8.3, 9.92, 2.3, 2.38, 1.0, 1.06, 'metal', MA);
  caja(8.3, 9.92, 0.1, 0.18, 1.0, 1.06, 'metal', MA);

  // ---------- roof and parapets ----------
  techo(XI, XD, ZF, F, 19.02, 'concreto', 0x9a9b98);
  caja(3.9, W, 19.0, 19.25, 0, 0.3, 'liso', BL);
  caja(3.9, W - 0.06, 19.25, 19.75, 0.06, 0.3, 'liso', NE);
  caja(3.9, W, 19.75, 20.3, 0, 0.3, 'liso', BL);
  // front stripes returning on the right side
  caja(9.75, W, 19.0, 19.25, 0.3, ZC, 'liso', BL);
  caja(9.75, W - 0.06, 19.25, 19.75, 0.3, ZC, 'liso', NE);
  caja(9.75, W, 19.75, 20.3, 0.3, ZC, 'liso', BL);
  caja(9.75, XD, 19.0, 20.0, ZC, F, 'liso', MU);
  caja(XI, 0.35, 19.0, 20.0, 3.0, F, 'liso', MU);
  caja(0.35, 9.75, 19.0, 20.0, F - 0.2, F, 'liso', MU);

  // blue glass enclosure on the terrace, left corner
  caja(0.15, 3.9, 19.0, 20.6, 0.15, 3.0, 'vidrio', AZ);
  const mt = { vidrio: AZ, marco: MA, grosor: 0.05, saliente: 0.05 };
  ventana('frente', 0.15, 3.9, 19.0, 20.6, 0.15, Object.assign({ nx: 5 }, mt));
  ventana('izq', 0.15, 3.0, 19.0, 20.6, 0.15, Object.assign({ nx: 3 }, mt));
  ventana('der', 0.3, 3.0, 19.0, 20.6, 3.9, Object.assign({ nx: 3 }, mt));
  ventana('fondo', 0.15, 3.9, 19.0, 20.6, 3.0, Object.assign({ nx: 5 }, mt));
  for (let i = 0; i < 6; i++) {
    const x = 0.15 + i * 0.738;
    caja(x, x + 0.06, 20.6, 20.66, 0.15, 3.0, 'metal', MA);
  }
  caja(0.15, 3.9, 20.6, 20.66, 0.15, 0.21, 'metal', MA);
  caja(0.15, 3.9, 20.6, 20.66, 2.94, 3.0, 'metal', MA);

  // discreet roof equipment, hidden behind the parapet
  caja(6.0, 7.2, 19.0, 19.8, 15, 16, 'metal', 0xb4b7b8);
  caja(3.0, 4.2, 19.0, 19.7, 20, 21, 'metal', 0xb4b7b8);

  // ---------- right side: top ribbon and slits ----------
  [[2.2, 9.4, 4, OSC], [9.9, 13.6, 2, AZ], [14.6, 19.6, 3, OSC], [20.1, 26.2, 3, OSC]].forEach(g =>
    ventana('der', g[0], g[1], 16.4, 17.8, XD, { vidrio: g[3], marco: MA, nx: g[2] }));
  [[3.2, 7.4, 7.3], [16.0, 18.6, 7.9], [12.0, 13.8, 10.2]].forEach(s =>
    ventana('der', s[0], s[1], s[2], s[2] + 0.3, XD, { vidrio: OSC, marco: MA, grosor: 0.04 }));

  // ---------- left side: small upper windows on the party wall ----------
  [[4, 6.2], [9, 11.2], [14, 16.2], [20, 22.2]].forEach(s => {
    ventana('izq', s[0], s[1], 16.6, 17.7, XI, { vidrio: OSC, marco: MA, nx: 2 });
    ventana('izq', s[0], s[1], 13.6, 14.4, XI, { vidrio: OSC, marco: MA, nx: 2 });
  });

  // ---------- back (inferred) ----------
  [5.9, 9.5, 13.1, 16.2].forEach(y =>
    rejilla(0.8, 9.3, y, y + 1.6, 4, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, F, { vidrio: VI, marco: MA, saliente: 0.05, nx: 2 }),
      { margenX: 0.2, margenY: 0.05 }));
  pano('fondo', 4.2, 5.4, 0, 2.3, F + 0.02, 'metal', 0x4a4d50);
}
