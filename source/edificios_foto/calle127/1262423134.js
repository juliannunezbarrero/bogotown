export const medidas = { ancho: 25.9, fondo: 17.1, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5583f, BR2 = 0x9a5039, BD = 0x74402f, COP = 0x5f4a42;
  const GL = 0x3d4a50, BLIND = 0xb4b9b8, MC = 0x4a4643, GRIS = 0x8b8a84;
  const H = 13.9, HR = 14.2, HB = 14.7;
  const N = 5, PISO = 2.75, SILL = 0.95, VH = 1.6;

  // ---------- main volumes ----------
  caja(0.8, 8.75, 0, H, 0.45, 15.05, 'ladrillo', BR);          // left wing
  caja(8.75, 13, 0, H, 3.35, 15.05, 'ladrillo', BR);           // recessed centre
  caja(13, 17.35, 0, H - 0.3, 4.6, 15.05, 'ladrillo', BR2);    // deeper recess
  caja(17.35, 25.8, 0, HR, 0.14, 14.1, 'ladrillo', BR);        // right wing
  caja(17.35, 22.5, 0, H, 14.1, 15.05, 'ladrillo', BR);
  caja(2.5, 22.5, 0, H, 15.05, 16.6, 'ladrillo', BR);          // rear strip
  caja(0.1, 0.8, 0, HB, 6.7, 11, 'ladrillo', BR);              // projecting bay, left side
  caja(0.8, 2.6, H, HB, 6.7, 11, 'ladrillo', BR);
  caja(0.06, 2.64, HB, HB + 0.1, 6.66, 11.04, 'concreto', COP);

  // ---------- roof surfaces ----------
  techo(1, 8.75, 0.65, 15.05, H + 0.02, 'concreto', GRIS);
  techo(8.75, 13, 3.55, 15.05, H + 0.02, 'concreto', GRIS);
  techo(13, 17.35, 4.8, 15.05, H - 0.28, 'concreto', GRIS);
  techo(17.55, 25.6, 0.34, 13.9, HR + 0.02, 'concreto', GRIS);
  techo(2.7, 22.3, 15.05, 16.4, H + 0.02, 'concreto', GRIS);

  // ---------- parapets with coping ----------
  const pret = (x0, x1, z0, z1, y, h) => {
    caja(x0, x1, y, y + h, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.04, x1 + 0.04, y + h, y + h + 0.08, z0 - 0.04, z1 + 0.04, 'concreto', COP);
  };
  pret(0.8, 8.75, 0.45, 0.65, H, 0.4);
  pret(0.8, 1.0, 0.65, 6.7, H, 0.4);
  pret(0.8, 1.0, 11, 14.85, H, 0.4);
  pret(0.8, 2.5, 14.85, 15.05, H, 0.4);
  pret(8.55, 8.75, 0.65, 3.35, H, 0.4);
  pret(8.75, 13, 3.35, 3.55, H, 0.4);
  pret(13, 17.35, 4.6, 4.8, H - 0.3, 0.4);
  pret(17.35, 25.8, 0.14, 0.34, HR, 0.45);
  pret(17.35, 17.55, 0.34, 13.9, HR, 0.45);
  pret(25.6, 25.8, 0.34, 13.9, HR, 0.45);
  pret(17.35, 25.8, 13.9, 14.1, HR, 0.45);
  pret(2.5, 22.5, 16.4, 16.6, H, 0.4);
  pret(2.5, 2.7, 15.05, 16.4, H, 0.4);
  pret(22.3, 22.5, 14.1, 16.4, H, 0.4);

  // ---------- windows ----------
  const win = (cara, a0, a1, i, p, nx, vid) => {
    const y0 = SILL + i * PISO;
    ventana(cara, a0, a1, y0, y0 + VH, p, {vidrio: vid === undefined ? GL : vid, marco: MC, nx: nx, ny: 1, grosor: 0.06, saliente: 0.05});
    // brick-on-edge lintel and sill
    pano(cara, a0 - 0.1, a1 + 0.1, y0 + VH + 0.02, y0 + VH + 0.2, p + (cara === 'frente' || cara === 'izq' ? -0.015 : 0.015), 'ladrillo', BD);
    pano(cara, a0 - 0.1, a1 + 0.1, y0 - 0.12, y0 - 0.01, p + (cara === 'frente' || cara === 'izq' ? -0.015 : 0.015), 'concreto', 0x7d6153);
  };

  for (let i = 0; i < N; i++) {
    // right wing: one wide window and two narrower ones, pale blinds
    win('frente', 18.75, 21.05, i, 0.14, 3, i === 3 ? GL : BLIND);
    win('frente', 21.95, 23.35, i, 0.14, 2, BLIND);
    win('frente', 23.95, 25.4, i, 0.14, 2, BLIND);

    // recessed centre
    if (i > 0) win('frente', 9.4, 11.6, i, 3.35, 3);
    win('frente', 13.5, 14.6, i, 4.6, 2);
    win('frente', 15.4, 16.8, i, 4.6, 2, i % 2 ? BLIND : GL);

    // left wing, front
    if (i > 0) {
      win('frente', 3.7, 5.8, i, 0.45, 3);
      win('frente', 6.8, 8.3, i, 0.45, 2);
    }

    // left side: three main columns plus slit windows beside the bay
    win('izq', 2.7, 5.1, i, 0.8, 3);
    win('izq', 5.85, 6.35, i, 0.8, 1);
    win('izq', 7.7, 10.0, i, 0.1, 3);
    win('izq', 12.0, 14.2, i, 0.8, 3);

    // rear
    for (let k = 0; k < 6; k++) {
      const a = 3.6 + k * 3.2;
      win('fondo', a, a + (k % 2 ? 1.3 : 2.0), i, 16.6, k % 2 ? 2 : 3);
    }
    // right side: small openings in a mostly blank wall
    if (i > 0) {
      win('der', 4.2, 5.1, i, 25.8, 1);
      win('der', 9.2, 10.6, i, 25.8, 2);
    }
    // cheeks of the front recess
    if (i > 0) win('izq', 1.7, 2.7, i, 17.35, 1);
  }

  // thin course lines at slab level
  for (let i = 1; i <= N; i++) {
    const y = i * PISO - 0.02;
    pano('frente', 17.35, 25.8, y, y + 0.06, 0.125, 'ladrillo', BD);
    pano('frente', 0.8, 8.75, y, y + 0.06, 0.435, 'ladrillo', BD);
    pano('izq', 0.45, 6.7, y, y + 0.06, 0.785, 'ladrillo', BD);
    pano('izq', 6.7, 11, y, y + 0.06, 0.085, 'ladrillo', BD);
    pano('izq', 11, 15.05, y, y + 0.06, 0.785, 'ladrillo', BD);
  }

  // ---------- ground floor ----------
  // semi-basement vents along the left side
  const vents = [[2.9, 3.8, 0.8], [4.1, 5.0, 0.8], [7.9, 8.7, 0.1], [9.0, 9.8, 0.1], [12.2, 13, 0.8], [13.3, 14.1, 0.8]];
  for (const v of vents) pano('izq', v[0], v[1], 0.2, 0.55, v[2] - 0.02, 'metal', 0x2b2a2a);

  // left wing front: dark garage opening framed in concrete
  pano('frente', 3.3, 8.3, 0, 2.35, 0.43, 'metal', 0x34363a);
  for (let k = 1; k < 7; k++) pano('frente', 3.3, 8.3, k * 0.33, k * 0.33 + 0.03, 0.42, 'metal', 0x55585c);
  caja(3.1, 3.3, 0, 2.35, 0.36, 0.45, 'concreto', 0x8d8780);
  caja(8.3, 8.5, 0, 2.35, 0.36, 0.45, 'concreto', 0x8d8780);
  caja(3.1, 8.5, 2.35, 2.6, 0.32, 0.45, 'concreto', 0x8d8780);

  // recessed pedestrian entrance with canopy
  ventana('frente', 9.5, 11.9, 0.05, 2.35, 3.35, {vidrio: 0x2f3a40, marco: 0x2e2c2b, nx: 3, ny: 1, grosor: 0.08});
  caja(9.2, 12.3, 2.5, 2.68, 2.3, 3.35, 'concreto', 0x8d8780);
  caja(9.2, 12.3, 0, 0.05, 2.5, 3.35, 'concreto', 0x9a958c);

  // terrace over the entrance canopy
  baranda('frente', 9.25, 12.25, 2.68, 2.38, {alto: 0.8, color: 0x3a3634, cada: 0.25});

  // ---------- roof: stair/lift housing and telecom equipment ----------
  caja(6.2, 10.8, H, 15.3, 7.4, 10.8, 'ladrillo', BR2);
  caja(6.1, 10.9, 15.3, 15.42, 7.3, 10.9, 'concreto', COP);
  pano('frente', 7, 7.9, H + 0.02, 15.2, 7.38, 'metal', 0x55504c);
  const T = 15.42;
  for (let k = 0; k < 4; k++) {
    const x = 6.7 + k * 0.62, z = 8.2 + (k % 2) * 1.2;
    const top = T + 2.35 + (k % 2) * 0.4;
    caja(x, x + 0.09, T, top, z, z + 0.09, 'metal', 0x8a8d8f);
    caja(x - 0.12, x + 0.21, top - 1.7, top - 0.1, z - 0.16, z, 'liso', 0xc9cccb);
    caja(x - 0.04, x + 0.13, T + 0.25, T + 0.6, z - 0.12, z, 'metal', 0x777a7c);
  }
  caja(6.7, 8.65, T + 0.7, T + 0.77, 8.22, 8.28, 'metal', 0x8a8d8f);
  caja(6.7, 8.65, T + 0.7, T + 0.77, 9.42, 9.48, 'metal', 0x8a8d8f);
  caja(9.3, 10.1, T, T + 0.9, 8, 8.8, 'metal', 0xa9acab);
  caja(9.4, 10.5, T, T + 0.65, 9.4, 10.2, 'metal', 0x969a9a);
  caja(11.4, 12.4, H, H + 1.1, 7.8, 8.8, 'metal', 0xa4a7a6);
  caja(13.6, 14.8, H - 0.3, H + 0.75, 8, 9, 'metal', 0x9b9e9d);
  baranda('frente', 6.2, 10.8, T, 7.45, {alto: 0.9, color: 0x77797a, cada: 0.6});
  baranda('izq', 7.45, 10.75, T, 6.2, {alto: 0.9, color: 0x77797a, cada: 0.6});
  // low service box on the right wing
  caja(20.2, 22.6, HR, HR + 0.9, 7, 9.4, 'ladrillo', BR2);
  techo(20.2, 22.6, 7, 9.4, HR + 0.92, 'concreto', GRIS);
}
