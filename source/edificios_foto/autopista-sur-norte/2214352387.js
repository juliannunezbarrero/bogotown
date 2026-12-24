export const medidas = { ancho: 26.6, fondo: 10.0, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8704f, LAD2 = 0x966348, BLANCO = 0xd9dad8, GRIS = 0x9a9890;
  const CUB = 0xb4b8b9, OSC = 0x3c4443, AZUL = 0x34458f, MARCO = 0x55595c;
  const XM = 12.2;   // junction between low warehouse and tall block
  const XD = 26.4;   // right face of the upper storeys
  const XB = 25.9;   // recessed right face of the ground floor
  const ZF = 9.9;

  // ---------- LOW WAREHOUSE (left) ----------
  caja(0, XM, 0, 5.2, 0, ZF, 'ladrillo', LAD2);
  const zR = 0.15, yR = 5.28, yT = 6.7;
  inclinado(0, XM, yR, zR, yT, ZF, 'metal', CUB);
  cuad([0.01, 5.2, zR], [0.01, 5.2, ZF], [0.01, yT, ZF], [0.01, yR, zR], 'ladrillo', LAD2);
  pano('fondo', 0, XM, 5.2, yT, ZF, 'ladrillo', LAD2);
  pano('frente', 0, XM, 5.2, yR, zR, 'metal', 0x85898a);
  // corrugated sheets: joints and weathered / translucent strips
  for (let i = 0; i < 24; i++) {
    const x = 0.2 + i * 0.5;
    const c = i % 6 === 3 ? 0xdde1e0 : (i % 2 ? 0x9da2a3 : 0xa6aaaa);
    const w = i % 6 === 3 ? 0.42 : 0.1;
    inclinado(x, Math.min(x + w, XM), yR + 0.02, zR, yT + 0.02, ZF, 'metal', c);
  }
  // coping and structural frame of the brick wall
  caja(0, XM, 5.12, 5.3, -0.06, 0.16, 'concreto', 0x9d8c7c);
  for (let i = 0; i < 4; i++) {
    const x = i * 3.95;
    caja(x, x + 0.25, 0, 5.12, -0.05, 0.05, 'concreto', 0x917966);
  }
  pano('frente', 0, XM, 0, 0.6, -0.02, 'concreto', 0x85786c);

  // graffiti: chunky dark letters with pale outlines
  const letra = (x, y, w, h, t) => {
    const z1 = -0.065, z2 = -0.08;
    const q = (a, b, c, d, z, col) =>
      cuad([a, b, z], [c, b, z], [c + 0.07, d, z], [a + 0.07, d, z], 'liso', col);
    q(x - 0.05, y - 0.05, x + w + 0.05, y + h + 0.05, z1, 0xa7b0a8);
    q(x, y, x + w, y + h, z2, OSC);
    const z3 = -0.095, L = 0xa7b0a8;
    if (t === 0) {
      q(x + w * 0.4, y, x + w * 0.55, y + h * 0.4, z3, L);
      q(x + w * 0.4, y + h * 0.65, x + w * 0.55, y + h, z3, L);
    } else if (t === 1) {
      q(x + w * 0.45, y + h * 0.55, x + w, y + h * 0.68, z3, L);
      q(x + w * 0.3, y + h * 0.25, x + w * 0.7, y + h * 0.38, z3, L);
    } else if (t === 2) {
      q(x + w * 0.35, y + h * 0.55, x + w * 0.65, y + h * 0.75, z3, L);
      q(x + w * 0.4, y, x + w * 0.6, y + h * 0.3, z3, L);
    } else {
      q(x + w * 0.4, y + h * 0.62, x + w, y + h * 0.74, z3, L);
      q(x, y + h * 0.28, x + w * 0.6, y + h * 0.4, z3, L);
    }
  };
  for (let i = 0; i < 14; i++) {
    if (i === 6) continue;
    letra(0.35 + i * 0.83, 2.7 + (i % 3) * 0.08, 0.66, 1.4 - (i % 2) * 0.12, (i * 3 + (i >> 2)) % 4);
  }

  // openings at the base, behind the stalls
  caja(1.3, 3.5, 0, 2.3, -0.05, 0.05, 'metal', 0x4b5054);
  for (let k = 1; k < 8; k++) pano('frente', 1.35, 3.45, k * 0.28, k * 0.28 + 0.04, -0.065, 'metal', 0x2f3437);
  ventana('frente', 5.0, 7.2, 1.0, 2.3, 0, {marco: MARCO, vidrio: 0x3b464c, nx: 3});
  ventana('frente', 8.9, 11.1, 1.0, 2.3, 0, {marco: MARCO, vidrio: 0x3b464c, nx: 3});

  // ---------- TALL BLOCK (right) ----------
  caja(XM, XB, 0, 3.3, 0, ZF, 'ladrillo', LAD2);
  caja(XM, XD, 3.3, 9.5, 0, ZF, 'ladrillo', LAD);

  // brick front: slab lines and confining columns
  caja(XM, XD, 6.05, 6.27, -0.05, 0.05, 'concreto', 0x9c8b7b);
  pano('frente', XM, XD, 8.05, 8.13, -0.02, 'concreto', 0x9a745f);
  pano('frente', XM, XM + 0.22, 6.27, 9.5, -0.025, 'concreto', 0xa17b65);
  pano('frente', XD - 0.3, XD, 3.3, 9.5, -0.03, 'liso', BLANCO);
  // patches of uneven brick
  pano('frente', 14.0, 18.2, 6.5, 7.6, -0.012, 'ladrillo', 0xb17856);
  pano('frente', 20.1, 24.7, 8.25, 9.2, -0.012, 'ladrillo', 0x9f6849);
  pano('frente', 19.0, 23.0, 6.4, 7.3, -0.012, 'ladrillo', 0xa3694a);

  // white mural with blue graffiti
  const m0 = 13.7, m1 = 26.1;
  caja(m0, m1, 3.3, 6.05, -0.05, 0.03, 'liso', 0xdfe2e6);
  const trazo = (xa, ya, xb, yb, g, z, c) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', c);
  };
  for (let i = 0; i < 15; i++) {
    const x = m0 + 0.35 + i * 0.77;
    const s = (i * 7) % 5 * 0.09, t = (i * 3) % 4 * 0.1;
    trazo(x, 3.65 + s, x + 0.55, 5.55 - t, 0.1, -0.065, AZUL);
    trazo(x + 0.55, 5.55 - t, x + 0.85, 4.75 + s, 0.09, -0.07, AZUL);
    trazo(x + 0.85, 4.75 + s, x + 0.25, 4.45 - t, 0.08, -0.075, AZUL);
    trazo(x + 0.25, 4.45 - t, x + 0.8, 3.65 + t, 0.1, -0.08, AZUL);
    trazo(x + 0.05, 5.3 - s, x + 0.45, 4.8 + t, 0.06, -0.085, 0x6d7fc0);
  }

  // ground floor under the mural: painted wall, glazing and shutter
  pano('frente', XM, XB, 0, 3.3, -0.02, 'liso', 0xbfc0bc);
  pano('frente', XM, XB, 0, 0.5, -0.03, 'liso', 0x7c7f80);
  for (let i = 0; i < 3; i++) {
    const x = 13.8 + i * 2.9;
    ventana('frente', x, x + 2.4, 0.75, 2.65, -0.02, {marco: MARCO, vidrio: 0x46545c, nx: 3});
  }
  caja(22.6, 25.3, 0, 2.7, -0.07, 0.05, 'metal', 0x8b9093);
  for (let k = 1; k < 10; k++) pano('frente', 22.65, 25.25, k * 0.27, k * 0.27 + 0.03, -0.085, 'metal', 0x64696c);

  // ---------- RIGHT FACADE: white, upper floors overhang ----------
  const P = XD + 0.02;
  pano('der', 0, ZF, 3.3, 9.5, P, 'liso', BLANCO);
  caja(XB - 0.1, XD + 0.12, 3.2, 3.6, 0, ZF, 'liso', 0xc9cac8);
  caja(XD - 0.1, XD + 0.1, 6.15, 6.4, 0, ZF, 'liso', 0xc6c8c7);
  const vanos = [[0.9, 4.5], [5.5, 9.1]];
  for (const [a, b] of vanos) {
    // third floor: dark ribbon windows
    ventana('der', a, b, 7.0, 8.55, P, {marco: 0x6b7073, vidrio: 0x39444b, nx: 4});
    caja(XD - 0.05, XD + 0.13, 6.88, 6.98, a - 0.1, b + 0.1, 'concreto', 0xb5b6b3);
    // second floor: larger, pale glazing
    ventana('der', a, b, 3.95, 5.85, P, {marco: 0xb9bdbd, vidrio: 0x97a5a8, nx: 4, ny: 2});
  }
  // recessed ground floor
  const G = XB + 0.02;
  pano('der', 0, ZF, 0, 3.2, G, 'liso', 0xd3d4d2);
  pano('der', 0, ZF, 0, 0.5, G + 0.01, 'liso', 0x888b8c);
  caja(XB - 0.05, XB + 0.08, 0, 2.6, 0.9, 3.9, 'metal', 0x92979a);
  for (let k = 1; k < 9; k++) pano('der', 0.95, 3.85, k * 0.28, k * 0.28 + 0.03, XB + 0.095, 'metal', 0x6a6f72);
  caja(XB - 0.05, XB + 0.08, 0, 2.3, 4.6, 5.6, 'metal', 0x4d5357);
  ventana('der', 6.3, 9.1, 1.0, 2.5, G, {marco: MARCO, vidrio: 0x46545c, nx: 3});
  for (let i = 0; i < 4; i++) {
    const z = 6.4 + i * 0.65;
    cuad([G + 0.03, 0.55, z], [G + 0.03, 0.55, z + 0.12], [G + 0.03, 0.92, z + 0.42], [G + 0.03, 0.92, z + 0.3], 'liso', 0x4a5670);
  }

  // ---------- LEFT PARTY WALL AND BACK ----------
  caja(XM - 0.04, XM + 0.05, 8.0, 8.15, 0, ZF, 'concreto', 0x9a745f);
  pano('fondo', XM, XB, 0, 3.3, ZF + 0.02, 'concreto', GRIS);
  pano('fondo', XM, XD, 3.3, 9.5, ZF + 0.02, 'concreto', GRIS);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 3; i++) {
      const x = 14.2 + i * 4.1, y = 4.3 + j * 3;
      ventana('fondo', x, x + 1.4, y, y + 1.1, ZF + 0.02, {marco: MARCO, vidrio: 0x46545c, nx: 2, saliente: 0.04});
    }

  // ---------- TALL ROOF ----------
  techo(XM, XD, 0, ZF, 9.51, 'metal', 0x969b9b);
  for (let i = 0; i < 28; i++) {
    const x = XM + 0.3 + i * 0.5;
    techo(x, x + 0.12, 0.2, ZF - 0.2, 9.53, 'metal', 0x7f8485);
  }
  // thin corrugated edge above the brick
  caja(XM, XD, 9.5, 9.62, -0.1, 0.15, 'metal', 0x858987);
  for (let i = 0; i < 47; i++) {
    const x = XM + 0.05 + i * 0.3;
    caja(x, x + 0.14, 9.6, 9.68, -0.1, 0.15, 'metal', 0x9ba09e);
  }
  // side, back and party-wall parapets
  caja(XD - 0.15, XD + 0.05, 9.4, 9.9, 0, ZF, 'liso', BLANCO);
  caja(XD - 0.18, XD + 0.08, 9.87, 9.95, 0, ZF, 'concreto', 0xb0b1ae);
  caja(XM, XM + 0.15, 9.5, 9.72, 0.15, ZF, 'ladrillo', LAD2);
  caja(XM, XD, 9.5, 9.72, ZF - 0.15, ZF, 'concreto', GRIS);
}
