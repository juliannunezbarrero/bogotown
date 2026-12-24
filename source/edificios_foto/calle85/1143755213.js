export const medidas = { ancho: 15.3, fondo: 23.6, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdedcd5, BL2 = 0xe6e4de, SUCIO = 0x89867d, TECHO = 0x77746c;
  const VID = 0x4b585f, MAR = 0xc9c9c4, OSC = 0x2c2d2f, GRIS = 0x8f9294;
  const wIzq = 0.7, wCor = 1.3, wFon = 1.6, zF = 1.0;
  const bases = [2.9, 5.63, 8.36];
  const H = 11.1;

  // ---------- Main volumes ----------
  caja(wIzq, 15.3, 2.9, H, 4.8, 20, 'concreto', BL);
  caja(wCor, 15.3, 2.9, H, zF, 4.8, 'concreto', BL);
  caja(wFon, 15.3, 2.9, H, 20, 23.5, 'concreto', BL);
  // recessed ground floor
  caja(2.2, 15.3, 0, 2.9, 2.2, 23.5, 'concreto', 0xc9c6be);
  // flush shop at the rear of the side street
  caja(wIzq, 2.2, 0, 2.9, 15.6, 20, 'concreto', BL);
  // right party wall reaching the street
  caja(14.95, 15.3, 0, 2.9, zF, 2.2, 'concreto', BL);

  // ---------- Roof slabs ----------
  caja(0.2, 15.3, H, 11.6, 0.35, 23.45, 'concreto', SUCIO);
  caja(0, 4.9, H, 11.72, -0.25, 5.2, 'concreto', SUCIO);
  caja(0, 3.2, H, 11.66, 19.5, 23.5, 'concreto', SUCIO);
  techo(0.4, 15.1, 5.3, 19.4, 11.62, 'concreto', TECHO);

  // rooftop volume
  caja(8.3, 14.2, 11.6, 13.95, 6.5, 14.5, 'concreto', 0xb9b6ad);
  caja(8.1, 14.4, 13.95, 14.15, 6.3, 14.7, 'concreto', SUCIO);
  caja(11.8, 13.4, 14.15, 14.3, 8, 10, 'concreto', SUCIO);
  ventana('frente', 9.2, 10.6, 12.5, 13.4, 6.5, {vidrio: VID, marco: MAR, nx: 2});
  ventana('izq', 8, 9.4, 12.5, 13.4, 8.3, {vidrio: VID, marco: MAR, nx: 2});
  pano('frente', 12, 12.9, 11.6, 13.6, 6.48, 'metal', 0x6d6f6e);

  // ---------- Typical floors ----------
  bases.forEach((b, i) => {
    // front corner wrap-around balcony
    caja(0.1, 4.4, b, b + 0.16, 0, zF, 'concreto', BL2);
    caja(0.1, wCor, b, b + 0.16, zF, 4.8, 'concreto', BL2);
    caja(0.1, 4.4, b + 0.16, b + 1.28, 0, 0.15, 'concreto', BL2);
    caja(0.1, 0.25, b + 0.16, b + 1.28, 0.15, 4.8, 'concreto', BL2);
    caja(0.1, wIzq, b, b + 1.28, 4.8, 4.95, 'concreto', BL2);
    caja(4.25, 4.4, b + 0.16, b + 1.28, 0.15, zF, 'concreto', BL2);
    // corner glazing
    ventana('frente', wCor + 0.05, 4.25, b + 1.15, b + 2.6, zF, {vidrio: VID, marco: MAR, nx: 3});
    ventana('izq', zF + 0.05, 2.9, b + 1.15, b + 2.6, wCor, {vidrio: VID, marco: MAR, nx: 2});
    if (i === 0) {
      baranda('frente', wCor + 0.05, 4.25, b + 1.2, 0.95, {alto: 1.35, color: 0xdadad6, cada: 0.2});
      baranda('izq', zF + 0.05, 2.9, b + 1.2, wCor - 0.05, {alto: 1.35, color: 0xdadad6, cada: 0.2});
    }

    // main facade: two groups of paired windows
    [[5.0, 6.85], [7.05, 8.9], [10.35, 12.2], [12.4, 14.25]].forEach((w, k) => {
      ventana('frente', w[0], w[1], b + 0.95, b + 2.35, zF, {vidrio: VID, marco: MAR, nx: 3});
      caja(w[0] - 0.05, w[1] + 0.05, b + 0.86, b + 0.95, zF - 0.1, zF, 'concreto', 0xc4c1b8);
      if (i === 0 && k !== 1) {
        baranda('frente', w[0], w[1], b + 0.95, zF - 0.06, {alto: 1.0, color: 0xdadad6, cada: 0.18});
      }
    });

    // side street facade: small / large / small small / large / small
    [[15.5, 17.7], [8.0, 10.4]].forEach(w => {
      ventana('izq', w[0], w[1], b + 0.85, b + 2.35, wIzq, {vidrio: VID, marco: MAR, nx: 3});
      caja(wIzq - 0.09, wIzq, b + 0.76, b + 0.85, w[0] - 0.05, w[1] + 0.05, 'concreto', 0xb9b6ad);
    });
    [[18.35, 19.15], [13.2, 14.1], [11.5, 12.4], [5.8, 6.9]].forEach(w => {
      ventana('izq', w[0], w[1], b + 1.35, b + 2.3, wIzq, {vidrio: VID, marco: MAR, nx: 2});
      caja(wIzq - 0.08, wIzq, b + 1.27, b + 1.35, w[0] - 0.04, w[1] + 0.04, 'concreto', 0xb9b6ad);
    });

    // rear corner balcony on the side street
    caja(0.1, wFon, b, b + 0.16, 20, 23.5, 'concreto', BL2);
    caja(0.1, 0.25, b + 0.16, b + 1.2, 20, 23.5, 'concreto', BL2);
    caja(0.25, wFon, b + 0.16, b + 1.2, 23.35, 23.5, 'concreto', BL2);
    caja(0.1, wIzq, b, b + 1.2, 19.88, 20, 'concreto', BL2);
    ventana('izq', 20.4, 23.0, b + 0.3, b + 2.5, wFon, {vidrio: VID, marco: MAR, nx: 3});

    // back facade
    [[2.4, 4.2], [5.6, 6.5], [7.8, 9.6], [11.0, 11.9], [12.9, 14.6]].forEach(w => {
      const chica = w[1] - w[0] < 1;
      ventana('fondo', w[0], w[1], b + (chica ? 1.35 : 0.9), b + 2.3, 23.5, {vidrio: VID, marco: MAR, nx: 2});
    });
  });

  // ---------- Ground floor: columns ----------
  [4.8, 8.4, 12.0].forEach(z => caja(wIzq, 1.15, 0, 2.9, z, z + 0.45, 'concreto', BL2));
  caja(1.0, 1.45, 0, 2.9, 0.65, 1.1, 'concreto', BL2);
  [4.6, 9.45].forEach(x => caja(x, x + 0.4, 0, 2.9, zF, zF + 0.4, 'concreto', BL2));

  // ---------- Ground floor: main street shopfronts ----------
  [[2.4, 4.55], [5.05, 7.1], [7.2, 9.4], [9.9, 12.2], [12.3, 14.85]].forEach((w, k) => {
    ventana('frente', w[0], w[1], k % 2 ? 0.05 : 0.45, 2.45, 2.2, {vidrio: 0x30383c, marco: 0x3b302c, nx: 3, ny: 2});
  });
  pano('frente', 2.3, 14.95, 2.5, 2.88, 2.17, 'liso', 0x3a2a29);
  // dark maroon awnings
  [[1.5, 9.5], [9.65, 15.1]].forEach(t => {
    const c = 0x432a2d;
    cuad([t[0], 2.2, -0.9], [t[1], 2.2, -0.9], [t[1], 2.88, zF], [t[0], 2.88, zF], 'liso', c);
    cuad([t[0], 1.95, -0.9], [t[1], 1.95, -0.9], [t[1], 2.2, -0.9], [t[0], 2.2, -0.9], 'liso', 0x352023);
    [t[0], t[1]].forEach(x =>
      cuad([x, 1.95, -0.9], [x, 2.2, -0.9], [x, 2.88, zF], [x, 2.6, zF], 'liso', c));
  });

  // ---------- Ground floor: side street ----------
  // corner premises behind the porch
  ventana('izq', 2.6, 4.7, 0.5, 2.5, 2.2, {vidrio: 0x3b464b, marco: GRIS, nx: 3});
  // roller doors
  [[5.3, 7.9], [12.7, 15.3]].forEach(w => {
    pano('izq', w[0], w[1], 0, 2.5, 2.17, 'metal', GRIS);
    for (let k = 1; k < 8; k++) {
      pano('izq', w[0], w[1], k * 0.31, k * 0.31 + 0.03, 2.15, 'metal', 0x6e7173);
    }
  });
  // residential entrance
  pano('izq', 8.9, 11.8, 0, 2.6, 2.18, 'liso', 0xb7b4ab);
  ventana('izq', 9.1, 10.3, 0.03, 2.35, 2.18, {vidrio: 0x2f3638, marco: OSC, nx: 2, ny: 2});
  ventana('izq', 10.6, 11.6, 0.9, 2.35, 2.18, {vidrio: VID, marco: OSC, nx: 2});

  // pharmacy with orange and blue sign
  ventana('izq', 16.6, 18.5, 0.4, 2.1, wIzq, {vidrio: 0x52646a, marco: MAR, nx: 3, ny: 2});
  ventana('izq', 18.6, 19.7, 0.03, 2.1, wIzq, {vidrio: 0x3a474c, marco: MAR, nx: 2});
  caja(wIzq - 0.14, wIzq, 2.2, 2.85, 15.7, 19.9, 'liso', 0xd9532c);
  aviso('izq', 15.75, 18.6, 2.24, 2.81, wIzq - 0.16, 'DROGUERÍA', {fondo: 0xd9532c, tinta: 0xffffff});
  pano('izq', 18.65, 19.85, 2.24, 2.81, wIzq - 0.16, 'liso', 0x24549c);
  caja(wIzq - 0.1, wIzq, 0.1, 2.2, 15.75, 16.4, 'liso', 0xd9532c);
  // green pharmacy cross
  caja(wIzq - 0.14, wIzq, 1.62, 1.76, 17.3, 17.8, 'liso', 0x35d46a);
  caja(wIzq - 0.15, wIzq, 1.44, 1.94, 17.48, 17.62, 'liso', 0x35d46a);

  // ---------- Ground floor: back ----------
  pano('fondo', 3, 5.6, 0, 2.4, 23.53, 'metal', GRIS);
  ventana('fondo', 7.5, 9.5, 1, 2.3, 23.5, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 11.5, 13.5, 1, 2.3, 23.5, {vidrio: VID, marco: MAR, nx: 2});
}
