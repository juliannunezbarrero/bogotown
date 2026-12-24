export const medidas = { ancho: 15.9, fondo: 29.0, alto: 18.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x99634a, BR2 = 0x8a5741, CAP = 0x5b4a42, DK = 0x24211f, MARCO = 0x2b2826;
  const VF = 0x3c4246, VL = 0x6b7a82, GR = 0x8b8983, NAR = 0xe8622a, BL = 0xe9e7e0;
  const S = [5.5, 8.55, 11.6], H = 1.45, B = 3.5, R = 13.8, T = 14.34;

  // ---------- GROUND FLOOR VOLUMES ----------
  caja(0.3, 0.9, 0, B, 1.35, 8.2, 'ladrillo', BR2);
  caja(0.9, 3.3, 0, B, 2.9, 8.2, 'ladrillo', BR2);
  caja(3.3, 4.2, 0, B, 0.4, 8.2, 'ladrillo', BR);
  caja(4.2, 6.3, 0, B, 0.1, 8.2, 'ladrillo', BR);
  caja(6.3, 10.3, 0, B, 0.7, 8.2, 'liso', DK);
  caja(10.3, 12, 0, B, 0.1, 8.2, 'ladrillo', BR);
  caja(12, 15.55, 0, B, 0.9, 8.2, 'liso', DK);
  caja(15.55, 15.8, 0, B, 0.4, 8.2, 'ladrillo', BR);
  caja(0.4, 15.6, 0, B, 8.2, 29, 'ladrillo', BR);

  // ---------- UPPER VOLUMES ----------
  // corner bay: recessed core with projecting brick bands
  caja(0.15, 4.2, B, R, 1.25, 7.4, 'ladrillo', BR2);
  caja(3.15, 4.2, B, R, 0.55, 1.25, 'ladrillo', BR2);
  caja(0, 4.2, B, R, 7.4, 8.2, 'ladrillo', BR);
  const bandas = [[B, 5.5], [6.95, 8.55], [10.0, 11.6], [13.05, R]];
  for (const [a, b] of bandas) {
    caja(0, 4.2, a, b, 1.1, 7.4, 'ladrillo', BR);
    caja(3, 4.2, a, b, 0.4, 1.1, 'ladrillo', BR);
  }
  caja(4.2, 12, B, R, 0.1, 8.2, 'ladrillo', BR);
  caja(12, 15.8, B, R, 0.4, 8.2, 'ladrillo', BR);
  caja(0.2, 15.6, B, R, 8.2, 11.4, 'ladrillo', BR);
  caja(0.4, 15.6, B, R, 11.4, 29, 'ladrillo', BR);
  // vertical pilaster on the long side
  caja(0.04, 0.4, 0, R, 8.2, 8.75, 'ladrillo', BR2);

  // ---------- PARAPETS AND ROOF ----------
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, R, T, z0, z1, 'ladrillo', BR2);
    caja(x0, x1, T, T + 0.07, z0, z1, 'concreto', CAP);
  };
  par(0, 0.25, 1.1, 8.2);
  par(0.25, 3, 1.1, 1.35);
  par(3, 3.25, 0.4, 1.35);
  par(3.25, 4.2, 0.4, 0.65);
  par(4.2, 12, 0.1, 0.35);
  par(4.2, 4.45, 0.35, 0.65);
  par(11.75, 12, 0.35, 0.65);
  par(12, 15.8, 0.4, 0.65);
  par(15.55, 15.8, 0.65, 8.2);
  par(15.35, 15.6, 8.2, 28.75);
  par(0.4, 15.6, 28.75, 29);
  par(0.4, 0.65, 11.4, 28.75);
  par(0.2, 0.45, 8.2, 11.4);
  par(0.04, 0.2, 8.2, 8.75);
  techo(0.2, 15.6, 1.3, 8.2, R + 0.02, 'concreto', GR);
  techo(3.2, 15.6, 0.6, 1.3, R + 0.02, 'concreto', GR);
  techo(0.45, 15.4, 8.2, 28.8, R + 0.02, 'concreto', GR);

  // ---------- UPPER WINDOWS ----------
  const conMontante = (cara, a0, a1, y0, y1, p, n, v) => {
    ventana(cara, a0, a1, y0, y1 - 0.36, p, {vidrio: v, marco: MARCO, grosor: 0.06, nx: n, ny: 1});
    ventana(cara, a0, a1, y1 - 0.36, y1, p, {vidrio: v, marco: MARCO, grosor: 0.05, nx: n, ny: 1});
  };
  for (let i = 0; i < 3; i++) {
    const y0 = S[i], y1 = S[i] + H;
    // wraparound corner window
    ventana('izq', 1.27, 7.38, y0, y1, 0.15, {vidrio: VL, marco: MARCO, grosor: 0.06, nx: 6, ny: 1});
    ventana('frente', 0.17, 3.13, y0, y1, 1.25, {vidrio: VF, marco: MARCO, grosor: 0.06, nx: 3, ny: 1});
    ventana('izq', 0.57, 1.2, y0, y1, 3.15, {vidrio: VF, marco: MARCO, grosor: 0.05, nx: 1, ny: 1});
    ventana('frente', 3.17, 4.18, y0, y1, 0.55, {vidrio: VF, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    // main facade, centre and right bays
    conMontante('frente', 6.5, 10.2, y0 - 0.1, y1 + 0.1, 0.1, 4, VF);
    conMontante('frente', 12.3, 15.55, y0 - 0.1, y1 + 0.05, 0.4, 4, VF);
    caja(6.4, 10.3, y0 - 0.2, y0 - 0.1, 0.02, 0.12, 'ladrillo', BR2);
    caja(12.2, 15.65, y0 - 0.2, y0 - 0.1, 0.3, 0.42, 'ladrillo', BR2);
    // long side: narrow stair window, then ribbon windows
    ventana('izq', 9.4, 10.7, y0, y1, 0.2, {vidrio: VL, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 11.9, 19.2, y0, y1, 0.4, {vidrio: VL, marco: MARCO, grosor: 0.06, nx: 7, ny: 1});
    ventana('izq', 19.5, 26.8, y0, y1, 0.4, {vidrio: VL, marco: MARCO, grosor: 0.06, nx: 7, ny: 1});
    // back (inferred)
    rejilla(1.2, 14.8, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 29, {vidrio: VF, marco: MARCO, nx: 3, ny: 1});
    }, {margenX: 0.5, margenY: 0});
  }

  // locksmith banner on the first upper floor, around the corner
  aviso('frente', 0.2, 3.1, 5.58, 6.88, 1.16, 'CERRAJERIA LLAVES MAZUREN', {fondo: 0xd9dc7a, tinta: 0x1d2a22});
  caja(0.2, 3.1, 5.55, 6.9, 1.17, 1.26, 'liso', 0xd9dc7a);
  pano('izq', 1.3, 2.3, 5.58, 6.88, 0.07, 'liso', 0xcfd9a0);
  caja(0.08, 0.16, 5.58, 6.88, 1.3, 2.3, 'liso', 0xcfd9a0);

  // ---------- CORNER GROUND FLOOR ----------
  caja(0.3, 3.3, 0, 0.16, 1.15, 2.9, 'concreto', 0x9b958b);
  ventana('frente', 0.34, 0.88, 0.4, 3.2, 1.35, {vidrio: VF, marco: DK, grosor: 0.05, nx: 1, ny: 3});
  // white stair hall
  pano('frente', 0.92, 2.2, 0.16, B, 2.87, 'liso', 0xd6d3ca);
  for (let i = 0; i < 6; i++) {
    caja(0.9, 1.75, 0.16, 0.34 + i * 0.18, 1.7 + i * 0.2, 2.9, 'concreto', 0xa7a298);
  }
  caja(2.2, 2.32, 0, B, 1.35, 2.9, 'ladrillo', BR2);
  pano('frente', 2.36, 3.26, 0.16, 2.9, 2.87, 'liso', 0x2c211c);
  // hanging signs over the entrance
  caja(0.9, 2.3, 2.55, B, 1.22, 1.34, 'liso', 0x1f66a8);
  aviso('frente', 0.92, 1.72, 2.58, 3.46, 1.2, 'ESTAMPADOS', {fondo: 0x1f66a8, tinta: 0xffffff});
  aviso('frente', 1.72, 2.28, 2.98, 3.46, 1.19, 'PIÑATERIA', {fondo: 0xf2d02c, tinta: 0x1a3c7a});
  caja(1.75, 2.25, 0.16, 2.1, 1.6, 1.68, 'liso', 0x1d4f86);
  aviso('frente', 1.77, 2.23, 0.7, 2.05, 1.58, 'Y MUCHO MAS', {fondo: 0x2a7fc0, tinta: 0xf5dc3c});
  // small street plate
  aviso('frente', 0.12, 0.7, 3.62, 3.84, 1.07, 'CALLE 146', {fondo: 0x1f6b45, tinta: 0xffffff});

  // ---------- MAIN FACADE GROUND FLOOR ----------
  // grey service door
  pano('frente', 3.45, 4.05, 0.05, 2.3, 0.37, 'metal', 0x5d6163);
  // ARA store
  caja(6.3, 10.3, 2.65, B, 0.04, 0.7, 'liso', NAR);
  for (let i = 1; i < 4; i++) caja(6.29 + i, 6.31 + i, 2.65, B, 0.02, 0.05, 'liso', 0xb84a1e);
  ventana('frente', 6.35, 8.0, 0.1, 2.6, 0.7, {vidrio: VF, marco: DK, nx: 2, ny: 1});
  ventana('frente', 8.0, 9.2, 0.05, 2.6, 0.7, {vidrio: 0x23282b, marco: 0x77797a, nx: 2, ny: 1});
  ventana('frente', 9.2, 10.25, 0.1, 2.6, 0.7, {vidrio: VF, marco: DK, nx: 1, ny: 1});
  // ARA logo: rounded red sign plus parrot feathers
  caja(6.5, 8.7, 3.75, 4.75, -0.12, 0.1, 'liso', 0xe5462a);
  caja(6.38, 6.5, 3.9, 4.6, -0.1, 0.1, 'liso', 0xe5462a);
  aviso('frente', 6.55, 8.65, 3.95, 4.72, -0.14, 'ara', {fondo: 0xe5462a, tinta: 0xffffff});
  aviso('frente', 6.55, 8.65, 3.77, 3.97, -0.14, 'siempre precios bajos', {fondo: 0xffffff, tinta: 0xd23a22});
  caja(8.6, 9.0, 3.7, 4.95, -0.1, 0.1, 'liso', 0xffffff);
  const pluma = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  caja(8.6, 9.25, 4.6, 5.25, -0.1, 0.1, 'liso', 0xf6f3ea);
  pluma([8.5, 4.5], [8.85, 4.2], [9.3, 5.0], [9.2, 5.45], -0.13, 0xe5462a);
  pluma([8.5, 4.5], [8.8, 4.4], [9.05, 5.0], [8.85, 5.3], -0.15, 0xf5a623);
  pluma([8.35, 4.6], [8.6, 4.5], [8.72, 4.95], [8.45, 5.1], -0.15, 0x7fb241);
  pluma([8.65, 4.4], [8.85, 4.2], [9.15, 3.75], [8.9, 3.7], -0.14, 0x3a9a5b);
  // pier poster
  pano('frente', 10.85, 11.65, 0.9, 2.3, 0.07, 'liso', 0xc9c8c0);
  pano('frente', 10.92, 11.58, 1.5, 2.22, 0.05, 'liso', 0x55616a);
  // right bay: shutter, glass and fascia
  ventana('frente', 12.1, 13.7, 0.1, 2.5, 0.9, {vidrio: VF, marco: DK, nx: 2, ny: 1});
  pano('frente', 13.8, 15.5, 0.05, 2.5, 0.87, 'metal', 0x3a3b3c);
  caja(12, 15.55, 2.6, B, 0.35, 0.9, 'liso', 0xdedbd2);
  pano('frente', 12.1, 13.7, 2.7, 3.4, 0.32, 'liso', 0xc8452f);
  pano('frente', 13.7, 15.45, 2.7, 3.4, 0.32, 'liso', 0xefece4);

  // ---------- LONG SIDE GROUND FLOOR ----------
  ventana('izq', 3.3, 7.9, 0.45, 3.2, 0.3, {vidrio: VL, marco: DK, grosor: 0.06, nx: 7, ny: 1});
  ventana('izq', 1.45, 3.3, 0.45, 3.2, 0.3, {vidrio: 0xb9bdb8, marco: DK, grosor: 0.06, nx: 3, ny: 1});
  pano('izq', 1.55, 2.3, 0.6, 2.3, 0.22, 'liso', 0xe06a33);
  pano('izq', 2.3, 3.1, 1.3, 2.9, 0.22, 'liso', 0xe8dfd0);
  pano('izq', 2.5, 2.9, 1.7, 2.5, 0.2, 'liso', 0xc93a35);
  // hairdresser canopy sign
  caja(0.06, 0.4, 2.6, 3.65, 8.8, 13, 'liso', BL);
  aviso('izq', 8.9, 11.0, 2.7, 3.35, 0.03, 'PELUQUERIA', {fondo: 0xd9dccf, tinta: 0x2e4a3a});
  ventana('izq', 9.0, 10.8, 0.1, 2.5, 0.4, {vidrio: VF, marco: DK, nx: 2, ny: 1});
  pano('izq', 11.1, 12.8, 0.05, 2.5, 0.37, 'liso', DK);
  for (let i = 0; i < 4; i++) {
    const z = 13.6 + i * 3.4;
    if (i % 2 === 0) {
      pano('izq', z, z + 2.7, 0.05, 2.8, 0.37, 'metal', 0x4b4744);
      for (let k = 1; k < 6; k++) caja(0.33, 0.4, k * 0.46, k * 0.46 + 0.04, z, z + 2.7, 'metal', 0x35322f);
    } else {
      ventana('izq', z, z + 2.7, 0.5, 2.8, 0.4, {vidrio: VF, marco: DK, nx: 3, ny: 1});
    }
  }
  // floodlights on brackets
  for (const z of [3.2, 5.6]) {
    caja(0.02, 0.07, 11.05, 11.5, z, z + 0.05, 'metal', DK);
    caja(0.0, 0.16, 11.45, 11.62, z - 0.15, z + 0.2, 'metal', DK);
  }

  // ---------- BACK GROUND FLOOR ----------
  pano('fondo', 2, 3.1, 0.05, 2.3, 28.98, 'metal', 0x4b4744);
  ventana('fondo', 5, 8, 1.1, 2.7, 29, {vidrio: VF, marco: MARCO, nx: 3, ny: 1, saliente: 0});
  ventana('fondo', 10, 13, 1.1, 2.7, 29, {vidrio: VF, marco: MARCO, nx: 3, ny: 1, saliente: 0});

  // ---------- ROOF EQUIPMENT ----------
  caja(5.5, 9, R, 15.0, 11, 14.5, 'ladrillo', BR2);
  caja(5.4, 9.1, 15.0, 15.12, 10.9, 14.6, 'concreto', GR);
  pano('frente', 6.6, 7.5, R + 0.03, 14.9, 10.97, 'metal', 0x55585a);
  caja(3.6, 4.7, R, 14.95, 5.2, 6.3, 'liso', 0xc4c4bd);
  caja(2.2, 3.1, R, 14.9, 11.2, 12.2, 'liso', 0xb9bab4);
  // telecom lattice mast
  const MT = 0x8d9192, ax = 2.0, az = 7.2, w = 1.1;
  const patas = [[ax, az], [ax + w, az], [ax, az + w], [ax + w, az + w]];
  for (const [x, z] of patas) caja(x, x + 0.07, R, 17.1, z, z + 0.07, 'metal', MT);
  for (let k = 0; k < 4; k++) {
    const y = 14.3 + k * 0.9;
    caja(ax, ax + w + 0.07, y, y + 0.05, az, az + 0.05, 'metal', MT);
    caja(ax, ax + w + 0.07, y, y + 0.05, az + w, az + w + 0.05, 'metal', MT);
    caja(ax, ax + 0.05, y, y + 0.05, az, az + w, 'metal', MT);
    caja(ax + w, ax + w + 0.05, y, y + 0.05, az, az + w, 'metal', MT);
    if (k < 3) {
      cuad([ax, y, az], [ax + 0.06, y, az], [ax + w + 0.06, y + 0.9, az], [ax + w, y + 0.9, az], 'metal', MT);
      cuad([ax, y, az + w], [ax, y, az + w - 0.06], [ax, y + 0.9, az], [ax, y + 0.9, az + 0.06], 'metal', MT);
    }
  }
  // panel antennas mounted on the legs
  const AN = 0xc9ccca;
  caja(ax - 0.2, ax + 0.02, 15.6, 17.5, az - 0.15, az + 0.15, 'liso', AN);
  caja(ax + w + 0.05, ax + w + 0.28, 15.7, 17.6, az - 0.15, az + 0.15, 'liso', AN);
  caja(ax - 0.2, ax + 0.02, 15.5, 17.3, az + w - 0.1, az + w + 0.2, 'liso', AN);
  caja(ax + w + 0.05, ax + w + 0.28, 15.6, 17.4, az + w - 0.1, az + w + 0.2, 'liso', AN);
  caja(ax + 0.4, ax + 0.7, 15.2, 15.8, az - 0.15, az + 0.02, 'liso', AN);
  caja(ax + 0.5, ax + 0.55, 15.2, 18.0, az, az + 0.05, 'metal', MT);
}
