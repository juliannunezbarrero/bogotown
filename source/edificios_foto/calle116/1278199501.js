export const medidas = { ancho: 17.0, fondo: 26.4, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BRD = 0x8f5640, BRS = 0x74483a, GRIS = 0xc3c6c4, JUNTA = 0x8b8f8f;
  const COP = 0x4a4643, VERDE = 0x5f9e2f, MET = 0x9aa3a5, VID = 0x5c7480, NEGRO = 0x25272a;
  const F = 26.3, H = 10.2, YB = 5.5, YR = 9.8;
  // slightly raked upper right edge
  const xs = (y) => 17 - 0.6 * (y - YB) / (H - YB);

  // ---- main volumes ----
  caja(0, 17, 0, YB, 0, F, 'ladrillo', BR);
  caja(0, 16.2, YB, YR, 0, F, 'ladrillo', BR);
  // parapets
  caja(0, 16.2, YR, H, 0, 0.3, 'ladrillo', BR);
  caja(0, 16.2, YR, H, F - 0.3, F, 'ladrillo', BR);
  caja(0, 0.3, YR, H, 0.3, F - 0.3, 'ladrillo', BR);
  caja(15.9, 16.2, YR, H, 0.3, F - 0.3, 'ladrillo', BR);
  // raked right edge
  for (const z of [0, F]) {
    cuad([16.2, YB, z], [17, YB, z], [16.4, H, z], [16.2, H, z], 'ladrillo', BR);
  }
  cuad([17, YB, 0], [17, YB, 0.6], [16.4, H, 0.6], [16.4, H, 0], 'ladrillo', BR);
  cuad([17, YB, 0.6], [17, YB, F], [16.4, H, F], [16.4, H, 0.6], 'liso', GRIS);
  techo(16.2, 16.4, 0, F, H, 'metal', COP);

  // light panel joints on the right side
  for (const y of [7.0, 8.6]) {
    cuad([xs(y) + 0.015, y, 0.6], [xs(y) + 0.015, y, F],
         [xs(y + 0.05) + 0.015, y + 0.05, F], [xs(y + 0.05) + 0.015, y + 0.05, 0.6], 'liso', JUNTA);
  }
  for (let z = 6.5; z < 26; z += 6.5) {
    cuad([xs(5.6) + 0.015, 5.6, z], [xs(5.6) + 0.015, 5.6, z + 0.05],
         [xs(10.1) + 0.015, 10.1, z + 0.05], [xs(10.1) + 0.015, 10.1, z], 'liso', JUNTA);
  }

  // copings
  caja(1.7, 16.44, H, H + 0.08, -0.06, 0.34, 'metal', COP);
  caja(0, 16.44, H, H + 0.08, F - 0.34, F + 0.05, 'metal', COP);
  caja(0, 0.34, H, H + 0.08, 0.34, F - 0.34, 'metal', COP);
  caja(15.86, 16.44, H, H + 0.08, 0.34, F - 0.34, 'metal', COP);

  // roof surface
  techo(0.3, 15.9, 0.3, F - 0.3, YR + 0.02, 'concreto', 0x77756f);

  // ---- brick tones and water stains on the facade ----
  pano('frente', 1.7, 4.7, 1.5, H, -0.012, 'ladrillo', BRD);
  const manchas = [[2.3, 2.6, 6.6], [3.9, 4.25, 5.9], [6.6, 6.78, 7.4], [6.95, 7.05, 8.5], [11.0, 11.1, 9.0]];
  for (const m of manchas) pano('frente', m[0], m[1], m[2], H, -0.022, 'ladrillo', BRS);
  pano('frente', 1.7, 16.4, 9.98, H, -0.028, 'ladrillo', BRS);
  pano('frente', 5.6, 17, 0, 0.25, -0.015, 'ladrillo', BRS);
  // darker patch around the sign
  pano('frente', 11.5, 15.0, 7.75, 9.2, -0.018, 'ladrillo', BRS);

  // ---- "24 horas abierto" sign ----
  caja(12.0, 14.6, 7.85, 8.75, -0.14, 0, 'metal', 0xb9bdbb);
  aviso('frente', 12.03, 13.07, 7.88, 8.72, -0.16, '24', {fondo: 0x43ad78, tinta: 0xf2f6f3});
  aviso('frente', 13.07, 14.57, 8.3, 8.72, -0.16, 'horas', {fondo: 0xdfe3e2, tinta: 0x3a4048});
  aviso('frente', 13.07, 14.57, 7.88, 8.3, -0.16, 'abierto', {fondo: 0xdfe3e2, tinta: 0x3a4048});

  // ---- floodlight on the parapet ----
  caja(8.0, 8.06, H, 10.75, 0.02, 0.08, 'metal', NEGRO);
  caja(8.0, 8.06, 10.69, 10.75, -0.75, 0.08, 'metal', NEGRO);
  caja(7.82, 8.24, 10.5, 10.7, -0.95, -0.65, 'metal', NEGRO);

  // ---- glazed bay with green crown, left end ----
  caja(0.1, 1.7, 0, 10.0, -1.35, 0, 'metal', 0x59656a);
  caja(0.02, 1.8, 10.0, 10.95, -1.48, 5, 'liso', VERDE);
  caja(0.05, 1.76, 9.9, 10.0, -1.42, 0, 'metal', 0x3c4244);
  // upper glass courses
  const y0 = 4.0, paso = 5.9 / 4;
  for (let i = 0; i < 4; i++) {
    const a = y0 + i * paso, b = a + paso;
    ventana('frente', 0.12, 1.68, a, b, -1.35, {vidrio: VID, marco: MET, grosor: 0.06});
    ventana('der', -1.33, -0.02, a, b, 1.7, {vidrio: VID, marco: MET, grosor: 0.06});
  }
  // green band over the entrance
  caja(0.05, 1.76, 3.2, 4.0, -1.44, 0, 'liso', VERDE);
  // glazed ground floor door
  ventana('frente', 0.12, 1.68, 2.35, 3.2, -1.35, {vidrio: VID, marco: MET, grosor: 0.06, nx: 2});
  ventana('frente', 0.12, 1.68, 0.05, 2.35, -1.35, {vidrio: 0x45575f, marco: 0xb4babb, grosor: 0.08, nx: 2});
  ventana('der', -1.33, -0.02, 1.6, 3.2, 1.7, {vidrio: VID, marco: MET, grosor: 0.06});

  // ---- brick planter with railing ----
  caja(1.7, 5.6, 0, 1.4, -1.4, 0, 'ladrillo', BRD);
  caja(1.7, 5.64, 1.4, 1.5, -1.44, -1.15, 'ladrillo', BR);
  caja(5.35, 5.64, 1.4, 1.5, -1.15, 0, 'ladrillo', BR);
  techo(1.7, 5.35, -1.15, 0, 1.42, 'liso', 0x4b3a2c);
  baranda('frente', 1.75, 5.5, 1.5, -1.3, {alto: 1.6, color: NEGRO, cada: 0.16});
  baranda('der', -1.3, -0.02, 1.5, 5.5, {alto: 1.6, color: NEGRO, cada: 0.16});

  // ---- inferred back: service door and high windows ----
  pano('fondo', 2.0, 5.0, 0, 3.2, F + 0.02, 'metal', 0x7d8486);
  for (let y = 0.4; y < 3.1; y += 0.4) pano('fondo', 2.0, 5.0, y, y + 0.04, F + 0.03, 'metal', 0x5d6365);
  pano('fondo', 6.2, 7.2, 0, 2.2, F + 0.02, 'metal', 0x596064);
  rejilla(1.5, 15.5, 6.8, 7.9, 5, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, F, {vidrio: VID, marco: 0x6a7072, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});

  // ---- inferred rooftop equipment ----
  for (const z of [7, 13, 19]) {
    caja(5.0, 11.0, YR, YR + 0.25, z, z + 1.4, 'metal', 0x9fa4a4);
    techo(5.12, 10.88, z + 0.12, z + 1.28, YR + 0.27, 'vidrio', 0x8fa3ab);
  }
  caja(12.5, 14.3, YR, 10.8, 16, 17.6, 'metal', 0xa7abaa);
  caja(12.5, 14.3, YR, 10.8, 19, 20.6, 'metal', 0xa7abaa);
}
