export const medidas = { ancho: 13.1, fondo: 22.9, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1, ZB = 17;
  const BL = 0xd8d7d0, BL2 = 0xc6c5be, SOM = 0xaaa9a3, MARCO = 0xd5d6d3, OSC = 0x1b1716;
  const VID = 0x39444a, VOS = 0x20272b, MARRON = 0x40241f, MET = 0x8d9294;

  // ---------- Volumes ----------
  // ground floor, set back under the upper storeys
  caja(0, W, 0, 2.65, 2.3, ZB, 'concreto', BL);
  caja(0, 5.85, 0, 2.65, 0.8, 2.3, 'concreto', BL);
  caja(7.75, W, 0, 2.65, 0.8, 2.3, 'concreto', BL);
  caja(5.85, 7.75, 2.4, 2.65, 0.8, 2.3, 'concreto', BL);
  caja(0, 0.3, 0, 2.65, 0, 0.8, 'concreto', BL);
  caja(12.75, W, 0, 2.65, 0, 0.8, 'concreto', BL2);
  // upper storeys
  caja(0, W, 2.65, 11.6, 0.9, ZB, 'concreto', BL);
  caja(3.5, W, 2.65, 11.6, 0, 0.9, 'concreto', BL);
  // left bay: solid first floor, two recessed balconies above
  caja(0, 3.5, 2.65, 6.75, 0, 0.9, 'concreto', BL);
  caja(0, 3.5, 8.7, 9.65, 0, 0.9, 'concreto', BL);
  caja(0, 3.5, 11.35, 11.6, 0, 0.9, 'concreto', BL);
  caja(0, 0.4, 6.75, 8.7, 0, 0.9, 'concreto', BL);
  caja(0, 0.4, 9.65, 11.35, 0, 0.9, 'concreto', BL);
  // low rear volume
  caja(0, W, 0, 2.9, ZB, 22.9, 'concreto', BL2);
  techo(0.15, W - 0.15, ZB, 22.75, 2.92, 'concreto', 0x85837e);
  // soffits
  cuad([0, 2.64, 0], [W, 2.64, 0], [W, 2.64, 0.8], [0, 2.64, 0.8], 'liso', SOM);
  cuad([5.85, 2.39, 0.8], [7.75, 2.39, 0.8], [7.75, 2.39, 2.3], [5.85, 2.39, 2.3], 'liso', 0x555250);

  // ledges and joints
  caja(0, W, 2.6, 2.8, -0.14, 0, 'concreto', BL2);
  cuad([0, 2.6, -0.14], [W, 2.6, -0.14], [W, 2.6, 0], [0, 2.6, 0], 'liso', SOM);
  caja(8.0, W, 6.08, 6.2, -0.07, 0, 'concreto', BL2);
  caja(3.5, W, 8.96, 9.06, -0.07, 0, 'concreto', BL2);
  caja(7.82, 7.9, 2.8, 11.5, -0.03, 0, 'concreto', BL2);

  // ---------- Balconies of the left bay ----------
  [[6.75, 8.7, 6.15], [9.65, 11.35, 9.1]].forEach(([y0, y1, yb]) => {
    caja(0.25, 3.5, yb, y0, -0.38, 0, 'concreto', BL);
    cuad([0.25, yb, -0.38], [3.5, yb, -0.38], [3.5, yb, 0], [0.25, yb, 0], 'liso', SOM);
    ventana('frente', 0.45, 3.45, y0 + 0.05, y1 - 0.03, 0.9, {vidrio: VID, marco: MARCO, nx: 3, ny: 2, grosor: 0.06});
    for (let i = 0; i <= 4; i++) {
      const x = 0.3 + i * 0.77;
      caja(x, x + 0.04, y0, y0 + 0.62, -0.34, -0.30, 'metal', MET);
    }
    for (let k = 0; k < 4; k++) {
      const y = y0 + 0.13 + k * 0.15;
      caja(0.3, 3.42, y, y + 0.035, -0.35, -0.30, 'metal', MET);
    }
    for (const x of [0.3, 3.38]) caja(x, x + 0.04, y0 + 0.58, y0 + 0.62, -0.30, 0, 'metal', MET);
  });

  // ---------- Large windows, third and fourth storeys ----------
  [[6.8, 8.55], [9.65, 11.35]].forEach(([y0, y1]) => {
    [[3.75, 7.72], [7.98, 12.2]].forEach(([a, b]) => {
      ventana('frente', a, b, y0, y1, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, grosor: 0.07, saliente: 0.08});
      // transoms
      for (const f of [0.34, 0.68]) {
        const y = y0 + (y1 - y0) * f;
        caja(a, b, y, y + 0.045, -0.075, 0, 'metal', MARCO);
      }
      // frosted horizontal strips on the lower panes
      const w = (b - a) / 3;
      for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) {
        const y = y0 + 0.11 + k * 0.12;
        pano('frente', a + i * w + 0.07, a + (i + 1) * w - 0.07, y, y + 0.055, -0.055, 'liso', 0x98a19f);
      }
      caja(a - 0.05, b + 0.05, y0 - 0.09, y0, -0.12, 0, 'concreto', BL2);
    });
  });
  aviso('frente', 6.5, 7.6, 7.5, 8.15, -0.09, 'ARRIENDO', {fondo: 0xe6e4de, tinta: 0xa33a30});

  // ---------- Second storey: sign and windows ----------
  ventana('frente', 1.0, 7.85, 3.82, 4.97, 0, {vidrio: VOS, marco: 0xbdbcb6, nx: 6, ny: 2, grosor: 0.05});
  caja(0.95, 7.9, 3.73, 3.82, -0.1, 0, 'concreto', BL2);
  caja(0.08, 8.0, 4.95, 6.02, -0.18, 0, 'liso', MARRON);
  cuad([0.08, 4.95, -0.18], [8.0, 4.95, -0.18], [8.0, 4.95, 0], [0.08, 4.95, 0], 'liso', 0x2a1815);
  aviso('frente', 0.25, 2.05, 5.28, 5.68, -0.19, 'RESTAURANTE', {fondo: MARRON, tinta: 0xeeeae4});
  aviso('frente', 2.15, 6.0, 4.97, 6.0, -0.19, 'Antonelly', {fondo: MARRON, tinta: 0xf5f2ee});
  aviso('frente', 6.2, 7.85, 5.28, 5.68, -0.19, 'PASTELERIA', {fondo: MARRON, tinta: 0xeeeae4});
  // right-hand window with pale blinds behind the glass
  ventana('frente', 8.12, 12.3, 3.82, 5.7, 0, {vidrio: 0xaab2b0, marco: MARCO, nx: 5, ny: 3, grosor: 0.06});
  caja(8.05, 12.37, 3.73, 3.82, -0.1, 0, 'concreto', BL2);
  pano('frente', 11.88, 12.08, 5.25, 5.45, -0.08, 'liso', 0x6d2430);

  // ---------- Ground floor ----------
  const G = 0.8;
  pano('frente', 0.3, 5.85, 0, 0.16, G - 0.02, 'liso', 0x4b4541);
  // food posters over dark glazing
  ventana('frente', 0.4, 1.55, 0.18, 2.4, G, {vidrio: VOS, marco: 0x3a3532});
  aviso('frente', 0.5, 1.45, 1.3, 2.05, G - 0.08, 'TAMAL', {fondo: 0xe3ddcc, tinta: 0x2d2520});
  pano('frente', 0.5, 1.45, 0.4, 1.3, G - 0.08, 'liso', 0x57412c);
  pano('frente', 0.68, 1.27, 0.6, 1.1, G - 0.09, 'liso', 0xc08a3e);
  ventana('frente', 1.9, 3.8, 0.18, 2.4, G, {vidrio: VOS, marco: 0x3a3532, nx: 2});
  aviso('frente', 1.99, 2.8, 1.5, 2.15, G - 0.08, 'CALENTADO', {fondo: 0xe3ddcc, tinta: 0x2d2520});
  aviso('frente', 1.99, 2.8, 1.1, 1.5, G - 0.08, 'DESAYUNOS', {fondo: 0xd9a62f, tinta: 0x2d2520});
  pano('frente', 1.99, 2.8, 0.4, 1.1, G - 0.08, 'liso', 0xa9743a);
  for (let k = 0; k < 3; k++) {
    const y = 0.4 + k * 0.62;
    pano('frente', 2.93, 3.7, y, y + 0.56, G - 0.08, 'liso', 0x4c2f22);
    pano('frente', 3.06, 3.57, y + 0.12, y + 0.44, G - 0.09, 'liso', k === 1 ? 0xd8b173 : 0xc77f39);
  }
  // glazed door
  ventana('frente', 4.3, 5.25, 0.05, 2.3, G, {vidrio: VOS, marco: 0xc9c8c2, nx: 2, ny: 3, grosor: 0.06});
  aviso('frente', 5.3, 5.82, 1.2, 2.0, G - 0.04, 'COSTILLA', {fondo: 0xddd5bd, tinta: 0x3a2a20});
  // deep main entrance
  pano('frente', 5.85, 7.75, 0, 2.4, 2.28, 'liso', OSC);
  pano('der', 0.8, 2.3, 0, 2.4, 5.87, 'liso', 0x40302a);
  pano('izq', 0.8, 2.3, 0, 2.4, 7.73, 'liso', 0x40302a);
  ventana('frente', 6.1, 7.5, 0.05, 2.2, 2.27, {vidrio: 0x1d2020, marco: 0x4a3024, nx: 2});
  caja(5.85, 7.75, 2.28, 2.42, 0.72, 0.8, 'metal', 0x5b5550);
  aviso('frente', 7.8, 8.35, 1.2, 2.0, G - 0.04, 'HUEVOS', {fondo: 0xddd5bd, tinta: 0x3a2a20});
  // right-hand shop
  ventana('frente', 8.65, 10.65, 0.1, 2.4, G, {vidrio: 0x59676a, marco: 0xb9bbb8, nx: 2});
  ventana('frente', 10.75, 12.7, 0.05, 2.4, G, {vidrio: 0x5d7069, marco: 0xb9bbb8, nx: 2});
  pano('frente', 10.85, 12.6, 0.7, 0.95, G - 0.07, 'liso', 0xa8b7ae);
  // painted wings on the shop window
  const zc = G - 0.09, cx = 9.65;
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) {
    const y = 1.0 + k * 0.13, l = 0.42 + k * 0.09;
    cuad([cx + s * 0.1, y, zc], [cx + s * 0.1, y + 0.12, zc],
         [cx + s * l, y + 0.36 + k * 0.03, zc], [cx + s * (l - 0.05), y + 0.2, zc],
         'liso', k < 2 ? 0xc4574a : (k < 4 ? 0xe09a3c : 0xe8c04a));
  }

  // ---------- Slatted eave ----------
  const E0 = 0.45, E1 = 13.08, ZE = -0.75;
  caja(E0, E1, 11.5, 11.62, -0.08, 0, 'metal', 0xb9bab1);
  caja(E0, E1, 11.66, 11.78, ZE, ZE + 0.07, 'metal', 0xd0d0c6);
  inclinado(E0, E1, 11.79, ZE, 11.66, 0, 'liso', 0xb9beb2);
  cuad([E0, 11.76, ZE + 0.05], [E1, 11.76, ZE + 0.05], [E1, 11.62, 0], [E0, 11.62, 0], 'liso', 0x9da398);
  for (let i = 0; i <= 28; i++) {
    const x = E0 + i * (E1 - E0 - 0.05) / 28;
    caja(x, x + 0.05, 11.58, 11.72, ZE + 0.03, 0, 'metal', 0x77796f);
  }

  // ---------- Roof ----------
  techo(0, W, 0, ZB, 11.62, 'concreto', 0x8b8983);
  caja(0, W, 11.6, 11.85, 0, 0.18, 'concreto', BL2);
  caja(0, W, 11.6, 11.95, ZB - 0.18, ZB, 'concreto', BL2);
  caja(0, 0.18, 11.6, 11.95, 0.18, ZB - 0.18, 'concreto', BL2);
  caja(W - 0.18, W, 11.6, 11.95, 0.18, ZB - 0.18, 'concreto', BL2);
  caja(12.1, 12.85, 11.6, 12.75, 0.9, 1.9, 'concreto', 0x908f8a);
  caja(5.2, 7.8, 11.6, 12.7, 10.5, 13.5, 'concreto', BL2);
  techo(5.2, 7.8, 10.5, 13.5, 12.72, 'concreto', 0x85837e);

  // ---------- Rear facade ----------
  for (let f = 0; f < 3; f++) {
    const y = 3.75 + f * 2.93;
    rejilla(0.6, 12.5, y, y + 1.6, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    }, {margenX: 0.3, margenY: 0});
    if (f > 0) caja(0, W, y - 0.85, y - 0.72, ZB, ZB + 0.06, 'concreto', BL2);
  }
  ventana('fondo', 1.2, 4.2, 1.0, 2.3, 22.82, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05});
  pano('fondo', 1.2, 4.2, 1.0, 2.3, 22.9, 'vidrio', VID);
  pano('fondo', 8.6, 9.6, 0, 2.15, 22.9, 'metal', 0x6c6f70);

  // ---------- Side party walls: painted slab joints ----------
  for (const y of [2.65, 6.1, 9.0]) {
    pano('izq', 0.9, ZB, y, y + 0.1, 0.0, 'liso', BL2);
    pano('der', 0.9, ZB, y, y + 0.1, W, 'liso', BL2);
  }
}
