export const medidas = { ancho: 22.3, fondo: 24.9, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e4, W2 = 0xd6d7d7, DARK = 0x1d1c20, GL = 0x2b2d35, MAR = 0x221f22;
  const SL = 0x59616d, BROWN = 0x2b2123, GATE = 0x49302b, ROOF = 0x625a55, PERG = 0xe4e4df;
  const XL = 3.1, XR = 18.9, ZB = 19;
  const op = { vidrio: GL, marco: MAR, grosor: 0.06, saliente: 0.05 };
  const o = (nx, ny) => ({ ...op, nx, ny });

  // ---------- Ground floor, set back beneath the white band ----------
  caja(0, 22.3, 0, 3.8, 3, 6.5, 'liso', W);
  caja(XL, XR, 0, 3.8, 6.5, 24.7, 'liso', W);
  caja(0, 6.4, 0, 3.8, 0.5, 3, 'liso', W);
  caja(6.4, 9.4, 1.4, 3.8, 0.5, 3, 'liso', W);
  caja(9.4, 22.3, 0, 3.8, 0.5, 3, 'liso', W);
  // garage opening
  pano('frente', 6.4, 9.4, 0, 1.4, 2.97, 'metal', 0x151417);
  pano('der', 0.5, 3, 0, 1.4, 6.42, 'liso', 0x4a4442);
  pano('izq', 0.5, 3, 0, 1.4, 9.38, 'liso', 0x3a2f2d);
  cuad([6.4, 1.39, 0.5], [9.4, 1.39, 0.5], [9.4, 1.39, 3], [6.4, 1.39, 3], 'liso', 0x55534f);
  for (let i = 1; i < 10; i++) caja(6.4 + i * 0.3 - 0.02, 6.4 + i * 0.3 + 0.02, 0, 1.38, 2.9, 2.97, 'metal', 0x353238);

  // projecting white band of the podium
  caja(0, 9.0, 3.8, 5.0, 0, 6.5, 'liso', W);
  caja(12.9, 22.3, 3.8, 5.0, 0, 6.5, 'liso', W);
  cuad([0, 3.8, 0], [9.0, 3.8, 0], [9.0, 3.8, 0.5], [0, 3.8, 0.5], 'liso', 0xb4b4b2);
  cuad([12.9, 3.8, 0], [22.3, 3.8, 0], [22.3, 3.8, 0.5], [12.9, 3.8, 0.5], 'liso', 0xb4b4b2);
  techo(0.15, XL, 0.15, 6.4, 5.015, 'concreto', 0x8f8d88);
  techo(XR, 22.15, 0.15, 6.4, 5.015, 'concreto', 0x8f8d88);
  techo(XL + 0.1, XR - 0.1, ZB, 24.6, 3.815, 'concreto', 0x8f8d88);

  // ground-floor windows
  ventana('frente', 3.6, 4.8, 2.05, 3.7, 0.5, o(1, 1));
  ventana('frente', 5.0, 9.3, 2.05, 3.7, 0.5, o(4, 1));
  ventana('frente', 14.95, 18.6, 2.15, 3.7, 0.5, o(3, 1));
  // vents and meter box
  pano('frente', 4.6, 6.2, 0.75, 1.2, 0.48, 'metal', 0x3a3a3a);
  for (let i = 0; i <= 10; i++) caja(4.6 + i * 0.16 - 0.025, 4.6 + i * 0.16 + 0.025, 0.72, 1.23, 0.42, 0.5, 'metal', 0xe8e8e8);
  caja(21.3, 21.8, 0.9, 1.45, 0.4, 0.5, 'metal', 0xd8dad8);
  pano('frente', 21.42, 21.68, 1.1, 1.35, 0.39, 'liso', 0x55585a);
  pano('frente', 21.2, 21.95, 0.1, 0.8, 0.48, 'metal', 0x77797a);
  for (let i = 0; i <= 5; i++) caja(21.2 + i * 0.15 - 0.02, 21.2 + i * 0.15 + 0.02, 0.1, 0.8, 0.42, 0.5, 'metal', 0xe0e0e0);
  caja(22.02, 22.1, 0, 3.8, 0.42, 0.5, 'metal', 0xc9cac9);

  // ---------- Upper volumes ----------
  caja(XL, 9.0, 3.8, 12.0, 0, 4, 'liso', W);
  caja(12.9, XR, 3.8, 12.8, 0, 4, 'liso', W);
  caja(9.0, 12.9, 3.8, 14.4, 1.3, 4, 'liso', BROWN);
  caja(XL, XR, 3.8, 12.8, 4, ZB, 'liso', W);

  const floors = [[5.02, 6.45], [7.6, 9.05], [10.2, 11.65]];
  for (const [a, b] of floors) {
    ventana('frente', XL + 0.03, 8.65, a, b, 0, o(5, 1));
    ventana('frente', 13.2, XR - 0.03, a, b, 0, o(6, 1));
    ventana('izq', 0.03, 0.7, a, b, XL, o(1, 1));
    ventana('der', 0.03, 0.7, a, b, XR, o(1, 1));
    // thin dark sill
    caja(XL, 8.65, a - 0.05, a, -0.06, 0, 'metal', MAR);
    caja(13.2, XR, a - 0.05, a, -0.06, 0, 'metal', MAR);
  }
  // pink curtains seen behind the third-floor glass
  pano('frente', 14.25, 14.95, 7.7, 8.96, -0.035, 'vidrio', 0x94737c);
  pano('frente', 16.65, 17.05, 7.7, 8.96, -0.035, 'vidrio', 0x94737c);

  // ---------- Right attic with glazed front ----------
  caja(12.9, XR, 12.8, 13.95, 0, 4, 'liso', W);
  ventana('frente', 13.2, XR - 0.03, 12.85, 13.92, 0, o(6, 1));
  ventana('der', 0.03, 2.0, 12.85, 13.92, XR, o(2, 1));

  // ---------- Curved gable roof ----------
  const front = [[0, 13.99], [2, 14.35], [4, 14.8]];
  const main = [[4, 14.8], [7, 15.4], [11, 14.3], [15, 13.45], [ZB, 12.98]];
  const roofStrip = (pts, x0, x1) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [z0, y0] = pts[i], [z1, y1] = pts[i + 1];
      cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', ROOF);
    }
  };
  const gable = (pts, x, base, dir) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [z0, y0] = pts[i], [z1, y1] = pts[i + 1];
      cuad([x, base, z0], [x, base, z1], [x, y1, z1], [x, y0, z0], 'liso', W);
      // dark metal flashing along the edge
      const e = x + dir * 0.03;
      cuad([e, y0 - 0.1, z0], [e, y1 - 0.1, z1], [e, y1 + 0.03, z1], [e, y0 + 0.03, z0], 'metal', 0x4a4a4e);
      cuad([x - dir * 0.05, y0 + 0.03, z0], [e, y0 + 0.03, z0], [e, y1 + 0.03, z1], [x - dir * 0.05, y1 + 0.03, z1], 'metal', 0x4a4a4e);
    }
  };
  roofStrip(front, 12.9, XR);
  roofStrip(main, XL, XR);
  gable(front, XR, 13.95, 1);
  gable(front, 12.9, 13.95, -1);
  gable(main, XR, 12.8, 1);
  gable(main, XL, 12.8, -1);
  pano('fondo', XL, XR, 12.8, 12.98, ZB, 'liso', W);
  cuad([XL, 12, 4], [XR, 12, 4], [XR, 14.8, 4], [XL, 14.8, 4], 'liso', W);
  caja(13.2, XR + 0.03, 13.92, 14.04, -0.12, 0.1, 'metal', 0x2c2c33);

  // ---------- Left terrace and pergola ----------
  techo(XL, 9, 0, 4, 12.02, 'concreto', 0x8d8479);
  caja(XL, 8.7, 12, 12.8, 0, 0.15, 'liso', W);
  caja(XL, XL + 0.15, 12, 12.8, 0.15, 4, 'liso', W);
  ventana('frente', 3.7, 7.0, 12.05, 13.9, 4, o(4, 1));
  baranda('frente', XL + 0.05, 8.65, 12.8, 0.08, { alto: 0.4, color: PERG, cada: 0.9 });
  const arc = [[0.08, 12.8], [0.25, 13.35], [0.75, 13.75], [1.8, 13.95], [4, 14.1]];
  for (let i = 1; i < arc.length - 1; i++) {
    const [z0, y0] = arc[i], [z1, y1] = arc[i + 1];
    cuad([XL + 0.05, y0, z0], [8.7, y0, z0], [8.7, y1, z1], [XL + 0.05, y1, z1], 'vidrio', 0xc3cbd0);
  }
  for (let k = 0; k <= 6; k++) {
    const x = XL + 0.05 + k * 0.92;
    for (let i = 0; i < arc.length - 1; i++) {
      const [z0, y0] = arc[i], [z1, y1] = arc[i + 1];
      cuad([x, y0 + 0.03, z0], [x + 0.07, y0 + 0.03, z0], [x + 0.07, y1 + 0.03, z1], [x, y1 + 0.03, z1], 'metal', PERG);
      cuad([x, y0 - 0.05, z0], [x, y1 - 0.05, z1], [x, y1 + 0.03, z1], [x, y0 + 0.03, z0], 'metal', PERG);
    }
  }
  caja(XL + 0.05, 8.7, 13.72, 13.8, 0.7, 0.78, 'metal', PERG);
  caja(XL + 0.05, XL + 0.12, 12.8, 13.74, 0.7, 0.78, 'metal', PERG);

  // stair / lift block and flue above the roof
  caja(7.2, 9.6, 12, 15.45, 2.5, 5.5, 'liso', W);
  caja(7.12, 9.68, 15.45, 15.57, 2.42, 5.58, 'liso', W2);
  caja(5.6, 5.8, 14.7, 15.6, 5, 5.2, 'metal', 0x8a8c8e);

  // ---------- Slate towers ----------
  const slate = [0x5d6673, 0x525a66, 0x67707c, 0x586270, 0x4d5560];
  const tower = (x0, x1, s) => {
    caja(x0, x1, 3.75, 14.6, -0.25, 1.3, 'liso', 0x3b414a);
    const n = 26, h = 10.85 / n;
    for (let j = 0; j < n; j++) {
      const y0 = 3.75 + j * h, y1 = y0 + h - 0.025;
      const m = x0 + (x1 - x0) * (j % 2 ? 0.38 : 0.62);
      pano('frente', x0 + 0.01, m - 0.01, y0, y1, -0.262, 'liso', slate[(j * 3 + s) % 5]);
      pano('frente', m + 0.01, x1 - 0.01, y0, y1, -0.262, 'liso', slate[(j * 2 + s + 1) % 5]);
      const c = slate[(j + s) % 5];
      if (s === 0) pano('izq', -0.25, 1.3, y0, y1, x0 - 0.012, 'liso', c);
      else pano('der', -0.25, 1.3, y0, y1, x1 + 0.012, 'liso', c);
    }
    if (s === 0) pano('der', -0.24, 1.3, 3.75, 14.6, x1 + 0.012, 'liso', BROWN);
    else pano('izq', -0.24, 1.3, 3.75, 14.6, x0 - 0.012, 'liso', BROWN);
    caja(x0 - 0.12, x1 + 0.12, 14.6, 14.82, -0.38, 1.42, 'concreto', 0xa6a7a5);
    cuad([x0 - 0.12, 14.6, -0.38], [x1 + 0.12, 14.6, -0.38], [x1 + 0.12, 14.6, 1.42], [x0 - 0.12, 14.6, 1.42], 'liso', 0x85868a);
  };
  tower(8.65, 9.9, 0);
  tower(12.0, 13.2, 2);

  // deep central recess with vertical glazing and fins
  ventana('frente', 9.92, 11.98, 3.85, 13.3, 1.3, { vidrio: 0x1d2028, marco: DARK, grosor: 0.06, saliente: 0.05, nx: 4, ny: 8 });
  for (let i = 1; i < 4; i++) {
    const x = 9.9 + i * 0.525;
    caja(x - 0.04, x + 0.04, 3.8, 13.3, 0.85, 1.3, 'metal', 0x242328);
  }
  caja(9.9, 12.0, 13.3, 14.4, 0.35, 1.3, 'liso', 0x2c292e);
  cuad([9.9, 13.3, 0.35], [12, 13.3, 0.35], [12, 13.3, 1.3], [9.9, 13.3, 1.3], 'liso', DARK);

  // ---------- Entrance ----------
  caja(9.5, 14.7, 0, 0.15, -1.2, 0.5, 'concreto', 0x8c8a86);
  caja(9.5, 14.7, 0.15, 0.3, -0.5, 0.5, 'concreto', 0x9a9893);
  caja(9.45, 14.75, 3.2, 3.76, -1.0, 0.5, 'liso', 0x3d4148);
  const cn = 12, cw = 5.3 / cn;
  for (let i = 0; i < cn; i++) {
    const a = 9.45 + i * cw;
    cuad([a, 3.2, -1.3], [a + cw, 3.2, -1.3], [a + cw, 3.77, -1.0], [a, 3.77, -1.0], 'liso', [0x747d89, 0x69727e, 0x7d8691][i % 3]);
  }
  for (const x of [9.45, 14.75]) cuad([x, 3.2, -1.3], [x, 3.2, -1.0], [x, 3.76, -1.0], [x, 3.75, -1.01], 'liso', SL);
  cuad([9.45, 3.2, -1.3], [14.75, 3.2, -1.3], [14.75, 3.2, 0.5], [9.45, 3.2, 0.5], 'liso', 0x6f6c69);
  // supports
  caja(9.5, 9.85, 0.1, 3.2, -0.3, 0.5, 'liso', W);
  caja(11.8, 12.15, 0.1, 3.2, -0.3, 0.5, 'liso', W);
  caja(14.3, 14.65, 0.1, 3.2, 0, 0.5, 'liso', W);
  caja(13.2, 13.7, 0, 3.2, -1.0, -0.5, 'liso', SL);
  for (let j = 1; j < 7; j++) pano('frente', 13.2, 13.7, j * 0.45, j * 0.45 + 0.025, -1.01, 'liso', 0x363b43);
  // slatted timber-coloured gates
  for (const [a, b] of [[9.85, 11.8], [12.15, 14.3]]) {
    pano('frente', a, b, 0.3, 3.2, 0.47, 'liso', 0x17110f);
    for (let j = 0; j < 17; j++) {
      const y = 0.36 + j * 0.165;
      caja(a, b, y, y + 0.085, 0.36, 0.46, 'liso', GATE);
    }
    const m = (a + b) / 2;
    for (const x of [a, m - 0.04, b - 0.08]) caja(x, x + 0.08, 0.3, 3.2, 0.32, 0.47, 'liso', 0x3a2522);
  }
  caja(14.8, 14.95, 1.5, 1.75, 0.44, 0.5, 'metal', 0x77797c);

  // ---------- Side facades ----------
  const side = (cara, p) => {
    ventana(cara, 7.2, 8.0, 13.2, 13.8, p, o(1, 1));
    ventana(cara, 7.0, 10.0, 10.75, 11.35, p, o(4, 1));
    ventana(cara, 7.4, 8.8, 8.2, 9.05, p, o(2, 1));
    ventana(cara, 9.2, 10.5, 8.2, 9.05, p, o(2, 1));
    ventana(cara, 7.6, 10.0, 5.45, 6.4, p, o(3, 1));
    ventana(cara, 12.2, 13.5, 9.7, 11.1, p, o(1, 1));
    ventana(cara, 13.0, 14.5, 7.0, 8.4, p, o(1, 1));
  };
  side('der', XR);
  side('izq', XL);
  // faint panel joints on the white side walls
  for (const [cara, p] of [['der', XR + 0.008], ['izq', XL - 0.008]]) {
    for (const y of [6.95, 9.55, 12.1]) pano(cara, 0.8, ZB, y, y + 0.025, p, 'liso', 0xc9cacb);
    for (const z of [2.2, 4.6, 11.3, 16.4]) pano(cara, z, z + 0.025, 5.0, 12.7, p, 'liso', 0xcfd0d1);
  }
  caja(XL - 0.08, XL, 5, 12.8, 1.4, 1.48, 'metal', 0xd2d3d3);
  caja(XR, XR + 0.08, 5, 12.8, 10.9, 10.98, 'metal', 0xb9babb);

  // ---------- Rear facade (inferred) ----------
  for (const [a, b] of floors) {
    ventana('fondo', 3.9, 6.9, a + 0.2, b, ZB, o(3, 1));
    ventana('fondo', 7.7, 9.7, a + 0.2, b, ZB, o(2, 1));
    ventana('fondo', 12.3, 14.3, a + 0.2, b, ZB, o(2, 1));
    ventana('fondo', 15.1, 18.1, a + 0.2, b, ZB, o(3, 1));
    ventana('fondo', 10.5, 11.5, a + 0.5, b, ZB, o(1, 1));
  }
  ventana('fondo', 4.2, 8.2, 1.0, 3.0, 24.7, o(4, 1));
  ventana('fondo', 13.8, 17.8, 1.0, 3.0, 24.7, o(4, 1));
  pano('fondo', 10.4, 11.6, 0, 2.3, 24.72, 'metal', 0x3a3533);
  baranda('fondo', XL + 0.1, XR - 0.1, 3.8, 24.6, { alto: 0.9, color: 0x3a3a3e, cada: 0.6 });
}
