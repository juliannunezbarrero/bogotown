export const medidas = { ancho: 22.5, fondo: 11.3, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdedf, BLANCO2 = 0xc9cccf, GRIS = 0xa9adb0, OSCURO = 0x34373b, NERVIO = 0x44484d;
  const VID = 0x2b3640, MARCO = 0x25282b, CREMA = 0xcfc3a4;
  const X0 = 0.5, X1 = 16.6, ZF = 0.35, ZB = 11.15;

  // ---- Main massing: left bay slightly recessed, main body flush ----
  caja(X0, 3.0, 0, 11.1, 0.85, ZB, 'liso', BLANCO2);
  caja(3.0, X1, 0, 11.1, ZF, ZB, 'liso', BLANCO);
  // vertical piers framing the left bay
  caja(X0, 0.8, 0, 11.1, 0.35, 0.85, 'liso', BLANCO);
  caja(3.0, 3.6, 0, 11.1, 0.12, ZF, 'liso', BLANCO);
  // plinth
  caja(3.6, X1, 0, 0.5, 0.25, ZF, 'concreto', 0x85878a);
  // thin floor bands
  caja(3.6, X1, 5.02, 5.17, 0.22, ZF, 'liso', BLANCO2);
  caja(3.6, X1, 8.2, 8.32, 0.27, ZF, 'liso', BLANCO2);
  caja(0.8, 3.0, 4.9, 5.1, 0.6, 0.85, 'liso', BLANCO);
  caja(0.8, 3.0, 8.15, 8.35, 0.6, 0.85, 'liso', BLANCO);

  // ---- Ground floor ----
  ventana('frente', 1.0, 2.7, 0.05, 2.7, 0.85, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 1.0, 2.7, 2.95, 4.5, 0.85, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 4.7, 6.2, 0.05, 3.7, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 8.0, 14.4, 0.55, 3.8, ZF, {vidrio: VID, marco: MARCO, nx: 5, ny: 2, grosor: 0.1});
  // shopfront canopy lip and sign
  caja(7.7, 14.7, 3.86, 3.98, -0.1, ZF, 'metal', OSCURO);
  caja(7.7, 14.7, 4.08, 4.95, 0.23, ZF, 'liso', 0xe6e7e7);
  aviso('frente', 7.8, 14.6, 4.13, 4.9, 0.21, 'PISCINAS Y EQUIPOS', {fondo: 0xe6e7e7, tinta: 0x222426});

  // ---- Second and third floors: narrow, small and large windows ----
  const pisos = [[5.55, 7.85], [8.7, 10.8]];
  for (const [a, b] of pisos) {
    ventana('frente', 1.0, 2.6, a - 0.15, b + 0.05, 0.85, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    ventana('frente', 4.9, 6.2, a + 0.35, b, ZF, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
    ventana('frente', 8.2, 14.2, a, b, ZF, {vidrio: VID, marco: MARCO, nx: 4, ny: 1, grosor: 0.1});
    // projecting sill and head around the large window
    caja(8.0, 14.4, a - 0.14, a - 0.02, 0.14, ZF, 'liso', GRIS);
    caja(8.0, 14.4, b + 0.02, b + 0.12, 0.14, ZF, 'liso', BLANCO2);
  }

  // ---- Projecting terrace slab and tall white parapet ----
  caja(X0, X1, 11.1, 11.6, -0.75, ZB, 'liso', BLANCO);
  caja(X0, X1, 11.6, 12.65, -0.75, -0.5, 'liso', BLANCO);
  caja(X0, X0 + 0.22, 11.6, 12.65, -0.5, 2.7, 'liso', BLANCO);
  caja(X1 - 0.22, X1, 11.6, 12.65, -0.5, 2.7, 'liso', BLANCO);
  caja(X0, X1, 11.55, 11.62, -0.79, -0.75, 'liso', GRIS);
  techo(X0 + 0.22, X1 - 0.22, -0.5, 2.7, 11.61, 'concreto', 0x96928a);
  baranda('frente', X0 + 0.1, X1 - 0.1, 12.65, -0.62, {alto: 0.42, color: 0x777b7f, cada: 1.3});

  // ---- Recessed top storey with glazing onto the terrace ----
  caja(X0, X1, 11.6, 13.5, 2.7, ZB, 'liso', BLANCO);
  rejilla(1.0, 16.1, 11.65, 13.4, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 2.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.12, margenY: 0.03});
  // posts carrying the roof overhang
  for (let i = 0; i < 6; i++) {
    const x = 0.8 + i * 3.06;
    caja(x, x + 0.14, 11.6, 13.5, 0.45, 0.59, 'metal', 0x4a4e52);
  }
  // planter visible at the right end of the terrace
  caja(13.0, 15.4, 11.6, 12.85, -0.1, 0.35, 'liso', 0x9b7a3c);

  // ---- Dark ribbed roof volume ----
  caja(X0, X1, 13.5, 15.4, 0.3, ZB, 'metal', OSCURO);
  for (let i = 0; i < 53; i++) {
    const x = X0 + 0.1 + i * 0.3;
    caja(x, x + 0.11, 13.58, 15.32, 0.22, 0.3, 'metal', NERVIO);
  }
  for (let i = 0; i < 31; i++) {
    const z = 1.65 + i * 0.3;
    caja(X1, X1 + 0.05, 13.58, 15.32, z, z + 0.11, 'metal', NERVIO);
    caja(X0 - 0.05, X0, 13.58, 15.32, z, z + 0.11, 'metal', NERVIO);
  }
  // roof edge trim, deck and rooftop elements
  caja(X0, X1, 15.4, 15.5, 0.2, 0.42, 'metal', 0x25282b);
  caja(X0, X1, 15.4, 15.5, ZB - 0.2, ZB, 'metal', 0x25282b);
  caja(X0, X0 + 0.2, 15.4, 15.5, 0.42, ZB - 0.2, 'metal', 0x25282b);
  caja(X1 - 0.2, X1, 15.4, 15.5, 0.42, ZB - 0.2, 'metal', 0x25282b);
  techo(X0 + 0.2, X1 - 0.2, 0.42, ZB - 0.2, 15.42, 'concreto', 0x74777a);
  caja(5.0, 7.0, 15.4, 15.58, 5.0, 7.0, 'metal', 0x8b9094);
  caja(10.5, 12.5, 15.4, 15.58, 5.0, 7.0, 'metal', 0x8b9094);

  // banner hung on the dark fascia
  caja(11.3, 14.7, 13.35, 14.75, 0.15, 0.3, 'liso', 0xc9bcc4);
  aviso('frente', 11.35, 14.65, 13.4, 14.7, 0.13, 'SE ARRIENDA', {fondo: 0xc9bcc4, tinta: 0xa02c3c});

  // ---- Right side: blank white party wall with a high slot window ----
  ventana('der', 4.0, 8.2, 12.2, 12.95, X1, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(X1, X1 + 0.04, 11.1, 11.2, 1.6, ZB, 'liso', GRIS);

  // ---- Left side: party wall, small upper windows ----
  ventana('izq', 5.0, 6.2, 9.3, 10.5, X0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 5.0, 8.0, 12.2, 13.1, X0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---- Back facade ----
  for (const [a, b] of [[1.2, 2.8], [5.7, 7.4], [8.85, 10.5], [12.0, 13.2]]) {
    rejilla(1.2, 15.9, a, b, 4, 1, (p, q, r, s) => {
      ventana('fondo', p, q, r, s, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.7, margenY: 0});
  }

  // ---- Low set-back cream wing on the right of the lot ----
  const W1 = 21.5, WF = 1.55;
  caja(X1, W1, 0, 6.7, WF, ZB, 'liso', CREMA);
  caja(X1, W1, 6.7, 6.95, WF - 0.1, WF + 0.15, 'liso', 0xb9ae92);
  caja(W1 - 0.15, W1, 6.7, 6.95, WF + 0.15, ZB, 'liso', 0xb9ae92);
  caja(X1, W1 - 0.15, 6.7, 6.95, ZB - 0.15, ZB, 'liso', 0xb9ae92);
  techo(X1, W1 - 0.15, WF + 0.15, ZB - 0.15, 6.72, 'concreto', 0x8a877f);
  ventana('frente', 17.1, 18.7, 4.2, 6.0, WF, {vidrio: VID, marco: 0x8d9092, nx: 3, ny: 2});
  ventana('frente', 19.4, 21.0, 4.2, 6.0, WF, {vidrio: VID, marco: 0x8d9092, nx: 3, ny: 2});
  ventana('frente', 16.9, 21.2, 0.1, 2.8, WF, {vidrio: VID, marco: MARCO, nx: 4, ny: 1, grosor: 0.1});
  caja(X1 + 0.1, W1, 2.95, 3.15, WF - 0.12, WF, 'metal', OSCURO);
  rejilla(17.0, 21.2, 4.2, 5.8, 2, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZB, {vidrio: VID, marco: 0x8d9092, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
}
