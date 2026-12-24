export const medidas = { ancho: 9.0, fondo: 22.5, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x872c2b, ROJO_OSC = 0x6f2424, BLANCO = 0xe4e3df, GRIS = 0xb9b6ae;
  const TEJA = 0x7d4a43, TEJA_OSC = 0x673a35, PUERTA = 0x46362d, PUERTA_CL = 0x59463a;
  const OSC = 0x2b2928, VID = 0x36424a;

  // ---------- Street wall with garage ----------
  caja(0, 0.8, 0, 3.4, 0, 0.3, 'ladrillo', ROJO);
  caja(5.5, 6.1, 0, 3.4, 0, 0.3, 'ladrillo', ROJO);
  caja(0.8, 5.5, 3.2, 3.4, 0, 0.3, 'ladrillo', ROJO_OSC);
  caja(0, 6.1, 3.4, 3.8, 0.02, 0.3, 'ladrillo', ROJO);
  caja(6.1, 9, 0, 3.5, 0, 0.3, 'ladrillo', ROJO);
  caja(6.1, 9, 3.5, 3.58, -0.04, 0.34, 'liso', ROJO_OSC);
  pano('frente', 0, 0.8, 0, 0.25, -0.01, 'liso', ROJO_OSC);
  pano('frente', 5.5, 9, 0, 0.25, -0.01, 'liso', ROJO_OSC);

  // Garage door: three leaves with coffered panels
  caja(0.8, 5.5, 0, 3.2, 0.14, 0.28, 'metal', PUERTA);
  const hoja = 4.7 / 3;
  for (let h = 0; h < 3; h++) {
    const x0 = 0.8 + h * hoja, x1 = x0 + hoja;
    caja(x0, x0 + 0.06, 0.04, 3.18, 0.09, 0.15, 'metal', OSC);
    caja(x1 - 0.06, x1, 0.04, 3.18, 0.09, 0.15, 'metal', OSC);
    const bloques = [[0.3, 1.25], [1.95, 2.95]];
    for (let b = 0; b < 2; b++) {
      const y0 = bloques[b][0], y1 = bloques[b][1];
      pano('frente', x0 + 0.16, x1 - 0.16, y0 - 0.05, y1 + 0.05, 0.132, 'metal', 0x35281f);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
        const w = (hoja - 0.36) / 4, k = (y1 - y0) / 3;
        const a = x0 + 0.18 + i * w, c = y0 + j * k;
        caja(a + 0.03, a + w - 0.03, c + 0.03, c + k - 0.03, 0.1, 0.145, 'metal', PUERTA_CL);
      }
    }
    caja(x0 + 0.16, x1 - 0.16, 1.42, 1.78, 0.115, 0.145, 'metal', PUERTA_CL);
  }
  caja(4.75, 5.3, 1.62, 1.7, 0.04, 0.12, 'metal', 0x1c1a19);

  // Clay tile canopy above the garage
  caja(0.45, 6.15, 3.3, 3.42, -0.4, 0.05, 'liso', 0x5a3a2c);
  inclinado(0.45, 6.15, 3.42, -0.45, 3.86, 0.3, 'liso', 0x7e4230);
  const nT = 19, wT = 5.7 / nT;
  for (let i = 0; i < nT; i++) {
    const a = 0.45 + i * wT, b = a + wT * 0.28, c = a + wT * 0.72, d = a + wT;
    const col = i % 3 === 0 ? 0xb56f50 : (i % 3 === 1 ? 0xa65c42 : 0xc08161);
    const f = -0.5, g = 0.3, yf = 3.38, yg = 3.86, r = 0.13;
    cuad([a, yf, f], [b, yf + r, f], [b, yg + r, g], [a, yg, g], 'liso', col);
    cuad([b, yf + r, f], [c, yf + r, f], [c, yg + r, g], [b, yg + r, g], 'liso', col);
    cuad([c, yf + r, f], [d, yf, f], [d, yg, g], [c, yg + r, g], 'liso', col);
    cuad([a, yf, f], [b, yf + r, f], [c, yf + r, f], [d, yf, f], 'liso', 0x4e2a20);
  }

  // Meter box, intercom, number plate, lamp
  caja(7.4, 7.95, 2.1, 3.0, -0.1, 0.02, 'metal', 0x2d2523);
  pano('frente', 7.52, 7.83, 2.5, 2.85, -0.11, 'metal', 0x57504c);
  caja(6.2, 6.45, 2.3, 2.58, -0.07, 0.02, 'metal', 0x25262a);
  caja(6.5, 6.72, 2.32, 2.55, -0.06, 0.02, 'metal', 0xb9bbb9);
  pano('frente', 6.4, 6.8, 3.0, 3.17, -0.015, 'liso', 0xd8d2c8);
  caja(6.17, 6.35, 3.25, 3.42, -0.25, 0.02, 'metal', 0xdedede);

  // Security fence over the wall
  baranda('frente', 6.12, 8.98, 3.58, 0.17, { alto: 0.95, color: 0x3a3535, cada: 0.16 });
  baranda('frente', 0.05, 6.1, 3.8, 0.24, { alto: 0.75, color: 0x4a4543, cada: 0.2 });
  for (let i = 0; i < 6; i++) {
    const x = 0.05 + i * 1.77;
    caja(x, x + 0.04, 3.5, 5.3, 0.2, 0.24, 'metal', 0x3a3636);
  }
  for (let k = 0; k < 3; k++)
    caja(0.05, 8.94, 4.85 + k * 0.18, 4.862 + k * 0.18, 0.21, 0.222, 'metal', 0x6b6664);

  // ---------- Front court and garage cover ----------
  caja(0, 9, 0, 0.05, 0.3, 4.6, 'concreto', 0x8f8a82);
  caja(0, 0.15, 0, 3.4, 0.3, 3.4, 'liso', BLANCO);
  caja(8.85, 9, 0, 3.4, 0.3, 4.6, 'ladrillo', ROJO);
  caja(0, 6.0, 3.2, 3.36, 0.3, 3.4, 'concreto', 0x8c857d);

  // ---------- House volumes ----------
  caja(0, 3.1, 0, 5.85, 3.4, 19, 'liso', BLANCO);
  caja(3.1, 9, 0, 5.85, 4.6, 19, 'liso', BLANCO);
  caja(0, 3.1, 5.85, 6.53, 3.4, 3.6, 'liso', BLANCO);
  caja(3.1, 9, 5.85, 6.06, 4.6, 4.8, 'liso', BLANCO);
  pano('frente', 3.1, 9, 0, 6.05, 4.585, 'ladrillo', ROJO);

  // White volume: vertical siding and dark-framed window
  for (let i = 0; i < 12; i++) {
    const x = 0.1 + i * 0.26;
    if (x > 1.75 && x < 2.9) {
      pano('frente', x, x + 0.025, 3.4, 4.7, 3.39, 'liso', GRIS);
    } else {
      pano('frente', x, x + 0.025, 3.4, 6.4, 3.39, 'liso', GRIS);
    }
  }
  ventana('frente', 1.88, 2.84, 4.85, 6.1, 3.38, { vidrio: VID, marco: 0x1f1d1d, grosor: 0.1, saliente: 0.08, nx: 2, ny: 1 });
  pano('frente', 2.1, 2.3, 5.1, 5.55, 3.27, 'liso', 0xc9c9c4);
  caja(0, 3.1, 6.38, 6.52, 3.22, 3.42, 'liso', 0x8a5a52);

  // Recessed red part: long strip window with white grille
  ventana('frente', 3.4, 8.75, 3.85, 5.1, 4.57, { vidrio: VID, marco: BLANCO, grosor: 0.08, nx: 6, ny: 1 });
  for (let i = 0; i < 27; i++) {
    const x = 3.5 + i * 0.195;
    caja(x, x + 0.03, 3.88, 5.07, 4.46, 4.575, 'metal', 0xd4d0ca);
  }
  caja(3.4, 8.75, 4.45, 4.49, 4.45, 4.575, 'metal', 0xd4d0ca);
  caja(3.3, 8.85, 3.73, 3.85, 4.42, 4.6, 'liso', BLANCO);

  // Ground floor behind the wall
  ventana('frente', 0.6, 2.6, 0.9, 2.5, 3.38, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });
  caja(3.6, 4.6, 0, 2.2, 4.5, 4.6, 'liso', 0x4c3527);
  ventana('frente', 5.4, 8.4, 0.8, 2.4, 4.57, { vidrio: VID, marco: BLANCO, nx: 4, ny: 1 });

  // ---------- Roof ----------
  const zR = 11, yR = 8.3;
  inclinado(0, 3.1, 6.5, 3.2, yR, zR, 'liso', TEJA);
  inclinado(3.1, 9, 5.6, 3.2, yR, zR, 'liso', TEJA);
  cuad([0, yR, zR], [9, yR, zR], [9, 5.75, 19.4], [0, 5.75, 19.4], 'liso', TEJA);
  // roof step between both parts
  cuad([3.1, 5.6, 3.2], [3.1, 6.5, 3.2], [3.1, yR, zR], [3.1, yR - 0.05, zR], 'liso', BLANCO);
  // soffit and fascia of the lower eave
  cuad([3.1, 5.54, 3.22], [9, 5.54, 3.22], [9, 6.0, 4.6], [3.1, 6.0, 4.6], 'liso', 0xc9c3bb);
  caja(3.1, 9, 5.38, 5.6, 3.2, 3.3, 'liso', 0xcfc6c0);
  caja(3.1, 9, 5.52, 5.62, 3.1, 3.2, 'metal', 0x8a5a52);
  // sheet seams
  for (let i = 1; i < 10; i++) {
    const x = i * 0.31;
    inclinado(x, x + 0.035, 6.52, 3.2, yR + 0.02, zR, 'liso', TEJA_OSC);
  }
  for (let i = 1; i < 19; i++) {
    const x = 3.1 + i * 0.31;
    inclinado(x, x + 0.035, 5.62, 3.2, yR + 0.02, zR, 'liso', TEJA_OSC);
  }
  for (let i = 1; i < 15; i++) {
    const x = i * 0.6;
    cuad([x, yR + 0.02, zR], [x + 0.04, yR + 0.02, zR], [x + 0.04, 5.77, 19.4], [x, 5.77, 19.4], 'liso', TEJA_OSC);
  }
  caja(0, 9, yR - 0.08, yR + 0.07, zR - 0.13, zR + 0.13, 'liso', 0x8b574e);

  // Gable ends
  cuad([0, 5.85, 3.4], [0, 6.54, 3.4], [0, yR, zR], [0, 5.85, zR], 'liso', BLANCO);
  cuad([0, 5.85, zR], [0, yR, zR], [0, 5.88, 19], [0, 5.85, 19], 'liso', BLANCO);
  cuad([9, 5.85, 4.6], [9, 6.08, 4.6], [9, yR, zR], [9, 5.85, zR], 'liso', BLANCO);
  cuad([9, 5.85, zR], [9, yR, zR], [9, 5.88, 19], [9, 5.85, 19], 'liso', BLANCO);

  // Skylight on the left part
  caja(1.05, 2.35, 7.3, 8.02, 8.4, 9.5, 'liso', 0xd5d3ce);
  techo(1.12, 2.28, 8.47, 9.43, 8.035, 'vidrio', 0x4a5a64);
  pano('frente', 1.12, 2.28, 7.78, 7.98, 8.39, 'vidrio', 0x2f3a42);

  // TV antenna
  caja(3.08, 3.13, 8.2, 10.9, 10.95, 11.0, 'metal', 0x55555a);
  caja(2.85, 3.36, 10.75, 10.79, 10.95, 11.0, 'metal', 0x55555a);
  caja(2.95, 3.26, 10.5, 10.54, 10.95, 11.0, 'metal', 0x55555a);

  // ---------- Back facade and yard ----------
  rejilla(0.4, 8.6, 3.5, 5.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.01, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });
  }, { margenX: 0.4, margenY: 0.2 });
  ventana('fondo', 0.8, 3.8, 0.1, 2.4, 19.01, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });
  ventana('fondo', 6.0, 8.0, 1.0, 2.3, 19.01, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });
  caja(4.5, 5.4, 0, 2.2, 18.95, 19.06, 'liso', 0x4c3527);
  caja(0, 9, 0, 0.05, 19, 22.4, 'concreto', 0x8f8a82);
  caja(0, 0.15, 0, 2.8, 19, 22.4, 'ladrillo', 0x94604a);
  caja(8.85, 9, 0, 2.8, 19, 22.4, 'ladrillo', 0x94604a);
  caja(0, 9, 0, 2.8, 22.25, 22.45, 'ladrillo', 0x94604a);
}
