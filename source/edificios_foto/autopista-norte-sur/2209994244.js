export const medidas = { ancho: 21.7, fondo: 24.5, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, BLANCO2 = 0xcfcfca, GRIS = 0x8e9090, ROJO = 0xc0303c, CREMA = 0xe9e2d6;
  const VID = 0x22282c, MARCO = 0x3a3634, MADERA = 0x5a4a3a, CUB = 0x85857f;

  // ---- Main volumes ----
  caja(0, 5.8, 0, 3.6, 1.0, 4.7, 'liso', BLANCO);         // projecting white block
  caja(5.8, 21.3, 0, 3.45, 2.0, 4.7, 'liso', BLANCO);     // dining room, recessed under awning
  caja(17.4, 21.3, 0, 3.45, 4.7, 6.4, 'liso', BLANCO2);   // rear right corner
  caja(0, 4.5, 0, 3.4, 4.7, 12.5, 'liso', BLANCO2);       // left wing
  caja(0, 6.4, 0, 3.4, 12.5, 24.5, 'liso', BLANCO2);      // rear pavilion

  // ---- Flat roofs ----
  techo(0.15, 5.65, 1.15, 4.6, 3.62, 'concreto', CUB);
  techo(5.8, 21.15, 2.15, 4.55, 3.47, 'concreto', CUB);
  techo(17.55, 21.15, 4.55, 6.25, 3.47, 'concreto', CUB);
  techo(0.15, 4.35, 4.7, 12.5, 3.42, 'concreto', CUB);
  techo(0.15, 6.25, 12.65, 24.35, 3.42, 'concreto', CUB);

  // ---- Copings and parapets ----
  caja(0, 5.85, 3.6, 3.74, 0.92, 1.12, 'liso', GRIS);
  caja(0, 0.15, 3.6, 3.74, 1.12, 4.7, 'liso', GRIS);
  caja(5.65, 5.8, 3.6, 3.74, 1.12, 4.7, 'liso', GRIS);
  caja(5.8, 21.3, 3.45, 3.6, 2.0, 2.15, 'liso', GRIS);
  caja(21.15, 21.3, 3.45, 3.6, 2.15, 6.4, 'liso', GRIS);
  caja(5.8, 17.4, 3.45, 3.6, 4.55, 4.7, 'liso', GRIS);
  caja(17.4, 21.15, 3.45, 3.6, 6.25, 6.4, 'liso', GRIS);
  caja(0, 0.15, 3.4, 3.55, 4.7, 24.5, 'liso', GRIS);
  caja(4.35, 4.5, 3.4, 3.55, 4.7, 12.5, 'liso', GRIS);
  caja(6.25, 6.4, 3.4, 3.55, 12.5, 24.5, 'liso', GRIS);
  caja(0.15, 6.25, 3.4, 3.55, 24.35, 24.5, 'liso', GRIS);
  caja(4.5, 6.25, 3.4, 3.55, 12.5, 12.65, 'liso', GRIS);

  // ---- Left white block: high horizontal window and service door ----
  ventana('frente', 1.2, 3.6, 1.95, 2.65, 1.0, {vidrio: VID, marco: MARCO, nx: 4});
  caja(4.55, 5.45, 0, 2.15, 0.95, 1.0, 'metal', 0xb9bbb9);
  caja(5.27, 5.34, 1.0, 1.12, 0.9, 0.95, 'metal', 0x444444);
  pano('frente', 0, 4.5, 0, 0.2, 0.98, 'concreto', 0x9a9a94);

  // ---- Shopfront under the awning ----
  ventana('frente', 6.2, 8.6, 1.1, 2.6, 2.0, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 8.8, 11.2, 1.1, 2.6, 2.0, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 11.5, 13.3, 0.05, 2.6, 2.0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 13.5, 15.4, 0.9, 2.6, 2.0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 15.6, 17.4, 0.9, 2.6, 2.0, {vidrio: VID, marco: MARCO, nx: 2});
  caja(6.1, 11.3, 1.0, 1.1, 1.85, 2.0, 'liso', MADERA);
  caja(13.45, 17.45, 0.8, 0.9, 1.85, 2.0, 'liso', MADERA);
  pano('frente', 5.8, 11.45, 0, 0.2, 1.98, 'concreto', 0x9a9a94);
  pano('frente', 13.4, 21.3, 0, 0.2, 1.98, 'concreto', 0x9a9a94);

  // ---- Red and white awning: nine broad stripes ----
  const A0 = 5.85, A1 = 21.3, N = 9, W = (A1 - A0) / N;
  const YT = 3.52, YB = 2.72, ZT = 1.98, ZB = -0.5, YV = 2.42;
  for (let i = 0; i < N; i++) {
    const a = A0 + i * W, b = a + W, c = i % 2 === 0 ? ROJO : CREMA;
    cuad([a, YB, ZB], [b, YB, ZB], [b, YT, ZT], [a, YT, ZT], 'liso', c);
    cuad([a, YV, ZB], [b, YV, ZB], [b, YB, ZB], [a, YB, ZB], 'liso', c);
  }
  // awning front tube and support arms
  caja(A0, A1, YV, YV + 0.06, ZB + 0.02, ZB + 0.08, 'metal', 0x6b6b68);
  [5.9, 9.4, 12.6, 15.8, 18.5, 21.2].forEach(function (x) {
    caja(x, x + 0.06, YV, YV + 0.06, ZB + 0.02, 2.0, 'metal', 0x6b6b68);
  });

  // ---- Timber terrace posts and beam ----
  [9.4, 11.2, 12.6, 14.2, 15.8, 17.4].forEach(function (x) {
    caja(x - 0.06, x + 0.06, 0, YV, -0.42, -0.3, 'liso', MADERA);
  });
  caja(9.34, 17.46, 2.2, 2.32, -0.4, -0.32, 'liso', MADERA);
  baranda('frente', 12.6, 17.4, 0, -0.36, {alto: 0.9, color: MADERA, cada: 0.6});

  // ---- Weathered billboard over the right end of the roof ----
  caja(16.4, 21.3, 3.95, 5.7, 3.2, 3.35, 'liso', 0xc9cac8);
  [16.7, 18.8, 20.9].forEach(function (x) {
    caja(x, x + 0.1, 3.45, 5.5, 3.35, 3.45, 'metal', 0x5c5f60);
    cuad([x, 3.47, 4.3], [x + 0.1, 3.47, 4.3], [x + 0.1, 5.1, 3.45], [x, 5.1, 3.45], 'metal', 0x5c5f60);
  });
  pano('frente', 16.4, 17.5, 3.95, 5.7, 3.18, 'liso', 0xb7babb);
  // faded remains of the lettering
  for (let i = 0; i < 8; i++) {
    const x = 17.9 + i * 0.36;
    pano('frente', x, x + 0.24, 4.8, 5.1 + (i % 3 === 0 ? 0.14 : 0), 3.18, 'liso', 0xb59f98);
  }
  pano('frente', 18.2, 20.5, 4.45, 4.53, 3.18, 'liso', 0xb5a8a2);

  // ---- Left side ----
  ventana('izq', 2.0, 3.6, 1.95, 2.65, 0, {vidrio: VID, marco: MARCO, nx: 2});
  for (let i = 0; i < 5; i++) {
    const z = 6.2 + i * 3.7;
    ventana('izq', z, z + 1.6, 1.7, 2.6, 0, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---- Right side ----
  ventana('der', 2.7, 5.4, 1.1, 2.5, 21.3, {vidrio: VID, marco: MARCO, nx: 3});

  // ---- Courtyard faces ----
  ventana('der', 6.2, 7.8, 1.2, 2.5, 4.5, {vidrio: VID, marco: MARCO, nx: 2});
  caja(4.5, 4.55, 0, 2.15, 9.0, 9.95, 'metal', 0x8d9190);
  for (let i = 0; i < 3; i++) {
    const z = 13.6 + i * 3.6;
    ventana('der', z, z + 1.8, 1.2, 2.5, 6.4, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 7.0, 8.6, 1.7, 2.5, 4.7, {vidrio: VID, marco: MARCO, nx: 2});
  caja(10.2, 11.2, 0, 2.15, 4.7, 4.75, 'metal', 0x8d9190);
  ventana('fondo', 12.6, 14.2, 1.7, 2.5, 4.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 18.4, 20.2, 1.7, 2.5, 6.4, {vidrio: VID, marco: MARCO, nx: 2});

  // ---- Back ----
  ventana('fondo', 0.9, 2.5, 1.7, 2.6, 24.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 3.9, 5.5, 1.7, 2.6, 24.5, {vidrio: VID, marco: MARCO, nx: 2});

  // ---- Roof equipment ----
  caja(8.2, 9.1, 3.45, 4.0, 3.3, 4.1, 'metal', 0xa3a6a5);
  caja(2.0, 3.0, 3.4, 4.0, 8.0, 9.0, 'metal', 0xa3a6a5);
}
