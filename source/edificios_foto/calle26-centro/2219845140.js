export const medidas = { ancho: 19, fondo: 6.5, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x9c9886, SUCIO = 0x74735f, CLARO = 0xcfcdc4, VERDE = 0x4fa58c, OSC = 0x3a3d3b,
        MET = 0x565b58, VID = 0x2c3a42, AZUL = 0x2f62a8;
  const zf = 2.2, zb = 6.45, hL = 4.4, hR = 5.5, hP = 5.9;
  const xw = z => 18.85 - 0.7231 * z; // oblique right wall, just inside the lot line
  const obl = (z0, z1, y0, y1, d, mat, col) =>
    cuad([xw(z0) + d, y0, z0], [xw(z1) + d, y0, z1], [xw(z1) + d, y1, z1], [xw(z0) + d, y1, z0], mat, col);

  // --- Massing: low left body, taller weathered concrete body on the right
  caja(0.05, 7, 0, hL, zf, zb, 'concreto', 0x8d8a7c);
  caja(7, 13.5, 0, hR, zf, zb, 'concreto', CON);
  // oblique wedge closing the right end
  pano('frente', 13.5, xw(zf), 0, hR, zf, 'concreto', CON);
  pano('fondo', 13.5, xw(zb), 0, hR, zb, 'concreto', CON);
  obl(zf, zb, 0, hR, 0, 'concreto', CON);
  cuad([13.5, hR, zf], [xw(zf), hR, zf], [xw(zb), hR, zb], [13.5, hR, zb], 'concreto', 0x85837a);

  // --- Roofs
  techo(7.2, 13.5, zf + 0.2, zb - 0.2, hR + 0.02, 'concreto', 0x85837a);
  inclinado(0.05, 7, hL + 0.02, zf, hL + 0.3, zb, 'metal', 0x6d706c);
  pano('fondo', 0.05, 7, hL, hL + 0.3, zb, 'metal', 0x6d706c);
  cuad([0.05, hL, zf], [0.05, hL, zb], [0.05, hL + 0.3, zb], [0.05, hL + 0.02, zf], 'metal', 0x6d706c);
  for (let x = 0.5; x < 6.9; x += 0.64)
    cuad([x, hL + 0.04, zf], [x + 0.08, hL + 0.04, zf], [x + 0.08, hL + 0.32, zb], [x, hL + 0.32, zb], 'metal', 0x50534f);

  // --- Parapet with pale coping
  caja(7, 17.05, hR, hP, zf, zf + 0.2, 'concreto', CON);
  caja(7, 7.2, hR, hP, zf + 0.2, zb, 'concreto', CON);
  caja(7.2, 14.1, hR, hP, zb - 0.2, zb, 'concreto', CON);
  obl(zf, zb, hR, hP, 0, 'concreto', CON);
  obl(zf, zb, hR, hP, -0.2, 'concreto', CON);
  cuad([xw(zf) - 0.2, hP, zf], [xw(zf), hP, zf], [xw(zb), hP, zb], [xw(zb) - 0.2, hP, zb], 'concreto', CLARO);
  caja(6.95, 17.1, hP - 0.12, hP + 0.04, zf - 0.08, zf + 0.22, 'concreto', CLARO);

  // --- Weathering and graffiti above the canopy
  for (let i = 0; i < 13; i++) {
    const a = 7.15 + i * 0.77, h = 0.35 + ((i * 7) % 5) * 0.17;
    pano('frente', a, a + 0.3 + ((i * 3) % 4) * 0.1, hP - 0.12 - h, hP - 0.12, zf - 0.015, 'concreto', i % 3 ? SUCIO : 0x5f604f);
  }
  pano('frente', 7, 17.1, 4.1, 4.4, zf - 0.02, 'concreto', 0x7e8066);
  aviso('frente', 12.4, 14.6, 4.5, 5.25, zf - 0.03, 'SEP', { fondo: 0xa9a78f, tinta: 0x8fa04a });

  // --- Open shed along the front
  caja(0.05, 17.2, 0, 0.08, 0.1, zf, 'concreto', 0x77766f);
  const yF = 3.7, yB = 4.12, zc = 0.06;
  cuad([0.05, yF, zc], [18.75, yF, zc], [xw(zf), yB, zf], [0.05, yB, zf], 'metal', VERDE);
  for (let i = 0; i < 34; i++) {
    const x = 0.3 + i * 0.5;
    cuad([x, yF + 0.03, zc], [x + 0.09, yF + 0.03, zc], [x + 0.09, yB + 0.03, zf], [x, yB + 0.03, zf], 'metal', 0x3b8571);
  }
  caja(0.05, 18.75, 3.5, 3.74, 0.02, 0.12, 'metal', VERDE);
  caja(0.05, 18.7, 3.36, 3.5, 0.06, 0.16, 'metal', OSC);
  // posts and cross beams
  const n = 7;
  for (let i = 0; i < n; i++) {
    const x = 0.1 + i * 3.06;
    caja(x, x + 0.12, 0, 3.5, 0.1, 0.22, 'metal', MET);
    if (x < 17) caja(x + 0.02, x + 0.1, 3.42, 3.58, 0.16, zf, 'metal', OSC);
  }
  // left end cheek
  pano('izq', 0.12, zf, 0, 2.4, 0.06, 'concreto', 0x86836f);
  pano('der', 0.12, zf, 0, 2.4, 0.07, 'concreto', 0x86836f);

  // --- Dark back wall of the shed, with glazing and shutters
  pano('frente', 0.05, 17.2, 0.08, 3.95, zf - 0.02, 'liso', 0x4a4b46);
  pano('frente', 0.05, 17.2, 0.08, 0.9, zf - 0.03, 'concreto', 0x6c6a5e);
  for (let i = 0; i < 6; i++) {
    const a = 0.45 + i * 2.8;
    if (i === 2) {
      // roller shutter
      caja(a, a + 2.4, 0.08, 3.0, zf - 0.09, zf, 'metal', 0x858a88);
      for (let k = 0; k < 11; k++) pano('frente', a, a + 2.4, 0.28 + k * 0.25, 0.32 + k * 0.25, zf - 0.1, 'metal', 0x5e6361);
    } else if (i === 4) {
      caja(a, a + 0.95, 0.08, 2.4, zf - 0.08, zf, 'metal', 0x3f5f57);
      ventana('frente', a + 1.15, a + 2.4, 1.1, 2.9, zf - 0.04, { vidrio: VID, marco: MET, nx: 2, ny: 2 });
    } else {
      ventana('frente', a, a + 2.4, 1.1, 2.9, zf - 0.04, { vidrio: VID, marco: MET, nx: 4, ny: 2 });
    }
  }

  // --- Mesh fence between posts
  baranda('frente', 0.15, 9.2, 0, 0.12, { alto: 2.3, color: MET, cada: 0.22 });
  baranda('frente', 12.4, 18.5, 0, 0.12, { alto: 2.3, color: MET, cada: 0.22 });
  for (const y of [0.75, 1.5]) {
    caja(0.15, 9.2, y, y + 0.04, 0.1, 0.14, 'metal', MET);
    caja(12.4, 18.5, y, y + 0.04, 0.1, 0.14, 'metal', MET);
  }

  // --- Security wire above the parapet
  for (let i = 0; i < 8; i++) {
    const x = 7.1 + i * 1.4;
    caja(x, x + 0.05, hP, 6.55, zf + 0.06, zf + 0.11, 'metal', MET);
  }
  for (const y of [6.12, 6.32, 6.5])
    caja(7.1, 16.95, y, y + 0.02, zf + 0.075, zf + 0.095, 'metal', 0x777b78);

  // --- Blue water tank and small rooftop box
  caja(11.6, 12.9, hR, 5.75, 3.7, 5.0, 'concreto', CLARO);
  caja(11.7, 12.8, 5.75, 6.5, 3.8, 4.9, 'liso', 0x2b6cb5);
  caja(11.95, 12.55, 6.5, 6.6, 4.05, 4.65, 'liso', 0x235a99);
  caja(8.4, 9.6, hR, 6.05, 4.4, 5.5, 'metal', 0x9a9d99);

  // --- Oblique right side: blue painted graffiti panels over worn concrete
  obl(2.5, 4.2, 0.3, 3.4, 0.03, 'liso', AZUL);
  obl(2.7, 4.0, 2.5, 3.1, 0.05, 'liso', 0x86b3d6);
  obl(2.8, 3.3, 0.7, 2.1, 0.05, 'liso', 0xd9d6c8);
  obl(3.5, 4.0, 1.0, 1.9, 0.05, 'liso', 0xd9a441);
  obl(4.5, 6.1, 0.2, 2.2, 0.03, 'concreto', 0xb9b6a6);
  for (let i = 0; i < 5; i++)
    obl(2.4 + i * 0.8, 2.75 + i * 0.8, hP - 0.5 - (i % 3) * 0.3, hP, 0.02, 'concreto', SUCIO);

  // --- Left side: mostly blank wall with one high window
  ventana('izq', 3.6, 5.2, 2.2, 3.2, 0.05, { vidrio: VID, marco: MET, nx: 2, saliente: 0.03 });
  pano('izq', zf, zb, 0, 0.6, 0.03, 'concreto', SUCIO);

  // --- Back: plain wall with a few high windows and a service door
  rejilla(0.4, 13.9, 2.5, 3.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zb, { vidrio: VID, marco: MET, nx: 2, saliente: 0.03 });
  }, { margenX: 0.6, margenY: 0.05 });
  pano('fondo', 6.4, 7.4, 0, 2.2, zb + 0.02, 'metal', 0x4d5a55);
}
