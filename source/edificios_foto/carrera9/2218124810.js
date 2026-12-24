export const medidas = { ancho: 26.7, fondo: 14.1, alto: 15.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3503f, BR2 = 0x964838, FAS = 0x4b4541, SOF = 0x3a322e;
  const MAR = 0x3b2f28, VID = 0x4a5052, VOS = 0x2b2f31, CLA = 0x8b9190, ZOC = 0x40332e;
  const YB = 3.1, YT = 12.2, ZF = 13.8;
  const filas = [[4.25, 6.0], [7.0, 8.75], [9.7, 11.4]];

  // ---------- helpers for oblique walls (outside is to the left of travel) ----------
  function franja(P, Q, t0, t1, y0, y1, off, mat, col){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * off, nz = -dx / L * off;
    const ax = P[0] + dx * t0 / L + nx, az = P[1] + dz * t0 / L + nz;
    const bx = P[0] + dx * t1 / L + nx, bz = P[1] + dz * t1 / L + nz;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
  }
  function largo(P, Q){
    return Math.sqrt((Q[0] - P[0]) * (Q[0] - P[0]) + (Q[1] - P[1]) * (Q[1] - P[1]));
  }
  function vent(P, Q, t0, t1, y0, y1, cortes, vidrio){
    const g = 0.07;
    franja(P, Q, t0, t1, y0, y1, 0.03, 'vidrio', vidrio);
    franja(P, Q, t0, t1, y0, y0 + g, 0.06, 'metal', MAR);
    franja(P, Q, t0, t1, y1 - g, y1, 0.06, 'metal', MAR);
    franja(P, Q, t0, t0 + g, y0, y1, 0.06, 'metal', MAR);
    franja(P, Q, t1 - g, t1, y0, y1, 0.06, 'metal', MAR);
    for (const c of cortes) {
      const t = t0 + (t1 - t0) * c;
      franja(P, Q, t - 0.035, t + 0.035, y0, y1, 0.06, 'metal', MAR);
    }
  }
  function alero(ext, inn, y0, y1){
    for (let i = 0; i < ext.length - 1; i++) {
      const a = ext[i], b = ext[i + 1], c = inn[i + 1], d = inn[i];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'concreto', FAS);
      cuad([d[0], y0, d[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], 'concreto', FAS);
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0, c[1]], [d[0], y0, d[1]], 'liso', SOF);
      cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], 'concreto', FAS);
    }
    for (const k of [0, ext.length - 1]) {
      const a = ext[k], d = inn[k];
      cuad([a[0], y0, a[1]], [d[0], y0, d[1]], [d[0], y1, d[1]], [a[0], y1, a[1]], 'concreto', FAS);
    }
  }

  // ---------- upper brick body: stepped front ----------
  const F = [
    [0.35, 0.4], [3.7, 1.65],
    [3.7, 2.25], [5.5, 2.25],
    [5.5, 2.87], [7.1, 2.87],
    [7.1, 3.48], [8.7, 3.48],
    [9.4, 4.1], [9.4, 4.45], [11.2, 4.45],
    [11.2, 5.1], [12.9, 5.1],
    [17.1, 6.72], [17.7, 7.2], [18.7, 8.0],
    [21.2, 8.32], [21.5, 8.8], [24.3, 9.6]
  ];
  const BL = [1.0, ZF], BD = [24.3, ZF];
  const contorno = [BL].concat(F, [BD]);
  for (let i = 0; i < contorno.length - 1; i++) {
    franja(contorno[i], contorno[i + 1], 0, largo(contorno[i], contorno[i + 1]), YB, YT, 0, 'ladrillo', BR);
  }
  pano('fondo', 1.0, 24.3, YB, YT, ZF, 'ladrillo', BR2);
  for (let i = 0; i < F.length - 1; i++) {
    const a = F[i], b = F[i + 1];
    if (b[0] - a[0] < 0.01) continue;
    const xa = i === 0 ? 1.0 : a[0];
    cuad([a[0], YB, a[1]], [b[0], YB, b[1]], [b[0], YB, ZF], [xa, YB, ZF], 'liso', SOF);
    cuad([a[0], YT, a[1]], [b[0], YT, b[1]], [b[0], YT, ZF], [xa, YT, ZF], 'concreto', 0x77706a);
  }

  // ---------- windows of the three upper floors ----------
  filas.forEach((f, n) => {
    const y0 = f[0], y1 = f[1];
    const v = n === 0 ? VID : CLA;
    const op = { vidrio: v, marco: MAR, nx: 1, ny: 1 };
    ventana('frente', 3.75, 5.45, y0, y1, 2.25, { vidrio: v, marco: MAR });
    caja(4.02, 4.09, y0, y1, 2.18, 2.25, 'metal', MAR);
    ventana('frente', 5.55, 7.05, y0, y1, 2.87, op);
    ventana('frente', 7.15, 8.65, y0, y1, 3.48, op);
    caja(7.45, 7.52, y0, y1, 3.41, 3.48, 'metal', MAR);
    ventana('frente', 9.45, 11.15, y0, y1, 4.45, op);
    ventana('frente', 11.25, 12.85, y0, y1, 5.1, op);
    // glass wrapping round the steps
    ventana('der', 2.28, 2.84, y0, y1, 5.5, { vidrio: VOS, marco: MAR });
    ventana('der', 2.9, 3.45, y0, y1, 7.1, { vidrio: VOS, marco: MAR });
    ventana('der', 4.48, 5.07, y0, y1, 11.2, { vidrio: VOS, marco: MAR });
    vent([8.7, 3.48], [9.4, 4.1], 0.04, 0.9, y0, y1, [], VOS);
    // long ribbon and its angled end pane
    const R0 = [12.9, 5.1], R1 = [17.1, 6.72], R2 = [17.7, 7.2];
    vent(R0, R1, 0.08, largo(R0, R1) - 0.02, y0, y1, [0.07, 0.4, 0.78, 0.86], VOS);
    vent(R1, R2, 0.02, largo(R1, R2) - 0.04, y0, y1, [], VOS);
    // right bay
    const B0 = [18.7, 8.0], B1 = [21.2, 8.32], B2 = [21.5, 8.8];
    vent(B0, B1, 0.08, largo(B0, B1), y0, y1, [0.18], n === 0 ? VOS : 0x7d857f);
    vent(B1, B2, 0, largo(B1, B2) - 0.04, y0, y1, [], VOS);
    // left side: t is measured from the back corner
    const L0 = BL, L1 = F[0];
    vent(L0, L1, 0.3, 3.1, y0, y1, [0.5], VID);
    vent(L0, L1, 3.3, 6.0, y0, y1, [0.5], n === 0 ? VOS : VID);
    vent(L0, L1, 6.2, 7.8, y1 - 0.5, y1, [0.5], VOS);
    vent(L0, L1, 8.0, 9.7, y1 - 0.5, y1, [0.5], VOS);
    vent(L0, L1, 10.5, 11.4, y0, y1, [], 0x6d7a7a);
    // right side: narrow slit
    ventana('der', 10.7, 11.05, y0, y1, 24.3, { vidrio: VID, marco: MAR, grosor: 0.05 });
    // back (inferred)
    rejilla(1.6, 23.7, y0, y1, 7, 1, (a0, a1, b0, b1, i) => {
      if (i === 3) ventana('fondo', a0 + 1.0, a1 - 1.0, b0 + 0.6, b1, ZF, { vidrio: VOS, marco: MAR });
      else ventana('fondo', a0 + 0.45, a1 - 0.45, b0, b1, ZF, { vidrio: VID, marco: MAR, nx: 2 });
    });
  });

  // ---------- dark eaves ----------
  alero([[0.72, 14.0], [0.08, 0.14], [5.5, 2.19]], [[1.3, 13.7], [0.65, 0.85], [5.5, 2.75]], 11.55, 12.5);
  alero([[17.1, 6.67], [24.65, 9.6], [24.65, 13.95]], [[17.1, 7.5], [24.0, 10.1], [24.0, 13.7]], 11.55, 12.5);

  // ---------- top floor: stepped attic volumes ----------
  caja(5.5, 9.4, YT, 13.5, 4.9, 13.0, 'ladrillo', BR);
  caja(5.3, 9.4, 13.5, 14.0, 4.5, 13.2, 'concreto', FAS);
  ventana('frente', 7.3, 9.1, 12.35, 13.4, 4.9, { vidrio: VID, marco: MAR, nx: 2 });
  caja(9.4, 11.2, YT, 14.3, 4.45, 13.0, 'ladrillo', BR);
  caja(11.2, 12.9, YT, 14.3, 5.1, 13.0, 'ladrillo', BR);
  ventana('frente', 9.45, 11.15, 12.5, 14.05, 4.45, { vidrio: CLA, marco: MAR });
  caja(9.8, 9.87, 12.5, 14.05, 4.38, 4.45, 'metal', MAR);
  ventana('frente', 11.25, 12.85, 12.5, 14.05, 5.1, { vidrio: CLA, marco: MAR });
  ventana('der', 4.48, 5.07, 12.5, 14.05, 11.2, { vidrio: VOS, marco: MAR });
  alero([[9.2, 3.75], [12.95, 5.1]], [[9.2, 4.7], [12.95, 5.4]], 14.1, 14.75);
  caja(12.9, 17.5, YT, 13.6, 7.7, 13.0, 'ladrillo', BR);
  caja(12.9, 17.7, 13.6, 14.1, 7.3, 13.2, 'concreto', FAS);
  ventana('frente', 13.3, 16.9, 12.4, 13.5, 7.7, { vidrio: VOS, marco: MAR, nx: 3 });
  ventana('fondo', 6.2, 8.6, 12.4, 13.4, 13.0, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('fondo', 13.6, 16.6, 12.4, 13.4, 13.0, { vidrio: VID, marco: MAR, nx: 2 });
  // low brick gable over the right end
  inclinado(17.5, 24.0, YT, 9.9, 13.5, 11.7, 'ladrillo', BR2);
  inclinado(17.5, 24.0, YT, 13.7, 13.5, 11.9, 'ladrillo', BR2);
  techo(17.5, 24.0, 11.7, 11.9, 13.5, 'ladrillo', BR2);
  cuad([24.0, YT, 9.9], [24.0, YT, 13.7], [24.0, 13.5, 11.9], [24.0, 13.5, 11.7], 'ladrillo', BR);
  cuad([17.5, YT, 9.9], [17.5, YT, 13.7], [17.5, 13.5, 11.9], [17.5, 13.5, 11.7], 'ladrillo', BR);
  // water tank / stair tower
  caja(21.7, 23.6, YT, 13.9, 12.2, 13.6, 'ladrillo', BR2);
  caja(21.5, 23.8, 13.9, 15.5, 12.0, 13.75, 'ladrillo', BR);

  // ---------- ground floor, recessed below the brick body ----------
  const locales = [
    [1.1, 3.6, 1.75], [3.6, 7.1, 3.3], [7.1, 11.2, 4.7], [11.2, 14.6, 5.85],
    [14.6, 17.9, 7.3], [17.9, 19.9, 8.3], [19.9, 24.4, 9.7], [24.4, 26.4, 10.35]
  ];
  for (const l of locales) caja(l[0], l[1], 0, YB, l[2], 13.7, 'liso', ZOC);
  caja(0.5, 1.4, 0, YB, 0.8, 1.75, 'liso', 0x3b302c);

  // corner entrance
  ventana('frente', 1.5, 2.45, 0.5, 2.9, 1.75, { vidrio: VOS, marco: MAR, nx: 4 });
  ventana('frente', 2.55, 3.5, 0.05, 2.9, 1.75, { vidrio: 0x191a1b, marco: MAR });

  // Coffi-Pan
  ventana('frente', 3.7, 5.3, 0.65, 2.45, 3.3, { vidrio: VOS, marco: MAR, nx: 2 });
  ventana('frente', 5.3, 7.0, 0.65, 2.45, 3.3, { vidrio: VID, marco: MAR, nx: 2 });
  pano('frente', 5.4, 6.12, 0.75, 2.2, 3.22, 'liso', 0x8dc52f);
  pano('frente', 6.18, 6.92, 0.75, 2.2, 3.22, 'liso', 0xb9d84a);
  pano('frente', 5.5, 6.02, 1.0, 1.35, 3.2, 'liso', 0x3f7a2a);
  pano('frente', 5.5, 6.02, 1.55, 1.8, 3.2, 'liso', 0xe3e6b0);
  pano('frente', 6.35, 6.75, 1.2, 1.6, 3.2, 'liso', 0x35402a);
  caja(3.65, 7.05, 2.5, 3.05, 3.18, 3.3, 'liso', 0x8a6a4c);
  aviso('frente', 3.7, 6.2, 2.53, 3.02, 3.16, 'COFFI-PAN', { fondo: 0xa88a66, tinta: 0xb3261c });

  // same shop on the left side
  caja(1.0, 1.1, 2.5, 3.05, 2.2, 6.6, 'liso', 0x8a6a4c);
  aviso('izq', 2.3, 6.5, 2.53, 3.02, 0.98, 'COFFI-PAN', { fondo: 0xa88a66, tinta: 0xb3261c });
  ventana('izq', 2.0, 4.3, 0.6, 2.45, 1.1, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('izq', 4.5, 6.8, 0.6, 2.45, 1.1, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('izq', 7.4, 9.9, 0.6, 2.8, 1.1, { vidrio: VOS, marco: MAR, nx: 3 });
  ventana('izq', 10.4, 13.2, 0.6, 2.8, 1.1, { vidrio: VOS, marco: MAR, nx: 3 });

  // grilled entrance
  ventana('frente', 7.2, 9.1, 0.5, 2.95, 4.7, { vidrio: VOS, marco: MAR, nx: 2 });
  ventana('frente', 9.2, 11.1, 0.1, 2.95, 4.7, { vidrio: 0x1d1d1d, marco: MAR, nx: 2 });
  for (let i = 0; i < 20; i++) {
    const x = 7.25 + i * 0.2;
    caja(x, x + 0.035, 0.1, 3.0, 4.58, 4.62, 'metal', 0x2f2723);
  }
  caja(7.2, 11.15, 0.55, 0.61, 4.57, 4.7, 'metal', 0x2f2723);
  caja(7.2, 11.15, 2.45, 2.51, 4.57, 4.7, 'metal', 0x2f2723);

  // dark glazed shop
  ventana('frente', 11.3, 13.4, 0.55, 2.95, 5.85, { vidrio: VOS, marco: MAR, nx: 2 });
  ventana('frente', 13.5, 14.5, 0.05, 2.6, 5.85, { vidrio: 0x1b1a20, marco: MAR });
  caja(13.0, 14.55, 2.66, 2.98, 5.76, 5.85, 'liso', 0x9b7a1c);

  // pink shop with grille
  ventana('frente', 14.7, 17.8, 0.55, 2.95, 7.3, { vidrio: 0xa8508f, marco: MAR, nx: 3 });
  pano('frente', 14.8, 15.7, 0.65, 2.85, 7.22, 'liso', 0xb8638f);
  pano('frente', 16.1, 16.9, 2.55, 2.7, 7.21, 'liso', 0xff5fa8);
  for (let i = 0; i < 11; i++) {
    const x = 15.85 + i * 0.19;
    caja(x, x + 0.03, 0.1, 2.5, 7.17, 7.21, 'metal', 0x6b5a48);
  }
  caja(15.8, 17.85, 0.5, 0.56, 7.16, 7.3, 'metal', 0x6b5a48);
  caja(15.8, 17.85, 2.45, 2.51, 7.16, 7.3, 'metal', 0x6b5a48);

  // yellow door
  caja(18.1, 19.5, 0.05, 2.6, 8.2, 8.3, 'metal', 0x17171a);
  pano('frente', 18.22, 19.38, 0.17, 2.48, 8.18, 'liso', 0xe0a32c);
  for (let i = 1; i < 8; i++) {
    pano('frente', 18.22, 19.38, 0.17 + i * 0.29, 0.19 + i * 0.29, 8.17, 'liso', 0xa87418);
  }
  aviso('frente', 18.3, 19.3, 1.72, 2.1, 8.15, 'Peludos Boutique', { fondo: 0xe0a32c, tinta: 0x17171a });
  aviso('frente', 18.3, 19.3, 1.2, 1.45, 8.15, 'EL SEGUNDO HOGAR', { fondo: 0xe0a32c, tinta: 0x17171a });
  aviso('frente', 18.3, 19.3, 0.92, 1.17, 8.15, 'DE TUS MASCOTAS', { fondo: 0xe0a32c, tinta: 0x17171a });
  ventana('frente', 18.1, 19.5, 2.65, 3.0, 8.3, { vidrio: VOS, marco: MAR, nx: 3 });

  // Peludos Boutique
  caja(19.95, 24.4, 2.5, 3.08, 9.55, 9.7, 'liso', 0xb7b0a6);
  aviso('frente', 20.0, 23.5, 2.53, 3.05, 9.53, 'Peludos Boutique', { fondo: 0xb7b0a6, tinta: 0x111111 });
  pano('frente', 23.68, 23.9, 2.75, 2.95, 9.53, 'liso', 0xc6283a);
  pano('frente', 23.88, 24.1, 2.75, 2.95, 9.53, 'liso', 0xc6283a);
  pano('frente', 23.77, 24.01, 2.63, 2.78, 9.53, 'liso', 0xc6283a);
  ventana('frente', 20.0, 22.8, 0.65, 2.48, 9.7, { vidrio: VID, marco: 0x5b4a3a, nx: 2 });
  ventana('frente', 22.85, 24.35, 0.65, 2.48, 9.7, { vidrio: VID, marco: 0x5b4a3a });
  function huella(x, y, s, z, c){
    pano('frente', x - s * 0.5, x + s * 0.5, y, y + s * 0.65, z, 'liso', c);
    for (let k = 0; k < 4; k++) {
      const cx = x + (k - 1.5) * s * 0.42;
      const cy = y + s * (k === 0 || k === 3 ? 0.7 : 0.95);
      pano('frente', cx - s * 0.14, cx + s * 0.14, cy, cy + s * 0.35, z, 'liso', c);
    }
  }
  const tonos = [0x3f78b5, 0xe8e6e0, 0x7d8a5a, 0xd9634f, 0xe8e6e0, 0x3f78b5];
  for (let i = 0; i < 6; i++) huella(20.3 + i * 0.44, 0.8 + (i % 2) * 0.07, 0.17 + i * 0.015, 9.61, tonos[i]);
  huella(23.2, 0.8, 0.32, 9.61, 0x3f78b5);
  huella(23.95, 0.8, 0.3, 9.61, 0xd9634f);
  huella(23.35, 1.5, 0.3, 9.61, 0x7d8a5a);
  huella(24.0, 1.55, 0.3, 9.61, 0xe8e6e0);

  // yellow decorated panel and dark tiled end
  caja(24.42, 25.6, 0.6, 3.05, 10.29, 10.35, 'liso', 0xe2ad3c);
  for (let i = 1; i < 7; i++) {
    pano('frente', 24.42, 25.6, 0.6 + i * 0.35, 0.62 + i * 0.35, 10.28, 'liso', 0xa87418);
  }
  pano('frente', 24.75, 25.25, 0.8, 2.3, 10.27, 'vidrio', VOS);
  huella(24.8, 2.55, 0.26, 10.26, 0x5a3a28);
  huella(25.3, 2.5, 0.26, 10.26, 0xb0705a);

  // low annex roof in brick tile at the right end
  cuad([24.3, YB, 9.65], [26.55, YB, 10.32], [25.9, 4.4, 11.6], [24.3, 4.4, 11.2], 'ladrillo', 0xa85a48);
  cuad([26.55, YB, 10.32], [26.55, YB, 13.8], [25.9, 4.4, 13.8], [25.9, 4.4, 11.6], 'ladrillo', 0xa85a48);
  cuad([24.3, 4.4, 11.2], [25.9, 4.4, 11.6], [25.9, 4.4, 13.8], [24.3, 4.4, 13.8], 'ladrillo', BR2);
  cuad([24.3, YB, 13.8], [26.55, YB, 13.8], [25.9, 4.4, 13.8], [24.3, 4.4, 13.8], 'ladrillo', BR2);
  cuad([24.3, YB, 9.65], [26.55, YB, 10.32], [26.55, YB, 13.8], [24.3, YB, 13.8], 'liso', SOF);

  // back ground floor (inferred)
  ventana('fondo', 3.0, 5.0, 1.0, 2.6, 13.7, { vidrio: VOS, marco: MAR, nx: 2 });
  ventana('fondo', 8.0, 10.0, 1.0, 2.6, 13.7, { vidrio: VOS, marco: MAR, nx: 2 });
  caja(12.2, 13.3, 0, 2.3, 13.7, 13.76, 'metal', 0x4a3f38);
  ventana('fondo', 16.0, 18.0, 1.0, 2.6, 13.7, { vidrio: VOS, marco: MAR, nx: 2 });
  ventana('fondo', 21.0, 23.0, 1.0, 2.6, 13.7, { vidrio: VOS, marco: MAR, nx: 2 });
}
