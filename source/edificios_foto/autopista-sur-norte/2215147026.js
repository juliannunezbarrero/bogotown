export const medidas = { ancho: 19.8, fondo: 20.3, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, CORNISA = 0xd9d9d4, ZOCALO = 0x4a423e, VERDE = 0x5f9a35;
  const VIDRIO = 0x26302f, MARCO = 0xf0f0ec, OSCURO = 0x2c2e2d, CREMA = 0xcfc8b8;
  const CUBIERTA = 0x9a9890, ROJO = 0xb5202c, GRIS = 0x8d8f8e;
  const H = 3.75;

  // ---------- main white volume, with a recessed entrance ----------
  caja(0, 14.3, 0, H, 0.6, 20.2, 'liso', BLANCO);
  caja(0, 6.2, 0, H, 0, 0.6, 'liso', BLANCO);
  caja(9.05, 14.3, 0, H, 0, 0.6, 'liso', BLANCO);
  caja(6.2, 9.05, 2.9, H, 0, 0.6, 'liso', BLANCO);

  // roof slab edge and low parapet
  caja(0, 14.5, H, H + 0.17, -0.3, 20.2, 'concreto', CORNISA);
  techo(0.2, 14.3, 0.1, 20, H + 0.18, 'concreto', CUBIERTA);
  caja(0, 0.18, H + 0.17, H + 0.5, 0, 20.2, 'liso', BLANCO);
  caja(0.18, 14.3, H + 0.17, H + 0.42, 20.02, 20.2, 'liso', BLANCO);

  // dark plinth
  caja(0, 6.2, 0, 0.62, -0.05, 0, 'liso', ZOCALO);
  caja(9.05, 14.35, 0, 0.62, -0.05, 0, 'liso', ZOCALO);
  caja(14.3, 14.35, 0, 0.62, 0, 1.4, 'liso', ZOCALO);

  // barred window helper (white security grille)
  function enrejada(a0, a1, y0, y1, n, m) {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VIDRIO, marco: MARCO, grosor: 0.08, saliente: 0.06});
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.015, x + 0.015, y0, y1, -0.09, 0, 'metal', MARCO);
    }
    for (let j = 1; j < m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      caja(a0, a1, y - 0.015, y + 0.015, -0.1, 0, 'metal', MARCO);
    }
  }
  enrejada(0.15, 1.35, 0.75, 3.1, 6, 6);
  enrejada(2.7, 4.0, 0.75, 3.1, 6, 6);

  // right window with green header
  enrejada(11.1, 12.8, 1.35, 2.35, 8, 4);
  caja(11.03, 12.87, 2.35, 2.95, -0.09, 0, 'liso', VERDE);

  // entrance: glass doors in the recess, green header
  ventana('frente', 6.25, 7.15, 0.05, 2.25, 0.6, {vidrio: VIDRIO, marco: OSCURO, nx: 1, ny: 2});
  ventana('frente', 7.15, 8.1, 0.05, 2.25, 0.6, {vidrio: VIDRIO, marco: OSCURO});
  ventana('frente', 8.1, 9.0, 0.05, 2.25, 0.6, {vidrio: VIDRIO, marco: OSCURO, nx: 1, ny: 2});
  caja(6.2, 9.05, 2.25, 2.9, 0.05, 0.6, 'liso', VERDE);
  caja(7.05, 7.1, 0.9, 1.4, 0.5, 0.6, 'metal', 0xc0c0c0);
  caja(8.15, 8.2, 0.9, 1.4, 0.5, 0.6, 'metal', 0xc0c0c0);
  caja(6.2, 9.05, 0, 0.05, 0, 0.6, 'concreto', GRIS);

  // ---------- right wing: lower, recessed under a flat eave ----------
  const HW = 3.3;
  caja(14.3, 19.2, 0, HW, 1.4, 5.5, 'liso', CREMA);
  caja(14.3, 15.9, 0, HW, 5.5, 20.2, 'liso', CREMA);
  caja(14.3, 19.75, HW, HW + 0.25, 0.15, 5.55, 'concreto', CORNISA);
  caja(14.3, 16.45, HW, HW + 0.25, 5.55, 20.2, 'concreto', CORNISA);
  techo(14.5, 19.6, 0.3, 5.4, HW + 0.26, 'concreto', CUBIERTA);
  techo(14.5, 16.3, 5.4, 20, HW + 0.26, 'concreto', CUBIERTA);

  // eave posts
  caja(19.5, 19.62, 0, HW, 0.3, 0.42, 'metal', MARCO);
  caja(16.9, 17.02, 0, HW, 0.3, 0.42, 'metal', MARCO);
  caja(19.5, 19.62, 0, HW, 5.3, 5.42, 'metal', MARCO);
  for (let k = 0; k < 4; k++) {
    const z = 8.8 + k * 3.7;
    caja(16.24, 16.34, 0, HW, z, z + 0.1, 'metal', MARCO);
  }

  // wing plinth
  caja(14.35, 19.25, 0, 0.75, 1.34, 1.4, 'liso', ZOCALO);
  caja(19.2, 19.25, 0, 0.75, 1.4, 5.5, 'liso', ZOCALO);
  caja(15.9, 15.95, 0, 0.75, 5.5, 20.2, 'liso', ZOCALO);

  // wing glazing, front
  rejilla(14.5, 19.1, 0.85, 2.85, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.4, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0});
  // red awnings of the terrace
  for (let k = 0; k < 2; k++) {
    const x0 = 14.7 + k * 2.3, x1 = x0 + 2.1;
    inclinado(x0, x1, 2.35, 0.1, 3.0, 1.4, 'liso', ROJO);
    pano('frente', x0, x1, 2.13, 2.35, 0.1, 'liso', ROJO);
    cuad([x0, 2.35, 0.1], [x0, 3.0, 1.4], [x0, 2.35, 1.4], [x0, 2.35, 1.4], 'liso', ROJO);
    cuad([x1, 2.35, 0.1], [x1, 3.0, 1.4], [x1, 2.35, 1.4], [x1, 2.35, 1.4], 'liso', ROJO);
  }

  // wing glazing, right side
  rejilla(1.6, 5.3, 0.85, 2.85, 2, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 19.2, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0});
  rejilla(5.9, 19.8, 0.85, 2.85, 6, 1, (a0, a1, y0, y1, i) => {
    if (i === 3) {
      ventana('der', a0 + 0.3, a1 - 0.3, 0.05, 2.6, 15.95, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1});
    } else {
      ventana('der', a0, a1, y0, y1, 15.9, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
    }
  }, {margenX: 0.12, margenY: 0});

  // ---------- back ----------
  ventana('fondo', 2, 3.6, 1.4, 2.7, 20.2, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('fondo', 10.4, 12, 1.4, 2.7, 20.2, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  caja(6.6, 7.6, 0, 2.2, 20.2, 20.25, 'metal', GRIS);

  // ---------- roof equipment ----------
  const R = H + 0.17;
  caja(3.6, 6.6, R, 4.9, 9, 12.5, 'liso', CREMA);
  caja(3.5, 6.7, 4.9, 5.0, 8.9, 12.6, 'concreto', CORNISA);
  ventana('frente', 4.4, 5.8, 4.15, 4.7, 9, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  caja(4.1, 4.9, R, R + 0.7, 4.2, 4.9, 'metal', 0xb9bbb9);
  pano('frente', 4.2, 4.8, R + 0.1, R + 0.6, 4.18, 'metal', OSCURO);
  caja(11, 12.1, R, R + 0.75, 6, 6.8, 'metal', 0xc8cac8);
  pano('frente', 11.1, 12, R + 0.1, R + 0.65, 5.98, 'metal', OSCURO);
  caja(9, 9.3, R, R + 0.9, 14, 14.3, 'metal', GRIS);
}
