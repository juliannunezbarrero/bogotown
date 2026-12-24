export const medidas = { ancho: 8.9, fondo: 24.0, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe6dfcf, NEGRO = 0x25272b, PUERTA = 0x2e3136, BLANCO = 0xe9e6de;
  const AZUL = 0x5d7390, CORTINA = 0xb4bfca, TECHO = 0x6d6b67, RANURA = 0x33343a;
  const XL = 0.12, XM = 3.6, XR = 8.86, ZB = 15, ZF = 23.85;
  const HR = 6.0, HL = 5.85, ZL = 1.4;

  // ---------- Massing ----------
  caja(XM, XR, 0, HR, 0, ZB, 'liso', CREMA);
  caja(XL, XM, 0, HL, ZL, ZB, 'liso', CREMA);
  caja(XL, XR, 0, 3.0, ZB, ZF, 'liso', CREMA);

  // Roof surfaces
  techo(XM, XR, 0, ZB, HR + 0.01, 'concreto', TECHO);
  techo(XL, XM, ZL, ZB, HL + 0.01, 'concreto', TECHO);
  techo(XL, XR, ZB, ZF, 3.01, 'concreto', TECHO);

  // Dark roof edge, right (front) volume
  caja(XM - 0.1, XR + 0.03, HR - 0.03, HR + 0.2, -0.14, 0.2, 'liso', NEGRO);
  caja(XM - 0.1, XM + 0.15, HR - 0.03, HR + 0.2, 0.2, ZB, 'liso', NEGRO);
  caja(XR - 0.17, XR + 0.03, HR - 0.03, HR + 0.2, 0.2, ZB, 'liso', NEGRO);
  caja(XM - 0.1, XR + 0.03, HR - 0.03, HR + 0.2, ZB - 0.15, ZB + 0.08, 'liso', NEGRO);
  // Dark roof edge, left (set back) volume
  caja(0.02, XM, HL - 0.03, HL + 0.17, ZL - 0.12, ZL + 0.2, 'liso', NEGRO);
  caja(0.02, 0.32, HL - 0.03, HL + 0.17, ZL + 0.2, ZB, 'liso', NEGRO);
  caja(0.02, XM, HL - 0.03, HL + 0.17, ZB - 0.15, ZB + 0.08, 'liso', NEGRO);
  // Rear annex edge
  caja(XL - 0.04, XR + 0.02, 2.95, 3.15, ZF - 0.2, ZF + 0.03, 'liso', NEGRO);
  caja(XL - 0.04, XL + 0.18, 2.95, 3.15, ZB, ZF - 0.2, 'liso', NEGRO);
  caja(XR - 0.18, XR + 0.02, 2.95, 3.15, ZB, ZF - 0.2, 'liso', NEGRO);

  // Dark plinth
  caja(XM - 0.03, 5.1, 0, 0.34, -0.03, 0.1, 'liso', NEGRO);
  caja(8.54, XR, 0, 0.34, -0.03, 0.1, 'liso', NEGRO);
  caja(XM - 0.03, XM + 0.1, 0, 0.34, 0.1, ZL, 'liso', NEGRO);
  caja(XL - 0.03, XM, 0, 0.34, ZL - 0.03, ZL + 0.1, 'liso', NEGRO);
  caja(XL - 0.03, XL + 0.1, 0, 0.34, ZL + 0.1, ZF, 'liso', NEGRO);

  // ---------- Horizontal grooves ----------
  const ran = (a, b, y, p) => pano('frente', a, b, y - 0.018, y + 0.018, p - 0.012, 'liso', RANURA);
  ran(XM, XR, 3.45, 0);
  for (const y of [4.37, 5.25]) { ran(XM, 5.03, y, 0); ran(8.6, XR, y, 0); }
  ran(XM, 5.1, 1.45, 0);
  ran(8.54, XR, 1.45, 0);
  ran(XL, XM, 1.45, ZL);
  for (const y of [3.45, 4.37, 5.25]) {
    ran(XL, 1.55, y, ZL);
    ran(3.3, XM, y, ZL);
    pano('izq', 0, ZL, y - 0.018, y + 0.018, XM - 0.012, 'liso', RANURA);
  }
  pano('izq', 0, ZL, 1.432, 1.468, XM - 0.012, 'liso', RANURA);

  // Projecting dark surround on a front wall
  const marcoF = (a, b, y0, y1, p, g, s) => {
    caja(a, a + g, y0, y1, p - s, p + 0.05, 'liso', NEGRO);
    caja(b - g, b, y0, y1, p - s, p + 0.05, 'liso', NEGRO);
    caja(a + g, b - g, y1 - g, y1, p - s, p + 0.05, 'liso', NEGRO);
    if (y0 > 0.1) caja(a + g, b - g, y0, y0 + g, p - s, p + 0.05, 'liso', NEGRO);
  };

  // ---------- Large upper window over the garage ----------
  marcoF(5.03, 8.6, 3.87, 5.5, 0, 0.15, 0.16);
  caja(4.98, 8.65, 3.82, 3.9, -0.2, 0.05, 'liso', NEGRO);
  ventana('frente', 5.18, 5.64, 4.02, 5.35, 0, {vidrio: CORTINA, marco: NEGRO, grosor: 0.06, saliente: 0.06, nx: 2, ny: 5});
  ventana('frente', 5.64, 7.99, 4.02, 5.35, 0, {vidrio: CORTINA, marco: NEGRO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  ventana('frente', 7.99, 8.45, 4.02, 5.35, 0, {vidrio: CORTINA, marco: NEGRO, grosor: 0.06, saliente: 0.06, nx: 2, ny: 5});

  // ---------- Garage ----------
  marcoF(5.1, 8.54, 0, 2.75, 0, 0.14, 0.18);
  pano('frente', 5.24, 8.4, 0, 2.61, -0.02, 'metal', PUERTA);
  caja(5.24, 8.4, 2.32, 2.4, -0.07, 0.02, 'liso', NEGRO);
  for (const y of [0.58, 1.16, 1.74]) {
    pano('frente', 5.24, 8.4, y - 0.012, y + 0.012, -0.03, 'liso', 0x15171a);
  }
  rejilla(5.3, 8.34, 1.85, 2.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.02, {vidrio: 0x8d979f, marco: NEGRO, grosor: 0.02, saliente: 0.02});
  }, {margenX: 0.15, margenY: 0});
  // Meter box beside the door
  caja(8.58, 8.83, 1.5, 2.0, -0.15, 0.02, 'metal', NEGRO);

  // ---------- Balcony on the set back volume ----------
  marcoF(1.55, 3.3, 2.95, 5.2, ZL, 0.1, 0.1);
  ventana('frente', 1.65, 2.2, 2.97, 5.1, ZL, {vidrio: AZUL, marco: NEGRO, grosor: 0.06, nx: 2, ny: 6});
  ventana('frente', 2.2, 3.2, 2.97, 5.1, ZL, {vidrio: AZUL, marco: NEGRO, grosor: 0.06, nx: 1, ny: 1});
  caja(1.35, XM, 2.78, 2.95, 0.65, ZL + 0.05, 'liso', CREMA);
  baranda('frente', 1.38, XM, 2.95, 0.7, {alto: 0.95, color: NEGRO, cada: 0.12});
  baranda('izq', 0.7, ZL, 2.95, 1.39, {alto: 0.95, color: NEGRO, cada: 0.12});

  // ---------- Left side facade ----------
  const vIzq = (z0, z1, y0, y1, nx, ny) => {
    caja(XL - 0.06, XL + 0.05, y0 - 0.1, y0, z0 - 0.1, z1 + 0.1, 'liso', NEGRO);
    caja(XL - 0.06, XL + 0.05, y1, y1 + 0.1, z0 - 0.1, z1 + 0.1, 'liso', NEGRO);
    ventana('izq', z0, z1, y0, y1, XL, {vidrio: AZUL, marco: NEGRO, grosor: 0.1, nx: nx, ny: ny});
  };
  vIzq(2.2, 4.4, 0.45, 2.45, 3, 2);
  vIzq(8.2, 10.4, 0.6, 2.4, 3, 2);
  vIzq(3.6, 5.6, 3.75, 5.2, 3, 2);
  vIzq(8.4, 10.4, 3.75, 5.2, 3, 2);
  vIzq(17.5, 19.3, 1.0, 2.3, 2, 2);
  pano('izq', ZL, ZB, 3.1, 3.136, XL - 0.012, 'liso', RANURA);

  // ---------- Back (inferred) ----------
  ventana('fondo', 0.9, 2.9, 3.9, 5.2, ZB, {vidrio: AZUL, marco: NEGRO, nx: 3, ny: 1});
  ventana('fondo', 5.2, 7.6, 3.9, 5.2, ZB, {vidrio: AZUL, marco: NEGRO, nx: 3, ny: 1});
  ventana('fondo', 1.2, 3.2, 1.0, 2.3, ZF, {vidrio: AZUL, marco: NEGRO, nx: 3, ny: 1});
  ventana('fondo', 5.4, 7.6, 0.1, 2.3, ZF, {vidrio: AZUL, marco: NEGRO, nx: 3, ny: 1});

  // ---------- Chimney ----------
  caja(0.75, 1.45, HL - 0.05, 6.95, 2.3, 2.95, 'liso', BLANCO);
  pano('frente', 0.9, 1.3, 6.68, 6.86, 2.29, 'liso', NEGRO);
  pano('izq', 2.42, 2.83, 6.68, 6.86, 0.74, 'liso', NEGRO);
  caja(0.68, 1.52, 6.95, 7.05, 2.23, 3.02, 'liso', 0x55565a);

  // ---------- Roof vent and TV antenna ----------
  caja(8.25, 8.5, HR - 0.02, 6.5, 1.6, 1.85, 'liso', 0xb9b6ae);
  caja(8.17, 8.58, 6.5, 6.6, 1.52, 1.93, 'metal', NEGRO);
  caja(7.98, 8.02, HR - 0.02, 7.25, 1.7, 1.74, 'metal', 0x4a4c50);
  caja(7.65, 8.35, 6.98, 7.01, 1.7, 1.73, 'metal', 0x4a4c50);
  for (let i = 0; i < 5; i++) {
    const x = 7.68 + i * 0.155;
    caja(x, x + 0.02, 6.98, 7.0, 1.47, 1.97, 'metal', 0x4a4c50);
  }
  caja(7.75, 8.25, 6.7, 6.72, 1.7, 1.73, 'metal', 0x4a4c50);
}
