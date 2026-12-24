export const medidas = { ancho: 13.5, fondo: 17.8, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xc9b795, beige = 0xb9a582, claro = 0xd9d2c0, oscuro = 0x25272a;
  const marco = 0xdcdedb, vid = 0x8fa9a6, vidOsc = 0x39474c, gris = 0x85847f;
  const X0 = 0.03, X1 = 13.4, ZF = 0.22, ZG = 0.8, ZM = 10, ZB = 16.6;

  // Main volumes: recessed ground floor, blank upper wall, glazed top storey
  caja(X0, X1, 0, 3, ZG, ZB, 'liso', crema);
  caja(X0, X1, 3, 5.2, ZF, ZB, 'liso', crema);
  caja(X0 + 0.12, X1 - 0.12, 5.2, 6.95, ZF + 0.25, ZM, 'liso', claro);

  // Rear wings either side of the light well
  caja(X0, 3.9, 0, 5.2, ZB, 17.65, 'liso', crema);
  caja(9.45, X1, 0, 5.2, ZB, 17.65, 'liso', crema);

  // Piers and plinth at street level
  caja(X0, 0.45, 0, 3, ZF, ZG, 'liso', crema);
  caja(6.35, 6.75, 0, 3, ZF, ZG, 'liso', crema);
  caja(X1 - 0.42, X1, 0, 3, ZF, ZG, 'liso', crema);
  caja(6.75, 8.0, 0, 0.35, ZG - 0.06, ZG, 'concreto', gris);
  caja(9.3, X1 - 0.42, 0, 0.35, ZG - 0.06, ZG, 'concreto', gris);

  // Horizontal bands on the upper wall
  caja(X0, X1, 2.95, 3.2, ZF - 0.12, ZF, 'liso', beige);
  caja(X0, X1, 5.02, 5.28, ZF - 0.14, ZF + 0.25, 'liso', claro);

  // Dark garage door with vertical ribs
  pano('frente', 0.45, 6.35, 0, 2.7, ZG - 0.03, 'metal', oscuro);
  caja(0.45, 6.35, 2.7, 3, ZG - 0.12, ZG, 'liso', beige);
  for (let i = 0; i <= 12; i++) {
    const x = 0.49 + i * (5.82 / 12);
    caja(x - 0.03, x + 0.03, 0, 2.7, ZG - 0.08, ZG, 'metal', 0x383b3e);
  }
  caja(0.45, 6.35, 1.3, 1.38, ZG - 0.09, ZG, 'metal', 0x383b3e);

  // Entrance and ground floor windows
  caja(8.0, 9.3, 0, 0.12, ZG - 0.35, ZG, 'concreto', gris);
  ventana('frente', 8.1, 9.2, 0.12, 2.55, ZG, {vidrio: vidOsc, marco: 0x44474a, nx: 2, ny: 1});
  ventana('frente', 9.75, 12.6, 0.9, 2.5, ZG, {vidrio: vidOsc, marco: 0x44474a, nx: 4, ny: 1});
  ventana('frente', 7.0, 7.8, 1.2, 2.5, ZG, {vidrio: vidOsc, marco: 0x44474a});

  // Continuous glazed strip along the front
  rejilla(X0 + 0.2, X1 - 0.2, 5.3, 6.88, 8, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF + 0.25, {vidrio: vid, marco: marco, grosor: 0.06, nx: 2, ny: 1});
  }, {margenX: 0.02, margenY: 0});
  caja(X0 + 0.12, X1 - 0.12, 5.82, 5.88, ZF + 0.16, ZF + 0.25, 'metal', marco);

  // Glazing returns along both sides
  for (const s of [['izq', X0 + 0.12], ['der', X1 - 0.12]]) {
    for (let i = 0; i < 3; i++) {
      const z = 0.65 + i * 1.65;
      ventana(s[0], z, z + 1.6, 5.3, 6.88, s[1], {vidrio: vid, marco: marco, grosor: 0.06, nx: 2, ny: 1});
    }
  }

  // Thin roof slab with a very shallow metal roof
  caja(X0, X1, 6.95, 7.13, ZF - 0.12, ZM + 0.15, 'liso', claro);
  const zr = 5.1, yr = 7.5;
  inclinado(X0 + 0.1, X1 - 0.1, 7.13, ZF, yr, zr, 'metal', 0x92948f);
  inclinado(X0 + 0.1, X1 - 0.1, yr, zr, 7.13, ZM, 'metal', 0x92948f);
  for (const x of [X0 + 0.1, X1 - 0.1]) {
    cuad([x, 7.13, ZF], [x, 7.13, ZM], [x, yr, zr], [x, yr, zr], 'liso', claro);
  }

  // Lower rear roof terrace and parapets
  techo(X0, X1, ZM, ZB, 5.22, 'concreto', gris);
  caja(X0, X0 + 0.15, 5.2, 5.75, ZM, 17.65, 'liso', crema);
  caja(X1 - 0.15, X1, 5.2, 5.75, ZM, 17.65, 'liso', crema);
  caja(X0, 3.9, 5.2, 5.75, 17.5, 17.65, 'liso', crema);
  caja(9.45, X1, 5.2, 5.75, 17.5, 17.65, 'liso', crema);
  caja(3.75, 3.9, 5.2, 5.75, ZB, 17.5, 'liso', crema);
  caja(9.45, 9.6, 5.2, 5.75, ZB, 17.5, 'liso', crema);
  caja(3.75, 9.6, 5.2, 5.75, ZB - 0.15, ZB, 'liso', crema);
  caja(10.6, 12, 5.2, 6.4, 12.5, 13.9, 'concreto', 0x9b9a94);
  ventana('fondo', 1.2, 4.2, 5.75, 6.75, ZM, {vidrio: vid, marco: marco, nx: 3});
  ventana('fondo', 6, 7, 5.24, 6.8, ZM, {vidrio: vidOsc, marco: marco});
  ventana('fondo', 8.8, 11.8, 5.75, 6.75, ZM, {vidrio: vid, marco: marco, nx: 3});

  // Back facade
  for (const y of [1, 3.5]) {
    ventana('fondo', 1.1, 2.9, y, y + 1.25, 17.65, {vidrio: vidOsc, marco: marco, nx: 2});
    ventana('fondo', 10.4, 12.4, y, y + 1.25, 17.65, {vidrio: vidOsc, marco: marco, nx: 2});
  }
  ventana('fondo', 4.8, 8.5, 3.5, 4.75, ZB, {vidrio: vidOsc, marco: marco, nx: 4});
  ventana('fondo', 5.4, 7.9, 0.05, 2.4, ZB, {vidrio: vidOsc, marco: marco, nx: 3});
}
