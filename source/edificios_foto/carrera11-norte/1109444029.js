export const medidas = { ancho: 7.5, fondo: 13.7, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd3c7a3, crema2 = 0xc4b78f, ladr = 0xa0583c, teja = 0x85807a, tejaOsc = 0x6b6762;
  const marco = 0x5a5650, vid = 0x3d464a, blanco = 0xdcdcd8, negro = 0x25231f, gris = 0x9a958b;
  const W = 7.5;

  // ---- Volumes ----
  caja(0, W, 0, 2.75, 0.6, 9, 'liso', crema);          // recessed ground floor
  caja(0, W, 2.7, 5.5, 0, 9, 'liso', crema);           // upper floor
  caja(0, 0.15, 0, 2.75, 0, 0.65, 'liso', crema);      // side fins
  caja(W - 0.15, W, 0, 2.75, 0, 0.65, 'liso', crema);
  caja(0, W, 0, 3.0, 8.95, 13.6, 'liso', crema2);      // rear annex
  caja(0, W, 3.0, 3.12, 8.95, 13.7, 'concreto', gris);
  caja(0, W, 0, 0.1, -1.4, 0.65, 'concreto', gris);    // front garden slab

  // ---- Gable roof, ridge parallel to the street ----
  const zr = 4.5, yr = 7.0, zf = -0.45, zb = 9.45, ye = 5.38;
  for (const x of [0.005, W - 0.005]) {
    cuad([x, 5.45, 0], [x, yr, zr], [x, 5.45, 9], [x, 5.45, zr], 'liso', crema);
  }
  cuad([0, ye, zf], [W, ye, zf], [W, yr, zr], [0, yr, zr], 'concreto', teja);
  cuad([0, ye, zb], [W, ye, zb], [W, yr, zr], [0, yr, zr], 'concreto', teja);
  const n = 25;
  for (let i = 0; i < n; i++) {
    const a = 0.08 + i * (W - 0.28) / (n - 1), b = a + 0.1;
    cuad([a, ye + 0.035, zf], [b, ye + 0.035, zf], [b, yr + 0.035, zr], [a, yr + 0.035, zr], 'concreto', tejaOsc);
    cuad([a, ye + 0.035, zb], [b, ye + 0.035, zb], [b, yr + 0.035, zr], [a, yr + 0.035, zr], 'concreto', tejaOsc);
  }
  caja(0, W, yr - 0.08, yr + 0.08, zr - 0.13, zr + 0.13, 'concreto', tejaOsc);
  // soffits and gutters
  caja(0, W, 5.27, 5.36, zf, 0.05, 'liso', crema2);
  caja(0, W, 5.27, 5.36, 8.95, zb, 'liso', crema2);
  caja(0, W, 5.27, 5.42, zf - 0.07, zf + 0.03, 'metal', 0x6e6a64);
  caja(0, W, 5.27, 5.42, zb - 0.03, zb + 0.07, 'metal', 0x6e6a64);

  // ---- Upper floor, main facade ----
  const banda = (a0, a1, nx) => {
    ventana('frente', a0, a1, 3.75, 5.15, 0, {vidrio: vid, marco: marco, grosor: 0.07, saliente: 0.07, nx: nx, ny: 2});
    caja(a0, a1, 3.3, 3.75, -0.04, 0.02, 'liso', 0x8b8578);
    for (let i = 0; i <= nx; i++) {
      const x = a0 + 0.03 + i * (a1 - a0 - 0.06) / nx;
      caja(x - 0.03, x + 0.03, 3.3, 3.75, -0.07, 0.02, 'metal', marco);
    }
    caja(a0 - 0.05, a1 + 0.05, 3.22, 3.31, -0.12, 0.02, 'concreto', crema2);
  };
  banda(0.25, 3.5, 5);
  banda(5.78, 7.4, 3);
  caja(3.6, 5.68, 2.7, 5.3, -0.08, 0.02, 'liso', 0xdacfab);
  aviso('frente', 3.8, 5.5, 3.8, 4.4, -0.1, '2848803', {fondo: 0xdacfab, tinta: 0x4a4438});
  caja(0, W, 2.66, 2.8, -0.05, 0.05, 'concreto', crema2);

  // ---- Ground floor, main facade ----
  // dark entrance
  caja(0.2, 1.25, 0.1, 2.3, 0.54, 0.62, 'metal', negro);
  pano('frente', 0.3, 0.7, 0.2, 2.2, 0.53, 'liso', 0x39332c);
  pano('frente', 0.76, 1.16, 0.2, 2.2, 0.53, 'liso', 0x39332c);
  // barred window
  ventana('frente', 1.65, 4.15, 0.95, 2.3, 0.6, {vidrio: vid, marco: blanco, nx: 5, ny: 2});
  for (let i = 0; i < 16; i++) {
    const x = 1.72 + i * 0.157;
    caja(x - 0.012, x + 0.012, 0.95, 2.3, 0.5, 0.56, 'metal', blanco);
  }
  // right-hand window and white door
  ventana('frente', 4.6, 6.05, 0.95, 2.3, 0.6, {vidrio: vid, marco: blanco, nx: 3, ny: 2});
  caja(6.3, 7.2, 0.1, 2.3, 0.54, 0.62, 'metal', blanco);
  ventana('frente', 6.42, 7.08, 1.25, 2.15, 0.54, {vidrio: vid, marco: blanco, nx: 2, ny: 1});

  // shop signs
  caja(0.15, 3.3, 2.32, 2.72, -0.08, 0.62, 'liso', 0xd8d4d2);
  aviso('frente', 0.2, 3.25, 2.35, 2.69, -0.1, 'Rolando', {fondo: 0xe4dfe0, tinta: 0x8a3557});
  caja(3.4, 4.2, 2.42, 2.68, -0.06, 0.62, 'metal', negro);
  aviso('frente', 3.43, 4.17, 2.44, 2.66, -0.08, '20-48', {fondo: 0x25231f, tinta: 0xe8e4d8});

  // ---- Low brick front wall with railings ----
  caja(1.4, 6.2, 0, 0.95, -1.4, -1.22, 'ladrillo', ladr);
  caja(1.38, 6.22, 0.95, 1.02, -1.43, -1.19, 'concreto', 0xb08a70);
  for (const x of [1.4, 3.7, 5.95]) {
    caja(x, x + 0.25, 0, 1.75, -1.43, -1.18, 'ladrillo', ladr);
  }
  baranda('frente', 1.65, 3.7, 1.02, -1.31, {alto: 0.65, color: blanco, cada: 0.16});
  baranda('frente', 3.95, 5.95, 1.02, -1.31, {alto: 0.65, color: blanco, cada: 0.16});
  caja(1.4, 1.55, 0, 0.95, -1.25, 0.62, 'ladrillo', ladr);
  // white gate on the right
  baranda('frente', 6.2, 7.42, 0.1, -1.31, {alto: 1.6, color: blanco, cada: 0.12});
  caja(7.38, 7.5, 0, 1.75, -1.4, 0.05, 'ladrillo', ladr);

  // ---- Left side ----
  ventana('izq', 5.6, 6.6, 3.8, 4.8, 0, {vidrio: vid, marco: marco, nx: 2, ny: 1, saliente: 0});

  // ---- Back ----
  ventana('fondo', 0.7, 2.9, 3.7, 5.0, 9, {vidrio: vid, marco: marco, nx: 3, ny: 1});
  ventana('fondo', 4.6, 6.8, 3.7, 5.0, 9, {vidrio: vid, marco: marco, nx: 3, ny: 1});
  ventana('fondo', 0.7, 2.7, 1.0, 2.3, 13.6, {vidrio: vid, marco: marco, nx: 3, ny: 1});
  ventana('fondo', 5.0, 6.8, 1.0, 2.3, 13.6, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  caja(3.4, 4.3, 0, 2.2, 13.55, 13.65, 'metal', 0x5b5148);
}
