export const medidas = { ancho: 14.8, fondo: 16.7, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd6, GRIS = 0x4b4e55, TEJA = 0x9a6048, TEJA2 = 0x7d4a38;
  const REJA = 0xd9d5d1, VID = 0x2b3338, MARCO = 0x2a2a2c, LOSA = 0x8d8a84;

  // ---------- Left volume: dark grey brick with white stucco panel ----------
  const zi = 2.6;
  caja(0.03, 5.2, 0, 5.4, zi, 16.6, 'ladrillo', GRIS);
  caja(0.03, 5.2, 5.4, 5.65, zi, zi + 0.2, 'ladrillo', GRIS);
  caja(0.03, 5.2, 5.4, 5.65, 16.4, 16.6, 'ladrillo', GRIS);
  caja(0.03, 0.23, 5.4, 5.65, zi + 0.2, 16.4, 'ladrillo', GRIS);
  caja(5.0, 5.2, 5.4, 5.65, zi + 0.2, 16.4, 'ladrillo', GRIS);
  techo(0.23, 5.0, zi + 0.2, 16.4, 5.42, 'concreto', 0x77756f);
  // white panel standing on two legs, with three narrow slots
  caja(0.95, 4.15, 2.75, 5.8, zi - 0.35, zi + 0.25, 'liso', BLANCO);
  caja(1.5, 2.25, 0, 2.75, zi - 0.35, zi, 'liso', BLANCO);
  caja(2.8, 3.6, 0, 2.75, zi - 0.35, zi, 'liso', BLANCO);
  for (const a of [0.95, 2.25, 3.6]) {
    ventana('frente', a + 0.02, a + 0.53, 0.45, 2.73, zi, {vidrio: VID, marco: MARCO, grosor: 0.05, ny: 3});
    caja(a, a + 0.55, 0.33, 0.45, zi - 0.2, zi, 'concreto', 0xb8b5ae);
  }

  // ---------- Central volume: white wall under a clay tile roof ----------
  const zc = 3.5, zb = 13.4, x0 = 5.2, x1 = 10.6;
  const alero = 3.0, cumbre = 4.5, zm = 8.4;
  caja(x0, x1, 0, 3.1, zc, zb, 'liso', BLANCO);
  cuad([x0, alero, zc - 0.5], [x1, alero, zc - 0.5], [x1, cumbre, zm], [x0, cumbre, zm], 'ladrillo', TEJA);
  cuad([x0, 3.1, zb], [x1, 3.1, zb], [x1, cumbre, zm], [x0, cumbre, zm], 'ladrillo', TEJA);
  caja(x0, x1, alero - 0.14, alero, zc - 0.5, zc - 0.4, 'liso', 0x5b4034);
  cuad([x0, alero - 0.1, zc - 0.45], [x1, alero - 0.1, zc - 0.45], [x1, alero - 0.1, zc], [x0, alero - 0.1, zc], 'liso', 0xc9c4ba);
  // raised rows of tiles
  for (let i = 0; i < 22; i++) {
    const a = x0 + 0.06 + i * 0.245, b = a + 0.1;
    const c = i % 3 === 0 ? TEJA2 : 0xaa6d52;
    cuad([a, alero + 0.03, zc - 0.5], [b, alero + 0.03, zc - 0.5], [b, cumbre + 0.03, zm], [a, cumbre + 0.03, zm], 'liso', c);
    cuad([a, 3.13, zb], [b, 3.13, zb], [b, cumbre + 0.03, zm], [a, cumbre + 0.03, zm], 'liso', c);
  }
  caja(x0, x1, cumbre - 0.08, cumbre + 0.09, zm - 0.12, zm + 0.12, 'liso', TEJA2);
  // entrance and living room window
  caja(5.6, 6.65, 0, 2.3, zc - 0.05, zc, 'liso', 0x4a3428);
  ventana('frente', 6.7, 7.05, 0.1, 2.3, zc, {vidrio: VID, marco: REJA, ny: 3});
  caja(5.45, 7.15, 0, 0.15, zc - 0.5, zc, 'concreto', LOSA);
  ventana('frente', 7.6, 10.1, 0.8, 2.35, zc, {vidrio: VID, marco: REJA, nx: 4});
  caja(7.5, 10.2, 0.68, 0.8, zc - 0.12, zc, 'concreto', 0xc4c0b8);

  // ---------- Right volume: plain white, flat roof ----------
  const zd = 3.1, xd = 14.72;
  caja(x1, xd, 0, 4.6, zd, 16.4, 'liso', 0xd6d6d6);
  caja(x1 - 0.08, xd, 4.6, 4.74, zd - 0.25, 16.42, 'concreto', 0xbdbbb5);
  techo(x1 + 0.1, xd - 0.15, zd, 16.25, 4.76, 'concreto', 0x85827b);
  // high barred window by the right end
  ventana('frente', 13.3, 14.4, 2.75, 3.85, zd, {vidrio: VID, marco: REJA, nx: 2});
  for (let i = 0; i < 7; i++) {
    const a = 13.36 + i * 0.16;
    caja(a, a + 0.025, 2.72, 3.88, zd - 0.12, zd - 0.09, 'metal', 0x77777a);
  }
  for (const y of [2.72, 3.84]) caja(13.3, 14.42, y, y + 0.04, zd - 0.13, zd, 'metal', 0x77777a);
  ventana('frente', 11.1, 12.5, 2.75, 3.85, zd, {vidrio: VID, marco: REJA, nx: 2});
  ventana('frente', 11.1, 12.5, 0.8, 2.1, zd, {vidrio: VID, marco: REJA, nx: 2});
  ventana('frente', 13.3, 14.4, 0.8, 2.1, zd, {vidrio: VID, marco: REJA, nx: 2});
  // downpipe
  caja(12.86, 12.95, 0, 4.6, zd - 0.09, zd, 'metal', 0xc4c4c4);

  // ---------- Back ----------
  ventana('fondo', 0.8, 2.2, 0.9, 2.2, 16.6, {vidrio: VID, marco: REJA, nx: 2});
  ventana('fondo', 3.0, 4.4, 0.9, 2.2, 16.6, {vidrio: VID, marco: REJA, nx: 2});
  ventana('fondo', 1.6, 3.6, 3.5, 4.7, 16.6, {vidrio: VID, marco: REJA, nx: 3});
  ventana('fondo', 5.8, 8.0, 0.1, 2.3, zb, {vidrio: VID, marco: REJA, nx: 3});
  ventana('fondo', 8.5, 9.6, 0.9, 2.2, zb, {vidrio: VID, marco: REJA, nx: 2});
  ventana('fondo', 11.4, 13.8, 0.9, 2.2, 16.4, {vidrio: VID, marco: REJA, nx: 3});

  // ---------- Front yard slab and white picket fence along the lot line ----------
  caja(0.03, 5.2, 0, 0.08, 0.22, zi, 'concreto', LOSA);
  const zf = x => 1.88 - (x - 5.2) * 0.104;
  const N = 8, w = (14.75 - 5.2) / N;
  for (let i = 0; i < N; i++) {
    const a = 5.2 + i * w;
    caja(a, a + w, 0, 0.08, zf(a), zc, 'concreto', LOSA);
  }
  const alto = 2.3;
  // left, straight stretch
  for (const y of [0.3, 2.0]) caja(0.05, 5.2, y, y + 0.07, 0.29, 0.33, 'metal', REJA);
  for (let i = 0; i < 20; i++) {
    const a = 0.06 + i * 0.262;
    caja(a, a + 0.05, 0, alto, 0.24, 0.29, 'metal', REJA);
  }
  // return between both alignments
  for (const y of [0.3, 2.0]) caja(5.16, 5.2, y, y + 0.07, 0.29, 1.95, 'metal', REJA);
  for (let i = 0; i < 6; i++) {
    const z = 0.5 + i * 0.25;
    caja(5.12, 5.17, 0, alto, z, z + 0.05, 'metal', REJA);
  }
  // right, oblique stretch
  for (const y of [0.3, 2.0]) {
    const za = zf(5.2) + 0.06, zz = zf(14.75) + 0.06;
    cuad([5.2, y, za], [14.75, y, zz], [14.75, y + 0.07, zz], [5.2, y + 0.07, za], 'metal', REJA);
    cuad([5.2, y + 0.07, za], [14.75, y + 0.07, zz], [14.75, y + 0.07, zz + 0.04], [5.2, y + 0.07, za + 0.04], 'metal', REJA);
  }
  for (let i = 0; i < 37; i++) {
    const a = 5.24 + i * 0.262, z = zf(a) + 0.02;
    caja(a, a + 0.05, 0, alto, z, z + 0.05, 'metal', REJA);
  }
  // main posts
  for (const a of [0.04, 2.55, 5.08]) caja(a, a + 0.1, 0, alto + 0.08, 0.23, 0.34, 'metal', REJA);
  for (const a of [7.6, 10.0, 12.4, 14.62]) {
    const z = zf(a) + 0.02;
    caja(a, a + 0.1, 0, alto + 0.08, z, z + 0.11, 'metal', REJA);
  }
}
