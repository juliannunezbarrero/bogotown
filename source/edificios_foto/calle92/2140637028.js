export const medidas = { ancho: 19.1, fondo: 31.8, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const M = 0xcbbf9f, M2 = 0xc3b797, CL = 0xd8cdb0, SOMB = 0x8d8369;
  const NEG = 0x2b2623, VID = 0x46535c, VID2 = 0x59656b, CORT = 0x9ba3a3;
  const PIEDRA = 0x7b7263, TAPA = 0x9a8f7c, ESC = 0xb09878, VERDE = 0x43592c, GRIS = 0x8b867b;
  const X0 = 4.4, X1 = 16, ZB = 27.9;
  const pisos = [[5.3, 6.8], [8.1, 9.6], [10.9, 12.4], [13.7, 15.2]];
  const bandas = [[4.0, 5.3], [6.8, 8.1], [9.6, 10.9], [12.4, 13.7], [15.2, 16.7]];

  // ---------- main tower ----------
  caja(X0, X1, 0, 4.0, 1.0, ZB, 'liso', M2);
  caja(X0, X1, 4.0, 16.2, 1.4, ZB, 'liso', M);
  for (const [a, b] of bandas) caja(X0, X1, a, b, 0, 1.4, 'liso', M);
  // shadow groove in the first band
  pano('frente', X0, X1, 4.68, 4.72, -0.012, 'liso', SOMB);
  pano('izq', 0, 1.4, 4.68, 4.72, X0 - 0.012, 'liso', SOMB);

  // recessed ribbon windows wrapping both corners
  pisos.forEach(([a, b], k) => {
    caja(4.85, 15.55, a, b, 0.45, 1.4, 'metal', NEG);
    const o = { marco: NEG, grosor: 0.05, saliente: 0.04 };
    const lado = k === 0 ? CORT : VID2;
    ventana('frente', 4.85, 6.1, a, b, 0.45, { ...o, vidrio: lado });
    ventana('frente', 6.8, 9.7, a, b, 0.45, { ...o, vidrio: VID });
    ventana('frente', 10.35, 13.4, a, b, 0.45, { ...o, vidrio: VID });
    ventana('frente', 14.05, 15.55, a, b, 0.45, { ...o, vidrio: lado });
    for (const [u, v] of [[6.1, 6.8], [9.7, 10.35], [13.4, 14.05]]) {
      ventana('frente', u, v, a, b - 0.42, 0.45, { vidrio: VID2, marco: NEG, grosor: 0.08, saliente: 0.08 });
      ventana('frente', u, v, b - 0.42, b, 0.45, { vidrio: VID2, marco: NEG, grosor: 0.07, saliente: 0.08 });
    }
    // pale column seen right behind the glass
    pano('frente', 11.25, 11.47, a + 0.05, b - 0.05, 0.42, 'liso', k < 2 ? 0xa9aba4 : 0x6f7679);
    ventana('izq', 0.45, 1.4, a, b, 4.85, { ...o, vidrio: lado });
    ventana('der', 0.45, 1.4, a, b, 15.55, { ...o, vidrio: lado });
  });

  // ground floor windows with security bars
  for (const [u, v, n] of [[4.8, 11.2, 5], [12.0, 15.0, 3]]) {
    ventana('frente', u, v, 1.95, 3.9, 1.0, { vidrio: 0x7d8784, marco: NEG, grosor: 0.09, saliente: 0.12, nx: n });
    baranda('frente', u, v, 1.95, 0.84, { alto: 1.95, color: NEG, cada: 0.22 });
  }

  // ---------- roof ----------
  techo(X0 + 0.2, X1 - 0.2, 1.4, ZB - 0.2, 16.22, 'concreto', GRIS);
  caja(X0, X0 + 0.2, 16.2, 16.7, 1.4, ZB, 'liso', M);
  caja(X1 - 0.2, X1, 16.2, 16.7, 1.4, ZB, 'liso', M);
  caja(X0 + 0.2, X1 - 0.2, 16.2, 16.7, ZB - 0.2, ZB, 'liso', M);
  caja(X0, X0 + 0.7, 16.2, 17.2, 1.8, 7.5, 'liso', CL);
  caja(8.6, 12.4, 16.2, 18, 12, 17, 'liso', M2);
  ventana('fondo', 10, 10.9, 16.25, 17.8, 17, { vidrio: 0x4a4d4c, marco: NEG });

  // ---------- right side of tower: mostly blank, a few windows further back ----------
  for (const [a, b] of pisos) {
    for (const [u, v, n] of [[10.5, 12.3, 2], [16, 18.4, 3], [22, 24.4, 3]])
      ventana('der', u, v, a + 0.1, b, X1, { vidrio: VID, marco: NEG, nx: n });
  }

  // ---------- rear wing stepping out to the left, with corner windows ----------
  caja(1.95, X0, 5.0, 16.2, 15.35, ZB, 'metal', NEG);
  for (const [a, b] of bandas) caja(1.6, X0, a < 5 ? 4.9 : a, b, 15, ZB, 'liso', M);
  for (const [a, b] of pisos) {
    ventana('frente', 1.95, 3.5, a, b, 15.35, { vidrio: VID, marco: NEG, grosor: 0.05 });
    ventana('frente', 3.5, X0, a, b, 15.35, { vidrio: VID2, marco: NEG, ny: 2 });
    for (const [u, v, n] of [[15.35, 18.6, 1], [18.6, 19.3, 0], [19.3, 23.2, 1], [23.2, 23.9, 0], [23.9, 27.9, 1]])
      ventana('izq', u, v, a, b, 1.95, n
        ? { vidrio: VID, marco: NEG, grosor: 0.05 }
        : { vidrio: VID2, marco: NEG, ny: 2, saliente: 0.08 });
  }

  // ---------- back facade ----------
  for (const [a, b] of pisos) {
    for (const [u, v] of [[2.4, 4.6], [5.6, 8.8], [9.8, 12.2], [13, 15.4]])
      ventana('fondo', u, v, a, b, ZB, { vidrio: VID, marco: NEG, nx: 3 });
  }
  for (const [u, v] of [[7.5, 10.5], [12, 15]])
    ventana('fondo', u, v, 1.9, 3.9, ZB, { vidrio: VID, marco: NEG, nx: 3 });

  // ---------- left annex over the garage ramp ----------
  caja(0, X0, 1.3, 5.0, 1.2, 15, 'liso', M);
  caja(0, X0, 0, 5.0, 15, ZB, 'liso', M);
  caja(0, 6.4, 0, 5.0, ZB, 31.5, 'liso', M);
  caja(0, X0, 1.3, 1.75, 0.95, 1.2, 'liso', CL);
  caja(0, 0.25, 0, 1.3, 1.2, 15, 'concreto', PIEDRA);
  caja(0.25, X0, 0, 1.3, 4.5, 15, 'liso', 0x35302b);
  pano('frente', 0.6, 4.1, 0.05, 1.25, 4.47, 'metal', 0x4a443d);
  ventana('frente', 1.1, 4.0, 2.35, 3.9, 1.2, { vidrio: 0x7b8380, marco: NEG, grosor: 0.09, nx: 3 });
  baranda('frente', 1.1, 4.0, 2.35, 1.08, { alto: 1.55, color: NEG, cada: 0.2 });
  techo(0.05, X0, 1.25, 15, 5.02, 'concreto', 0x9a8d78);
  techo(0.05, 6.35, ZB, 31.45, 5.02, 'concreto', GRIS);
  baranda('frente', 0.05, X0, 5.0, 1.28, { alto: 1.8, color: NEG, cada: 0.16 });
  baranda('izq', 1.3, 15, 5.0, 0.08, { alto: 1.8, color: NEG, cada: 0.22 });
  ventana('fondo', 1.2, 5.2, 1.6, 3.8, 31.5, { vidrio: VID, marco: NEG, nx: 4 });

  // ---------- right entrance wing ----------
  caja(X1, 19.0, 0, 5.0, 4.5, ZB, 'liso', M);
  caja(X1, 19.1, 3.9, 5.0, 1.5, 4.5, 'liso', M);
  caja(18.6, 19.1, 0, 3.9, 1.5, 4.5, 'liso', M);
  caja(X1, 18.6, 0, 1.7, 1.5, 4.5, 'concreto', ESC);
  ventana('frente', 16.1, 17.1, 1.7, 3.7, 4.5, { vidrio: 0x5a4c3a, marco: NEG, grosor: 0.09, ny: 2 });
  ventana('frente', 17.1, 18.0, 1.7, 3.7, 4.5, { vidrio: 0x2e2a27, marco: NEG, grosor: 0.1 });
  pano('izq', 2.6, 2.8, 2.9, 3.2, 18.585, 'metal', 0x4a443c);
  aviso('frente', 16.95, 18.05, 4.5, 4.76, 1.48, 'VILLA 92', { fondo: M, tinta: 0x3a332b });
  aviso('frente', 17.15, 17.85, 4.2, 4.45, 1.48, '12-18', { fondo: M, tinta: 0x3a332b });
  caja(18.3, 18.42, 4.55, 4.78, 1.38, 1.5, 'metal', 0x1d1b1a);
  techo(X1, 18.95, 1.55, ZB, 5.02, 'concreto', 0x9a8d78);
  baranda('frente', X1, 19.05, 5.0, 1.58, { alto: 1.8, color: NEG, cada: 0.16 });
  baranda('der', 1.6, 27.8, 5.0, 18.95, { alto: 1.8, color: NEG, cada: 0.25 });
  baranda('fondo', X1, 18.95, 5.0, 27.8, { alto: 1.8, color: NEG, cada: 0.25 });
  ventana('fondo', 16.6, 18.4, 2, 3.8, ZB, { vidrio: VID, marco: NEG, nx: 2 });

  // ---------- entrance stairs: two flights with a landing ----------
  for (let i = 0; i < 10; i++) {
    const z = i < 5 ? -1.5 + 0.3 * i : 0.35 + 0.28 * (i - 5);
    const x = i < 5 ? 14.3 : 15.6;
    const y = 0.17 * (i + 1);
    const zf = i < 5 ? 1.0 : 1.5;
    caja(i < 5 ? x : X1, 18.75, y - 0.17, y, z, 1.5 > zf && i < 5 ? 1.0 : 1.5, 'concreto', ESC);
    pano('frente', i < 5 ? x : X1, 18.75, y - 0.05, y - 0.03, z - 0.01, 'liso', 0x6f5d47);
  }
  // sloping stone parapet at the right of the stairs
  const xa = 18.75, xb = 19.1;
  cuad([xa, 0, -1.5], [xa, 0, 1.5], [xa, 2.4, 1.5], [xa, 0.9, -1.5], 'concreto', PIEDRA);
  cuad([xb, 0, -1.5], [xb, 0, 1.5], [xb, 2.4, 1.5], [xb, 0.9, -1.5], 'concreto', PIEDRA);
  pano('frente', xa, xb, 0, 0.9, -1.5, 'concreto', PIEDRA);
  inclinado(xa, xb, 0.9, -1.5, 2.4, 1.5, 'concreto', TAPA);

  // ---------- terraced stone planters built against the base ----------
  caja(3.6, 14.3, 0, 1.0, -1.45, 1.0, 'concreto', PIEDRA);
  caja(3.55, 14.3, 1.0, 1.1, -1.5, -1.2, 'concreto', TAPA);
  caja(3.55, 3.85, 1.0, 1.1, -1.2, 1.0, 'concreto', TAPA);
  techo(3.85, 14.3, -1.2, -0.3, 1.04, 'liso', VERDE);
  caja(4.4, 15.9, 0, 1.7, -0.3, 1.0, 'concreto', PIEDRA);
  caja(4.4, 15.9, 1.7, 1.8, -0.33, -0.08, 'concreto', TAPA);
  caja(15.65, 15.9, 1.7, 1.8, -0.08, 1.0, 'concreto', TAPA);
  techo(4.4, 15.65, -0.08, 1.0, 1.74, 'liso', VERDE);
  // joints of the stone cladding
  for (let i = 0; i < 13; i++) {
    const x = 4.3 + i * 0.78;
    const alto = i % 2 ? 0.95 : 0.55;
    pano('frente', x, x + 0.025, 0.05, alto, -1.462, 'liso', 0x514a40);
  }
  pano('frente', 3.6, 14.3, 0.54, 0.565, -1.462, 'liso', 0x514a40);
}
