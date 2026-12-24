export const medidas = { ancho: 6.3, fondo: 16.9, alto: 3.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xd9562c, BEI = 0xc4b697, AZUL = 0x27305e, OSC = 0x2e2a28;
  const TEJA = 0xa9adad, TEJA2 = 0x8b8f90, VID = 0x39434a, REJA = 0x3a3d3f, BLA = 0xe4e1d8;
  const XI = 0.05, XD = 6.0, ZC = 4.3, ZF = 16.75, H = 2.55;

  // --- Volumes: orange shop in front, beige house behind ---
  caja(XI, XD, 0, H, 0, ZC, 'liso', NAR);
  caja(XI, XD, 0, H, ZC, ZF, 'concreto', BEI);

  // --- Single-pitch roofs, high on the left and low on the right ---
  const yT = (x, d) => 3.2 + d - 0.6 * x / 6.3;
  function cubierta(z0, z1, d, colMuro) {
    const n = Math.round((z1 - z0) / 0.14);
    const s = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * s, b = a + s;
      const da = i % 2 ? 0.05 : 0, db = i % 2 ? 0 : 0.05;
      cuad([0, yT(0, d) + da, a], [6.3, yT(6.3, d) + da, a],
           [6.3, yT(6.3, d) + db, b], [0, yT(0, d) + db, b],
           'metal', i % 2 ? TEJA2 : TEJA);
    }
    // wall infill between the box and the sloped roof
    const w0 = Math.max(z0, 0), w1 = Math.min(z1, ZF);
    pano('izq', w0, w1, H, yT(XI, d), XI, 'liso', colMuro);
    pano('der', w0, w1, H, yT(XD, d), XD, 'liso', colMuro);
    // eave edge on the right and high edge on the left
    pano('der', z0, z1, yT(6.3, d) - 0.06, yT(6.3, d) + 0.02, 6.3, 'metal', 0xc2c2bc);
    pano('izq', z0, z1, yT(0, d) - 0.08, yT(0, d) + 0.02, 0, 'metal', TEJA2);
  }
  function timpano(z, d, col) {
    cuad([XI, H, z], [XD, H, z], [XD, yT(XD, d), z], [XI, yT(XI, d), z], 'liso', col);
  }
  cubierta(-0.35, ZC, 0, NAR);
  cubierta(ZC, 16.9, 0.13, BEI);
  timpano(0, 0, OSC);
  timpano(ZC, 0.13, 0x8d8778);
  timpano(ZF, 0.13, BEI);
  // front roof edge
  cuad([0, yT(0, 0) - 0.08, -0.35], [6.3, yT(6.3, 0) - 0.08, -0.35],
       [6.3, yT(6.3, 0) + 0.02, -0.35], [0, yT(0, 0) + 0.02, -0.35], 'metal', 0xb9ad93);
  // rafter ends under the front overhang
  for (let i = 0; i < 7; i++) {
    const x = 0.2 + i * 0.93, y = yT(x + 0.08, 0);
    caja(x, x + 0.08, y - 0.12, y, -0.3, 0.02, 'liso', 0x4b3a2e);
  }
  // loose bricks and weights holding down the sheets
  const pesos = [[1.6, 2.1], [4.6, 3.2], [2.4, 6.4], [5.1, 7.6], [3.4, 9.5], [5.3, 11.2], [1.8, 13], [4.7, 15.1]];
  for (const [x, z] of pesos) {
    const y = yT(x, z > ZC ? 0.13 : 0);
    caja(x, x + 0.26, y - 0.04, y + 0.1, z, z + 0.14, 'ladrillo', 0x9a5a42);
  }

  // --- Main facade (orange, painted signs) ---
  pano('frente', XI, XD, 2.45, H, -0.012, 'liso', AZUL);
  pano('frente', XI, XD, 0, 0.12, -0.012, 'liso', 0x8c4a35);

  function reja(cara, a0, a1, y0, y1, p, n) {
    const s = cara === 'frente' ? -1 : 1;
    const q0 = Math.min(p, p + s * 0.09), q1 = Math.max(p, p + s * 0.09);
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0 - 0.025) * i / n;
      if (cara === 'frente') caja(a, a + 0.025, y0, y1, q0, q1, 'metal', REJA);
      else caja(q0, q1, y0, y1, a, a + 0.025, 'metal', REJA);
    }
  }
  ventana('frente', 0.15, 1.5, 0.72, 1.72, 0, {vidrio: 0x59605f, marco: 0x4a4543, nx: 3, ny: 2});
  reja('frente', 0.2, 1.45, 0.76, 1.68, 0, 9);

  aviso('frente', 0.15, 1.5, 2.1, 2.44, -0.015, 'vanti', {fondo: NAR, tinta: 0xffffff});
  aviso('frente', 0.6, 2.9, 1.79, 2.09, -0.015, 'gas Natural', {fondo: NAR, tinta: 0x2c2f78});
  aviso('frente', 1.6, 3.0, 1.5, 1.76, -0.015, '3114491976', {fondo: NAR, tinta: 0xf0c52e});
  aviso('frente', 1.65, 2.65, 0.92, 1.32, -0.015, 'GAS', {fondo: NAR, tinta: 0x24402c});
  aviso('frente', 2.2, 3.0, 0.38, 0.82, -0.015, 'J.R', {fondo: NAR, tinta: 0x24402c});
  // small yellow check and sun beside the logo
  cuad([1.55, 2.27, -0.016], [1.63, 2.17, -0.016], [1.65, 2.22, -0.016], [1.57, 2.31, -0.016], 'liso', 0xf0c52e);
  cuad([1.63, 2.17, -0.016], [1.83, 2.4, -0.016], [1.8, 2.42, -0.016], [1.62, 2.23, -0.016], 'liso', 0xf0c52e);
  pano('frente', 2.3, 2.52, 2.18, 2.34, -0.016, 'liso', 0xf0b52e);

  // dark red brick tiling with orange joints around the door
  function enchape(x0, x1, nx) {
    const ny = 20, w = (x1 - x0) / nx, h = 2.3 / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const c = (i + j) % 2 ? 0x8a2f24 : 0x9c3a2a;
      pano('frente', x0 + i * w + 0.015, x0 + (i + 1) * w - 0.015,
           0.13 + j * h + 0.012, 0.13 + (j + 1) * h - 0.012, -0.014, 'liso', c);
    }
  }
  enchape(3.05, 4.3, 6);
  enchape(5.4, 6.0, 3);

  // white metal door with small panes at the top
  caja(4.32, 5.38, 0, 2.2, -0.05, 0.02, 'metal', 0xcfccc4);
  caja(4.39, 5.31, 0.04, 2.13, -0.07, 0, 'metal', BLA);
  rejilla(4.45, 5.25, 1.5, 2.08, 3, 2, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.03, a1 - 0.03, y0 + 0.03, y1 - 0.03, -0.075, 'vidrio', VID);
  });
  pano('frente', 4.82, 4.9, 0.1, 1.45, -0.075, 'liso', 0x7b2a26);
  caja(5.18, 5.23, 1.0, 1.12, -0.1, -0.06, 'metal', 0x55585a);

  // --- Right side: orange stretch with green banner ---
  pano('der', 0, ZC, 0, 0.15, XD + 0.012, 'liso', 0x9a4a33);
  caja(XD - 0.01, XD + 0.03, 0.55, 2.15, 0.12, 1.6, 'liso', 0x7fb544);
  pano('der', 0.2, 1.52, 1.9, 2.1, XD + 0.035, 'liso', 0x2c4a3a);
  pano('der', 0.95, 1.45, 1.35, 1.6, XD + 0.035, 'liso', 0xdfe6d8);
  for (let i = 0; i < 6; i++)
    pano('der', 0.25, i > 2 ? 1.35 : 0.85, 0.72 + i * 0.18, 0.78 + i * 0.18, XD + 0.035, 'liso', 0x3f6b2c);

  // --- Right side: whitish graffiti stretch, then beige wall ---
  pano('der', ZC, 6.0, 0, H, XD + 0.008, 'liso', 0xd3cdbf);
  aviso('der', 4.45, 5.95, 1.55, 1.95, XD + 0.014, 'HERMOSO', {fondo: 0xd3cdbf, tinta: 0xb23a3a});
  aviso('der', 4.7, 5.7, 1.1, 1.5, XD + 0.014, 'HOY!', {fondo: 0xd3cdbf, tinta: 0xb23a3a});
  pano('der', 6.0, ZF, 0, 0.32, XD + 0.012, 'concreto', 0x8f8873);

  const vs = [[6.2, 7.9, 1.0, 2.1], [12.4, 14.2, 0.95, 2.0], [15.75, 16.5, 0.95, 2.05]];
  for (const [a, b, y0, y1] of vs) {
    ventana('der', a, b, y0, y1, XD, {vidrio: VID, marco: 0x55524c, nx: b - a > 1 ? 4 : 2, ny: 2});
    reja('der', a + 0.05, b - 0.05, y0 + 0.04, y1 - 0.04, XD, b - a > 1 ? 10 : 5);
    caja(XD - 0.01, XD + 0.1, y0 - 0.08, y0, a - 0.05, b + 0.05, 'concreto', 0xa79b80);
  }
  // white side door with gridded glazing
  caja(XD - 0.02, XD + 0.05, 0, 2.2, 9.7, 10.85, 'metal', BLA);
  rejilla(9.8, 10.75, 1.2, 2.1, 3, 3, (a0, a1, y0, y1) => {
    pano('der', a0 + 0.03, a1 - 0.03, y0 + 0.03, y1 - 0.03, XD + 0.055, 'vidrio', VID);
  });
  pano('der', 9.85, 10.7, 0.15, 1.08, XD + 0.055, 'metal', 0xcbc8bd);
  // grey scribbled graffiti near the far window
  for (let i = 0; i < 4; i++) {
    const z = 14.6 + i * 0.2;
    cuad([XD + 0.014, 0.65, z], [XD + 0.014, 0.65, z + 0.03],
         [XD + 0.014, 1.15, z + (i % 2 ? -0.12 : 0.18)], [XD + 0.014, 1.15, z + (i % 2 ? -0.15 : 0.15)],
         'liso', 0x77705f);
  }

  // --- Left side: plain party wall ---
  pano('izq', 0, ZC, 0, 0.15, XI - 0.012, 'liso', 0x9a4a33);
  pano('izq', ZC, ZF, 0, 0.3, XI - 0.012, 'concreto', 0x8f8873);

  // --- Back: inferred window and service door ---
  ventana('fondo', 1.0, 2.4, 1.0, 2.0, ZF, {vidrio: VID, marco: 0x55524c, nx: 3});
  caja(4.0, 4.9, 0, 2.1, ZF - 0.02, ZF + 0.05, 'metal', 0x8b8d8a);
}
