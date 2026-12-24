export const medidas = { ancho: 7.2, fondo: 22.8, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2dc, BLANCO2 = 0xd3d0c8, REJA = 0xf0efea, VIDRIO = 0x2c3336;
  const TEJA = [0x9c9285, 0x958b7e, 0xa39a8d, 0x8f867a];
  const TEJA_OSC = [0x7b7267, 0x746c61, 0x817869, 0x6f675d];
  const XI = 0.15, XD = 7.18;
  const ZC = 12.5, ZF = 15.15;
  const yT = z => 2.85 + 0.38 * z;
  const YC = yT(ZC), YF = 6.3;

  // Corrugated fibre-cement roofing, laid in overlapping courses
  function onda(x0, x1, n, zA, yA, zB, yB, filas){
    const dx = (x1 - x0) / n;
    cuad([x0, yA - 0.02, zA], [x1, yA - 0.02, zA], [x1, yB - 0.02, zB], [x0, yB - 0.02, zB], 'liso', 0x7d7469);
    for (let f = 0; f < filas; f++){
      const t0 = f / filas, t1 = (f + 1) / filas;
      const za = zA + (zB - zA) * t0, zb = zA + (zB - zA) * t1;
      const ya = yA + (yB - yA) * t0 + 0.035, yb = yA + (yB - yA) * t1;
      for (let i = 0; i < n; i++){
        const a = x0 + i * dx, m = a + dx / 2, b = a + dx;
        const c = (Math.floor(i / 3) * 5 + f * 3 + ((i * f) % 2)) % 4;
        cuad([a, ya, za], [m, ya + 0.06, za], [m, yb + 0.06, zb], [a, yb, zb], 'liso', TEJA[c]);
        cuad([m, ya + 0.06, za], [b, ya, za], [b, yb, zb], [m, yb + 0.06, zb], 'liso', TEJA_OSC[c]);
      }
    }
  }

  // ---------- Main volume: low at the street, rising to the rear ridge ----------
  caja(XI, XD, 0, 2.75, 0, ZF, 'liso', BLANCO);
  for (const x of [XI, XD]){
    cuad([x, 2.7, 0], [x, 2.7, ZC], [x, YC - 0.01, ZC], [x, yT(0) - 0.01, 0], 'liso', BLANCO);
    cuad([x, 2.7, ZC], [x, 2.7, ZF], [x, YF - 0.01, ZF], [x, YC - 0.01, ZC], 'liso', BLANCO);
  }
  pano('fondo', XI, XD, 2.7, YF, ZF, 'liso', BLANCO2);
  pano('frente', XI, XD, 2.7, 2.85, 0, 'liso', BLANCO);

  // Main roof, short rear slope and ridge
  onda(0.06, 7.2, 26, -0.55, yT(-0.55), ZC, YC, 9);
  onda(0.06, 7.2, 26, ZF, YF, ZC, YC, 2);
  caja(0.06, 7.2, YC - 0.04, YC + 0.12, ZC - 0.14, ZC + 0.14, 'liso', 0x8b8276);

  // Verge boards on the sides
  for (const x of [0.07, 7.195]){
    cuad([x, yT(-0.55) - 0.16, -0.55], [x, YC - 0.16, ZC], [x, YC + 0.03, ZC], [x, yT(-0.55) + 0.03, -0.55], 'liso', 0xc9c5bb);
    cuad([x, YC - 0.16, ZC], [x, YF - 0.16, ZF], [x, YF + 0.03, ZF], [x, YC + 0.03, ZC], 'liso', 0xc9c5bb);
  }
  // Eave: soffit, gutter and rafter ends
  cuad([0.08, 2.56, -0.5], [7.19, 2.56, -0.5], [7.19, 2.6, 0], [0.08, 2.6, 0], 'liso', 0xbdb8ad);
  caja(0.06, 7.2, 2.5, 2.65, -0.62, -0.49, 'metal', 0xb9b6ae);
  for (let i = 0; i < 9; i++){
    const x = 0.2 + i * 0.85;
    caja(x, x + 0.08, 2.46, 2.58, -0.5, 0, 'liso', 0xd8d5cc);
  }

  // ---------- Main facade ----------
  caja(XI, XD, 2.32, 2.5, -0.1, 0, 'liso', 0xd9d5ca);
  caja(XI, 5.35, 0, 0.5, -0.06, 0, 'liso', 0xc9c5bc);
  caja(XI, 0.4, 0, 2.5, -0.14, 0, 'liso', BLANCO);
  caja(5.2, 5.42, 0, 2.5, -0.14, 0, 'liso', BLANCO);
  caja(6.98, XD, 0, 2.5, -0.14, 0, 'liso', BLANCO);
  caja(0.4, 5.2, 0.5, 0.58, -0.14, 0, 'liso', BLANCO2);

  // Continuous glazing behind white security bars
  rejilla(0.4, 5.2, 0.6, 2.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VIDRIO, marco: BLANCO, grosor: 0.06, nx: 2, ny: 1});
  }, {margenX: 0.04, margenY: 0.02});
  for (let i = 0; i <= 34; i++){
    const x = 0.42 + i * 0.139;
    caja(x, x + 0.025, 0.55, 2.34, -0.13, -0.1, 'metal', REJA);
  }
  for (const y of [0.66, 1.2, 1.78, 2.22]) caja(0.4, 5.2, y, y + 0.035, -0.14, -0.1, 'metal', REJA);

  // Entrance on the right with a white lattice gate
  ventana('frente', 5.46, 6.94, 1.98, 2.3, 0, {vidrio: VIDRIO, marco: BLANCO, nx: 3});
  pano('frente', 5.44, 6.96, 0.02, 1.96, -0.01, 'liso', 0x5b5a56);
  for (const x of [5.44, 6.17, 6.9]) caja(x, x + 0.06, 0, 1.98, -0.12, 0, 'metal', REJA);
  for (const y of [0.06, 0.95, 1.92]) caja(5.44, 6.96, y, y + 0.05, -0.12, -0.04, 'metal', REJA);
  for (const h of [5.5, 6.23]){
    for (let j = 0; j < 6; j++){
      const y = 0.1 + j * 0.3, w = 0.67, d = 0.035;
      cuad([h, y, -0.08], [h + w, y + 0.3, -0.08], [h + w, y + 0.3 + d, -0.08], [h, y + d, -0.08], 'metal', REJA);
      cuad([h, y + 0.3, -0.085], [h + w, y, -0.085], [h + w, y + d, -0.085], [h, y + 0.3 + d, -0.085], 'metal', REJA);
    }
  }

  // ---------- Dormer on the right half of the roof ----------
  const DX = 4.5, DZ = 4, DE = 10.4;
  const yD = z => 5.8 + 0.15 * (z - 3.6);
  caja(DX, XD, 4.2, 5.8, DZ, DZ + 0.25, 'liso', BLANCO);
  for (const x of [DX, XD]){
    cuad([x, 4.25, DZ], [x, yT(DE) - 0.05, DE], [x, yD(DE), DE], [x, yD(DZ), DZ], 'liso', BLANCO);
  }
  onda(4.32, 7.2, 11, 3.6, yD(3.6), 10.5, yD(10.5), 4);
  caja(4.32, 7.2, 5.68, 5.8, 3.58, 3.66, 'liso', 0xd9d5ca);
  cuad([4.32, 5.71, 3.64], [7.2, 5.71, 3.64], [7.2, 5.76, DZ], [4.32, 5.76, DZ], 'liso', 0xbdb8ad);
  cuad([4.33, 5.7, 3.6], [4.33, yD(DE) - 0.08, DE], [4.33, yD(DE) + 0.03, DE], [4.33, 5.83, 3.6], 'liso', 0xd0ccc2);
  ventana('frente', 4.85, 7.05, 4.6, 5.62, DZ, {vidrio: VIDRIO, marco: BLANCO, nx: 4, ny: 1});
  caja(4.78, 7.12, 4.52, 4.6, DZ - 0.1, DZ, 'liso', BLANCO2);
  for (let i = 0; i < 15; i++){
    const x = 4.92 + i * 0.146;
    caja(x, x + 0.022, 4.58, 5.64, DZ - 0.09, DZ - 0.065, 'metal', REJA);
  }
  caja(4.85, 7.05, 5.08, 5.11, DZ - 0.09, DZ - 0.05, 'metal', REJA);

  // ---------- Left side: white wall, brown door, small upper windows ----------
  caja(0.09, XI, 0, 2.08, 2.6, 3.65, 'liso', 0xb9b4aa);
  pano('izq', 2.68, 3.57, 0.02, 2.0, 0.08, 'liso', 0x56382d);
  caja(0.05, 0.09, 0.95, 1.05, 2.76, 2.84, 'metal', 0xb0aca4);
  caja(0.1, XI, 1.75, 2.0, 1.3, 1.8, 'liso', 0x6d7a72);
  caja(0.07, XI, 1.35, 2.0, 4.7, 5.15, 'metal', 0xaaa99c);
  ventana('izq', 7.5, 8.4, 3.3, 4.6, XI, {vidrio: VIDRIO, marco: 0xb5b1a7, nx: 2, ny: 2});
  ventana('izq', 10.2, 11.1, 3.9, 5.2, XI, {vidrio: VIDRIO, marco: 0xb5b1a7, nx: 2, ny: 2});
  ventana('izq', 12.8, 13.6, 3.9, 5.1, XI, {vidrio: VIDRIO, marco: 0xb5b1a7, nx: 2, ny: 2});
  ventana('izq', 10.2, 11.2, 1.0, 2.1, XI, {vidrio: VIDRIO, marco: 0xb5b1a7, nx: 2});
  caja(0.1, XI, 0, 0.3, 3.65, ZF, 'liso', 0xb4b0a7);

  // ---------- Rear: upper windows and low extensions following the lot ----------
  ventana('fondo', 0.9, 2.3, 3.9, 5.1, ZF, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('fondo', 4.4, 6.2, 3.9, 5.1, ZF, {vidrio: VIDRIO, marco: BLANCO, nx: 3});
  pano('fondo', 1.0, 1.95, 0.02, 2.1, ZF + 0.01, 'liso', 0x6b6660);

  caja(3.6, XD, 0, 2.7, ZF, 19.4, 'liso', BLANCO2);
  caja(3.55, 7.19, 2.7, 2.84, ZF, 19.45, 'concreto', 0x9a9388);
  ventana('izq', 16.4, 18.2, 1.0, 2.1, 3.6, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  caja(4.8, XD, 0, 2.45, 19.4, 22.7, 'liso', BLANCO2);
  caja(4.75, 7.19, 2.45, 2.58, 19.4, 22.75, 'concreto', 0x8f887d);
  ventana('izq', 20.4, 21.6, 1.0, 2.0, 4.8, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  pano('fondo', 5.5, 6.4, 0.02, 2.05, 22.71, 'liso', 0x6b6660);
}
