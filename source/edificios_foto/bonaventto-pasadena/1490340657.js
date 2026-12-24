export const medidas = { ancho: 12.1, fondo: 28.1, alto: 14.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9644a, BR2 = 0x98573f, CON = 0xb3aca0, COP = 0x9b9b93, FR = 0xb9bab3;
  const DARK = 0x2c2b2a, GL = 0x8d999d, ROOF = 0x8a857c;
  const H = 10.5, HP = 10.95, B = 2.65, ZF = 8.9, ZB = 15.2, ZE = 27.9;

  // ---------- Main volumes ----------
  caja(0, 12.1, B, H, 0, ZF, 'ladrillo', BR);
  // recessed ground floor
  caja(0, 6.25, 0, B, 1.0, ZF, 'concreto', CON);
  caja(6.25, 7.5, 0, B, 1.7, ZF, 'concreto', CON);
  caja(7.5, 7.85, 0, B, 0.75, ZF, 'concreto', CON);
  caja(7.85, 12.1, 0, B, 6.5, ZF, 'concreto', 0x57514d);
  caja(11.8, 12.1, 0, B, 0.35, 6.5, 'concreto', CON);
  // soffit of the overhang
  caja(0, 12.1, B - 0.06, B, 0.04, 1.0, 'concreto', 0xa39d92);
  // connector and rear block
  caja(2.6, 9.2, 0, H, ZF, ZB, 'ladrillo', BR2);
  caja(0.05, 11.95, 0, H, ZB, ZE, 'ladrillo', BR2);

  // ---------- Roofs and parapets ----------
  techo(0.2, 11.9, 0.2, ZF - 0.2, H + 0.02, 'concreto', ROOF);
  techo(2.8, 9.0, ZF, ZB, H + 0.02, 'concreto', ROOF);
  techo(0.25, 11.75, ZB + 0.2, ZE - 0.2, H + 0.02, 'concreto', ROOF);
  function murete(x0, x1, z0, z1) {
    caja(x0, x1, H, HP - 0.15, z0, z1, 'ladrillo', BR);
    caja(x0, x1, HP - 0.15, HP, z0, z1, 'concreto', COP);
  }
  caja(0, 12.1, H, HP - 0.17, 0, 0.2, 'ladrillo', BR);
  caja(0, 12.1, HP - 0.17, HP, -0.07, 0.24, 'concreto', COP);
  murete(0, 0.2, 0.24, ZF);
  murete(11.9, 12.1, 0.24, ZF);
  murete(0.2, 11.9, ZF - 0.2, ZF);
  murete(2.6, 2.8, ZF, ZB);
  murete(9.0, 9.2, ZF, ZB);
  murete(0.05, 11.95, ZB, ZB + 0.2);
  murete(0.05, 11.95, ZE - 0.2, ZE);
  murete(0.05, 0.25, ZB + 0.2, ZE - 0.2);
  murete(11.75, 11.95, ZB + 0.2, ZE - 0.2);

  // ---------- Upper facade windows with pale surrounds ----------
  function marcoVentana(a0, a1, y0, y1, nx, ny) {
    const g = 0.14, s = -0.1;
    caja(a0, a0 + g, y0, y1, s, 0.02, 'concreto', FR);
    caja(a1 - g, a1, y0, y1, s, 0.02, 'concreto', FR);
    caja(a0 + g, a1 - g, y1 - g, y1, s, 0.02, 'concreto', FR);
    caja(a0 + g, a1 - g, y0, y0 + g, s - 0.03, 0.02, 'concreto', FR);
    ventana('frente', a0 + g, a1 - g, y0 + g, y1 - g, 0,
      {vidrio: GL, marco: 0x4b4640, grosor: 0.05, saliente: 0.04, nx: nx, ny: ny});
  }
  const niveles = [[3.15, 5.1], [5.8, 7.7], [8.4, 10.0]];
  for (let i = 0; i < 3; i++) {
    const y0 = niveles[i][0], y1 = niveles[i][1];
    marcoVentana(0.7, 2.85, y0, y1, 2, 1);
    // low transom bar of the large left window
    caja(0.84, 2.71, y0 + 0.62, y0 + 0.67, -0.05, 0.01, 'metal', 0x4b4640);
    marcoVentana(5.85, 8.0, y0, y1, 3, 1);
    caja(5.99, 7.86, y0 + 0.55, y0 + 0.6, -0.05, 0.01, 'metal', 0x4b4640);
    marcoVentana(9.15, 10.85, y0 + 0.3, y1, 2, 1);
  }

  // slab joints in the brickwork
  pano('frente', 0, 12.1, B, B + 0.09, -0.012, 'ladrillo', 0x8b4e39);
  pano('frente', 0, 12.1, 5.36, 5.42, -0.012, 'ladrillo', 0x96563f);
  pano('frente', 0, 12.1, 7.98, 8.04, -0.012, 'ladrillo', 0x96563f);

  // ---------- Lettering, number plate, fixtures ----------
  aviso('frente', 4.3, 5.1, 4.12, 4.34, -0.02, 'ENA', {fondo: BR, tinta: 0x2b2422});
  aviso('frente', 3.1, 3.7, 3.86, 4.08, -0.02, 'CRA', {fondo: BR, tinta: 0x2b2422});
  for (let i = 0; i < 7; i++) {
    const x = 3.95 + i * 0.21;
    caja(x, x + 0.13, 3.89, 4.05, -0.03, 0.01, 'metal', 0x2b2422);
  }
  caja(7.6, 7.9, 2.88, 3.0, -0.03, 0.01, 'liso', 0xe0e3de);
  caja(8.6, 8.68, 2.75, 3.25, -0.08, 0.01, 'metal', DARK);
  caja(8.5, 8.8, 3.2, 3.28, -0.3, 0.01, 'metal', DARK);
  caja(0.2, 0.38, 4.05, 4.17, -0.2, 0.01, 'metal', 0xd4d4ce);
  caja(11.65, 11.83, 4.05, 4.17, -0.2, 0.01, 'metal', 0xd4d4ce);

  // ---------- Ground floor ----------
  ventana('frente', 1.75, 5.35, 0.65, 2.4, 1.0,
    {vidrio: 0x687477, marco: DARK, grosor: 0.08, saliente: 0.06, nx: 4, ny: 1});
  for (let i = 1; i < 16; i++) {
    const x = 1.75 + i * 0.225;
    caja(x - 0.01, x + 0.01, 0.7, 2.35, 0.95, 1.01, 'metal', 0x383634);
  }
  // concrete panel joints
  pano('frente', 0.85, 0.88, 0, 2.58, 0.988, 'liso', 0x8f897f);
  pano('frente', 5.8, 5.83, 0, 2.58, 0.988, 'liso', 0x8f897f);
  // battered base next to the entrance
  cuad([5.5, 0, 0.72], [6.25, 0, 0.72], [6.25, 2.58, 0.98], [5.5, 2.58, 0.98], 'concreto', CON);
  cuad([6.25, 0, 0.72], [6.25, 0, 1.0], [6.25, 2.58, 1.0], [6.25, 2.58, 0.98], 'concreto', CON);
  cuad([5.5, 0, 0.72], [5.5, 0, 1.0], [5.5, 2.58, 1.0], [5.5, 2.58, 0.98], 'concreto', CON);
  // planter below the window
  caja(0.1, 5.5, 0, 0.42, 0.25, 1.0, 'ladrillo', BR);
  caja(0.2, 5.4, 0.42, 0.58, 0.35, 1.0, 'liso', 0x587037);
  // glazed entrance
  caja(6.25, 7.5, 0, 0.1, 0.8, 1.7, 'concreto', 0x99938a);
  ventana('frente', 6.3, 7.45, 0.1, 2.5, 1.7,
    {vidrio: 0x6d7d80, marco: 0x9a9c9a, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  caja(6.98, 7.01, 0.85, 1.45, 1.6, 1.7, 'metal', 0xd0d0cc);

  // carport: dark back wall, partition and railing
  pano('frente', 7.85, 11.8, 0, B, 6.48, 'liso', 0x393333);
  caja(10.1, 10.35, 0, B, 3.4, 6.5, 'concreto', 0x9c958b);
  caja(10.35, 11.8, 0, B, 4.4, 4.6, 'concreto', 0xa29b90);
  caja(7.85, 8.05, 0, 0.5, 0.4, 6.5, 'ladrillo', BR2);
  caja(10.35, 11.8, 0, 0.3, 2.7, 2.95, 'ladrillo', BR2);
  baranda('frente', 10.35, 11.8, 0.3, 2.8, {alto: 0.85, color: 0x1e1d1e, cada: 0.14});
  ventana('frente', 8.4, 9.7, 0.9, 2.1, 6.48,
    {vidrio: 0x4d575b, marco: DARK, nx: 2, ny: 1});
  caja(11.05, 11.2, 1.65, 1.95, 4.24, 4.41, 'metal', DARK);

  // ---------- Courtyards and rear, inferred ----------
  const op = {vidrio: GL, marco: 0x4b4640, nx: 2, ny: 1};
  for (let f = 0; f < 4; f++) {
    const y0 = f === 0 ? 0.95 : f * B + 0.85, y1 = y0 + 1.35;
    ventana('fondo', 0.6, 2.0, y0, y1, ZF, op);
    ventana('fondo', 9.9, 11.4, y0, y1, ZF, op);
    ventana('frente', 0.6, 2.0, y0, y1, ZB, op);
    ventana('frente', 9.9, 11.3, y0, y1, ZB, op);
    for (let k = 0; k < 2; k++) {
      const z = 9.8 + k * 2.7;
      ventana('izq', z, z + 1.6, y0, y1, 2.6, op);
      ventana('der', z, z + 1.6, y0, y1, 9.2, op);
    }
    ventana('fondo', 0.9, 3.1, y0 - 0.2, y1, ZE, op);
    ventana('fondo', 4.9, 7.1, y0 - 0.2, y1, ZE, op);
    ventana('fondo', 8.9, 11.1, y0 - 0.2, y1, ZE, op);
    if (f > 0) pano('fondo', 0.05, 11.95, f * B, f * B + 0.12, ZE + 0.012, 'concreto', COP);
  }

  // ---------- Rooftop: round chimney with turbine vent ----------
  function cilindro(cx, cz, r0, r1, y0, y1, n, mat, col) {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r0 * ca, y0, cz + r0 * sa], [cx + r0 * cb, y0, cz + r0 * sb],
        [cx + r1 * cb, y1, cz + r1 * sb], [cx + r1 * ca, y1, cz + r1 * sa], mat, col);
      cuad([cx, y1, cz], [cx + r1 * ca, y1, cz + r1 * sa],
        [cx + r1 * cb, y1, cz + r1 * sb], [cx, y1, cz], mat, col);
    }
  }
  cilindro(2.8, 2.6, 0.55, 0.46, H, 13.4, 14, 'concreto', 0xaaa9a4);
  cilindro(2.8, 2.6, 0.12, 0.12, 13.38, 13.6, 8, 'metal', 0x78654a);
  cilindro(2.8, 2.6, 0.14, 0.24, 13.58, 13.8, 8, 'metal', 0xa58a50);
  cilindro(2.8, 2.6, 0.24, 0.1, 13.8, 14.05, 8, 'metal', 0x8c7444);

  // stair head and water tank enclosure, set back from the street
  caja(4.4, 7.4, H, 12.7, 10.2, 13.8, 'ladrillo', BR2);
  caja(4.3, 7.5, 12.7, 12.85, 10.1, 13.9, 'concreto', COP);
  ventana('der', 11.0, 12.4, 11.3, 12.2, 7.4, op);
  caja(5.4, 6.3, H, 12.5, 13.8, 13.86, 'metal', 0x5b5d5c);
}
