export const medidas = { ancho: 12, fondo: 27.8, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MALVA = 0x9a8f94, GRIS = 0x85858a, CAPA = 0x67656a, CREMA = 0xc9bf9f, CREMA2 = 0xb5aa8b;
  const NEGRO = 0x17171a, VERDE = 0x2c6b48, BLANCO = 0xdedfdb, VID = 0x6f8791;

  // ---------- Paved forecourt ----------
  caja(0.02, 5.4, 0, 0.06, 1.55, 14, 'ladrillo', 0x94786c);
  caja(5.4, 11.98, 0, 0.06, 1.42, 9.2, 'ladrillo', 0xa65f4d);
  for (let i = 1; i < 4; i++) caja(5.95 + i * 1.6, 6.05 + i * 1.6, 0.05, 0.075, 1.5, 9, 'concreto', 0xb9ada0);
  for (let i = 0; i < 3; i++) caja(5.95, 11.8, 0.05, 0.075, 3 + i * 2.2, 3.1 + i * 2.2, 'concreto', 0xb9ada0);

  // ---------- Beige wall between driveway and parking ----------
  caja(5.4, 5.95, 0, 3.25, 0.05, 0.75, 'liso', CREMA);
  caja(5.33, 6.02, 3.25, 3.37, 0.02, 0.82, 'concreto', 0xa39b88);
  caja(5.5, 5.85, 0, 3.15, 0.75, 9.2, 'liso', CREMA);
  caja(5.44, 5.91, 3.15, 3.25, 0.75, 9.2, 'concreto', 0xa39b88);
  caja(5.42, 5.5, 2.15, 2.25, 0.75, 9.2, 'liso', 0xd8cfb4);
  // side boundary walls
  caja(0.02, 0.2, 0, 2.3, 1.6, 12, 'liso', CREMA2);
  caja(11.8, 11.98, 0, 3.1, 1.42, 9, 'liso', MALVA);

  // ---------- Ground floor ----------
  caja(5.5, 11.98, 0, 3.4, 9, 27.7, 'liso', MALVA);
  caja(5.42, 11.98, 3.4, 3.58, 8.92, 27.76, 'concreto', 0x8b8286);
  for (const y of [0.9, 1.75, 2.75]) caja(5.86, 11.8, y, y + 0.025, 8.975, 9.02, 'liso', 0x81777c);
  // short high windows with louvres
  for (const a of [6.3, 8.3, 10.2]) {
    ventana('frente', a, a + 0.75, 2.05, 2.55, 9, {vidrio: 0x39434a, marco: BLANCO, nx: 2});
    pano('frente', a + 0.8, a + 1.35, 2.05, 2.55, 8.97, 'liso', BLANCO);
    for (let k = 0; k < 5; k++) caja(a + 0.8, a + 1.35, 2.08 + k * 0.095, 2.12 + k * 0.095, 8.93, 9, 'metal', 0xa7a7a5);
  }
  // white panelled door
  caja(7.15, 8.15, 0.06, 2.02, 8.95, 9.02, 'metal', 0xc4c1c2);
  for (let k = 1; k < 4; k++) caja(7.15 + k * 0.25, 7.17 + k * 0.25, 0.06, 2.02, 8.93, 8.96, 'metal', 0x858388);

  // cream rear volume at the end of the driveway
  caja(0.02, 5.5, 0, 3.0, 12, 27.7, 'liso', CREMA);
  caja(0.02, 5.5, 3.0, 3.15, 11.8, 27.76, 'concreto', 0xa39b88);
  caja(2.2, 5.5, 3.1, 4.8, 15, 27.7, 'liso', CREMA2);
  caja(2.12, 5.56, 4.8, 4.92, 14.92, 27.76, 'concreto', 0x9b9484);
  ventana('frente', 0.7, 2.1, 1.0, 2.3, 12, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(2.7, 3.7, 0.06, 2.2, 11.94, 12.02, 'metal', 0x3a302b);
  ventana('frente', 4.0, 5.1, 1.0, 2.3, 12, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 2.8, 4.9, 3.45, 4.5, 15, {vidrio: VID, marco: BLANCO, nx: 3});
  // terrace planter and railing
  caja(0.2, 5.3, 3.1, 3.4, 12.0, 12.5, 'ladrillo', 0x99604a);
  for (let i = 0; i < 9; i++) {
    const x = 0.3 + i * 0.55, h = 0.22 + ((i * 7) % 5) * 0.07;
    caja(x, x + 0.42, 3.35, 3.4 + h, 12.05, 12.45, 'liso', i % 2 ? 0x3f5c31 : 0x54713c);
  }
  baranda('frente', 0.1, 5.4, 3.15, 11.95, {alto: 0.8, color: NEGRO, cada: 0.3});

  // ---------- Upper floor: grey front block ----------
  const X0 = 6.5, X1 = 11.98;
  caja(X0 - 0.15, X1, 3.5, 6.3, 8.6, 10.4, 'liso', GRIS);
  caja(X0 - 0.3, X1, 6.3, 6.65, 8.4, 10.5, 'concreto', CAPA);
  caja(X0 - 0.22, X1, 6.65, 6.8, 8.5, 10.5, 'concreto', 0x55545a);
  caja(X0 - 0.25, X1, 3.4, 3.62, 8.45, 10.4, 'concreto', 0x737178);
  ventana('frente', 6.8, 9.05, 3.95, 5.95, 8.6, {vidrio: VID, marco: BLANCO, nx: 3, grosor: 0.08});
  ventana('frente', 9.4, 11.65, 3.95, 5.95, 8.6, {vidrio: VID, marco: BLANCO, nx: 3, grosor: 0.08});
  caja(6.7, 11.75, 3.82, 3.93, 8.48, 8.62, 'concreto', 0xa5a3a3);

  // ---------- Body with the green tiled gable ----------
  const ZR = 15, ZB = 24, YF = 6.35, YR = 6.75, YB = 3.6;
  caja(X0, X1, 3.4, 6.2, 10.4, ZR, 'liso', GRIS);
  for (const x of [X0, X1]) {
    cuad([x, 6.2, 10.4], [x, YF, 10.4], [x, YR, ZR], [x, 6.2, ZR], 'liso', x === X0 ? VERDE : GRIS);
    cuad([x, 3.4, ZR], [x, YR, ZR], [x, YB, ZB], [x, 3.4, ZB], 'liso', x === X0 ? VERDE : GRIS);
  }
  pano('izq', 10.4, ZR, 3.58, 6.2, X0 - 0.012, 'liso', VERDE);
  cuad([X0, 3.4, ZB], [X1, 3.4, ZB], [X1, YB, ZB], [X0, YB, ZB], 'liso', GRIS);
  // roof
  cuad([X0, YF, 10.4], [X1, YF, 10.4], [X1, YR, ZR], [X0, YR, ZR], 'metal', 0x77797a);
  cuad([X0, YR, ZR], [X1, YR, ZR], [X1, YB, ZB], [X0, YB, ZB], 'metal', 0x6d7072);
  // pale verge following the slopes
  const borde = (za, ya, zb, yb) => {
    const x = X0 - 0.1;
    cuad([x, ya - 0.1, za], [x, ya + 0.08, za], [x, yb + 0.08, zb], [x, yb - 0.1, zb], 'liso', 0xcfd2cc);
    cuad([x, ya + 0.08, za], [X0 + 0.15, ya + 0.08, za], [X0 + 0.15, yb + 0.08, zb], [x, yb + 0.08, zb], 'liso', 0xcfd2cc);
    cuad([x, ya - 0.1, za], [X0, ya - 0.1, za], [X0, yb - 0.1, zb], [x, yb - 0.1, zb], 'liso', 0xa9aca6);
  };
  borde(10.4, YF, ZR, YR);
  borde(ZR, YR, ZB, YB);
  // green tile relief
  const V0 = 11.5, V1 = 14.1, W0 = 4.0, W1 = 5.6;
  const verdes = [0x245c3d, 0x37805a, 0x1d4a33, 0x2f7350];
  for (let j = 0; j < 9; j++) {
    for (let i = 0; i < 24; i++) {
      const z0 = 10.5 + i * 0.56 + (j % 2) * 0.2, z1 = z0 + 0.48;
      const y0 = 3.64 + j * 0.33, y1 = y0 + 0.26;
      if (z1 > ZB) continue;
      const lim = z1 <= ZR ? YF + (YR - YF) * (z0 - 10.4) / (ZR - 10.4) : YR + (YB - YR) * (z1 - ZR) / (ZB - ZR);
      if (y1 > lim - 0.12) continue;
      if (z1 > V0 - 0.08 && z0 < V1 + 0.08 && y1 > W0 - 0.08 && y0 < W1 + 0.08) continue;
      pano('izq', z0, z1, y0, y1, X0 - 0.035, 'liso', verdes[(i * 3 + j * 5 + ((i * j) % 3)) % 4]);
    }
  }
  ventana('izq', V0, V1, W0, W1, X0 - 0.02, {vidrio: 0x86a08f, marco: BLANCO, nx: 3, grosor: 0.08});

  // ---------- Rear facade ----------
  ventana('fondo', 6.4, 8.2, 1.0, 2.4, 27.7, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 9.3, 11.1, 1.0, 2.4, 27.7, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 0.8, 2.0, 1.0, 2.4, 27.7, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 2.9, 4.8, 3.45, 4.5, 27.7, {vidrio: VID, marco: BLANCO, nx: 2});

  // ---------- Left gate with no-parking sign ----------
  const G = 1.62;
  caja(0.1, 0.45, 0, 2.6, G, G + 0.35, 'metal', NEGRO);
  caja(1.65, 2.0, 0, 2.6, G, G + 0.35, 'metal', NEGRO);
  caja(5.38, 5.5, 0, 2.6, G, G + 0.12, 'metal', NEGRO);
  for (const y of [0.12, 1.75, 2.35]) caja(0.2, 5.45, y, y + 0.09, G + 0.02, G + 0.1, 'metal', NEGRO);
  caja(0.45, 1.65, 0.12, 0.9, G + 0.03, G + 0.08, 'metal', 0x202023);
  caja(2.0, 5.4, 0.12, 0.9, G + 0.03, G + 0.08, 'metal', 0x202023);
  for (let i = 0; i < 7; i++) {
    const x = 0.55 + i * 0.16;
    caja(x, x + 0.035, 0.12, 2.6, G, G + 0.04, 'metal', NEGRO);
  }
  for (let i = 0; i < 19; i++) {
    const x = 2.12 + i * 0.172;
    caja(x, x + 0.035, 0.12, 2.85, G, G + 0.04, 'metal', NEGRO);
  }
  caja(3.3, 3.72, 1.28, 1.86, G - 0.03, G + 0.02, 'liso', 0xf0f0ee);
  aviso('frente', 3.33, 3.69, 1.45, 1.83, G - 0.04, 'P', {fondo: 0xf4f4f2, tinta: 0xb3262b});
  pano('frente', 3.33, 3.69, 1.31, 1.43, G - 0.04, 'liso', 0x202020);

  // lattice pergola over the pedestrian entrance
  for (const y of [2.6, 2.92]) {
    for (const z of [1.62, 2.4, 3.2]) caja(0.05, 3.3, y, y + 0.05, z, z + 0.05, 'metal', NEGRO);
  }
  for (let i = 0; i < 12; i++) {
    const x = 0.08 + i * 0.285;
    caja(x, x + 0.035, 2.92, 2.96, 1.62, 3.25, 'metal', NEGRO);
    caja(x, x + 0.035, 2.6, 2.95, 1.63, 1.66, 'metal', NEGRO);
    if (i < 11) for (const z of [1.63, 3.22]) {
      const a = i % 2 ? 2.93 : 2.63, b = i % 2 ? 2.63 : 2.93;
      cuad([x, a, z], [x, a + 0.035, z], [x + 0.285, b + 0.035, z], [x + 0.285, b, z], 'metal', NEGRO);
    }
  }
  caja(0.1, 0.2, 0, 2.65, 3.15, 3.25, 'metal', NEGRO);
  caja(3.2, 3.3, 0, 2.95, 3.15, 3.25, 'metal', NEGRO);

  // ---------- Right sliding gate to the parking ----------
  const H = 1.45;
  caja(5.85, 11.95, 2.92, 3.08, H, H + 0.14, 'metal', NEGRO);
  caja(5.85, 11.95, 2.6, 2.7, H + 0.02, H + 0.1, 'metal', NEGRO);
  caja(5.85, 11.95, 0.06, 0.18, H + 0.02, H + 0.1, 'metal', NEGRO);
  for (const x of [5.86, 8.85, 11.75]) caja(x, x + 0.18, 0, 3.05, H, H + 0.14, 'metal', NEGRO);
  for (let i = 0; i < 34; i++) {
    const x = 6.1 + i * 0.168;
    caja(x, x + 0.04, 0.1, 2.95, H + 0.02, H + 0.07, 'metal', NEGRO);
  }
}
