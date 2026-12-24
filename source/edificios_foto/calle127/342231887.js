export const medidas = { ancho: 9.6, fondo: 26, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIZ = 0x41444a, PIZ2 = 0x4a4d53, JUNTA = 0x2b2d32;
  const NEGRO = 0x1b1c1f, LAMA = 0x2c2e32, MARCO = 0x141517;
  const VERDE = 0xa9c4a6, BLANCO = 0xdcdcd8, GRIS = 0x8b8c8a;
  const VID = 0xc3cacb;
  const H = 7.4, XI = 1.05, XD = 8.65, YV = 6.3, R = 0.35, F = 1.2;

  // ---------- Slate portal ----------
  caja(0, XI, 0, H, 0, F, 'concreto', PIZ);
  caja(XD, 9.6, 0, H, 0, F, 'concreto', PIZ);
  caja(XI, XD, YV, H, 0, F, 'concreto', PIZ);
  // Recessed dark infill
  caja(XI, XD, 0, YV, R, F, 'metal', NEGRO);

  // Slightly different slate slabs
  const e = -0.006, g = 0.012;
  pano('frente', 0.02, XI - 0.02, 1.24, 1.84, e, 'concreto', PIZ2);
  pano('frente', 0.02, XI - 0.02, 3.7, 4.3, e, 'concreto', PIZ2);
  pano('frente', 2.42, 3.6, 6.86, 7.38, e, 'concreto', PIZ2);
  pano('frente', 6.02, 7.2, 6.32, 6.84, e, 'concreto', PIZ2);
  pano('frente', XD + 0.02, 9.58, 2.48, 3.08, e, 'concreto', PIZ2);
  pano('frente', XD + 0.02, 9.58, 4.92, 5.52, e, 'concreto', PIZ2);

  // Slab joints
  for (let i = 1; i <= 10; i++) {
    const y = i * 0.615;
    pano('frente', 0, XI, y - g, y + g, -0.012, 'liso', JUNTA);
    pano('frente', XD, 9.6, y - g, y + g, -0.012, 'liso', JUNTA);
    pano('izq', 0, F, y - g, y + g, -0.0, 'liso', JUNTA);
  }
  pano('frente', 0, 9.6, 6.85 - g, 6.85 + g, -0.012, 'liso', JUNTA);
  for (let i = 1; i < 8; i++) {
    const x = i * 1.2;
    pano('frente', x - g, x + g, 6.85, H, -0.012, 'liso', JUNTA);
    if (i < 7) pano('frente', x + 0.6 - g, x + 0.6 + g, YV, 6.85, -0.012, 'liso', JUNTA);
  }
  for (let i = 0; i < 6; i++) {
    const y = i * 1.23;
    pano('frente', 0.52 - g, 0.52 + g, y, y + 0.615, -0.012, 'liso', JUNTA);
    pano('frente', 9.12 - g, 9.12 + g, y, y + 0.615, -0.012, 'liso', JUNTA);
  }

  // ---------- Louvres ----------
  function lamas(a0, a1, y0, y1, paso) {
    const n = Math.max(1, Math.round((y1 - y0) / paso));
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      caja(a0, a1, y0 + i * h + h * 0.2, y0 + i * h + h * 0.8, R - 0.05, R + 0.01, 'metal', LAMA);
    }
  }
  function poste(x0, x1, y0, y1, s) {
    caja(x0, x1, y0, y1, R - s, R + 0.01, 'metal', MARCO);
  }

  // Upper right louvred panel
  lamas(5.8, 8.6, 3.85, 6.2, 0.1);
  // Continuous band between storeys
  lamas(XI, XD, 2.68, 3.72, 0.1);
  [2.9, 4.3, 5.72, 7.2].forEach(x => poste(x - 0.02, x + 0.02, 2.66, 3.74, 0.06));
  poste(XI, XD, 3.72, 3.82, 0.12);
  poste(XI, XD, 2.58, 2.67, 0.1);
  poste(XI, XD, 6.2, 6.3, 0.12);

  // ---------- Upper windows ----------
  function ventanal(a0, a1, nx) {
    const o = { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.08, nx: nx, ny: 1 };
    ventana('frente', a0, a1, 4.94, 6.2, R - 0.01, o);
    ventana('frente', a0, a1, 4.62, 4.94, R - 0.01, o);
    ventana('frente', a0, a1, 3.82, 4.62, R - 0.01, o);
  }
  ventanal(1.1, 2.82, 1);
  ventanal(3.02, 5.62, 2);
  poste(2.82, 3.02, 3.8, 6.22, 0.2);
  poste(5.62, 5.8, 3.8, 6.22, 0.2);
  poste(XI, 1.1, 3.8, 6.22, 0.12);
  poste(8.6, XD, 0, 6.22, 0.12);

  // ---------- Ground floor ----------
  function puerta(a0, a1) {
    const m = (a0 + a1) / 2;
    poste(a0, a0 + 0.07, 0, 2.6, 0.09);
    poste(a1 - 0.07, a1, 0, 2.6, 0.09);
    poste(m - 0.05, m + 0.05, 0, 2.5, 0.075);
    poste(a0, a1, 2.48, 2.6, 0.09);
    poste(a0, a1, 0, 0.12, 0.075);
    lamas(a0 + 0.1, m - 0.07, 0.15, 2.45, 0.115);
    lamas(m + 0.07, a1 - 0.1, 0.15, 2.45, 0.115);
    caja(m + 0.06, m + 0.1, 0.95, 1.2, R - 0.12, R, 'metal', 0x8d9092);
  }
  puerta(1.1, 2.22);
  lamas(2.26, 3.0, 0.08, 2.55, 0.115);
  puerta(3.04, 4.72);
  lamas(4.78, 7.06, 0.08, 2.55, 0.115);
  puerta(7.1, 8.6);

  // Signs on the right-hand door
  aviso('frente', 7.2, 7.78, 1.5, 2.08, R - 0.13, 'PROHIBIDO PARQUEAR', { fondo: 0xe8d232, tinta: 0x3a2a14 });
  aviso('frente', 7.93, 8.5, 1.5, 2.08, R - 0.13, 'GARAJE', { fondo: 0xe8d232, tinta: 0x3a2a14 });
  aviso('frente', 8.05, 8.3, 2.13, 2.42, R - 0.13, 'AVISO', { fondo: 0xc8474a, tinta: 0xffffff });
  caja(7.2, 7.78, 1.5, 2.08, R - 0.12, R, 'liso', 0xc9b52c);
  caja(7.93, 8.5, 1.5, 2.08, R - 0.12, R, 'liso', 0xc9b52c);
  caja(8.05, 8.3, 2.13, 2.42, R - 0.12, R, 'liso', 0xb04044);

  // Red fire department connection on the left pier
  caja(0.52, 0.8, 1.14, 1.32, -0.08, 0.02, 'metal', 0x7e2f27);
  caja(0.55, 0.63, 1.17, 1.28, -0.16, -0.07, 'metal', 0x9a3a2e);
  caja(0.69, 0.77, 1.17, 1.28, -0.16, -0.07, 'metal', 0x9a3a2e);

  // Camera under the lintel
  caja(8.38, 8.5, 6.14, 6.31, 0.08, 0.24, 'metal', 0x101113);

  // Metal coping and floodlights
  caja(0, 9.6, H, H + 0.04, 0, F, 'metal', 0x33363b);
  [2.25, 7.15].forEach(x => {
    caja(x - 0.03, x + 0.03, H + 0.03, H + 0.18, 0.2, 0.27, 'metal', 0x202124);
    caja(x - 0.16, x + 0.16, H + 0.15, H + 0.33, 0.08, 0.3, 'metal', 0x202124);
    pano('frente', x - 0.13, x + 0.13, H + 0.18, H + 0.3, 0.07, 'vidrio', 0xb8c0c4);
  });

  // ---------- Long rear hall ----------
  caja(0, 9.42, 0, 6.45, F, 26, 'concreto', GRIS);
  // Side and rear parapets
  caja(9.24, 9.42, 6.4, 6.95, F, 26, 'liso', VERDE);
  caja(0, 0.18, 6.4, 6.95, F, 26, 'concreto', GRIS);
  caja(0.18, 9.24, 6.4, 6.95, 25.82, 26, 'concreto', GRIS);
  // Metal flashings
  caja(9.2, 9.47, 6.95, 7.02, F, 26, 'metal', 0xc6cac8);
  caja(0, 0.22, 6.95, 7.02, F, 26, 'metal', 0x9a9d9c);
  caja(0.22, 9.2, 6.95, 7.02, 25.78, 26, 'metal', 0x9a9d9c);

  // Shallow gabled sheet roof within the parapets
  const ZA = F, ZB = 25.82, XM = 4.71, YB = 6.5, YC = 6.88;
  cuad([0.18, YB, ZA], [XM, YC, ZA], [XM, YC, ZB], [0.18, YB, ZB], 'metal', 0x9ba09f);
  cuad([XM, YC, ZA], [9.24, YB, ZA], [9.24, YB, ZB], [XM, YC, ZB], 'metal', 0xa3a8a7);
  caja(XM - 0.12, XM + 0.12, 6.45, YC + 0.04, ZA, ZB, 'metal', 0x868b8a);
  for (let i = 1; i < 20; i++) {
    const z = ZA + i * 1.23;
    cuad([0.18, YB + 0.015, z], [XM, YC + 0.015, z], [XM, YC + 0.015, z + 0.06], [0.18, YB + 0.015, z + 0.06], 'metal', 0x7f8483);
    cuad([XM, YC + 0.015, z], [9.24, YB + 0.015, z], [9.24, YB + 0.015, z + 0.06], [XM, YC + 0.015, z + 0.06], 'metal', 0x7f8483);
  }
  // Roof extractors near the front, by the right edge
  [2.6, 3.8].forEach(z => {
    caja(8.2, 8.6, 6.45, 6.95, z, z + 0.4, 'metal', 0xb9bdbc);
    caja(8.1, 8.7, 6.95, 7.2, z - 0.1, z + 0.5, 'metal', 0xe0e2e0);
  });

  // ---------- Right side: green wall above, white wall below ----------
  pano('der', F, 26, 4.1, 6.95, 9.43, 'liso', VERDE);
  caja(9.4, 9.55, 0, 4.1, F, 26, 'concreto', BLANCO);
  caja(9.38, 9.6, 4.1, 4.2, F, 26, 'concreto', 0xc9c9c4);
  caja(9.54, 9.58, 3.3, 3.38, F, 26, 'concreto', 0xc4c4bf);
  for (let i = 1; i < 6; i++) {
    const z = F + i * 4.13;
    pano('der', z - 0.015, z + 0.015, 4.2, 6.95, 9.44, 'liso', 0x8eaa8c);
    pano('der', z - 0.015, z + 0.015, 0, 3.3, 9.56, 'liso', 0xbdbdb8);
  }
  pano('der', F, 26, 0, 0.25, 9.565, 'liso', 0xb3b4ae);
  // Downpipe and wall-mounted light
  caja(9.42, 9.5, 4.15, 6.95, 13, 13.08, 'metal', 0x6f7a70);
  caja(9.42, 9.6, 6.3, 6.5, 12.85, 13.2, 'metal', 0x2a2c2e);
  // Parking signs
  aviso('der', 8.6, 10.6, 0.9, 3.2, 9.585, 'P PARQUEADERO PÚBLICO', { fondo: 0x303236, tinta: 0xffffff });
  caja(9.54, 9.58, 0.9, 3.2, 8.6, 10.6, 'liso', 0x303236);
  aviso('der', 20.6, 23.6, 2.3, 3.25, 9.585, 'PARQUEADERO', { fondo: 0xe2d23a, tinta: 0x3a3a30 });
  caja(9.54, 9.58, 2.3, 3.25, 20.6, 23.6, 'liso', 0xd0c033);

  // ---------- Rear facade ----------
  [1.2, 4.0, 6.8].forEach(x => {
    ventana('fondo', x, x + 1.6, 4.1, 5.4, 26, { vidrio: 0x7d8a90, marco: 0x2a2c2f, saliente: 0, nx: 2, ny: 1 });
  });
  pano('fondo', 1.2, 2.2, 0, 2.3, 26, 'metal', 0x2c2e32);
  ventana('fondo', 4.0, 5.6, 1.1, 2.3, 26, { vidrio: 0x7d8a90, marco: 0x2a2c2f, saliente: 0, nx: 2, ny: 1 });
}
