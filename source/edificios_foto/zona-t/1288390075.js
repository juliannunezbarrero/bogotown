export const medidas = { ancho: 10.1, fondo: 13.7, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 13.6;
  const blanco = 0xe6e3df, lateral = 0xcfccc6, rosa = 0xe3c3cd, rosaOsc = 0xd3afba;
  const negro = 0x1f2124, vid = 0x66757a, vidOsc = 0x2c3437, marcoBl = 0xe9e5e4;
  const gris = 0xa9a59e, verde = 0x66743a, verde2 = 0x7d8848;

  // ---------- Main volumes ----------
  caja(0, 7.0, 0, 3.25, 0.25, D, 'liso', lateral);
  caja(7.0, W, 0, 3.25, 1.0, D, 'liso', lateral);
  caja(0, W, 3.25, 6.0, 0.14, D, 'liso', lateral);
  caja(9.94, W, 0, 3.25, 0, 1.0, 'liso', blanco);
  caja(7.0, 9.94, 2.95, 3.25, 0.05, 1.0, 'liso', blanco);
  caja(7.0, 9.94, 0, 0.06, 0, 1.0, 'concreto', gris);

  // ---------- Front fascia, parapets and roof ----------
  caja(0, W, 5.7, 6.5, 0, 0.3, 'liso', blanco);
  caja(0, 0.18, 6.0, 6.4, 0.3, D, 'liso', blanco);
  caja(W - 0.18, W, 6.0, 6.4, 0.3, D, 'liso', blanco);
  caja(0.18, W - 0.18, 6.0, 6.4, D - 0.18, D, 'liso', blanco);
  techo(0.18, W - 0.18, 0.3, D - 0.18, 6.02, 'concreto', 0x99968f);
  caja(3.6, 5.6, 6.0, 6.25, 5.0, 7.2, 'liso', blanco);
  techo(3.7, 5.5, 5.1, 7.1, 6.27, 'vidrio', vid);
  caja(7.4, 8.4, 6.0, 6.42, 9.5, 10.3, 'metal', 0xb9bbba);
  caja(1.4, 1.9, 6.0, 6.35, 10.2, 10.7, 'metal', 0xa6a8a7);

  // ---------- Upper floor: continuous black framed glazing ----------
  caja(0, W, 3.25, 3.4, 0, 0.2, 'metal', negro);
  caja(0, W, 5.6, 5.7, 0.02, 0.2, 'metal', negro);
  caja(0, 0.13, 3.4, 5.6, 0, 0.2, 'metal', negro);
  caja(9.94, W, 3.4, 5.6, 0, 0.2, 'metal', negro);
  caja(6.13, 6.31, 3.4, 5.6, 0, 0.2, 'metal', negro);
  ventana('frente', 0.13, 3.2, 3.4, 5.6, 0.14, {vidrio: vid, marco: negro, grosor: 0.05});
  ventana('frente', 3.2, 6.13, 3.4, 5.6, 0.14, {vidrio: vid, marco: negro, grosor: 0.05});
  ventana('frente', 6.31, 9.94, 3.4, 5.6, 0.14, {vidrio: vid, marco: negro, grosor: 0.05});

  // JUANA GOMEZ sign and heart
  const rojo = 0xa84448;
  aviso('frente', 7.6, 9.4, 6.1, 6.38, -0.015, 'JUANA GOMEZ', {fondo: blanco, tinta: rojo});
  const hx = 8.5, hy = 5.93, hz = -0.02;
  cuad([hx, hy - 0.12, hz], [hx + 0.13, hy + 0.03, hz], [hx, hy + 0.06, hz], [hx - 0.13, hy + 0.03, hz], 'liso', rojo);
  cuad([hx, hy + 0.05, hz], [hx - 0.13, hy + 0.03, hz], [hx - 0.1, hy + 0.1, hz], [hx - 0.04, hy + 0.1, hz], 'liso', rojo);
  cuad([hx, hy + 0.05, hz], [hx + 0.13, hy + 0.03, hz], [hx + 0.1, hy + 0.1, hz], [hx + 0.04, hy + 0.1, hz], 'liso', rojo);

  // ---------- Pink shopfront ----------
  caja(0, 0.5, 0, 3.25, 0, 0.3, 'liso', rosa);
  caja(4.05, 4.5, 0, 3.25, 0, 0.3, 'liso', rosa);
  caja(0.5, 4.05, 2.62, 3.25, 0, 0.3, 'liso', rosa);
  caja(0.5, 4.05, 0, 0.1, 0.02, 0.3, 'liso', rosaOsc);
  ventana('frente', 0.5, 1.75, 0.1, 2.62, 0.25, {vidrio: vid, marco: marcoBl, grosor: 0.06});
  ventana('frente', 1.75, 2.9, 0.1, 2.62, 0.25, {vidrio: vid, marco: marcoBl, grosor: 0.08});
  ventana('frente', 2.9, 4.05, 0.1, 2.62, 0.25, {vidrio: vid, marco: marcoBl, grosor: 0.08});
  caja(2.8, 2.83, 1.0, 1.4, 0.12, 0.25, 'metal', 0xc9c9c9);
  caja(2.97, 3.0, 1.0, 1.4, 0.12, 0.25, 'metal', 0xc9c9c9);
  // Rows of mirror bulbs seen in the shop window
  for (const bx of [2.05, 2.5, 3.2, 3.75]) {
    for (let k = 0; k < 7; k++) {
      const by = 1.25 + k * 0.17;
      pano('frente', bx - 0.03, bx + 0.03, by, by + 0.06, 0.215, 'liso', 0xfffbea);
    }
  }
  aviso('frente', 1.45, 2.15, 2.77, 3.12, -0.015, 'lilo', {fondo: rosa, tinta: 0x7f9fdc});
  aviso('frente', 2.18, 3.1, 2.85, 3.02, -0.015, 'BEAUTY STUDIO', {fondo: rosa, tinta: 0x8fa9dc});

  // ---------- Casa Bariloche: white wall and window ----------
  caja(4.5, 4.75, 0, 3.25, 0.03, 0.3, 'liso', blanco);
  caja(6.25, 7.0, 0, 3.25, 0.03, 0.3, 'liso', blanco);
  caja(4.75, 6.25, 2.45, 3.25, 0.03, 0.3, 'liso', blanco);
  caja(4.75, 6.25, 0, 0.75, 0.03, 0.3, 'liso', blanco);
  ventana('frente', 4.75, 6.25, 0.75, 2.45, 0.25, {vidrio: vidOsc, marco: negro, grosor: 0.06, nx: 2});
  aviso('frente', 4.85, 5.75, 2.88, 3.14, 0.015, 'CASA', {fondo: blanco, tinta: 0x35322f});
  aviso('frente', 4.62, 5.98, 2.58, 2.86, 0.015, 'BARILOCHE', {fondo: blanco, tinta: 0x35322f});
  // Address plate, mailbox and intercom on the pier
  aviso('frente', 6.45, 6.8, 2.12, 2.32, 0.015, '79-15', {fondo: 0x2b2b2b, tinta: 0xf0f0f0});
  caja(6.42, 6.82, 1.3, 1.62, -0.05, 0.05, 'metal', 0xb5b4b0);
  caja(6.52, 6.72, 1.75, 1.98, -0.02, 0.05, 'metal', 0x77787a);

  // ---------- Recessed cafe front ----------
  ventana('frente', 7.05, 7.95, 0.06, 2.85, 1.0, {vidrio: vidOsc, marco: negro, grosor: 0.08});
  caja(7.8, 7.84, 1.0, 1.5, 0.88, 1.0, 'metal', 0xc2c2c2);
  ventana('frente', 7.95, 9.94, 0.06, 2.85, 1.0, {vidrio: vidOsc, marco: negro, grosor: 0.08});
  aviso('frente', 8.3, 9.6, 2.15, 2.4, 0.965, 'CAFETERIA', {fondo: 0xe6e3da, tinta: 0x252829});
  aviso('frente', 8.12, 9.78, 1.35, 2.05, 0.965, 'COFFEE', {fondo: vidOsc, tinta: 0xe9e9e4});
  aviso('frente', 8.3, 9.6, 0.98, 1.22, 0.965, 'PASTELERIA', {fondo: 0xe6e3da, tinta: 0x252829});
  // Red and white artwork next to the entrance
  pano('frente', 7.2, 7.5, 0.6, 2.2, 0.965, 'liso', 0xa8392f);
  pano('frente', 7.26, 7.44, 1.55, 2.0, 0.955, 'liso', 0xe8ded2);

  // ---------- Black awning ----------
  const ax0 = 6.1, ax1 = W, az = -1.45, toldo = 0x2b2c30;
  cuad([ax0, 3.22, 0.03], [ax1, 3.22, 0.03], [ax1, 2.75, az], [ax0, 2.75, az], 'liso', toldo);
  caja(ax0, ax1, 2.42, 2.76, az, az + 0.03, 'liso', toldo);
  cuad([ax0, 3.22, 0.03], [ax0, 2.75, az], [ax0, 2.42, az], [ax0, 2.8, 0.03], 'liso', toldo);
  cuad([ax1, 3.22, 0.03], [ax1, 2.75, az], [ax1, 2.42, az], [ax1, 2.8, 0.03], 'liso', toldo);
  caja(ax0, ax1, 3.14, 3.24, -0.06, 0.05, 'metal', negro);
  const textos = [[6.15, 6.8, 'Beatrice'], [6.85, 7.85, 'PASTELERIA'], [7.9, 8.5, 'Beatrice'], [8.55, 9.45, 'CAFETTERIA'], [9.48, 10.05, 'Beatrice']];
  for (const t of textos) {
    aviso('frente', t[0], t[1], 2.48, 2.7, az - 0.012, t[2], {fondo: toldo, tinta: 0xf4f4f2});
  }
  // Slim black post supporting the awning corner
  caja(9.62, 9.69, 0, 2.6, -1.44, -1.37, 'metal', negro);

  // ---------- White terrace planters ----------
  caja(4.6, 6.75, 0, 0.8, -0.45, 0.05, 'liso', blanco);
  techo(4.66, 6.69, -0.39, 0.02, 0.81, 'liso', 0x5b4a39);
  for (let k = 0; k < 10; k++) {
    const x = 4.68 + k * 0.2;
    caja(x, x + 0.19, 0.78, 1.08 + ((k * 7) % 5) * 0.045, -0.36, -0.06, 'liso', k % 2 ? verde : verde2);
  }
  caja(9.72, W, 0, 0.8, -1.45, 0.02, 'liso', blanco);
  techo(9.77, W - 0.05, -1.4, -0.03, 0.81, 'liso', 0x5b4a39);
  for (let k = 0; k < 7; k++) {
    const z = -1.38 + k * 0.19;
    caja(9.78, 10.04, 0.78, 1.12 + ((k * 3) % 4) * 0.05, z, z + 0.18, 'liso', k % 2 ? verde2 : verde);
  }

  // ---------- Back facade (inferred) ----------
  rejilla(0.7, 9.4, 3.9, 5.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: vid, marco: negro, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 1.1, 3.1, 1.0, 2.4, D, {vidrio: vid, marco: negro, nx: 2});
  ventana('fondo', 6.9, 8.9, 1.0, 2.4, D, {vidrio: vid, marco: negro, nx: 2});
  caja(4.5, 5.5, 0, 2.2, D - 0.05, D + 0.04, 'metal', 0x55585a);
  caja(0, W, 3.18, 3.3, D - 0.05, D + 0.04, 'liso', blanco);
}
