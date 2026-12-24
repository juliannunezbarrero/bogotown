export const medidas = { ancho: 27.6, fondo: 15.6, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3583f, BR2 = 0x8f4b36, CR = 0xbdb6a2, SILL = 0x74432f, MAR = 0x4a3026;
  const OSC = 0x39434a, CORT = 0x8d9496, NEGRO = 0x23282b, ROOF = 0x77736b;
  const ZB = 10.4;

  // ---------- helpers ----------
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  const prisma = (p, y0, y1, mat, col, top) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], 'concreto', top);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  };
  // panel on an oblique wall P->Q, offset outwards by d
  const obl = (P, Q, t0, t1, y0, y1, d, mat, col) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * d, nz = -dx / L * d;
    const ax = P[0] + dx * t0 + nx, az = P[1] + dz * t0 + nz;
    const bx = P[0] + dx * t1 + nx, bz = P[1] + dz * t1 + nz;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
  };
  const oblVent = (P, Q, t0, t1, y0, y1, n, vid) => {
    obl(P, Q, t0, t1, y0, y1, 0.03, 'liso', MAR);
    const w = (t1 - t0) / n, m = 0.012;
    for (let i = 0; i < n; i++)
      obl(P, Q, t0 + w * i + m, t0 + w * (i + 1) - m, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', vid);
  };
  // window strip with irregular mullions
  const tira = (a0, a1, y0, y1, p, cortes, vid) => {
    const c = [0].concat(cortes, [1]);
    for (let i = 0; i < c.length - 1; i++)
      ventana('frente', a0 + (a1 - a0) * c[i], a0 + (a1 - a0) * c[i + 1], y0, y1, p, { vidrio: vid, marco: MAR, grosor: 0.05 });
  };

  // ---------- upper body, stepped bay by bay ----------
  const lim = [0.4, 2.4, 5.2, 9.4, 11.1, 12.6, 14.6, 16.0, 17.7, 25.0];
  const zw = [2.5, 2.1, 1.6, 1.4, 1.9, 1.6, 1.9, 1.4, 1.0];
  for (let i = 0; i < 9; i++) {
    caja(lim[i], lim[i + 1], 4.0, 5.4, zw[i], ZB, 'ladrillo', BR2);
    caja(lim[i], lim[i + 1], 5.4, 11.8, zw[i], ZB, 'concreto', CR);
    caja(lim[i], lim[i + 1], 11.8, 12.05, zw[i], zw[i] + 0.25, 'concreto', 0xaaa493);
    techo(lim[i], lim[i + 1], zw[i] + 0.25, ZB, 11.83, 'concreto', ROOF);
  }

  // ---------- brick piers: x0, x1, base, top, front z ----------
  const pil = [
    [0.35, 0.85, 4.05, 12.2, 2.0], [2.1, 2.75, 4.05, 12.3, 1.5], [4.9, 5.6, 5.4, 12.35, 1.0],
    [8.7, 10.1, 5.4, 12.25, 0.4], [10.7, 11.5, 5.4, 12.65, 0.15], [12.2, 13.05, 4.05, 12.45, 0.9],
    [14.25, 15.05, 4.05, 12.45, 0.9], [15.75, 16.35, 5.4, 12.75, 0.35], [17.0, 18.45, 5.4, 12.7, 0.15],
    [24.2, 25.0, 5.4, 12.9, 0.3]
  ];
  for (const [a, b, y0, y1, z] of pil) {
    caja(a, b, y0, y1, z, 3.0, 'ladrillo', BR);
    if (y0 > 5) bajo(a, b, z, 2.4, y0, 'ladrillo', BR2);
  }

  // ---------- windows of the bays ----------
  // [x0, x1, wall z, mullions, floor-2 x0, floor-2 x1]
  const vanos = [
    [0.85, 2.1, 2.5, [0.72], 0.85, 2.1],
    [2.75, 4.9, 2.1, [0.66], 2.75, 5.0],
    [5.6, 8.7, 1.6, [0.66, 0.91], 5.4, 8.75],
    [10.1, 10.7, 1.4, [], 10.25, 10.85],
    [13.05, 14.25, 1.6, [0.52], 13.05, 14.25],
    [16.35, 17.0, 1.4, [], 16.35, 17.0],
    [18.45, 24.2, 1.0, [0.06, 0.22, 0.49, 0.76, 0.91], 18.5, 24.1]
  ];
  for (const [a, b, z, c, e, f] of vanos) {
    tira(a, b, 9.45, 10.9, z, c, OSC);
    tira(a, b, 6.75, 8.2, z, c, CORT);
    tira(e, f, 4.1, 5.38, z, c, CORT);
    for (const y of [9.2, 6.5]) caja(a, b, y, y + 0.25, z - 0.16, z + 0.05, 'ladrillo', SILL);
  }
  // window grilles on floor 2, right bay and centre
  for (let x = 18.7; x < 24; x += 0.27) pano('frente', x, x + 0.025, 4.12, 5.3, 0.92, 'metal', 0xc9c9c4);
  for (let x = 13.2; x < 14.2; x += 0.17) pano('frente', x, x + 0.025, 4.12, 5.3, 1.52, 'metal', 0xb9b5a8);

  // two tall dark glazed slots flanking the central bay
  for (const [a, b] of [[11.5, 12.2], [15.05, 15.75]]) {
    pano('frente', a, b, 4.1, 10.9, 1.87, 'liso', 0x55382c);
    ventana('frente', a, b, 8.75, 10.9, 1.86, { vidrio: OSC, marco: MAR });
    ventana('frente', a, b, 6.1, 8.2, 1.86, { vidrio: NEGRO, marco: MAR });
    ventana('frente', a, b, 4.1, 5.5, 1.86, { vidrio: NEGRO, marco: MAR });
    for (let k = 1; k < 5; k++) {
      const x = a + (b - a) * k / 5;
      for (const y of [4.12, 6.12, 8.77]) pano('frente', x, x + 0.02, y, y + 1.0, 1.77, 'metal', 0x8b867b);
    }
  }

  // ---------- continuous brick balcony band ----------
  caja(0.0, 25.2, 2.6, 4.1, 0.1, 2.8, 'ladrillo', BR);
  bajo(0.0, 25.2, 0.1, 2.8, 2.6, 'concreto', 0x9c9585);
  caja(0.0, 0.5, 2.6, 4.1, 2.8, ZB, 'ladrillo', BR);
  bajo(0.0, 0.5, 2.8, ZB, 2.6, 'concreto', 0x9c9585);
  pano('frente', 0.0, 25.2, 4.03, 4.1, 0.085, 'ladrillo', SILL);
  const B1 = [25.2, 0.1], B2 = [27.5, 3.8], B3 = [27.5, 8.2], B4 = [25.0, 10.9];
  prisma([B1, B2, B3, B4], 2.6, 4.1, 'ladrillo', BR, 0x8a7a6c);

  // ---------- chamfered right end ----------
  const P1 = [25.0, 0.95], P2 = [27.0, 4.2], P3 = [27.0, 8.0], P4 = [25.0, ZB];
  prisma([P1, P2, P3, P4], 4.05, 12.4, 'ladrillo', BR, ROOF);
  oblVent(P1, P2, 0.36, 0.58, 9.7, 10.4, 1, OSC);
  oblVent(P1, P2, 0.36, 0.58, 7.0, 7.65, 1, OSC);
  oblVent(P1, P2, 0.08, 0.99, 4.12, 5.35, 4, CORT);
  ventana('der', 4.25, 7.0, 4.12, 5.35, 27.0, { vidrio: CORT, marco: MAR, nx: 3 });
  for (const y of [9.75, 7.05]) {
    caja(27.0, 27.4, y - 0.4, y, 4.4, 7.1, 'concreto', y > 9 ? CR : SILL);
    bajo(27.0, 27.4, 4.4, 7.1, y - 0.4, 'concreto', SILL);
    caja(27.0, 27.4, y + 0.75, y + 0.87, 4.4, 7.1, 'ladrillo', SILL);
    bajo(27.0, 27.4, 4.4, 7.1, y + 0.75, 'concreto', SILL);
    ventana('der', 4.45, 7.05, y, y + 0.75, 27.12, { vidrio: OSC, marco: MAR, nx: 3 });
    caja(27.0, 27.12, y, y + 0.75, 4.45, 7.05, 'liso', MAR);
  }
  // rear chamfer: windows with cream spandrels
  obl(P3, P4, 0.12, 0.88, 5.4, 11.7, 0.02, 'concreto', CR);
  for (const y of [9.45, 6.75, 4.15]) oblVent(P3, P4, 0.12, 0.88, y, y + 1.3, 2, OSC);

  // ---------- ground floor ----------
  const ZG = 1.0;
  caja(6.6, 25.2, 0, 2.6, ZG + 0.3, ZB, 'ladrillo', BR2);
  caja(8.5, 11.4, 0, 2.6, ZG - 0.05, ZG + 0.35, 'ladrillo', BR);
  caja(13.2, 13.72, 0, 2.6, ZG, ZG + 0.35, 'ladrillo', BR);
  caja(14.15, 25.2, 0, 2.6, ZG, ZG + 0.35, 'ladrillo', BR);
  // high service windows and brown planter
  ventana('frente', 7.75, 8.5, 1.8, 2.5, ZG + 0.3, { vidrio: NEGRO, marco: MAR });
  ventana('frente', 8.5, 10.2, 1.8, 2.5, ZG - 0.05, { vidrio: OSC, marco: MAR, nx: 2 });
  caja(8.5, 10.2, 1.42, 1.8, ZG - 0.3, ZG, 'ladrillo', 0x5f3a2e);
  bajo(8.5, 10.2, ZG - 0.3, ZG, 1.42, 'liso', MAR);
  // recessed entrance with grille
  caja(11.4, 13.2, 0, 0.5, ZG + 0.1, ZG + 0.35, 'concreto', 0xb9b3a0);
  caja(11.4, 13.2, 0.5, 0.66, ZG, ZG + 0.35, 'liso', MAR);
  ventana('frente', 11.5, 13.1, 0.66, 2.4, ZG + 0.28, { vidrio: NEGRO, marco: MAR, grosor: 0.1, nx: 2 });
  for (let x = 11.65; x < 13.05; x += 0.14) pano('frente', x, x + 0.025, 0.7, 2.35, ZG + 0.2, 'metal', 0x6b665e);
  for (const y of [1.1, 1.5, 1.95]) pano('frente', 11.55, 13.05, y, y + 0.03, ZG + 0.19, 'metal', 0x6b665e);
  // narrow side light
  caja(13.72, 14.15, 0, 0.6, ZG, ZG + 0.35, 'ladrillo', SILL);
  ventana('frente', 13.72, 14.15, 0.6, 2.45, ZG + 0.28, { vidrio: NEGRO, marco: MAR, ny: 3 });
  // large ground-floor window group
  tira(16.4, 18.95, 0.95, 2.45, ZG, [0.67], CORT);
  caja(18.95, 19.5, 0.95, 2.45, ZG - 0.06, ZG + 0.05, 'liso', 0x573529);
  tira(19.5, 24.35, 0.95, 2.45, ZG, [0.16, 0.42, 0.7], 0xa3a8a6);
  caja(16.4, 24.45, 0.55, 0.95, ZG - 0.28, ZG + 0.05, 'ladrillo', 0x5f3a2e);
  bajo(16.4, 24.45, ZG - 0.28, ZG, 0.55, 'liso', MAR);
  for (let k = 0; k < 28; k++) {
    const x = 16.55 + k * 0.28;
    if (x < 18.85 || x > 19.55) pano('frente', x, x + 0.022, 1.0, 2.4, ZG - 0.08, 'metal', 0xd0d0ca);
  }
  for (const y of [1.3, 1.65, 2.0]) {
    pano('frente', 16.45, 18.9, y, y + 0.022, ZG - 0.085, 'metal', 0xd0d0ca);
    pano('frente', 19.55, 24.3, y, y + 0.022, ZG - 0.085, 'metal', 0xd0d0ca);
  }
  // left: recessed garage screen of brick slats
  caja(0.4, 6.6, 0, 2.6, 2.6, ZB, 'ladrillo', 0x5c3a30);
  caja(0.4, 2.3, 0, 2.6, 1.7, 2.7, 'ladrillo', BR2);
  caja(2.3, 6.6, 0, 0.35, 1.7, 2.1, 'ladrillo', BR2);
  for (let k = 0; k < 11; k++) {
    const x = 2.42 + k * 0.39;
    caja(x, x + 0.17, 0.35, 2.6, 1.7, 2.05, 'ladrillo', BR);
    if (k % 2 === 0) caja(x + 0.17, x + 0.39, 1.25, 1.6, 1.78, 2.0, 'ladrillo', BR2);
  }
  // right: chamfered base with slats
  const G1 = [25.2, 1.0], G2 = [26.8, 4.2], G3 = [26.8, 8.0], G4 = [25.0, ZB];
  prisma([G1, G2, G3, G4], 0, 2.6, 'ladrillo', BR2, ROOF);
  for (let k = 0; k < 5; k++) obl(G1, G2, 0.3 + k * 0.13, 0.36 + k * 0.13, 0.4, 2.45, 0.02, 'liso', NEGRO);
  ventana('der', 5.0, 7.0, 1.2, 2.3, 26.8, { vidrio: OSC, marco: MAR, nx: 2 });

  // ---------- left side wall ----------
  caja(0.35, 0.6, 4.05, 12.2, 2.4, ZB, 'ladrillo', BR);
  for (const y of [9.45, 6.75, 4.2]) {
    ventana('izq', 4.6, 6.6, y, y + 1.3, 0.35, { vidrio: OSC, marco: MAR, nx: 2 });
    if (y > 5) {
      caja(0.02, 0.36, y - 0.9, y - 0.05, 4.4, 7.6, 'concreto', CR);
      bajo(0.02, 0.36, 4.4, 7.6, y - 0.9, 'concreto', 0x99927f);
    }
  }

  // ---------- back ----------
  pano('fondo', 0.4, 25.0, 0, 11.8, ZB + 0.02, 'ladrillo', BR2);
  caja(0.4, 25.0, 11.8, 12.1, ZB - 0.2, ZB + 0.03, 'ladrillo', BR);
  caja(8.0, 17.0, 0, 11.8, ZB, 15.4, 'ladrillo', BR2);
  techo(8.0, 17.0, ZB, 15.4, 11.83, 'concreto', ROOF);
  caja(8.0, 17.0, 11.8, 12.1, 15.2, 15.4, 'ladrillo', BR);
  caja(8.0, 8.2, 11.8, 12.1, ZB, 15.2, 'ladrillo', BR);
  caja(16.8, 17.0, 11.8, 12.1, ZB, 15.2, 'ladrillo', BR);
  for (const y of [1.1, 4.2, 6.8, 9.5]) {
    for (const [a, b] of [[1.6, 3.6], [5.0, 7.0], [18.4, 20.4], [21.8, 23.8]])
      ventana('fondo', a, b, y, y + 1.3, ZB + 0.02, { vidrio: OSC, marco: MAR, nx: 2 });
    for (const [a, b] of [[8.8, 10.8], [11.5, 13.5], [14.2, 16.2]])
      ventana('fondo', a, b, y, y + 1.3, 15.4, { vidrio: OSC, marco: MAR, nx: 2 });
  }

  // ---------- roof: low stair head, skylight ----------
  caja(11.2, 14.4, 11.8, 12.75, 7.0, 10.0, 'ladrillo', BR2);
  techo(11.1, 14.5, 6.9, 10.1, 12.78, 'concreto', ROOF);
  caja(19.5, 21.0, 11.8, 12.2, 6.0, 7.5, 'concreto', 0x8f8a80);
  techo(19.6, 20.9, 6.1, 7.4, 12.22, 'vidrio', 0x5e6c74);
}
