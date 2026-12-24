export const medidas = { ancho: 13.5, fondo: 22.0, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.4, WING = 9.9, ZM = 14, ZB = 21.85;
  const BLANCO = 0xeceae6, BLANCO2 = 0xdcdbd7, LADR = 0x4b5162, LADR2 = 0x3a3f4d;
  const MURO = 0xc9c7c1, NEGRO = 0x1d1e21, MARCO = 0xf2f2ef;
  const VID = 0x8fa3ad, CORT = 0xd3d9da, OSC = 0x3b474f, GRIS = 0x6c6d6e;

  // ---------- main volumes ----------
  caja(0, W, 0, 10.9, 0.9, ZM, 'concreto', MURO);
  caja(0, WING, 0, 10.9, ZM, ZB, 'concreto', MURO);
  techo(0.1, W - 0.1, 0.9, ZM - 0.1, 10.93, 'concreto', 0x85837e);
  techo(0.1, WING - 0.1, ZM - 0.1, ZB - 0.1, 10.93, 'concreto', 0x85837e);
  // low parapets around the roof
  caja(0, 0.15, 10.9, 11.15, 0.9, ZB, 'liso', BLANCO2);
  caja(W - 0.15, W, 10.9, 11.15, 0.9, ZM, 'liso', BLANCO2);
  caja(WING, W, 10.9, 11.15, ZM - 0.15, ZM, 'liso', BLANCO2);
  caja(WING - 0.15, WING, 10.9, 11.15, ZM, ZB, 'liso', BLANCO2);
  caja(0, WING, 10.9, 11.15, ZB - 0.15, ZB, 'liso', BLANCO2);

  // ---------- front layer, upper floors ----------
  caja(1.2, 13.05, 2.4, 10.1, 0, 0.9, 'liso', BLANCO);
  caja(13.05, W, 0, 10.1, 0, 0.9, 'ladrillo', LADR2);
  caja(0, 0.2, 0, 10.1, 0, 0.9, 'liso', BLANCO);
  caja(0, W, 10.1, 11.08, -0.1, 0.9, 'liso', BLANCO);
  caja(0, W, 11.08, 11.17, -0.14, 0.95, 'metal', 0x55585c);
  // white horizontal slab bands
  caja(0, 13.05, 7.65, 8.05, -0.1, 0.9, 'liso', BLANCO);
  caja(0, 13.05, 5.1, 5.5, -0.1, 0.9, 'liso', BLANCO);
  caja(0, 13.05, 2.4, 3.25, -0.06, 0.9, 'liso', BLANCO);

  const pisos = [[3.25, 5.1], [5.5, 7.65], [8.05, 10.1]];
  pisos.forEach(([b, t], k) => {
    // recessed brick bay at the left end
    pano('frente', 0.2, 1.2, b, t, 0.88, 'ladrillo', LADR2);
    pano('izq', 0, 0.9, b, t, 1.185, 'ladrillo', LADR);
    // brick panels
    pano('frente', 1.2, 1.6, b, t, -0.02, 'ladrillo', LADR);
    pano('frente', 3.65, 5.1, b, t, -0.02, 'ladrillo', LADR);
    pano('frente', 6.75, 8.25, b, t, -0.02, 'ladrillo', LADR);
    // window bays: white, slightly projecting
    const v0 = k === 0 ? 3.4 : b + 0.6, v1 = t - 0.12;
    caja(1.6, 3.65, b, t, -0.09, 0, 'liso', BLANCO);
    caja(5.1, 6.75, b, t, -0.09, 0, 'liso', BLANCO);
    const tr = v1 - 0.36;
    ventana('frente', 1.68, 2.1, v0, tr, -0.09, {vidrio: CORT, marco: MARCO, grosor: 0.05});
    ventana('frente', 2.1, 3.15, v0, tr, -0.09, {vidrio: k === 2 ? VID : CORT, marco: MARCO, grosor: 0.05});
    ventana('frente', 3.15, 3.57, v0, tr, -0.09, {vidrio: CORT, marco: MARCO, grosor: 0.05});
    ventana('frente', 1.68, 3.57, tr, v1, -0.09, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: k === 0 ? 8 : 3});
    caja(1.6, 3.65, v0 - 0.08, v0, -0.17, -0.05, 'liso', BLANCO2);
    ventana('frente', 5.17, 5.6, v0, tr, -0.09, {vidrio: CORT, marco: MARCO, grosor: 0.05});
    ventana('frente', 5.6, 6.68, v0, tr, -0.09, {vidrio: k === 0 ? VID : 0xe2e5e4, marco: MARCO, grosor: 0.05});
    ventana('frente', 5.17, 6.68, tr, v1, -0.09, {vidrio: k === 0 ? VID : 0xe2e5e4, marco: MARCO, grosor: 0.05, nx: k === 0 ? 7 : 2});
    caja(5.1, 6.75, v0 - 0.08, v0, -0.17, -0.05, 'liso', BLANCO2);
  });

  // ---------- projecting balcony block on the right ----------
  const B0 = 8.25, B1 = 13.1, PZ = -0.55;
  const antepecho = (y0, y1) => {
    caja(B0, B1, y0, y1, PZ, 0, 'liso', BLANCO);
    for (let x = B0 + 0.14; x < B1 - 0.05; x += 0.155)
      pano('frente', x, x + 0.025, y0 + 0.05, y1 - 0.08, PZ - 0.012, 'liso', 0xc6c6c3);
    caja(B0 - 0.03, B1 + 0.03, y1 - 0.07, y1, PZ - 0.04, 0, 'liso', BLANCO);
  };
  [[8.15, 8.88, 10.22], [5.6, 6.3, 7.72]].forEach(([a, b, c], k) => {
    antepecho(a, b);
    caja(B0 + 0.05, B1 - 0.05, b, c, PZ + 0.06, 0, 'liso', BLANCO2);
    caja(B0, B1, c, c + 0.12, PZ, 0, 'liso', BLANCO);
    ventana('frente', B0 + 0.07, 10.55, b, c, PZ + 0.06, {vidrio: k ? 0xa9b7bb : 0xb9c6c9, marco: MARCO, grosor: 0.06, nx: 3});
    caja(10.55, 10.95, b, c, PZ + 0.02, 0, 'liso', BLANCO);
    ventana('frente', 10.95, B1 - 0.07, b, c, PZ + 0.06, {vidrio: 0x66757d, marco: MARCO, grosor: 0.06, nx: 2});
    ventana('izq', PZ + 0.1, -0.02, b, c, B0 + 0.05, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03});
    ventana('der', PZ + 0.1, -0.02, b, c, B1 - 0.05, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03});
    // small spotlights under the balcony lip
    [9.0, 12.2].forEach(x => caja(x, x + 0.12, a - 0.08, a, PZ + 0.02, PZ + 0.16, 'metal', NEGRO));
  });
  // second floor: small deep-set windows over a solid parapet
  antepecho(3.62, 4.36);
  pano('frente', B0, 13.05, 4.36, 5.1, -0.015, 'liso', 0xc9c5bb);
  ventana('frente', 8.4, 9.35, 4.38, 5.05, -0.02, {vidrio: 0x7b7264, marco: 0x8a7d69, nx: 2});
  [9.6, 10.65, 11.75].forEach(x =>
    ventana('frente', x, x + (x > 11 ? 1.1 : 0.7), 4.42, 5.02, -0.02, {vidrio: OSC, marco: 0x4a443c, grosor: 0.06, nx: x > 11 ? 2 : 1}));
  // ribbed fascia over the shops
  antepecho(2.45, 3.5);

  // ---------- ground floor ----------
  caja(2.9, 3.9, 0, 2.4, 0, 0.9, 'liso', BLANCO);
  caja(5.45, 5.7, 0, 2.4, 0, 0.9, 'liso', BLANCO);
  caja(0.2, 0.32, 0, 2.4, 0, 0.9, 'liso', BLANCO);

  // left premises: red wall behind dark bars, "for rent" banner
  pano('frente', 0.32, 2.9, 0, 0.95, 0.88, 'liso', 0xa5322b);
  ventana('frente', 0.4, 2.85, 0.95, 2.35, 0.88, {vidrio: 0x33302f, marco: 0x5a4238, nx: 4});
  caja(0.32, 2.9, 0, 0.25, 0.08, 0.25, 'concreto', 0xb9b5ad);
  baranda('frente', 0.32, 2.9, 0.25, 0.15, {alto: 2.13, color: 0x3c302c, cada: 0.14});
  caja(0.32, 2.9, 1.25, 1.3, 0.12, 0.18, 'metal', 0x3c302c);
  caja(0.35, 1.45, 1.05, 1.7, 0.08, 0.16, 'liso', 0xf3f1ee);
  aviso('frente', 0.35, 1.45, 1.05, 1.7, 0.07, 'ARRIENDO LOCAL', {fondo: 0xf3f1ee, tinta: 0xc02a26});

  // residential entrance with a white gate
  pano('frente', 3.9, 5.45, 0, 2.4, 0.88, 'liso', 0x9a8c78);
  ventana('frente', 4.2, 5.2, 0.05, 2.25, 0.87, {vidrio: 0x5c5548, marco: 0xd8d2c6, nx: 2, ny: 3});
  baranda('frente', 3.9, 5.45, 0, 0.12, {alto: 1.8, color: 0xf4f4f1, cada: 0.13});
  caja(3.9, 5.45, 0.8, 0.86, 0.09, 0.16, 'metal', 0xf4f4f1);
  caja(4.65, 4.71, 0, 1.85, 0.08, 0.16, 'metal', 0xf4f4f1);

  // jewellery shop
  caja(5.7, 11.05, 0, 2.4, 0.3, 0.9, 'liso', BLANCO);
  caja(5.7, 9.25, 0, 0.18, 0.2, 0.3, 'liso', 0x3f8a55);
  ventana('frente', 5.78, 6.95, 0.25, 2.3, 0.3, {vidrio: 0x93aaa6, marco: MARCO, ny: 3});
  ventana('frente', 7.0, 8.4, 0.18, 2.3, 0.3, {vidrio: 0xa8bab7, marco: MARCO, nx: 2});
  ventana('frente', 8.45, 9.2, 0.25, 2.3, 0.3, {vidrio: 0x93aaa6, marco: MARCO, ny: 3});
  pano('frente', 5.85, 6.88, 0.3, 0.5, 0.225, 'liso', 0x3f8a55);
  pano('frente', 8.52, 9.13, 0.3, 0.5, 0.225, 'liso', 0x3f8a55);
  caja(5.6, 8.24, 2.28, 2.85, -0.4, 0, 'liso', 0xf0efec);
  aviso('frente', 5.65, 8.2, 2.32, 2.81, -0.415, 'Joyería Esterlina', {fondo: 0xf0efec, tinta: 0x8b8d88});
  // dark stone strip and hanging black sign
  pano('frente', 3.65, 5.2, 2.87, 3.25, -0.075, 'ladrillo', 0x25272c);
  caja(5.2, 6.55, 2.9, 3.5, -0.5, 0, 'liso', NEGRO);
  aviso('frente', 5.22, 6.53, 3.2, 3.48, -0.515, 'JOYERÍA', {fondo: NEGRO, tinta: 0xdff0df});
  aviso('frente', 5.22, 6.53, 2.92, 3.2, -0.515, 'RELOJERÍA', {fondo: NEGRO, tinta: 0xdff0df});
  aviso('izq', -0.48, -0.03, 2.95, 3.45, 5.185, 'JOYERÍA', {fondo: NEGRO, tinta: 0xdff0df});

  // elliptical signs made of horizontal slices
  const ovalo = (cx, cy, rx, ry, z, color) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = -1.5 + 3 * i / n, b = -1.5 + 3 * (i + 1) / n;
      const xa = rx * Math.cos(a), xb = rx * Math.cos(b);
      const ya = cy + ry * Math.sin(a), yb = cy + ry * Math.sin(b);
      cuad([cx - xa, ya, z], [cx + xa, ya, z], [cx + xb, yb, z], [cx - xb, yb, z], 'liso', color);
    }
  };
  caja(7.1, 7.7, 2.85, 3.55, -0.42, 0, 'liso', 0xe4e3df);
  ovalo(7.4, 3.25, 0.47, 0.47, -0.435, 0xf5f4f0);

  // black panel of the neighbouring studio
  caja(9.3, 11.05, 0, 2.4, 0.2, 0.3, 'liso', 0x25272b);
  ventana('frente', 9.35, 9.6, 0.1, 2.3, 0.2, {vidrio: 0x30363b, marco: NEGRO, grosor: 0.04});
  aviso('frente', 9.8, 10.8, 1.35, 1.95, 0.185, 'Ce', {fondo: 0x25272b, tinta: 0xe9e9e6});
  aviso('frente', 9.7, 10.9, 1.08, 1.3, 0.185, 'CIELOCANTO', {fondo: 0x25272b, tinta: 0xe9e9e6});

  // cafe entrance
  pano('der', 0.2, 0.9, 0, 2.4, 11.065, 'liso', 0xd9c9a6);
  pano('frente', 11.05, 13.05, 0, 2.4, 0.89, 'liso', 0x6d4a36);
  ventana('frente', 11.12, 12.15, 0.05, 2.3, 0.88, {vidrio: 0x4d4238, marco: 0x2b2622, nx: 2});
  ventana('frente', 12.2, 13.0, 0.05, 2.3, 0.88, {vidrio: 0x6b5a48, marco: 0x2b2622});
  caja(12.15, 12.21, 0, 2.4, 0.1, 0.16, 'metal', 0xe6e6e3);

  // signs on the fascia
  ovalo(11.75, 3.0, 0.68, 0.36, PZ - 0.02, 0x2e5fae);
  ovalo(11.75, 3.0, 0.62, 0.31, PZ - 0.03, 0xf6f3ee);
  aviso('frente', 11.37, 12.13, 3.0, 3.23, PZ - 0.04, 'Dulce', {fondo: 0xf6f3ee, tinta: 0xd0242b});
  aviso('frente', 11.33, 12.17, 2.8, 3.0, PZ - 0.04, 'Leana mía', {fondo: 0xd0242b, tinta: 0xffffff});
  aviso('frente', 8.75, 9.35, 2.5, 2.72, PZ - 0.025, '71-23', {fondo: BLANCO, tinta: 0x2a2a2a});

  // ---------- roof: stepped stair/tank house with antennas ----------
  caja(6.4, 10.1, 10.9, 12.95, 4, 7.6, 'liso', BLANCO);
  caja(6.32, 10.18, 12.95, 13.05, 3.92, 7.68, 'liso', BLANCO2);
  caja(7.0, 9.5, 13.05, 13.65, 4.2, 7.2, 'liso', BLANCO);
  caja(6.93, 9.57, 13.65, 13.75, 4.13, 7.27, 'liso', BLANCO2);
  pano('frente', 7.3, 8.15, 13.15, 13.58, 4.18, 'ladrillo', 0xc4aa9d);
  pano('frente', 8.35, 9.2, 13.15, 13.58, 4.18, 'ladrillo', 0xc4aa9d);
  ventana('der', 5, 6.2, 11.6, 12.5, 10.1, {vidrio: OSC, marco: BLANCO2, nx: 2});
  // antenna frame: posts, two rails and panel antennas
  [4.5, 6.6].forEach((z, f) => {
    caja(7.05, 9.45, 14.2, 14.26, z, z + 0.06, 'metal', 0xb9bcbd);
    caja(7.05, 9.45, 14.85, 14.91, z, z + 0.06, 'metal', 0xb9bcbd);
    for (let i = 0; i < 6; i++) {
      const x = 7.1 + i * 0.45, h = 15.3 + ((i * 2 + f) % 3) * 0.17;
      caja(x, x + 0.06, 13.75, h, z, z + 0.06, 'metal', 0xb9bcbd);
      const y = 14.0 + ((i + f) % 3) * 0.15;
      caja(x - 0.07, x + 0.13, y, y + 1.35, z - 0.12, z + 0.01, 'liso', 0xf1f1ee);
      if (i % 2) caja(x - 0.05, x + 0.18, 13.95, 14.25, z + 0.05, z + 0.2, 'liso', 0xdededb);
    }
  });
  [7.05, 9.39].forEach(x => {
    caja(x, x + 0.06, 14.2, 14.26, 4.5, 6.66, 'metal', 0xb9bcbd);
    caja(x, x + 0.06, 14.85, 14.91, 4.5, 6.66, 'metal', 0xb9bcbd);
  });
  caja(9.3, 9.35, 13.75, 16.2, 5.2, 5.25, 'metal', 0x9a9d9f);
  caja(9.05, 9.6, 15.9, 15.94, 5.2, 5.25, 'metal', 0x9a9d9f);
  // TV aerial on the right
  caja(11.2, 11.25, 10.9, 14.3, 4.5, 4.55, 'metal', 0x8c8f91);
  for (let i = 0; i < 6; i++)
    caja(11.0 - 0.02 * i, 11.45 + 0.02 * i, 14.2 - i * 0.2, 14.23 - i * 0.2, 4.5, 4.55, 'metal', 0x8c8f91);
  // skylight and tank at the back
  caja(2.2, 4.6, 10.9, 11.4, 9, 11.4, 'liso', BLANCO2);
  techo(2.3, 4.5, 9.1, 11.3, 11.42, 'vidrio', VID);
  caja(5.5, 7.5, 10.9, 12.2, 17, 19, 'concreto', 0xa9a7a1);

  // ---------- sides and back ----------
  // slab lines on the party walls
  [2.85, 5.3, 7.85].forEach(y => {
    pano('izq', 0.9, ZB, y, y + 0.22, -0.0, 'liso', BLANCO2);
    caja(0, WING, y, y + 0.25, ZB, ZB + 0.05, 'liso', BLANCO2);
    pano('fondo', WING, W, y, y + 0.25, ZM + 0.015, 'liso', BLANCO2);
    pano('der', ZM, ZB, y, y + 0.25, WING + 0.015, 'liso', BLANCO2);
  });
  for (let k = 0; k < 4; k++) {
    const b = k === 0 ? 0.95 : 0.85 + 2.55 * k + 0.45, t = b + (k === 0 ? 1.4 : 1.25);
    [0.8, 3.2, 5.6, 7.9].forEach((x, i) =>
      ventana('fondo', x, x + (i === 3 ? 1.2 : 1.7), b, t, ZB, {vidrio: VID, marco: MARCO, nx: i === 3 ? 2 : 3}));
    ventana('fondo', 10.7, 12.7, b, t, ZM, {vidrio: VID, marco: MARCO, nx: 3});
    [15, 17.6, 19.9].forEach(z =>
      ventana('der', z, z + 1.3, b, t, WING, {vidrio: VID, marco: MARCO, nx: 2}));
  }
  caja(10.1, 10.6, 0, 2.1, ZM, ZM + 0.05, 'metal', GRIS);
}
