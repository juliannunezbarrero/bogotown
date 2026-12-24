export const medidas = { ancho: 9.0, fondo: 14.7, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, D = 14.7;
  const blanco = 0xe6e5e1, blanco2 = 0xd6d5d0, lateral = 0xcfcdc6;
  const azul = 0x29235c, rojo = 0xc4513f, oro = 0xd9b45a;
  const amarillo = 0xf2dc6a, naranja = 0xea6a45;
  const marco = 0xdcdcd8, oscuro = 0x2b2d30, gris = 0x8d8f8e;
  const R = 0.38; // depth of the recessed bays

  // Main volume, roof and parapets
  caja(0, W, 0, 6.5, R, D, 'liso', blanco);
  techo(0.15, W - 0.15, R + 0.15, D - 0.15, 6.52, 'concreto', 0x8f8c86);
  caja(0, 0.15, 6.5, 6.85, R, D, 'liso', lateral);
  caja(W - 0.15, W, 6.5, 6.85, R, D, 'liso', lateral);
  caja(0.15, W - 0.15, 6.5, 6.85, D - 0.15, D, 'liso', lateral);
  caja(0.15, W - 0.15, 6.5, 6.85, R, R + 0.15, 'liso', blanco);

  // Front piers
  caja(0, 0.4, 0, 6.85, 0, R, 'liso', blanco);
  caja(4.0, 4.95, 0, 6.85, 0, R, 'liso', blanco);
  caja(8.45, W, 0, 6.85, 0, R, 'liso', blanco);
  caja(4.0, 4.95, 6.85, 6.91, -0.03, R + 0.15, 'concreto', blanco2);
  caja(8.45, W, 6.85, 6.91, -0.03, R + 0.15, 'concreto', blanco2);
  caja(0, 0.4, 6.85, 6.91, -0.03, R + 0.15, 'concreto', blanco2);

  // Sign band with red and gold border lines
  function banda(a0, a1, y0, y1) {
    caja(a0, a1, y0, y1, -0.08, R, 'liso', azul);
    const p = -0.095;
    pano('frente', a0, a1, y1 - 0.09, y1 - 0.06, p, 'liso', rojo);
    pano('frente', a0, a1, y1 - 0.15, y1 - 0.125, p, 'liso', oro);
    pano('frente', a0, a1, y0 + 0.06, y0 + 0.09, p, 'liso', rojo);
    pano('frente', a0, a1, y0 + 0.125, y0 + 0.15, p, 'liso', oro);
  }

  const vanos = [[0.4, 4.0], [4.95, 8.45]];
  vanos.forEach(function (v, k) {
    const a = v[0], b = v[1], w = b - a;

    banda(a - 0.08, b + 0.08, 6.05, 6.97);
    banda(a - 0.08, b + 0.08, 2.98, 3.88);
    // Metal cap on the upper sign, white sill over the lower one
    caja(a - 0.08, b + 0.08, 6.97, 7.0, -0.1, R, 'metal', 0xc9c9c9);
    caja(a, b, 3.88, 4.0, -0.04, R, 'liso', blanco);

    // Upper windows: three large panes below, five transoms above
    const cortes = [0, 0.24, 0.73, 1];
    for (let i = 0; i < 3; i++) {
      ventana('frente', a + w * cortes[i], a + w * cortes[i + 1], 4.0, 5.55, R,
        { vidrio: i === 1 ? 0x89908f : 0x69757a, marco: marco, grosor: 0.05, saliente: 0.05 });
    }
    for (let i = 0; i < 5; i++) {
      const x0 = a + w * i / 5, x1 = a + w * (i + 1) / 5;
      ventana('frente', x0, x1, 5.55, 6.05, R,
        { vidrio: 0x5d686d, marco: marco, grosor: 0.045, saliente: 0.05 });
      if (i === 1 || i === 3) {
        // Open top-hung transom
        const zt = R - 0.05, zb = R - 0.3;
        cuad([x0 + 0.04, 6.0, zt], [x1 - 0.04, 6.0, zt], [x1 - 0.04, 5.66, zb], [x0 + 0.04, 5.66, zb], 'vidrio', 0x9aa6aa);
        cuad([x0 + 0.04, 5.69, zb + 0.015], [x1 - 0.04, 5.69, zb + 0.015], [x1 - 0.04, 5.63, zb - 0.02], [x0 + 0.04, 5.63, zb - 0.02], 'metal', marco);
        cuad([x0 + 0.02, 6.0, zt], [x0 + 0.07, 6.0, zt - 0.005], [x0 + 0.07, 5.66, zb - 0.005], [x0 + 0.02, 5.66, zb], 'metal', marco);
        cuad([x1 - 0.07, 6.0, zt - 0.005], [x1 - 0.02, 6.0, zt], [x1 - 0.02, 5.66, zb], [x1 - 0.07, 5.66, zb - 0.005], 'metal', marco);
      }
    }

    // Roller shutter housing above the shopfront
    caja(a, b, 2.62, 2.98, 0.06, R, 'metal', blanco2);
    for (let i = 1; i < 5; i++) {
      pano('frente', a, b, 2.62 + i * 0.07, 2.635 + i * 0.07, 0.05, 'metal', 0xb5b5b1);
    }
    // Ribbed white panel on the left of each bay
    caja(a, a + 0.45, 0, 2.62, 0.14, R, 'metal', blanco2);
    for (let i = 1; i < 6; i++) {
      pano('frente', a + i * 0.075, a + i * 0.075 + 0.015, 0, 2.62, 0.13, 'metal', 0xb3b3af);
    }
  });

  // Upper sign lettering
  const ps = -0.1;
  aviso('frente', 0.62, 2.62, 6.23, 6.8, ps, 'Ortopédicos', { fondo: azul, tinta: naranja });
  aviso('frente', 2.66, 3.75, 6.23, 6.8, ps, 'W&W', { fondo: azul, tinta: amarillo });
  aviso('frente', 5.1, 8.3, 6.23, 6.8, ps, 'Equipos Ortopédicos', { fondo: azul, tinta: amarillo });
  // Lower sign lettering
  aviso('frente', 0.5, 3.9, 3.16, 3.71, ps, 'Williamson & Williamson', { fondo: azul, tinta: amarillo });
  aviso('frente', 5.2, 8.2, 3.16, 3.71, ps, 'Venta y Alquiler', { fondo: azul, tinta: naranja });

  // Left shopfront: display window and glazed entrance
  caja(0.85, 2.5, 0, 0.3, 0.2, R, 'liso', blanco2);
  ventana('frente', 0.85, 2.5, 0.3, 2.62, R, { vidrio: 0x343d42, marco: gris, grosor: 0.06, nx: 2, ny: 1 });
  ventana('frente', 2.5, 4.0, 2.15, 2.62, R, { vidrio: 0x343d42, marco: gris, grosor: 0.05 });
  ventana('frente', 2.5, 4.0, 0.06, 2.15, R, { vidrio: 0x3b464b, marco: gris, grosor: 0.07, nx: 2, ny: 1 });
  caja(2.5, 4.0, 0, 0.06, 0.05, R, 'concreto', 0xa39c90);
  caja(3.17, 3.2, 0.9, 1.35, R - 0.13, R, 'metal', 0xd0d0d0);
  caja(3.3, 3.33, 0.9, 1.35, R - 0.13, R, 'metal', 0xd0d0d0);

  // Right shopfront: wide display window over a low sill
  caja(5.4, 8.45, 0, 0.28, 0.16, R, 'liso', blanco2);
  ventana('frente', 5.4, 8.45, 0.28, 2.62, R, { vidrio: 0x3a454a, marco: gris, grosor: 0.06, nx: 3, ny: 1 });

  // Central pier: downpipe with elbow, house number, meter box
  caja(4.62, 4.74, 0, 5.75, -0.11, 0, 'liso', 0xf0efeb);
  caja(4.42, 4.74, 5.72, 5.85, -0.11, 0, 'liso', 0xf0efeb);
  caja(4.42, 4.54, 5.85, 6.3, -0.11, 0, 'liso', 0xf0efeb);
  caja(4.36, 4.6, 6.3, 6.45, -0.15, 0, 'liso', blanco2);
  for (let i = 0; i < 4; i++) {
    caja(4.6, 4.76, 0.8 + i * 1.4, 0.84 + i * 1.4, -0.125, 0, 'metal', 0xb8b8b5);
  }
  aviso('frente', 4.04, 4.58, 2.4, 2.64, -0.015, '79-64', { fondo: blanco, tinta: 0x24242a });
  caja(4.1, 4.48, 1.4, 1.95, -0.07, 0, 'metal', 0xb9bab8);
  pano('frente', 4.15, 4.43, 1.6, 1.88, -0.08, 'vidrio', oscuro);

  // Dirty plinth on the piers
  [[0, 0.4], [4.0, 4.6], [8.45, W]].forEach(function (q) {
    pano('frente', q[0], q[1], 0, 0.22, -0.01, 'concreto', 0xb9b6ae);
  });

  // Rear facade (inferred)
  rejilla(0.6, W - 0.6, 4.0, 5.7, 4, 1, function (a0, a1, y0, y1) {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: 0x5f6b70, marco: marco, nx: 2, ny: 1 });
  }, { margenX: 0.25, margenY: 0.1 });
  ventana('fondo', 1.0, 3.6, 1.0, 2.4, D, { vidrio: 0x5f6b70, marco: marco, nx: 3, ny: 1 });
  ventana('fondo', 5.4, 6.5, 0.05, 2.3, D, { vidrio: 0x4a5459, marco: gris, nx: 1, ny: 2 });

  // Roof details: skylight and water tank, below the front sign line
  caja(3.4, 5.4, 6.5, 6.72, 6.0, 8.2, 'concreto', 0xb5b2aa);
  techo(3.5, 5.3, 6.1, 8.1, 6.74, 'vidrio', 0x7d8d92);
  caja(6.8, 7.9, 6.5, 6.95, 11.4, 12.5, 'liso', 0x3a3d40);
}
