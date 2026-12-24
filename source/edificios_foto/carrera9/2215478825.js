export const medidas = { ancho: 11.9, fondo: 12.8, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.9, ZB = 12.6, H = 7.55, M = W / 2;
  const crema = 0xd3cbbb, crema2 = 0xc4bbab, rosa = 0xa9787a, rosaOsc = 0x8f5f60;
  const vid = 0x3a434c, marco = 0xd9d8d2, oscuro = 0x4a4141, zoc = 0x85807a;
  const pisos = [0, 2.6, 5.05];

  // Main volume
  caja(0, W, 0, H, 0, ZB, 'liso', crema);

  // Plinth, front and back
  caja(0, W, 0, 0.3, -0.05, 0, 'concreto', zoc);
  caja(0, W, 0, 0.3, ZB, ZB + 0.05, 'concreto', zoc);

  // Thin floor bands
  for (const y of [2.5, 4.95]) {
    caja(0, W, y, y + 0.1, -0.05, 0, 'liso', crema2);
    caja(0, W, y, y + 0.1, ZB, ZB + 0.05, 'liso', crema2);
  }

  // Two repeated row-house modules
  for (let m = 0; m < 2; m++) {
    const o = m * M;

    // Projecting pink vertical strip, full height
    caja(o + 3.9, o + 5.6, 0, H, -0.14, 0, 'liso', rosa);

    // Upper floors
    for (let f = 1; f < 3; f++) {
      const y0 = pisos[f] + 0.85, y1 = pisos[f] + 2.05;
      for (const a of [0.35, 2.15]) {
        ventana('frente', o + a, o + a + 1.4, y0, y1, 0, {vidrio: vid, marco: marco, nx: 2, ny: 1});
        caja(o + a - 0.06, o + a + 1.46, y0 - 0.1, y0, -0.1, 0, 'concreto', crema2);
      }
      ventana('frente', o + 4.2, o + 5.3, y0, y1, -0.14, {vidrio: vid, marco: marco, nx: 2, ny: 1});
      caja(o + 4.14, o + 5.36, y0 - 0.1, y0, -0.22, -0.14, 'concreto', rosaOsc);
    }

    // Ground floor: reddish base, wide window and entrance
    pano('frente', o + 0.12, o + 3.9, 0.3, 1.0, -0.02, 'liso', rosa);
    ventana('frente', o + 0.45, o + 3.4, 1.0, 2.15, 0, {vidrio: vid, marco: marco, nx: 4, ny: 1});
    caja(o + 0.38, o + 3.47, 0.9, 1.0, -0.1, 0, 'concreto', crema2);
    // Bars on the ground-floor window
    for (let k = 1; k < 12; k++) {
      const x = o + 0.45 + k * 2.95 / 12;
      caja(x - 0.012, x + 0.012, 1.0, 2.15, -0.09, 0, 'metal', 0xc9c8c4);
    }
    // Door with glazed sidelight
    caja(o + 4.12, o + 5.02, 0, 2.15, -0.19, -0.14, 'metal', 0x5b4340);
    caja(o + 4.22, o + 4.92, 0.25, 1.0, -0.21, -0.19, 'metal', 0x6d524d);
    caja(o + 4.22, o + 4.92, 1.15, 2.0, -0.21, -0.19, 'metal', 0x6d524d);
    caja(o + 4.86, o + 4.92, 1.02, 1.12, -0.24, -0.19, 'metal', 0xc0b48c);
    ventana('frente', o + 5.08, o + 5.42, 0.4, 2.15, -0.14, {vidrio: vid, marco: marco, ny: 2});
    caja(o + 3.9, o + 5.6, 2.27, 2.37, -0.65, -0.14, 'concreto', crema2);
    caja(o + 4.0, o + 5.5, 0, 0.1, -0.5, -0.14, 'concreto', zoc);

    // Rainwater pipe beside the party line
    caja(o + 5.72, o + 5.8, 0, H, -0.09, 0, 'metal', 0x9b948a);

    // Rear facade
    for (let f = 0; f < 3; f++) {
      const y0 = pisos[f] + 0.9, y1 = pisos[f] + 2.05;
      ventana('fondo', o + 0.5, o + 1.9, y0, y1, ZB, {vidrio: vid, marco: marco, nx: 2});
      if (f > 0) ventana('fondo', o + 2.5, o + 3.9, y0, y1, ZB, {vidrio: vid, marco: marco, nx: 2});
      ventana('fondo', o + 4.6, o + 5.3, y0 + 0.4, y1, ZB, {vidrio: vid, marco: marco});
    }
    caja(o + 2.7, o + 3.6, 0, 2.1, ZB, ZB + 0.06, 'metal', 0x6d625b);
  }

  // Dark joint between the two houses
  caja(M - 0.03, M + 0.03, 0.3, H, -0.06, 0, 'liso', 0x8d8478);

  // Dark projecting eave and light metal flashing
  caja(0, W, H, 7.72, -0.4, 12.8, 'liso', oscuro);
  caja(0, W, 7.72, 7.77, -0.4, 12.8, 'metal', 0xb9b8b4);

  // Low gabled fibre-cement roof
  const yE = 7.77, yR = 8.54, zA = 6.1, zB2 = 6.3, teja = 0xa7a5a0;
  inclinado(0, W, yE, -0.4, yR, zA, 'concreto', teja);
  inclinado(0, W, yE, 12.8, yR, zB2, 'concreto', teja);
  techo(0, W, zA, zB2, yR, 'concreto', teja);
  for (const x of [0, W]) {
    cuad([x, yE, -0.4], [x, yE, 12.8], [x, yR, zB2], [x, yR, zA], 'liso', crema2);
  }
  // Ridge cap
  caja(0, W, yR - 0.06, 8.6, 6.0, 6.4, 'concreto', 0x8f8d88);
}
