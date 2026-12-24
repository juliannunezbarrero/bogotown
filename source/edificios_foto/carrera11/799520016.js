export const medidas = { ancho: 20.8, fondo: 19.5, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5a45, BR2 = 0x87493a, VERDE = 0x56675a, VERDE2 = 0x47564c;
  const MARCO = 0x74413a, BLANCO = 0xd9d6cd, GRIS = 0x9b9890, VID = 0x7f929b, OSC = 0x3d4a50;
  const zb = 19.3;

  // ---------- main volumes ----------
  caja(0, 16, 0, 0.9, 0, 2.6, 'concreto', GRIS);            // raised plinth
  caja(0, 16, 0, 3.75, 2.6, zb, 'ladrillo', BR);            // recessed ground floor
  caja(0, 16, 3.7, 12.9, 0, zb, 'ladrillo', BR);            // upper floors
  caja(16, 20.65, 0, 12.2, 5.6, 15.05, 'ladrillo', BR);     // right rear wing

  // ---------- projecting facade box ----------
  const X0 = 0.3, X1 = 14.3, P = -0.9;
  caja(X0, X1, 3.7, 12.9, P, 0, 'ladrillo', BR);
  caja(X0 - 0.05, X1 + 0.05, 3.6, 3.85, P - 0.1, 0, 'liso', BLANCO);
  caja(X0 - 0.05, X1 + 0.05, 11.5, 11.68, P - 0.16, 0, 'liso', BLANCO);
  caja(X0 - 0.05, X1 + 0.05, 12.9, 13.02, P - 0.08, 0.3, 'concreto', 0xb5aa9d);

  const bx0 = 0.75, bx1 = 13.85, n = 5, bw = (bx1 - bx0) / n;
  for (let j = 0; j < 3; j++) {
    const y0 = 4.05 + j * 2.75, y1 = y0 + 1.85;
    if (j < 2) caja(bx0, bx1, y1 + 0.06, y0 + 2.69, P - 0.07, P, 'liso', VERDE);
    caja(bx0, bx1, y0 - 0.08, y0, P - 0.13, P, 'liso', MARCO);
    caja(bx0, bx1, y1, y1 + 0.08, P - 0.13, P, 'liso', MARCO);
    for (let i = 0; i < n; i++) {
      const a = bx0 + i * bw;
      ventana('frente', a + 0.07, a + bw - 0.07, y0, y1, P,
        {vidrio: (i + j) % 3 === 0 ? 0x9aa6a8 : VID, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 2, ny: 1});
    }
  }
  for (let i = 0; i <= n; i++) {
    const c = bx0 + i * bw;
    caja(c - 0.07, c + 0.07, 3.97, 11.5, P - 0.13, P, 'liso', MARCO);
  }
  // posters in the first row of windows
  for (let i = 0; i < 3; i++) {
    const a = bx0 + i * bw;
    pano('frente', a + 0.22, a + bw / 2 - 0.08, 4.2, 5.75, P - 0.06, 'liso', i === 1 ? 0x8b9290 : 0x4d6e3c);
    pano('frente', a + bw / 2 + 0.08, a + bw - 0.22, 4.2, 5.75, P - 0.06, 'liso', i === 1 ? 0xb9beb9 : 0x71894f);
  }
  pano('frente', bx0 + 3 * bw + 0.3, bx0 + 3.5 * bw - 0.1, 4.5, 5.4, P - 0.06, 'liso', 0xe4e4de);

  // ---------- ground floor ----------
  caja(0, 0.45, 0.9, 3.7, 0, 2.6, 'ladrillo', BR);
  caja(15.4, 16, 0.9, 3.7, 0, 2.6, 'ladrillo', BR);
  for (const x of [3.1, 8.0]) caja(x - 0.17, x + 0.17, 0.9, 3.7, 0.15, 0.49, 'concreto', BLANCO);
  // recessed lobby
  ventana('frente', 0.6, 3.6, 0.95, 3.45, 2.6, {vidrio: OSC, marco: BLANCO, nx: 3, ny: 1});
  ventana('frente', 3.8, 6.8, 0.95, 3.45, 2.6, {vidrio: OSC, marco: BLANCO, nx: 4, ny: 1});
  ventana('frente', 7.0, 9.3, 0.95, 3.45, 2.6, {vidrio: OSC, marco: BLANCO, nx: 2, ny: 1});
  caja(5.22, 5.28, 1.7, 2.3, 2.48, 2.6, 'metal', 0xc8c8c4);
  // glazed premises on the right
  caja(9.5, 15.4, 0.9, 3.7, 0.7, 2.6, 'ladrillo', BR);
  ventana('frente', 9.7, 12.4, 1.15, 3.45, 0.7, {vidrio: OSC, marco: BLANCO, nx: 4, ny: 2});
  ventana('frente', 12.6, 15.25, 1.15, 3.45, 0.7, {vidrio: OSC, marco: BLANCO, nx: 4, ny: 2});
  ventana('izq', 0.9, 2.45, 1.15, 3.45, 9.5, {vidrio: OSC, marco: BLANCO, nx: 2});

  // entrance steps and white railings
  const s0 = 3.7, s1 = 7.4;
  for (let k = 0; k < 5; k++) caja(s0, s1, 0, 0.15 * (k + 1), -1.4 + k * 0.28, 0, 'concreto', 0xaaa79f);
  for (const x of [s0 + 0.05, s1 - 0.05]) {
    for (const d of [0.5, 0.95]) {
      cuad([x, 0.1 + d, -1.35], [x, 0.9 + d, 0.05], [x, 0.97 + d, 0.05], [x, 0.17 + d, -1.35], 'metal', 0xe6e6e2);
    }
    caja(x - 0.03, x + 0.03, 0, 1.12, -1.38, -1.32, 'metal', 0xe6e6e2);
    caja(x - 0.03, x + 0.03, 0.9, 1.87, 0.02, 0.08, 'metal', 0xe6e6e2);
  }
  baranda('frente', 0.45, s0, 0.9, 0.08, {alto: 0.95, color: 0xe6e6e2, cada: 0.4});
  baranda('frente', s1, 15.4, 0.9, 0.08, {alto: 0.95, color: 0xe6e6e2, cada: 0.4});

  // ---------- terrace and set-back attic ----------
  techo(0.2, 15.8, 0.1, zb - 0.1, 12.92, 'concreto', 0x8d877e);
  caja(0, 0.2, 12.9, 13.5, 0, zb, 'ladrillo', BR2);
  caja(15.8, 16, 12.9, 13.5, 0, zb, 'ladrillo', BR2);
  caja(0.2, 15.8, 12.9, 13.5, zb - 0.2, zb, 'ladrillo', BR2);
  baranda('frente', 0.4, 14.2, 13.02, -0.7, {alto: 0.5, color: VERDE2, cada: 0.7});

  caja(0.2, 15.8, 12.9, 15.2, 2.2, 16.5, 'ladrillo', BR);
  caja(0, 16, 15.2, 15.65, 1.7, 16.7, 'liso', VERDE);
  techo(0.1, 15.9, 1.8, 16.6, 15.67, 'concreto', 0x7d7a70);
  const aw = 15.4 / 5;
  for (let i = 0; i < 5; i++) {
    const a = 0.3 + i * aw;
    caja(a + 0.3, a + aw - 0.3, 12.9, 13.5, 2.1, 2.2, 'liso', VERDE);
    ventana('frente', a + 0.35, a + aw - 0.35, 13.55, 15.1, 2.2, {vidrio: VID, marco: VERDE2, nx: 3});
  }
  // stepped brick piers dividing the terraces
  for (let i = 0; i <= 5; i++) {
    const c = 0.3 + i * aw;
    const a = Math.max(0, c - 0.17), b = Math.min(16, c + 0.17);
    caja(a, b, 12.9, 15.2, 1.2, 2.2, 'ladrillo', BR2);
    caja(a, b, 12.9, 14.1, 0.1, 1.2, 'ladrillo', BR2);
  }
  // stair / lift housing
  caja(10.8, 14.6, 15.6, 16.25, 7, 12, 'ladrillo', BR);
  caja(10.7, 14.7, 16.25, 16.4, 6.9, 12.1, 'liso', BLANCO);

  // ---------- plain brick strip on the right of the facade ----------
  for (let j = 0; j < 3; j++) {
    const y = 4.05 + j * 2.75;
    ventana('frente', 14.75, 15.6, y + 0.3, y + 1.75, 0, {vidrio: VID, marco: MARCO});
  }

  // ---------- right rear wing ----------
  techo(16, 20.6, 5.65, 15, 12.22, 'concreto', 0x8d877e);
  caja(16, 20.65, 12.2, 12.7, 5.6, 5.8, 'ladrillo', BR2);
  caja(16, 20.65, 12.2, 12.7, 14.85, 15.05, 'ladrillo', BR2);
  caja(20.45, 20.65, 12.2, 12.7, 5.8, 14.85, 'ladrillo', BR2);
  for (let j = 0; j < 4; j++) {
    const y = j === 0 ? 1.5 : 4.3 + (j - 1) * 2.75;
    rejilla(16.3, 20.4, y, y + 1.5, 2, 1, (a, b, c, d) => {
      ventana('frente', a, b, c, d, 5.6, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('fondo', a, b, c, d, 15.05, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.25, margenY: 0});
    // side wall of the main block, in front of the wing
    ventana('der', 2.9, 4.7, y, y + 1.5, 16, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- back facade ----------
  for (let j = 0; j < 4; j++) {
    const y = j === 0 ? 1.3 : 4.3 + (j - 1) * 2.75;
    rejilla(0.5, 15.5, y, y + 1.55, 5, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, zb, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.4, margenY: 0});
    if (j > 0) caja(0, 16, y - 0.6, y - 0.42, zb, zb + 0.06, 'concreto', BLANCO);
  }
  rejilla(0.6, 15.4, 13.6, 15, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 16.5, {vidrio: VID, marco: VERDE2, nx: 2});
  }, {margenX: 0.5, margenY: 0});
}
