export const medidas = { ancho: 32.1, fondo: 52.3, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0x8b8576, GRIS = 0x3c3f43, LAD = 0xab7860, LADG = 0x8b8a7e, GRANATE = 0x6b2f38;
  const AMAR = 0xb99c66, ROSA = 0xb98084, BLANCO = 0xb4b2aa, CEM = 0x77736a, TEJA = 0x7c7d7b;
  const VID = 0x46525a, VOSC = 0x27302f, MARCO = 0x8d8c86, NEGRO = 0x1b1c1e;
  const R = 32.0;

  // ---------- FRONT BLOCK (3 storeys) ----------
  caja(19.7, R, 0, 8.7, 0.2, 7.6, 'concreto', BEIGE);
  caja(14.1, 19.7, 0, 8.7, 0.8, 7.6, 'concreto', BEIGE);
  // low gabled roof
  inclinado(14.1, R, 8.9, 0.8, 9.6, 3.3, 'metal', TEJA);
  inclinado(14.1, R, 9.6, 3.3, 8.7, 7.6, 'metal', TEJA);
  pano('frente', 14.1, R, 8.7, 8.9, 0.8, 'concreto', BEIGE);
  cuad([R, 8.7, 0.8], [R, 8.9, 0.8], [R, 9.6, 3.3], [R, 8.7, 7.6], 'concreto', 0xa3947a);
  cuad([14.1, 8.7, 0.8], [14.1, 8.9, 0.8], [14.1, 9.6, 3.3], [14.1, 8.7, 7.6], 'concreto', 0x9b968a);
  // sloping edge trims
  for (const [x, c] of [[14.07, GRANATE], [R + 0.03, 0x5d584f]]) {
    cuad([x, 8.77, 0.8], [x, 8.93, 0.8], [x, 9.63, 3.3], [x, 9.47, 3.3], 'liso', c);
    cuad([x, 9.47, 3.3], [x, 9.63, 3.3], [x, 8.73, 7.6], [x, 8.57, 7.6], 'liso', c);
  }

  // upper facade: dark backing, projecting coloured bands
  pano('frente', 19.7, R, 3.2, 8.7, 0.18, 'liso', 0x55554f);
  caja(19.7, 31.6, 3.2, 4.5, -0.25, 0.2, 'concreto', BLANCO);
  caja(19.7, 31.6, 5.8, 7.1, -0.25, 0.2, 'liso', ROSA);
  caja(19.7, 31.6, 8.4, 9.45, -0.25, 0.2, 'liso', AMAR);
  caja(19.7, 31.6, 9.45, 9.5, -0.28, 0.22, 'metal', 0x6d5a40);
  caja(19.7, 31.6, 7.08, 7.13, -0.28, 0.2, 'metal', 0x7d5557);
  caja(19.7, 31.6, 4.48, 4.53, -0.28, 0.2, 'metal', 0x85837c);
  // panel joints and weathering stains
  for (let i = 1; i < 4; i++) {
    const x = 19.7 + i * 2.975;
    pano('frente', x - 0.015, x + 0.015, 3.2, 4.48, -0.26, 'liso', 0x77756e);
    pano('frente', x - 0.015, x + 0.015, 5.8, 7.08, -0.26, 'liso', 0x8c5f63);
    pano('frente', x - 0.015, x + 0.015, 8.4, 9.45, -0.26, 'liso', 0x856d45);
  }
  for (let i = 0; i < 14; i++) {
    const x = 20.1 + i * 0.82, h = 0.3 + ((i * 7) % 5) * 0.13;
    pano('frente', x, x + 0.1 + (i % 3) * 0.05, 9.45 - h, 9.45, -0.257, 'liso', 0x9c8152);
    pano('frente', x + 0.2, x + 0.27, 7.08 - h, 7.08, -0.257, 'liso', 0xa87278);
  }
  for (const [x, w, h] of [[23.0, 0.35, 0.8], [24.7, 0.3, 1.0], [25.8, 0.45, 0.7], [28.7, 0.2, 1.1], [30.2, 0.3, 0.7], [30.9, 0.35, 0.9]])
    cuad([x, 3.22, -0.258], [x + w, 3.22, -0.258], [x + w * 0.7, 3.22 + h, -0.258], [x + w * 0.35, 3.22 + h, -0.258], 'concreto', 0x85827b);

  // dark corner pilaster
  caja(31.55, R, 0, 8.95, -0.02, 0.5, 'concreto', GRIS);

  // two rows of 4 bays: fixed pane + narrow sash with transom
  const abiertos = [[0, 2], [0, 3], [1, 2], [1, 3]];
  for (let f = 0; f < 2; f++) {
    const y0 = f ? 7.13 : 4.53, y1 = f ? 8.4 : 5.8;
    for (let b = 0; b < 4; b++) {
      const a = 19.7 + b * 2.95;
      caja(a, a + 0.3, y0, y1, -0.08, 0.2, 'concreto', 0xa5a39b);
      ventana('frente', a + 0.32, a + 1.95, y0, y1, 0.15, {vidrio: VID, marco: MARCO});
      const s0 = a + 1.97, s1 = a + 2.9;
      ventana('frente', s0, s1, y1 - 0.36, y1, 0.15, {vidrio: VID, marco: MARCO, grosor: 0.05});
      const ab = abiertos.some(q => q[0] === f && q[1] === b);
      ventana('frente', s0, s1, y0, y1 - 0.36, 0.15, {vidrio: ab ? 0x101214 : VID, marco: MARCO, grosor: 0.05});
      if (ab) {
        const xe = b === 3 ? s1 + 0.2 : s1 - 0.12, ze = b === 3 ? -0.65 : -0.55;
        cuad([s1, y0 + 0.03, 0.1], [xe, y0 + 0.03, ze], [xe, y1 - 0.4, ze], [s1, y1 - 0.4, 0.1], 'metal', 0x9a9c9b);
      }
    }
  }

  // ground floor of the window section
  caja(19.7, 31.55, 0, 0.35, 0.14, 0.2, 'concreto', 0x45484a);
  ventana('frente', 19.95, 22.4, 2.15, 3.1, 0.19, {vidrio: VOSC, marco: 0x5f5d55, nx: 3});
  ventana('frente', 24.3, 25.55, 0.75, 3.0, 0.19, {vidrio: VOSC, marco: 0x5f5d55});
  ventana('frente', 25.95, 27.35, 0.3, 3.0, 0.19, {vidrio: 0x39423f, marco: 0x96958e, grosor: 0.1});
  pano('frente', 26.02, 27.28, 2.55, 2.62, 0.12, 'metal', 0x96958e);
  pano('frente', 26.4, 26.62, 1.55, 1.9, 0.12, 'liso', 0xd8d8d2);
  pano('frente', 26.7, 26.92, 1.5, 1.85, 0.12, 'liso', 0xd8d8d2);
  caja(25.75, 27.5, 0, 0.15, -0.5, 0.2, 'concreto', 0x8d8a80);
  caja(25.85, 27.4, 0.15, 0.3, -0.2, 0.2, 'concreto', 0x8d8a80);
  ventana('frente', 27.4, 28.75, 0.7, 3.0, 0.19, {vidrio: VOSC, marco: 0x5f5d55});
  caja(27.35, 28.85, 0.58, 0.7, 0.05, 0.2, 'concreto', 0x9a9484);
  ventana('frente', 29.25, 31.5, 1.2, 3.1, 0.19, {vidrio: VOSC, marco: 0x5f5d55});
  for (let i = 1; i < 14; i++)
    pano('frente', 29.25 + i * 0.16, 29.27 + i * 0.16, 2.65, 3.05, 0.13, 'metal', 0x6e706c);
  for (const x of [23.0, 25.75, 28.95])
    pano('frente', x, x + 0.03, 0.35, 3.2, 0.185, 'liso', 0x6d685c);
  // broken niche at the base
  pano('frente', 30.35, 31.25, 0, 0.95, 0.12, 'liso', 0x3a2f29);
  pano('frente', 30.45, 31.1, 0, 0.5, 0.11, 'ladrillo', 0x7d5c49);
  // graffiti
  for (let i = 0; i < 5; i++) {
    const x = 22.0 + i * 0.44, h = (i % 2) * 0.25;
    cuad([x, 0.7 + h, 0.17], [x + 0.36, 0.6 + h, 0.17], [x + 0.46, 1.8 + h, 0.17], [x + 0.08, 2.0 + h, 0.17], 'liso', 0x25282d);
    cuad([x + 0.05, 0.8 + h, 0.16], [x + 0.29, 0.72 + h, 0.16], [x + 0.38, 1.7 + h, 0.16], [x + 0.12, 1.86 + h, 0.16], 'liso', i % 2 ? 0xc6ced6 : 0x9fb0c0);
    pano('frente', 24.5 + i * 0.18, 24.56 + i * 0.18, 1.2 + h, 1.7 + h, 0.12, 'liso', 0x8f9a99);
    pano('frente', 29.9 + i * 0.25, 30.05 + i * 0.25, 1.5, 1.62 + h, 0.12, 'liso', 0x8f9a99);
  }
  aviso('frente', 29.3, 30.0, 0.72, 1.05, 0.17, 'STMC', {fondo: BEIGE, tinta: 0x1c1c1c});

  // ---------- BLACK LOUVRED SECTION ----------
  caja(14.1, 19.7, 3.15, 9.4, 0.68, 0.82, 'liso', NEGRO);
  for (let i = 0; i < 46; i++) {
    const y = 3.18 + i * 0.135;
    caja(14.1, 19.68, y, y + 0.07, 0.42, 0.69, 'metal', 0x3a3b3e);
  }
  for (const x of [14.1, 16.9, 19.62]) caja(x, x + 0.06, 3.15, 9.42, 0.45, 0.7, 'metal', 0x2b2c2f);
  pano('frente', 17.75, 18.85, 4.4, 5.35, 0.41, 'liso', 0xd6cd58);
  caja(15.9, 16.2, 3.95, 4.1, 0.3, 0.45, 'metal', 0xa5a49c);
  // entrance with bars
  caja(14.1, 14.55, 0, 3.15, 0.7, 0.8, 'concreto', 0x3f3f40);
  pano('frente', 14.75, 18.55, 0, 2.95, 0.78, 'liso', 0x18191a);
  caja(14.7, 18.6, 2.9, 3.0, 0.62, 0.8, 'metal', 0x8b8a84);
  aviso('frente', 15.3, 17.7, 2.2, 2.85, 0.72, 'LA BROMA', {fondo: 0x1d1d1f, tinta: 0xd9d9d4});
  for (let i = 0; i <= 24; i++) {
    const x = 14.75 + i * 0.155;
    caja(x, x + 0.03, 0, 2.2, 0.66, 0.79, 'metal', 0x2a2a2c);
  }
  caja(14.75, 18.5, 1.1, 1.16, 0.65, 0.79, 'metal', 0x2a2a2c);
  caja(14.75, 18.5, 2.17, 2.23, 0.65, 0.79, 'metal', 0x2a2a2c);

  // ---------- LEFT SIDE OF THE FRONT BLOCK (to the yard) ----------
  for (let i = 1; i < 7; i++) pano('izq', 0.8, 4.2, i * 1.3, i * 1.3 + 0.03, 14.085, 'liso', 0x68645a);
  for (const z of [1.9, 3.05, 4.15]) pano('izq', z, z + 0.03, 0, 8.75, 14.085, 'liso', 0x68645a);
  ventana('izq', 1.5, 2.75, 0.9, 2.9, 14.09, {vidrio: VOSC, marco: 0x2c2c2c, nx: 4, ny: 3});
  caja(13.98, 14.1, 3.2, 8.6, 0.85, 0.97, 'metal', 0x9c917f);
  pano('izq', 4.2, 6.6, 0, 8.7, 14.08, 'liso', 0xb3bbb8);
  pano('izq', 4.2, 6.6, 7.2, 7.25, 14.07, 'liso', 0x55595a);
  pano('izq', 5.0, 5.05, 5, 8.7, 14.07, 'liso', 0x7d8482);
  caja(13.4, 14.1, 2.6, 9.3, 6.6, 7.4, 'metal', 0x4d5252);
  caja(13.35, 14.5, 9.2, 9.7, 6.55, 7.45, 'metal', 0x5b6060);
  for (const y of [4.6, 6.9]) caja(13.35, 14.1, y, y + 0.1, 6.55, 7.45, 'metal', 0x3b3f3f);

  // ---------- RIGHT PARTY WALL ----------
  pano('der', 0.5, 7.6, 0, 7.3, R + 0.015, 'ladrillo', LAD);
  pano('der', 0.5, 7.6, 7.3, 8.7, R + 0.015, 'concreto', 0xa3947a);
  caja(R - 0.05, R + 0.05, 3.2, 3.45, 0.5, 7.6, 'concreto', 0x68625a);
  caja(R - 0.05, R + 0.05, 6.0, 6.3, 0.5, 51.8, 'concreto', 0x716a60);
  pano('der', 2.4, 2.85, 5.1, 5.25, R + 0.025, 'liso', 0x17120f);
  // torn edge and faded mural
  for (let i = 0; i < 9; i++)
    pano('der', 0.5, 0.65 + ((i * 3) % 4) * 0.08, i * 0.8, i * 0.8 + 0.8, R + 0.025, 'concreto', 0xa59a86);
  const mural = [0xb4b6b8, 0x4a4b4e, 0xc2c3c3, 0x77797c, 0x35363a, 0xb0b2b4, 0x606266, 0xbcbdbd];
  for (let i = 0; i < 8; i++) {
    const z = 0.6 + i * 0.55, h = (i % 3) * 0.15;
    cuad([R + 0.03, 7.5 + h, z], [R + 0.03, 7.45, z + 0.42], [R + 0.03, 8.5 + h, z + 0.55], [R + 0.03, 8.6, z + 0.15], 'liso', mural[i]);
  }
  pano('der', 4.9, 5.9, 7.6, 7.95, R + 0.03, 'liso', 0x2b2926);

  // ---------- INTERMEDIATE BLOCK ----------
  caja(14.1, R, 0, 6.9, 7.6, 13, 'ladrillo', LAD);
  inclinado(14.1, R, 8.0, 7.6, 7.0, 13, 'metal', TEJA);
  cuad([R, 6.9, 7.6], [R, 8.0, 7.6], [R, 7.0, 13], [R, 6.9, 13], 'concreto', 0x9a8b76);
  cuad([14.1, 6.9, 7.6], [14.1, 8.0, 7.6], [14.1, 7.0, 13], [14.1, 6.9, 13], 'liso', 0x4b4f55);
  pano('izq', 7.6, 11, 0, 6.9, 14.08, 'liso', 0x4b4f55);
  pano('izq', 7.6, 11, 4.0, 5.1, 14.07, 'liso', ROSA);
  ventana('izq', 7.9, 10.4, 5.2, 6.7, 14.07, {vidrio: 0x8b9695, marco: 0x3a3c3f, nx: 3});
  ventana('izq', 7.9, 10.4, 1.6, 3.2, 14.07, {vidrio: VID, marco: 0x3a3c3f, nx: 3});
  cuad([14.06, 7.88, 7.6], [14.06, 8.03, 7.6], [14.06, 7.42, 11], [14.06, 7.27, 11], 'liso', GRANATE);
  // steel lattice lying over the roof
  for (const x of [27.5, 31.2]) for (const z of [9, 11.4]) caja(x, x + 0.12, 7.1, 8.5, z, z + 0.12, 'metal', 0x4a4c4c);
  for (const z of [9, 11.4]) caja(26.5, 31.9, 8.4, 8.52, z, z + 0.12, 'metal', 0x4a4c4c);
  for (let i = 0; i < 9; i++) caja(26.6 + i * 0.64, 26.67 + i * 0.64, 8.44, 8.5, 9, 11.5, 'metal', 0x5d6060);

  // ---------- SAWTOOTH WAREHOUSE ----------
  caja(7.5, 14.1, 0, 6.4, 11, 13, 'liso', 0xa9adab);
  techo(7.5, 14.1, 11, 13, 6.41, 'metal', TEJA);
  ventana('frente', 8.2, 10.4, 3.6, 5.2, 10.98, {vidrio: VID, marco: 0x55585a, nx: 4, ny: 2});
  pano('frente', 11, 13.5, 0, 3.6, 10.98, 'metal', 0x6d7378);
  caja(7.5, R, 0, 6.0, 13, 51.8, 'ladrillo', LAD);
  const n = 8, d = 38.8 / n;
  for (let i = 0; i < n; i++) {
    const z0 = 13 + i * d, z1 = z0 + d;
    pano('frente', 7.5, R, 6.0, 7.4, z0, 'concreto', 0x7f7a70);
    pano('frente', 7.9, R - 0.4, 6.45, 7.2, z0 - 0.03, 'vidrio', 0x7b8a8c);
    for (let k = 1; k < 8; k++) pano('frente', 7.9 + k * 2.96, 7.98 + k * 2.96, 6.45, 7.2, z0 - 0.05, 'metal', 0x55585a);
    inclinado(7.5, R, 7.4, z0, 6.1, z1, 'metal', i % 2 ? 0x7a7b78 : 0x82827e);
    cuad([R, 6.0, z0], [R, 7.4, z0], [R, 6.1, z1], [R, 6.0, z1], 'ladrillo', 0xa0755f);
    cuad([7.5, 6.0, z0], [7.5, 7.4, z0], [7.5, 6.1, z1], [7.5, 6.0, z1], 'liso', 0xa9adab);
    cuad([R + 0.03, 7.25, z0], [R + 0.03, 7.42, z0], [R + 0.03, 6.12, z1], [R + 0.03, 5.95, z1], 'concreto', 0x7b7164);
    caja(R - 0.05, R + 0.06, 0, 7.2, z0 - 0.12, z0 + 0.12, 'concreto', 0x5f574f);
  }
  caja(R - 0.05, R + 0.06, 0, 8.4, 7.48, 7.72, 'concreto', 0x5f574f);
  pano('fondo', 7.5, R, 6.0, 6.1, 51.8, 'concreto', CEM);

  // ---------- LEFT TWO-STOREY BRICK BLOCK ----------
  caja(0, 7.5, 0, 6.9, 1.0, 13, 'ladrillo', LADG);
  techo(0.1, 7.4, 1.1, 12.9, 6.91, 'concreto', 0x74736d);
  caja(0, 7.5, 6.9, 7.05, 0.95, 1.2, 'liso', GRANATE);
  caja(7.3, 7.53, 6.9, 7.05, 1.2, 13, 'liso', GRANATE);
  caja(0, 0.2, 6.9, 7.05, 1.2, 13, 'liso', GRANATE);
  caja(0, 7.5, 6.9, 7.05, 12.8, 13, 'liso', GRANATE);
  ventana('frente', 0.5, 3.3, 4.95, 6.3, 0.98, {vidrio: 0x34383b, marco: GRANATE, grosor: 0.1});
  ventana('frente', 3.9, 6.95, 4.95, 6.35, 0.98, {vidrio: 0x7d8a8b, marco: GRANATE, grosor: 0.1});
  caja(0.35, 7.05, 4.8, 4.95, 0.85, 1.0, 'liso', 0x7c3b46);
  // pink door surround and louvred metal doors
  caja(0, 3.85, 3.22, 3.42, 0.9, 1.0, 'liso', 0xa8606e);
  for (const [a, b] of [[0, 0.25], [1.2, 1.5], [3.55, 3.85]]) {
    caja(a, b, 0, 2.3, 0.9, 1.0, 'liso', 0x9c3f43);
    caja(a, b, 2.3, 3.22, 0.9, 1.0, 'liso', 0xa8606e);
  }
  for (const [a, b] of [[0.27, 1.18], [1.52, 2.51], [2.54, 3.53]]) {
    pano('frente', a, b, 0, 3.22, 0.97, 'metal', 0x5f6367);
    for (let i = 0; i < 24; i++) {
      const y = 0.15 + i * 0.125;
      if (i !== 11) pano('frente', a + 0.08, b - 0.08, y, y + 0.065, 0.955, 'metal', 0x80858a);
    }
    pano('frente', a, b, 1.5, 1.62, 0.95, 'metal', 0x8a9096);
    const m = (a + b) / 2;
    pano('frente', m - 0.17, m + 0.17, 2.45, 2.65, 0.94, 'liso', 0x26272a);
    pano('frente', m - 0.12, m + 0.12, 2.1, 2.27, 0.94, 'liso', 0xd5a324);
    cuad([m - 0.12, 1.75, 0.94], [m + 0.12, 1.75, 0.94], [m + 0.01, 1.96, 0.94], [m - 0.01, 1.96, 0.94], 'liso', 0xd5a324);
  }
  // ventilation grille
  pano('frente', 4.3, 6.85, 2.2, 2.9, 0.98, 'liso', 0x2c2d2e);
  for (let i = 0; i < 7; i++) caja(4.3, 6.85, 2.22 + i * 0.095, 2.27 + i * 0.095, 0.93, 1.0, 'metal', 0x6a6b6a);
  // black tags
  for (const [x, y, u, v] of [[4.2, 2.0, 5.9, 1.75], [4.5, 1.6, 5.2, 2.1], [6.1, 1.6, 6.9, 0.3], [5.7, 1.35, 6.6, 1.1], [5.1, 0.8, 5.5, 1.5]])
    cuad([x, y, 0.98], [x, y + 0.06, 0.98], [u, v + 0.06, 0.98], [u, v, 0.98], 'liso', 0x1d1d1d);
  // green pipe on the yard side
  caja(7.5, 7.7, 4.9, 6.3, 3.3, 3.5, 'metal', 0x2f5148);
  caja(7.5, 7.7, 6.1, 6.3, 3.5, 9, 'metal', 0x2f5148);
  ventana('izq', 0, 0, 0, 0, 0, {}) === 0;

  // rear left shed
  caja(0, 7.5, 0, 5.6, 13, 51.8, 'ladrillo', 0x96806f);
  techo(0, 7.5, 13, 51.8, 5.62, 'metal', 0x858682);

  // ---------- YARD WALL AND GATE ----------
  caja(7.5, 9.5, 0, 4.9, 3.0, 3.3, 'ladrillo', LADG);
  caja(12.8, 14.1, 0, 4.9, 3.0, 3.3, 'ladrillo', LADG);
  caja(7.5, 9.5, 4.9, 5.02, 2.95, 3.35, 'liso', GRANATE);
  caja(12.8, 14.1, 4.9, 5.02, 2.95, 3.35, 'liso', GRANATE);
  caja(9.45, 12.85, 4.72, 5.0, 2.9, 3.35, 'metal', 0x7f8787);
  caja(9.5, 12.8, 0, 3.8, 3.1, 3.2, 'metal', 0x8f97a3);
  for (let i = 0; i < 22; i++) pano('frente', 9.55 + i * 0.15, 9.59 + i * 0.15, 0.2, 3.7, 3.09, 'metal', 0x767e8a);
  caja(9.5, 12.8, 3.72, 3.82, 3.05, 3.2, 'metal', 0x9aa2ad);
  caja(11.12, 11.18, 0, 4.72, 3.05, 3.2, 'metal', 0x6f7680);
  for (let i = 1; i < 22; i++) pano('frente', 9.5 + i * 0.15, 9.515 + i * 0.15, 3.8, 4.72, 3.12, 'metal', 0x6c7070);
  for (let i = 1; i < 6; i++) pano('frente', 9.5, 12.8, 3.8 + i * 0.15, 3.815 + i * 0.15, 3.12, 'metal', 0x6c7070);
  // wicket door
  for (const x of [10.45, 11.06]) pano('frente', x, x + 0.04, 0.1, 1.95, 3.07, 'metal', 0x646b75);
  pano('frente', 10.45, 11.1, 1.93, 1.98, 3.07, 'metal', 0x646b75);
  pano('frente', 11.6, 12.0, 1.6, 2.25, 3.06, 'liso', 0xd3dbe6);
  pano('frente', 11.6, 12.0, 2.13, 2.25, 3.05, 'liso', 0x2c5fae);
  pano('frente', 12.05, 12.6, 1.6, 1.98, 3.06, 'liso', 0xd3dbe6);
  pano('frente', 12.05, 12.6, 1.86, 1.98, 3.05, 'liso', 0x2c5fae);
  for (let i = 0; i < 20; i++) {
    const c = i % 2 ? 0x1c1c1c : 0xd9a92a;
    pano('frente', 9.4, 9.5, i * 0.15, (i + 1) * 0.15, 2.98, 'liso', c);
    pano('frente', 12.8, 12.9, i * 0.15, (i + 1) * 0.15, 2.98, 'liso', c);
  }
  aviso('frente', 8.95, 9.38, 3.08, 3.28, 2.98, '13-97', {fondo: 0x1d4a38, tinta: 0xffffff});
  aviso('frente', 8.95, 9.38, 2.84, 3.04, 2.98, '13-41', {fondo: 0x1d4a38, tinta: 0xffffff});
  caja(8.95, 9.25, 4.72, 4.86, 2.75, 3.0, 'metal', 0x3a3a38);
  caja(13.1, 13.4, 4.72, 4.86, 2.75, 3.0, 'metal', 0x3a3a38);

  // ---------- BACK ----------
  for (let i = 0; i < 6; i++) {
    const x = 8.6 + i * 3.9;
    ventana('fondo', x, x + 2.4, 3.8, 5.0, 51.82, {vidrio: VID, marco: 0x5b5e60, nx: 3});
  }
  pano('fondo', 17.5, 21.5, 0, 3.4, 51.83, 'metal', 0x70767b);
}
