export const medidas = { ancho: 8.5, fondo: 37.5, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d4cc, SUCIO = 0xa9a69c, LAD = 0x7d5142, LADC = 0x96685a;
  const GRIS = 0x8f8c84, NEGRO = 0x2b2d2e, VID = 0x46545c, VERDE = 0x20402f;
  const T = 1.5;      // raised terrace level
  const F = 6.5;      // recessed facade plane
  const C = 4.7;      // canopy front plane
  const H1 = 4.95;    // lower roof
  const H2 = 7.3;     // upper volume roof

  // ---------- main volumes ----------
  caja(0.3, 8.35, 0, H1, F, 16, 'liso', BLANCO);
  caja(0.3, 6.45, 0, H1, 16, 21.2, 'liso', BLANCO);
  caja(0.3, 8.35, 0, H1, 21.2, 26.5, 'liso', BLANCO);
  caja(2.65, 8.35, 0, H1, 26.5, 32.95, 'liso', BLANCO);
  caja(0.3, 8.35, 0, 3.6, 32.95, 37.4, 'concreto', SUCIO);
  // set-back upper storey
  caja(0.3, 8.35, H1, H2, 9.5, 16, 'liso', BLANCO);
  caja(0.3, 6.45, H1, H2, 16, 21.2, 'liso', BLANCO);

  // ---------- roofs and parapets ----------
  techo(0.45, 8.2, 9.65, 15.95, H2 + 0.02, 'concreto', GRIS);
  techo(0.45, 6.3, 15.95, 21.05, H2 + 0.02, 'concreto', GRIS);
  caja(0.3, 8.35, H2, H2 + 0.3, 9.5, 9.68, 'concreto', SUCIO);
  caja(0.3, 0.48, H2, H2 + 0.3, 9.68, 21.2, 'concreto', SUCIO);
  caja(8.17, 8.35, H2, H2 + 0.3, 9.68, 16, 'concreto', SUCIO);
  caja(6.45, 8.17, H2, H2 + 0.3, 15.82, 16, 'concreto', SUCIO);
  caja(6.27, 6.45, H2, H2 + 0.3, 16, 21.2, 'concreto', SUCIO);
  caja(0.48, 6.27, H2, H2 + 0.3, 21.02, 21.2, 'concreto', SUCIO);
  techo(0.35, 8.3, 21.25, 26.45, H1 + 0.02, 'concreto', GRIS);
  techo(2.7, 8.3, 26.45, 32.9, H1 + 0.02, 'concreto', GRIS);
  techo(0.35, 8.3, 33, 37.35, 3.62, 'concreto', GRIS);
  techo(0.35, 8.3, F, 9.45, H1 + 0.02, 'concreto', GRIS);
  // damp stain below the upper parapet
  pano('frente', 0.3, 8.35, H2 - 0.28, H2, 9.48, 'concreto', 0x85837b);

  // upper storey windows
  ventana('frente', 1.2, 2.9, 5.5, 6.8, 9.5, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('frente', 5.0, 6.8, 5.5, 6.8, 9.5, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('der', 11.6, 13.2, 5.6, 6.8, 8.35, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('der', 17.6, 19.4, 5.6, 6.8, 6.45, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('der', 17.6, 19.4, 2.0, 3.6, 6.45, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 1.5, 3.1, 5.6, 6.8, 21.2, {vidrio: VID, marco: NEGRO, nx: 2});

  // ---------- canopy ----------
  caja(0.3, 8.35, 3.95, H1, C, F, 'concreto', 0xb9b6ac);
  caja(0.3, 8.35, 3.87, 3.95, C - 0.12, F, 'concreto', 0x9b988f);
  techo(0.35, 8.3, C + 0.05, F, H1 + 0.02, 'concreto', GRIS);
  caja(0.3, 8.35, H1, H1 + 0.08, C - 0.06, C + 0.14, 'concreto', 0x77756e);

  // GASTRO BAR sign
  caja(2.95, 7.25, 4.08, 5.22, C - 0.18, C, 'metal', 0x18281f);
  aviso('frente', 3.02, 7.18, 4.15, 5.15, C - 0.2, 'GASTRO BAR EL OASIS', {fondo: VERDE, tinta: 0xc3cda5});
  // white phone sign on the left
  caja(0.35, 2.8, 4.08, 5.6, C - 0.14, C, 'liso', 0xd9d5cd);
  aviso('frente', 0.4, 2.75, 4.85, 5.55, C - 0.16, '311 441 6363', {fondo: 0xd9d5cd, tinta: 0xb3483b});
  aviso('frente', 0.4, 2.75, 4.15, 4.8, C - 0.16, 'COMIDAS Y BEBIDAS', {fondo: 0xd9d5cd, tinta: 0xa65a4c});

  // ---------- terrace ----------
  caja(0.3, 8.35, 0, T, 4.1, F, 'ladrillo', LAD);
  techo(0.3, 8.35, 4.1, F, T + 0.015, 'concreto', 0x9a8378);

  // stairs, climbing away from the street
  const n = 9, z0 = 1.4, dz = (4.1 - z0) / n;
  for (let i = 0; i < n; i++) {
    const y = T * (i + 1) / n, z = z0 + i * dz;
    caja(2.7, 4.8, 0, y, z, 4.1, 'ladrillo', LADC);
    caja(2.7, 4.8, y - 0.045, y + 0.005, z - 0.03, z + 0.08, 'concreto', 0xa98477);
  }

  // sloping brick walls on both sides of the stairs
  const muro = (xa, xb, za, zb, ya, yb) => {
    cuad([xa, 0, za], [xa, 0, zb], [xa, yb, zb], [xa, ya, za], 'ladrillo', LAD);
    cuad([xb, 0, za], [xb, 0, zb], [xb, yb, zb], [xb, ya, za], 'ladrillo', LAD);
    cuad([xa, 0, za], [xb, 0, za], [xb, ya, za], [xa, ya, za], 'ladrillo', LAD);
    cuad([xa, 0, zb], [xb, 0, zb], [xb, yb, zb], [xa, yb, zb], 'ladrillo', LAD);
    const a = xa - 0.04, b = xb + 0.04;
    cuad([a, ya + 0.02, za], [b, ya + 0.02, za], [b, yb + 0.02, zb], [a, yb + 0.02, zb], 'concreto', 0xa58c80);
    cuad([a, ya - 0.06, za], [a, ya + 0.02, za], [a, yb + 0.02, zb], [a, yb - 0.06, zb], 'concreto', 0x967c70);
    cuad([b, ya - 0.06, za], [b, ya + 0.02, za], [b, yb + 0.02, zb], [b, yb - 0.06, zb], 'concreto', 0x967c70);
    cuad([a, ya - 0.06, za], [b, ya - 0.06, za], [b, ya + 0.02, za], [a, ya + 0.02, za], 'concreto', 0x967c70);
  };
  muro(2.4, 2.7, 1.2, 4.5, 0.75, 2.4);
  muro(4.8, 5.1, 1.5, 4.5, 0.85, 2.4);

  // right planter
  caja(5.1, 8.35, 0, 1.4, 2.15, 4.1, 'ladrillo', LAD);
  caja(5.1, 8.35, 1.4, 1.5, 2.13, 2.4, 'concreto', 0x9b8276);
  techo(5.1, 8.35, 2.4, 4.1, 1.42, 'liso', 0x4b4a30);
  // left planter, with its oblique front following the lot
  caja(0.3, 2.4, 0, 1.2, 0.75, 4.1, 'ladrillo', LAD);
  caja(0.3, 2.4, 1.2, 1.3, 0.73, 1.0, 'concreto', 0x9b8276);
  techo(0.3, 2.4, 1.0, 4.1, 1.22, 'liso', 0x4b4a30);
  // low planting in the built-in planters
  for (let i = 0; i < 9; i++) {
    const x = 5.2 + i * 0.34, h = 0.25 + ((i * 7) % 5) * 0.07;
    caja(x, x + 0.3, 1.38, 1.42 + h, 2.55 + (i % 3) * 0.25, 3.3 + (i % 2) * 0.35, 'liso', i % 2 ? 0x4e6b34 : 0x5f7b3d);
  }
  for (let i = 0; i < 5; i++) {
    const x = 0.45 + i * 0.37, h = 0.22 + ((i * 3) % 4) * 0.08;
    caja(x, x + 0.32, 1.18, 1.22 + h, 1.3 + (i % 2) * 0.3, 2.6 + (i % 3) * 0.3, 'liso', i % 2 ? 0x587640 : 0x47642f);
  }

  // ---------- recessed ground-floor facade ----------
  // blue menu panel on its projecting pier
  caja(0.3, 1.7, T, 3.95, 5.0, F, 'liso', 0xc9c6bd);
  caja(0.36, 1.64, 1.65, 3.85, 4.94, 5.0, 'liso', 0x1c2f55);
  aviso('frente', 0.4, 1.6, 3.2, 3.8, 4.92, 'EL OASIS', {fondo: 0x1f3a6b, tinta: 0xe25a4c});
  aviso('frente', 0.4, 1.6, 2.45, 3.15, 4.92, 'ALMUERZOS', {fondo: 0x1f3a6b, tinta: 0xe8e6dc});
  aviso('frente', 0.4, 1.6, 1.7, 2.4, 4.92, 'DESAYUNOS', {fondo: 0x1f3a6b, tinta: 0xd9c25a});

  // large barred window
  ventana('frente', 1.9, 3.85, 2.05, 3.8, F, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});
  baranda('frente', 1.9, 3.85, 2.05, F - 0.08, {alto: 1.7, color: 0x35383a, cada: 0.16});

  // painted pier with the restaurant artwork
  caja(4.0, 5.3, T, 3.95, 5.7, F, 'liso', 0xdcd8cd);
  aviso('frente', 4.12, 5.18, 3.0, 3.65, 5.68, 'EL OASIS', {fondo: 0xe3dccb, tinta: 0xb8792f});
  pano('frente', 4.3, 4.65, 2.35, 2.85, 5.68, 'liso', 0xc58a3d);
  pano('frente', 4.7, 5.0, 2.1, 2.7, 5.68, 'liso', 0x6d8993);

  // entrance with a white security gate
  ventana('frente', 5.45, 6.45, T + 0.02, 3.8, F, {vidrio: 0x262d31, marco: 0xcfcfca, nx: 2});
  baranda('frente', 5.45, 6.45, T, F - 0.1, {alto: 2.25, color: 0xd5d5cf, cada: 0.13});
  // dark glazed bay on the right
  ventana('frente', 6.6, 8.1, T + 0.05, 3.8, F, {vidrio: 0x333e44, marco: NEGRO, nx: 3, ny: 2});
  // slim canopy columns
  caja(5.45, 5.6, T, 3.95, 4.8, 4.95, 'liso', 0xd8d6cf);
  caja(8.15, 8.35, T, 3.95, 4.75, 4.95, 'liso', 0xc8c5bc);

  // ---------- back ----------
  rejilla(1.0, 7.8, 1.3, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 37.4, {vidrio: VID, marco: NEGRO, nx: 2});
  }, {margenX: 0.4, margenY: 0});
  ventana('fondo', 3.6, 5.0, 3.85, 4.7, 32.95, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 6.0, 7.4, 3.85, 4.7, 32.95, {vidrio: VID, marco: NEGRO, nx: 2});
}
