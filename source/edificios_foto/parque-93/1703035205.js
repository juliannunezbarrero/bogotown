export const medidas = { ancho: 20.0, fondo: 30.8, alto: 12.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xab694c, L2 = 0x96583f, L3 = 0xb5745a, NEG = 0x24282b, CON = 0x7b7b73;
  const VID = 0x6f7c84, CLARO = 0xb4bbbb, OSC = 0x3a3a38;
  const F = 0.1, C = 0.45, D = 16.9, ZB = 26, S = 2.9, R = 11.65, T = 12.0;

  // ---------- GROUND FLOOR ----------
  caja(0, 3, 0, 4.0, 1.0, 30.6, 'ladrillo', L);            // left one-storey wing
  caja(17, 20, 0, 3.7, 1.05, 30.7, 'ladrillo', L);         // right one-storey wing
  caja(3, 6.2, 0, S, 0.9, 7, 'ladrillo', L);               // front room
  caja(5.6, 6.2, 0, S, 0.4, 0.9, 'ladrillo', L);
  caja(3, 3.4, 0, S, 0.4, 0.9, 'ladrillo', L);
  caja(6.2, 9.9, 0, S, 3.2, 7, 'ladrillo', L2);            // back of the entrance porch
  caja(9.6, 10.4, 0, S, 0.4, 1.4, 'ladrillo', L);          // central pier
  caja(9.9, 10.3, 0, S, 1.4, 7, 'ladrillo', L);
  caja(14.6, 17, 0, S, 2.6, 7, 'ladrillo', L);             // room beside the carport
  caja(16.4, 16.9, 0, S, 0.4, 1.1, 'ladrillo', L);
  caja(16.6, 17, 0, S, 1.1, 2.6, 'ladrillo', L);
  caja(3, 17, 0, S, 7, ZB, 'ladrillo', L2);
  caja(3, 17, 0, 3.4, ZB, 30.6, 'ladrillo', L);            // rear one-storey part
  caja(3, D, 0, 0.06, 0.2, 7, 'concreto', 0xa7a196);       // paving
  cuad([3, S - 0.01, F], [D, S - 0.01, F], [D, S - 0.01, 7], [3, S - 0.01, 7], 'liso', 0x8d7566);

  // roofs of the low wings and their copings
  techo(0.2, 3, 1.2, 30.4, 4.01, 'concreto', 0x86807a);
  techo(17, 19.8, 1.25, 30.5, 3.71, 'concreto', 0x86807a);
  techo(3, 17, ZB, 30.4, 3.41, 'concreto', 0x86807a);
  caja(0, 3, 4.0, 4.2, 1.0, 1.25, 'ladrillo', L3);
  caja(0, 0.25, 4.0, 4.2, 1.25, 30.6, 'ladrillo', L3);
  caja(17, 20, 3.7, 3.9, 1.05, 1.3, 'ladrillo', L3);
  caja(19.75, 20, 3.7, 3.9, 1.3, 30.7, 'ladrillo', L3);
  caja(0, 17, 3.4, 4.2, 30.35, 30.6, 'ladrillo', L3);
  baranda('frente', 0.05, 2.95, 4.2, 1.12, {alto: 1.7, color: NEG, cada: 0.16});
  baranda('izq', 1.15, 9, 4.2, 0.12, {alto: 1.7, color: NEG, cada: 0.25});
  baranda('frente', 17.05, 19.9, 3.9, 1.17, {alto: 1.5, color: NEG, cada: 0.16});
  baranda('der', 1.2, 30.5, 3.9, 19.88, {alto: 1.1, color: NEG, cada: 0.3});

  // ground floor openings, front
  ventana('frente', 0.35, 1.45, 1.85, 2.6, 1.0, {vidrio: CLARO, marco: NEG, ny: 4});
  ventana('frente', 1.45, 1.9, 1.85, 2.6, 1.0, {vidrio: OSC, marco: NEG, ny: 4});
  ventana('frente', 2.05, 2.95, 0.4, 2.6, 1.0, {vidrio: CLARO, marco: NEG, nx: 2});
  ventana('frente', 3.45, 5.1, 0.5, 2.65, 0.9, {vidrio: CLARO, marco: NEG, grosor: 0.1});
  ventana('frente', 5.1, 5.58, 0.5, 2.65, 0.9, {vidrio: VID, marco: NEG, grosor: 0.08});
  pano('frente', 6.5, 7.5, 0.06, 2.4, 3.18, 'liso', 0x3b2920);
  ventana('frente', 7.6, 8.6, 0.06, 2.5, 3.2, {vidrio: OSC, marco: NEG});
  pano('frente', 8.75, 9.7, 0.06, 2.4, 3.18, 'liso', 0x4a3023);
  ventana('frente', 14.85, 16.35, 0.8, 2.6, 2.6, {vidrio: OSC, marco: NEG, nx: 2});
  pano('frente', 10.8, 14.1, 0.06, 2.4, 6.98, 'metal', 0x4b4038);
  ventana('frente', 17.6, 19.4, 1.0, 2.5, 1.05, {vidrio: VID, marco: NEG, nx: 3});

  // ---------- UPPER BLOCK ----------
  caja(3, D, S, R, C, ZB, 'ladrillo', L);
  caja(2.2, 3, 4.0, R, 9, ZB, 'ladrillo', L);              // stepped-out rear part on the left
  caja(3, 11.25, S, T, F, C, 'ladrillo', L);               // front skin, left portion
  caja(13.55, 14.35, S, T, F, C, 'ladrillo', L);
  caja(16.3, D, S, T, F, C, 'ladrillo', L);
  const puertas = [[3.5, 5.85], [6.65, 8.5], [9.3, 10.95]];
  const altas = [[3.8, 5.85], [6.8, 8.5], [9.45, 10.95]];
  const relleno = (x0, x1, hs) => {
    let y = S;
    for (const h of hs) { caja(x0, x1, y, h[0], F, C, 'ladrillo', L); y = h[1]; }
    caja(x0, x1, y, T, F, C, 'ladrillo', L);
    for (const h of hs) {
      cuad([x0, h[1] - 0.01, F], [x1, h[1] - 0.01, F], [x1, h[1] - 0.01, C], [x0, h[1] - 0.01, C], 'ladrillo', L2);
    }
  };
  relleno(11.25, 13.55, puertas);
  relleno(14.35, 16.3, altas);

  // roof and parapets
  techo(3.2, D - 0.2, C, ZB - 0.2, R + 0.01, 'concreto', 0x77736e);
  techo(2.4, 3.2, 9.2, ZB - 0.2, R + 0.01, 'concreto', 0x77736e);
  caja(D - 0.25, D, R, T, C, ZB, 'ladrillo', L);
  caja(3, 3.25, R, T, C, 9, 'ladrillo', L);
  caja(2.2, 3.25, R, T, 9, 9.25, 'ladrillo', L);
  caja(2.2, 2.45, R, T, 9.25, ZB, 'ladrillo', L);
  caja(2.45, D - 0.25, R, T, ZB - 0.25, ZB, 'ladrillo', L);
  caja(8, 9.4, R, 11.9, 10, 12, 'metal', 0x8b9296);
  caja(8, 9.4, R, 11.9, 15, 17, 'metal', 0x8b9296);

  // brick courses: base, string course, parapet
  const banda = (y0, y1, s, col) => {
    caja(3, D, y0, y1, F - s, F, 'ladrillo', col);
    caja(D, D + s, y0, y1, F - s, ZB, 'ladrillo', col);
    caja(3 - s, 3, y0, y1, F - s, 9, 'ladrillo', col);
  };
  caja(3, D, S, 3.2, F - 0.025, F, 'ladrillo', L3);
  banda(11.72, T, 0.07, L2);
  banda(11.58, 11.65, 0.04, L2);
  caja(3, 11.0, 6.3, 6.37, F - 0.04, F, 'ladrillo', L2);
  caja(3, 11.0, 6.47, 6.54, F - 0.04, F, 'ladrillo', L2);

  // three-part windows on the left half
  const triple = (a0, a1, y0, y1, vid, n, lam) => {
    const e = 0.45;
    ventana('frente', a0, a0 + e, y0, y1, F, {vidrio: vid, marco: NEG});
    const w = (a1 - a0 - 2 * e) / n;
    for (let i = 0; i < n; i++) {
      ventana('frente', a0 + e + i * w, a0 + e + (i + 1) * w, y0, y1, F, {vidrio: vid, marco: NEG, ny: lam});
    }
    ventana('frente', a1 - e, a1, y0, y1, F, {vidrio: vid, marco: NEG});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.17, y0, F - 0.07, F, 'ladrillo', L2);
    caja(a0 - 0.05, a1 + 0.05, y1, y1 + 0.24, F - 0.025, F, 'ladrillo', L3);
  };
  triple(3.7, 6.1, 4.2, 5.9, 0xb9bfba, 1, 1);
  triple(7.05, 9.45, 4.2, 5.9, 0x453a33, 1, 1);
  triple(3.75, 6.1, 7.1, 8.55, 0x98a3a8, 1, 1);
  triple(7.05, 9.4, 7.1, 8.55, 0x66727a, 1, 1);
  triple(3.95, 8.85, 9.7, 11.05, 0xb8bec4, 2, 1);
  // vertical blinds seen on the third storey
  for (const x of [4.55, 5.25, 7.9, 8.6]) pano('frente', x, x + 0.07, 7.18, 8.47, F - 0.03, 'liso', 0xd5d6d2);
  // brick surround of the wide top window
  for (const x of [3.6, 9.08]) {
    pano('frente', x, x + 0.12, 9.7, 11.05, F - 0.015, 'ladrillo', 0x7d4937);
  }

  // recessed windows and balconies on the right half
  const vp = [0x59635f, 0x4b514f, 0xa9b0b8];
  const va = [0xa3aaa6, 0x4b514f, 0xa9b0b8];
  for (let i = 0; i < 3; i++) {
    const [p0, p1] = puertas[i], [q0, q1] = altas[i];
    ventana('frente', 11.25, 13.55, p0, p1, C, {vidrio: vp[i], marco: NEG, nx: 2});
    ventana('frente', 14.35, 16.3, q0, q1, C, {vidrio: va[i], marco: NEG, nx: 2});
    caja(14.4, 16.25, q0 + 0.38, q0 + 0.43, C - 0.1, C, 'metal', NEG);
    caja(11.15, 13.65, p1, p1 + 0.24, F - 0.025, F, 'ladrillo', L3);
    caja(14.25, 16.4, q1, q1 + 0.24, F - 0.025, F, 'ladrillo', L3);
    caja(14.3, 16.35, q0 - 0.15, q0, F - 0.06, F, 'ladrillo', L2);
    // balcony slab, two-step profile
    caja(11.0, 13.8, p0 - 0.12, p0, -0.5, F, 'concreto', CON);
    caja(11.1, 13.7, p0 - 0.22, p0 - 0.12, -0.4, F, 'concreto', 0x6a6a63);
    cuad([11.0, p0 - 0.225, -0.4], [13.8, p0 - 0.225, -0.4], [13.8, p0 - 0.225, F], [11.0, p0 - 0.225, F], 'concreto', 0x6a6a63);
    baranda('frente', 11.05, 13.75, p0, -0.45, {alto: 0.8, color: NEG, cada: 0.12});
    baranda('izq', -0.45, F, p0, 11.05, {alto: 0.8, color: NEG, cada: 0.12});
    baranda('der', -0.45, F, p0, 13.75, {alto: 0.8, color: NEG, cada: 0.12});
  }

  // ---------- RIGHT SIDE (street) ----------
  const pisos = [[4.35, 5.9, 3.95], [7.1, 8.55, 6.65], [9.7, 11.0, 9.3]];
  for (let i = 0; i < 3; i++) {
    const [y0, y1, yb] = pisos[i];
    for (let k = 0; k < 4; k++) {
      const z = 1.6 + k * 6.1;
      ventana('der', z, z + 2.0, y0, y1, D, {vidrio: i === 2 ? 0xb0b7bc : VID, marco: NEG, nx: 2});
      caja(D, D + 0.07, y0 - 0.16, y0, z - 0.05, z + 2.05, 'ladrillo', L2);
      caja(D, D + 0.025, y1, y1 + 0.24, z - 0.05, z + 2.05, 'ladrillo', L3);
      const b = z + 3.0;
      ventana('der', b, b + 1.8, yb, y1, D, {vidrio: 0x7f8a8e, marco: NEG, nx: 2});
      caja(D, D + 0.025, y1, y1 + 0.24, b - 0.05, b + 1.85, 'ladrillo', L3);
      caja(D, D + 0.6, yb - 0.18, yb, b - 0.2, b + 2.0, 'concreto', CON);
      cuad([D, yb - 0.185, b - 0.2], [D + 0.6, yb - 0.185, b - 0.2], [D + 0.6, yb - 0.185, b + 2.0], [D, yb - 0.185, b + 2.0], 'concreto', 0x6a6a63);
      baranda('der', b - 0.15, b + 1.95, yb, D + 0.55, {alto: 0.8, color: NEG, cada: 0.13});
      baranda('frente', D, D + 0.55, yb, b - 0.15, {alto: 0.8, color: NEG, cada: 0.13});
      baranda('fondo', D, D + 0.55, yb, b + 1.95, {alto: 0.8, color: NEG, cada: 0.13});
    }
  }
  caja(D, D + 0.04, 6.3, 6.37, F, ZB, 'ladrillo', L2);
  // ground floor of the right wing
  for (let k = 0; k < 6; k++) {
    const z = 2.2 + k * 4.7;
    if (k === 2) {
      pano('der', z, z + 1.3, 0, 2.4, 20 - 0.005 + 0.01, 'liso', 0x3b2920);
      ventana('der', z + 1.4, z + 2.4, 0.4, 2.4, 19.95, {vidrio: VID, marco: NEG});
    } else {
      ventana('der', z, z + 2.2, 1.0, 2.5, 19.94, {vidrio: VID, marco: NEG, nx: 3, saliente: 0.1});
    }
  }

  // ---------- LEFT SIDE (mostly blank brick) ----------
  for (let i = 0; i < 3; i++) {
    const [y0, y1] = pisos[i];
    for (const z of [12, 17.5, 22.5]) {
      ventana('izq', z, z + 1.2, y0 + 0.2, y1, 2.2, {vidrio: VID, marco: NEG, nx: 2});
      caja(2.14, 2.2, y0 + 0.06, y0 + 0.2, z - 0.05, z + 1.25, 'ladrillo', L2);
    }
  }

  // ---------- BACK ----------
  for (let i = 0; i < 3; i++) {
    const [y0, y1] = pisos[i];
    for (const x of [3.4, 6.9, 10.4, 13.9]) {
      ventana('fondo', x, x + 2.2, y0, y1, ZB, {vidrio: VID, marco: NEG, nx: 2});
      caja(x - 0.05, x + 2.25, y0 - 0.15, y0, ZB, ZB + 0.07, 'ladrillo', L2);
    }
  }
  for (const x of [1.5, 5.5, 9.5, 13.5]) {
    ventana('fondo', x, x + 2.2, 0.9, 2.5, 30.6, {vidrio: VID, marco: NEG, nx: 2});
  }
}
