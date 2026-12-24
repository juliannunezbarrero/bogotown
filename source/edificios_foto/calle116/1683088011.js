export const medidas = { ancho: 15.4, fondo: 21, alto: 7.0 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e4, BLANCO2 = 0xd2d3d3, NEGRO = 0x24262a, GRAFITO = 0x34373b;
  const LAD = 0x80553f, LAD2 = 0x8c5f47, GRIS = 0x9a9da0, VID = 0x1c2329, JUNTA = 0x96958f;

  // ---------- 1. LEFT: raised terrace with white plank wall ----------
  caja(0.05, 7.8, 0, 1.0, 0.4, 3.0, 'concreto', 0x77736c);
  caja(0.05, 7.8, 0, 1.7, 0.15, 0.4, 'liso', 0xd6d5d0);
  caja(7.55, 7.8, 1.0, 1.7, 0.4, 3.0, 'liso', 0xd6d5d0);
  // plank joints
  for (let i = 1; i < 5; i++) {
    pano('frente', 0.05, 7.8, i * 0.25 - 0.012, i * 0.25 + 0.012, 0.142, 'liso', JUNTA);
    pano('der', 0.15, 3.0, i * 0.25 - 0.012, i * 0.25 + 0.012, 7.808, 'liso', JUNTA);
  }
  // upper row of cap panels
  for (let i = 0; i < 8; i++) {
    const a = 0.05 + i * 0.96875;
    caja(a + 0.015, a + 0.954, 1.26, 1.7, 0.08, 0.16, 'liso', 0xdcdbd6);
    pano('frente', a + 0.015, a + 0.954, 1.47, 1.49, 0.074, 'liso', JUNTA);
  }
  // peeling paint patches
  const manchas = [[2.3, 0.82, 0.5], [3.5, 0.58, 0.7], [4.4, 1.08, 0.6], [5.5, 0.84, 0.8], [6.4, 1.1, 0.5], [2.9, 0.3, 0.4], [5.0, 0.32, 0.5]];
  for (const m of manchas) pano('frente', m[0], m[0] + m[2], m[1], m[1] + 0.09, 0.14, 'liso', 0xaaa79f);
  // ventilation grille
  caja(0.95, 1.65, 0.22, 0.86, 0.1, 0.16, 'liso', 0xc9c8c3);
  for (let i = 0; i < 6; i++) pano('frente', 1.08, 1.52, 0.31 + i * 0.08, 0.35 + i * 0.08, 0.094, 'liso', 0x66645f);
  // glass balustrade
  baranda('frente', 0.08, 7.75, 1.7, 0.27, { alto: 1.2, color: 0x4a4f52, vidrio: 0x59666a });
  baranda('der', 0.3, 2.95, 1.7, 7.67, { alto: 1.2, color: 0x4a4f52, vidrio: 0x59666a });

  // ---------- 2. Brick restaurant volume behind the terrace ----------
  caja(0.05, 6.9, 0, 4.8, 3.0, 14.8, 'ladrillo', LAD);
  caja(2.6, 6.5, 3.7, 5.15, 2.75, 7.5, 'ladrillo', LAD2);
  caja(2.6, 3.3, 1.0, 3.75, 2.75, 3.05, 'ladrillo', LAD2);
  ventana('frente', 0.25, 2.55, 1.0, 3.7, 2.98, { vidrio: 0x15181b, marco: NEGRO, nx: 3, ny: 1 });
  ventana('frente', 3.35, 6.45, 1.0, 3.7, 2.98, { vidrio: 0x15181b, marco: NEGRO, nx: 4, ny: 1 });
  // coping
  caja(0.05, 2.6, 4.8, 4.88, 3.0, 3.25, 'concreto', 0x6b625a);
  caja(2.6, 6.5, 5.15, 5.22, 2.75, 3.0, 'concreto', 0x6b625a);
  caja(0.05, 0.25, 4.8, 5.0, 3.25, 14.8, 'ladrillo', LAD);
  caja(0.05, 6.9, 4.8, 5.0, 14.6, 14.8, 'ladrillo', LAD);
  techo(0.25, 6.9, 7.5, 14.6, 4.82, 'concreto', 0x77736d);
  techo(2.6, 6.5, 3.0, 7.5, 5.165, 'concreto', 0x77736d);

  // dark steel canopy
  caja(0.05, 8.2, 4.0, 4.12, 0.75, 3.05, 'metal', 0x2b2e31);
  caja(0.05, 8.2, 3.88, 4.24, 0.62, 0.77, 'metal', 0x3a3e41);
  caja(8.08, 8.2, 3.9, 4.24, 0.77, 3.05, 'metal', 0x33373a);
  for (let i = 0; i < 8; i++) {
    const x = 0.3 + i * 1.05;
    caja(x, x + 0.07, 3.88, 4.0, 0.77, 2.75, 'metal', 0x25282a);
  }
  caja(0.08, 0.2, 1.0, 4.0, 0.8, 0.92, 'metal', NEGRO);
  caja(7.4, 7.52, 1.0, 4.0, 0.8, 0.92, 'metal', NEGRO);
  // hanging lamps
  for (const x of [1.0, 4.4]) caja(x, x + 0.2, 3.65, 4.02, 1.8, 2.0, 'metal', 0x55585a);
  caja(3.3, 4.0, 3.82, 4.02, 1.4, 1.5, 'liso', 0xe8e8e0);

  // ---------- 3. Dark sign pylon ----------
  caja(6.5, 7.1, 0, 6.6, 2.5, 5.0, 'metal', 0x2f343b);
  pano('frente', 6.78, 6.82, 4.25, 6.6, 2.49, 'metal', 0x15171a);
  aviso('frente', 6.58, 7.02, 4.3, 4.7, 2.48, '18', { fondo: 0x2f343b, tinta: 0xd8d8d8 });

  // ---------- 4. Recessed dark glazed volume ----------
  caja(6.9, 10.3, 0, 5.9, 4.0, 14.8, 'liso', GRAFITO);
  caja(7.1, 10.3, 5.4, 5.95, 3.85, 4.05, 'concreto', 0x55574b);
  for (let i = 0; i < 5; i++) caja(7.1, 10.3, 5.0 + i * 0.08, 5.035 + i * 0.08, 3.9, 4.02, 'metal', 0x4c5052);
  ventana('frente', 7.15, 9.25, 2.4, 4.9, 3.98, { vidrio: 0x2b353c, marco: 0x202326, nx: 2, ny: 2 });
  pano('frente', 9.3, 10.3, 2.4, 4.9, 3.97, 'liso', 0x472a2e);
  pano('frente', 9.3, 10.3, 3.62, 3.67, 3.96, 'liso', 0x201618);
  ventana('frente', 7.15, 8.7, 0.05, 2.3, 3.98, { vidrio: 0xbcc5c6, marco: 0x73797b, nx: 3, ny: 1 });
  caja(7.1, 10.3, 2.28, 2.42, 3.88, 4.02, 'metal', 0x202326);
  // entrance and free white wall beside it
  ventana('frente', 9.75, 10.27, 0.05, 2.25, 3.98, { vidrio: VID, marco: 0x202326 });
  caja(8.8, 9.7, 0, 3.0, 1.5, 4.02, 'liso', 0xdadbdc);
  // roof
  caja(6.9, 7.1, 5.9, 6.05, 5.0, 14.8, 'liso', GRAFITO);
  caja(10.1, 10.3, 5.9, 6.05, 4.05, 14.8, 'liso', GRAFITO);
  caja(7.1, 10.1, 5.9, 6.05, 14.6, 14.8, 'liso', GRAFITO);
  techo(7.1, 10.1, 4.05, 14.6, 5.92, 'concreto', 0x65655f);
  caja(8.0, 9.2, 5.9, 6.6, 9.0, 10.1, 'metal', 0x9b9f9f);

  // ---------- 5. White corner cube ----------
  caja(10.3, 14.75, 0, 6.8, 1.25, 6.4, 'liso', BLANCO2);
  // front skin, with upper and lower recesses
  caja(10.3, 11.0, 0, 7, 0.9, 1.25, 'liso', BLANCO);
  caja(14.3, 15.1, 0, 7, 0.9, 1.25, 'liso', BLANCO);
  caja(11.0, 14.3, 2.7, 4.0, 0.9, 1.25, 'liso', BLANCO);
  caja(11.0, 14.3, 6.2, 7, 0.9, 1.25, 'liso', BLANCO);
  caja(13.8, 14.3, 0, 2.7, 0.9, 1.25, 'liso', BLANCO);
  // side skin
  caja(14.75, 15.1, 0, 7, 1.25, 1.8, 'liso', BLANCO);
  caja(14.75, 15.1, 0, 7, 5.5, 6.4, 'liso', BLANCO);
  caja(14.75, 15.1, 2.65, 4.0, 1.8, 5.5, 'liso', BLANCO);
  caja(14.75, 15.1, 6.2, 7, 1.8, 5.5, 'liso', BLANCO);
  caja(14.75, 15.1, 0, 2.65, 4.4, 5.5, 'liso', BLANCO);
  // remaining parapets
  caja(10.3, 10.5, 6.8, 7, 1.25, 6.4, 'liso', BLANCO);
  caja(10.5, 14.75, 6.8, 7, 6.2, 6.4, 'liso', BLANCO);
  techo(10.5, 14.75, 1.25, 6.2, 6.82, 'concreto', 0x8f8f8b);
  // dark glass at the bottom of the upper recesses
  pano('frente', 11.0, 14.3, 4.0, 6.2, 1.23, 'vidrio', VID);
  pano('der', 1.8, 5.5, 4.0, 6.2, 14.77, 'vidrio', VID);
  // ledge line above the ground floor
  caja(10.3, 15.13, 3.12, 3.18, 0.87, 0.92, 'liso', 0xc4c5c5);
  caja(15.08, 15.13, 3.12, 3.18, 0.9, 6.4, 'liso', 0xc4c5c5);

  // Projecting square lattices: frame, cross and diagonals
  const barra = (cara, u0, v0, u1, v1, g, p) => {
    const du = u1 - u0, dv = v1 - v0, l = Math.sqrt(du * du + dv * dv);
    const nu = -dv / l * g / 2, nv = du / l * g / 2;
    const P = (u, v) => cara === 'frente' ? [u, v, p] : [p, v, u];
    return [P(u0 + nu, v0 + nv), P(u1 + nu, v1 + nv), P(u1 - nu, v1 - nv), P(u0 - nu, v0 - nv)];
  };
  const celosia = (cara, a0, a1, y0, y1) => {
    const fr = cara === 'frente';
    const bloque = (u0, u1, v0, v1, d0, d1, col) => {
      if (fr) caja(u0, u1, v0, v1, 0.9 - d1, 0.9 - d0, 'metal', col);
      else caja(15.1 + d0, 15.1 + d1, v0, v1, u0, u1, 'metal', col);
    };
    const g = 0.15, am = (a0 + a1) / 2, ym = (y0 + y1) / 2;
    bloque(a0, a1, y0, y1, -0.34, 0.08, 0x292b30);
    const pl = fr ? 0.813 : 15.187;
    for (let i = 1; i < 16; i++) {
      const y = y0 + (y1 - y0) * i / 16;
      pano(cara, a0, a1, y - 0.015, y + 0.015, pl, 'metal', 0x414449);
    }
    bloque(a0, a1, y0, y0 + g, 0.07, 0.17, GRIS);
    bloque(a0, a1, y1 - g, y1, 0.07, 0.17, GRIS);
    bloque(a0, a0 + g, y0 + g, y1 - g, 0.07, 0.17, GRIS);
    bloque(a1 - g, a1, y0 + g, y1 - g, 0.07, 0.17, GRIS);
    bloque(am - 0.05, am + 0.05, y0 + g, y1 - g, 0.07, 0.14, GRIS);
    bloque(a0 + g, a1 - g, ym - 0.05, ym + 0.05, 0.07, 0.14, GRIS);
    const pd = fr ? 0.75 : 15.25;
    const d1 = barra(cara, a0 + g, y0 + g, a1 - g, y1 - g, 0.11, pd);
    const d2 = barra(cara, a0 + g, y1 - g, a1 - g, y0 + g, 0.11, pd);
    cuad(d1[0], d1[1], d1[2], d1[3], 'metal', GRIS);
    cuad(d2[0], d2[1], d2[2], d2[3], 'metal', GRIS);
  };
  celosia('frente', 11.35, 13.85, 3.88, 6.42);
  celosia('der', 2.3, 4.85, 3.88, 6.42);

  // brown door in the side recess
  caja(14.74, 14.86, 0, 2.55, 3.2, 4.35, 'liso', 0x5b4021);
  for (let i = 0; i < 5; i++) pano('der', 3.32, 4.23, 0.15 + i * 0.47, 0.54 + i * 0.47, 14.868, 'liso', 0x80602f);
  pano('der', 3.7, 3.9, 2.1, 2.3, 14.876, 'liso', 0xd8c23a);
  // small black wall lights
  caja(10.55, 10.7, 3.6, 3.8, 0.8, 0.92, 'metal', NEGRO);
  caja(14.6, 14.75, 3.6, 3.8, 0.8, 0.92, 'metal', NEGRO);
  caja(15.08, 15.2, 3.6, 3.8, 5.75, 5.9, 'metal', NEGRO);

  // ---------- 6. Low side wing: white wall with dark parapet ----------
  caja(10.3, 15.08, 0, 3.1, 6.4, 14.8, 'liso', 0xdedfdf);
  caja(14.9, 15.04, 3.1, 4.4, 6.4, 14.8, 'metal', 0x2b2d31);
  caja(10.3, 14.9, 3.1, 4.4, 14.66, 14.8, 'metal', 0x2b2d31);
  for (let i = 1; i < 14; i++) pano('der', 6.4 + i * 0.6 - 0.012, 6.4 + i * 0.6 + 0.012, 3.1, 4.4, 15.048, 'metal', 0x3d4045);
  techo(10.3, 14.9, 6.4, 14.66, 3.13, 'concreto', 0x7e7d78);
  pano('der', 6.4, 14.8, 0, 0.18, 15.087, 'liso', 0xa9a7a2);

  // graffiti
  const trazo = (cara, pts, g, p, col) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const q = barra(cara, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], g, p);
      cuad(q[0], q[1], q[2], q[3], 'liso', col);
    }
  };
  const LILA = 0x8d8fc9, TINTA = 0x2c2c2e;
  trazo('der', [[6.7, 0.7], [6.9, 1.1], [7.15, 0.8], [6.9, 0.55], [6.7, 0.7]], 0.08, 15.092, LILA);
  trazo('der', [[7.2, 0.7], [7.4, 2.3], [7.75, 1.3], [8.1, 2.4], [8.2, 0.8]], 0.1, 15.092, LILA);
  trazo('der', [[8.4, 0.8], [8.75, 2.3], [9.0, 0.8]], 0.1, 15.092, LILA);
  trazo('der', [[8.5, 1.35], [8.95, 1.35]], 0.08, 15.092, LILA);
  trazo('der', [[9.0, 2.35], [9.7, 2.3]], 0.1, 15.092, LILA);
  trazo('der', [[9.35, 2.3], [9.35, 0.8]], 0.1, 15.092, LILA);
  trazo('der', [[9.8, 2.2], [9.8, 0.8]], 0.1, 15.092, LILA);
  trazo('der', [[10.3, 2.2], [9.8, 1.5], [10.35, 0.8]], 0.1, 15.092, LILA);
  trazo('der', [[10.95, 2.1], [10.55, 1.8], [10.95, 1.3], [10.5, 0.9]], 0.1, 15.092, LILA);
  const cara1 = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12 * Math.PI * 2;
    cara1.push([12.6 + Math.cos(t) * 0.85, 1.55 + Math.sin(t) * 0.95]);
  }
  trazo('der', cara1, 0.04, 15.092, TINTA);
  trazo('der', [[12.1, 2.0], [12.5, 1.75], [12.7, 1.75], [13.1, 2.0]], 0.07, 15.092, TINTA);
  trazo('der', [[12.0, 0.95], [12.2, 1.25], [12.4, 0.95], [12.6, 1.25], [12.8, 0.95], [13.0, 1.25], [13.2, 0.95]], 0.04, 15.092, TINTA);
  // skull on the corner pier
  const cr = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10 * Math.PI * 2;
    cr.push([14.7 + Math.cos(t) * 0.3, 1.75 + Math.sin(t) * 0.4]);
  }
  trazo('frente', cr, 0.05, 0.892, TINTA);
  pano('frente', 14.5, 14.65, 1.7, 1.88, 0.89, 'liso', TINTA);
  pano('frente', 14.75, 14.9, 1.7, 1.88, 0.89, 'liso', TINTA);
  trazo('frente', [[14.52, 1.4], [14.58, 1.1], [14.82, 1.1], [14.88, 1.4]], 0.05, 0.892, TINTA);
  // tag inside the front recess
  trazo('frente', [[11.5, 0.9], [11.7, 1.6], [11.95, 0.9], [12.2, 1.6], [12.45, 0.9], [12.7, 1.6], [12.95, 0.9], [13.2, 1.5]], 0.05, 1.24, TINTA);

  // ---------- 7. Rear strip and inferred back facade ----------
  caja(0.05, 2.4, 0, 3.4, 14.8, 20.85, 'ladrillo', LAD);
  caja(0.05, 2.4, 3.4, 3.55, 20.65, 20.85, 'concreto', 0x6b625a);
  caja(0.05, 0.25, 3.4, 3.55, 14.8, 20.65, 'concreto', 0x6b625a);
  caja(2.2, 2.4, 3.4, 3.55, 14.8, 20.65, 'concreto', 0x6b625a);
  techo(0.25, 2.2, 14.8, 20.65, 3.42, 'concreto', 0x77736d);
  ventana('fondo', 0.7, 1.75, 1.1, 2.4, 20.86, { vidrio: VID, marco: 0x55595c, nx: 2, ny: 1 });
  ventana('der', 16.5, 18.0, 1.1, 2.4, 2.41, { vidrio: VID, marco: 0x55595c, nx: 2, ny: 1 });
  ventana('fondo', 3.4, 5.9, 2.6, 3.8, 14.81, { vidrio: VID, marco: 0x55595c, nx: 3, ny: 1 });
  ventana('fondo', 7.5, 9.7, 3.4, 4.8, 14.81, { vidrio: VID, marco: 0x202326, nx: 3, ny: 1 });
  ventana('fondo', 11.6, 13.6, 1.3, 2.4, 14.81, { vidrio: VID, marco: 0x55595c, nx: 2, ny: 1 });
  pano('fondo', 8.1, 9.1, 0, 2.2, 14.815, 'metal', 0x5a5e60);
}
