export const medidas = { ancho: 18.4, fondo: 32.3, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe8e8e4, SOFITO = 0xd9d8d2, VERDE = 0x1d7638, VERDE2 = 0x2a8a48;
  const OSCURO = 0x3b3d43, GRIS = 0x9199a3, VID = 0x71858f, VID2 = 0x52646c;
  const MARCO = 0xc3c8ca, NARANJA = 0xe59a26, CUB = 0xa5a5a0;
  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- FRONT VOLUME ----------
  caja(0.7, 9.9, 0, 9.3, 0, 13.2, 'liso', BLANCO);
  caja(9.9, 12.6, 0, 5.6, 0.9, 13.2, 'liso', BLANCO);
  caja(9.9, 12.6, 5.6, 9.3, 2.0, 13.2, 'liso', BLANCO);

  // dark corner pillar, left
  caja(0.6, 1.3, 0, 9.3, -0.2, 0.9, 'liso', OSCURO);

  // ground floor glazing: 4 bays, 2 rows
  caja(1.3, 8.7, 0, 0.35, -0.08, 0, 'concreto', 0x8b8a86);
  rejilla(1.3, 8.7, 0.35, 5.6, 4, 1, (a0, a1) => {
    ventana('frente', a0, a1, 0.35, 3.3, 0, {vidrio: VID2, marco: MARCO, grosor: 0.06});
    ventana('frente', a0, a1, 3.3, 5.6, 0, {vidrio: VID, marco: MARCO, grosor: 0.06});
  }, {margenX: 0, margenY: 0});

  // upper floor: 4 bays, louvres above the first three
  rejilla(1.3, 8.7, 6.6, 9.2, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, 6.6, 7.95, 0, {vidrio: VID, marco: MARCO, grosor: 0.06});
    if (i < 3) {
      caja(a0, a1, 7.95, 9.2, -0.04, 0, 'metal', 0x73787a);
      for (let k = 0; k < 9; k++) {
        const y = 8.03 + k * 0.13;
        pano('frente', a0 + 0.06, a1 - 0.06, y, y + 0.06, -0.05, 'metal', 0xa9adad);
      }
      caja(a0 - 0.03, a0 + 0.03, 7.95, 9.2, -0.07, 0, 'metal', MARCO);
      caja(a1 - 0.03, a1 + 0.03, 7.95, 9.2, -0.07, 0, 'metal', MARCO);
    } else {
      ventana('frente', a0, a1, 7.95, 9.2, 0, {vidrio: VID, marco: MARCO, grosor: 0.06});
    }
  }, {margenX: 0, margenY: 0});

  // green vertical fin and horizontal band wrapping the corner
  caja(8.7, 9.8, 0, 9.3, -0.4, 0.1, 'metal', VERDE);
  caja(1.1, 12.95, 5.6, 6.6, -0.35, 2.0, 'metal', VERDE);
  caja(12.6, 12.95, 5.6, 6.6, 2.0, 13.15, 'metal', VERDE);
  techo(9.8, 12.95, -0.35, 2.0, 6.61, 'liso', 0x7d8580);
  sofito(1.1, 12.95, -0.35, 0.95, 5.59, BLANCO);
  sofito(12.6, 12.95, 0.95, 13.15, 5.59, VERDE);
  // panel joints of the green cladding
  for (let i = 1; i < 11; i++) {
    const x = 1.1 + i * 1.077;
    if (x < 8.6 || x > 9.9) pano('frente', x - 0.015, x + 0.015, 5.6, 6.6, -0.36, 'metal', VERDE2);
  }
  for (let i = 1; i < 12; i++) {
    const z = -0.35 + i * 1.125;
    pano('der', z - 0.015, z + 0.015, 5.6, 6.6, 12.96, 'metal', VERDE2);
  }
  [1.4, 2.8, 4.2, 5.6, 6.6, 7.9].forEach(y =>
    pano('frente', 8.7, 9.8, y - 0.015, y + 0.015, -0.41, 'metal', VERDE2));

  // recessed entrance
  caja(9.8, 9.98, 0, 5.6, 0, 0.9, 'liso', BLANCO);
  caja(12.2, 12.6, 0, 5.6, 0, 0.9, 'liso', BLANCO);
  caja(8.8, 12.9, 0, 0.15, -1.4, 0.9, 'concreto', 0x9d9b95);
  caja(9.2, 12.75, 0.15, 0.3, -1.0, 0.9, 'concreto', 0xa5a39d);
  caja(9.6, 12.6, 0.3, 0.45, -0.6, 0.9, 'concreto', 0xadaba5);
  ventana('frente', 9.98, 12.2, 3.35, 5.6, 0.9, {vidrio: 0x9db4c4, marco: MARCO});
  caja(9.98, 12.2, 2.6, 3.35, 0.8, 0.9, 'liso', 0xa9cbc6);
  aviso('frente', 10.0, 12.18, 2.63, 3.32, 0.79, 'BIENVENIDOS', {fondo: 0xa9cbc6, tinta: 0x1c5a4a});
  ventana('frente', 9.98, 10.5, 0.45, 2.6, 0.9, {vidrio: VID2, marco: MARCO, grosor: 0.05});
  ventana('frente', 10.5, 11.7, 0.45, 2.6, 0.9, {vidrio: 0x353b3e, marco: MARCO, grosor: 0.05, nx: 2});
  ventana('frente', 11.7, 12.2, 0.45, 2.6, 0.9, {vidrio: VID2, marco: MARCO, grosor: 0.05});
  caja(10.08, 10.36, 0.45, 2.0, 0.78, 0.9, 'liso', 0xd6a3c2);
  caja(11.78, 12.08, 0.45, 2.0, 0.78, 0.9, 'liso', 0xd6a3c2);

  // oblique glazing above the entrance
  const ob = (t0, t1, y0, y1, off, mat, col) => {
    const X = t => 9.8 + 0.8 * t + 0.6 * off, Z = t => 0.1 + 0.6 * t - 0.8 * off;
    cuad([X(t0), y0, Z(t0)], [X(t1), y0, Z(t1)], [X(t1), y1, Z(t1)], [X(t0), y1, Z(t0)], mat, col);
  };
  ob(0, 3.05, 6.6, 9.3, 0, 'liso', BLANCO);
  ob(0.25, 2.95, 6.65, 8.95, 0.03, 'vidrio', VID);
  ob(0.25, 2.95, 7.45, 7.51, 0.06, 'metal', MARCO);
  ob(0.25, 2.95, 8.9, 8.97, 0.06, 'metal', MARCO);
  ob(0.25, 2.95, 6.6, 6.68, 0.06, 'metal', MARCO);
  ob(0.25, 0.32, 6.6, 8.97, 0.06, 'metal', MARCO);
  ob(2.88, 2.95, 6.6, 8.97, 0.06, 'metal', MARCO);
  caja(12.2, 12.6, 6.6, 9.3, 1.6, 2.0, 'liso', BLANCO);

  // main sign, orange bar and green cross
  aviso('frente', 1.5, 3.3, 4.85, 5.1, -0.09, 'DROGUERÍAS', {fondo: VID, tinta: 0xffffff});
  aviso('frente', 1.4, 5.85, 3.95, 4.85, -0.1, 'CruzVerde', {fondo: VID, tinta: 0xffffff});
  caja(1.3, 5.8, 3.5, 3.76, -0.2, 0, 'liso', NARANJA);
  caja(6.75, 7.4, 3.45, 5.25, -0.3, 0, 'liso', VERDE2);
  caja(6.15, 8.0, 4.05, 4.65, -0.3, 0, 'liso', VERDE2);
  // window posters
  aviso('frente', 5.15, 6.0, 0.75, 2.05, -0.08, '25%', {fondo: 0x4c3a9a, tinta: 0xf5c842});
  aviso('frente', 7.25, 8.15, 0.95, 2.35, -0.08, '25', {fondo: 0x8a7470, tinta: 0xffffff});

  // right side, ground floor: dark cladding
  caja(12.6, 12.68, 0, 5.6, 1.3, 13.15, 'liso', OSCURO);
  for (let i = 1; i < 8; i++) {
    const z = 1.3 + i * 1.48;
    pano('der', z - 0.01, z + 0.01, 0, 5.6, 12.69, 'liso', 0x55585f);
  }
  ventana('der', 3.6, 8.2, 4.35, 5.4, 12.68, {vidrio: VID2, marco: 0x5c6166, nx: 4});
  ventana('der', 3.6, 8.2, 0.4, 3.1, 12.68, {vidrio: 0xa9c0cf, marco: MARCO, nx: 3});
  aviso('der', 3.75, 5.05, 0.55, 2.95, 12.76, 'DROGUERÍA', {fondo: 0xdde5ea, tinta: 0x3a6ea5});
  aviso('der', 5.2, 6.6, 0.55, 2.95, 12.76, 'OFERTAS', {fondo: 0x3f74b5, tinta: 0xffffff});
  aviso('der', 3.4, 6.9, 3.4, 4.2, 12.78, 'CruzVerde', {fondo: OSCURO, tinta: 0xffffff});
  caja(12.68, 12.82, 3.12, 3.34, 3.4, 6.9, 'liso', NARANJA);
  caja(12.68, 12.9, 3.0, 4.5, 7.4, 7.9, 'liso', VERDE2);
  caja(12.68, 12.9, 3.5, 4.0, 6.95, 8.4, 'liso', VERDE2);
  ventana('der', 9.6, 12.2, 0.1, 2.6, 12.68, {vidrio: VID2, marco: 0x777c80, nx: 3});

  // right side, upper floor
  ventana('der', 2.3, 8.7, 6.65, 9.0, 12.6, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  ventana('der', 10.3, 11.7, 6.9, 8.6, 12.6, {vidrio: VID, marco: MARCO, nx: 2});

  // left side of the front volume
  pano('izq', 0.9, 13.2, 0, 0.5, 0.69, 'concreto', 0xa3a29d);
  ventana('izq', 6.2, 7.0, 6.9, 7.7, 0.7, {vidrio: 0x39444a, marco: 0x6d7275});
  ventana('izq', 10.3, 11.1, 6.9, 7.7, 0.7, {vidrio: 0x39444a, marco: 0x6d7275});

  // broad overhanging front roof
  caja(0.1, 13.9, 9.3, 9.85, -1.45, 12.1, 'liso', BLANCO);
  caja(0.1, 13.9, 9.85, 10.0, -1.5, 12.1, 'liso', 0xf3f3ef);
  techo(0.4, 13.6, -1.2, 11.9, 10.01, 'concreto', CUB);
  sofito(0.1, 13.9, -1.45, 12.1, 9.29, SOFITO);

  // ---------- REAR VOLUME, BRIDGING THE DRIVEWAY ----------
  caja(0.3, 12.6, 0, 3.8, 13.2, 31.5, 'liso', BLANCO);
  caja(16.7, 17.8, 0, 3.8, 13.2, 31.5, 'liso', BLANCO);
  caja(0.3, 18.0, 3.8, 10.3, 13.2, 31.5, 'liso', BLANCO);
  sofito(12.6, 18.0, 13.2, 31.5, 3.79, 0x4a4b4c);
  pano('der', 13.3, 31.4, 0, 3.75, 12.61, 'liso', 0x606263);
  pano('izq', 13.3, 31.4, 0, 3.75, 16.69, 'liso', 0x77797a);
  for (let i = 0; i < 5; i++) {
    const z = 15.5 + i * 3.4;
    caja(12.6, 16.7, 3.4, 3.8, z, z + 0.3, 'liso', 0x3f4042);
    sofito(12.6, 16.7, z, z + 0.3, 3.39, 0x3f4042);
  }
  ventana('der', 15, 19, 0.1, 2.7, 12.62, {vidrio: VID2, marco: 0x8b9092, nx: 4});

  // upper glazing over the passage
  caja(17.2, 18.0, 4.8, 10.3, 13.05, 13.2, 'liso', GRIS);
  rejilla(12.7, 17.2, 4.8, 9.7, 5, 1, (a0, a1) => {
    ventana('frente', a0, a1, 4.8, 6.55, 13.2, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', a0, a1, 6.55, 7.1, 13.2, {vidrio: 0x9aa9ae, marco: MARCO, grosor: 0.05});
    ventana('frente', a0, a1, 7.1, 9.7, 13.2, {vidrio: VID, marco: MARCO, grosor: 0.05, ny: 2});
  }, {margenX: 0, margenY: 0});
  // white pier beside the driveway
  caja(16.5, 17.85, 0, 4.95, 12.95, 13.2, 'liso', 0xf0f0ed);
  aviso('frente', 16.95, 17.45, 1.6, 2.0, 12.94, 'SALIDA', {fondo: 0x2f6d68, tinta: 0xffffff});

  // right side: grey frame around a blank white panel
  caja(18.0, 18.08, 3.8, 10.3, 13.05, 16.6, 'liso', GRIS);
  caja(18.0, 18.08, 3.8, 4.6, 16.6, 31.5, 'liso', GRIS);
  caja(18.0, 18.08, 9.5, 10.3, 16.6, 31.5, 'liso', GRIS);
  caja(18.0, 18.08, 4.6, 9.5, 30.7, 31.5, 'liso', GRIS);
  sofito(17.8, 18.08, 13.2, 31.5, 3.78, GRIS);
  pano('der', 13.2, 31.5, 0, 0.35, 17.81, 'concreto', 0x9b9a95);

  // left side, rear
  pano('izq', 13.2, 31.5, 0, 0.5, 0.29, 'concreto', 0xa3a29d);
  for (let i = 0; i < 4; i++) {
    const z = 15.6 + i * 4;
    ventana('izq', z, z + 1.3, 6.6, 7.8, 0.3, {vidrio: 0x47545b, marco: 0x7b8083, nx: 2});
  }

  // back
  for (let i = 0; i < 5; i++) {
    const x = 1.4 + i * 3.3;
    ventana('fondo', x, x + 2.2, 5.6, 8.2, 31.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    if (i < 3) ventana('fondo', x, x + 2.2, 1.2, 2.9, 31.5, {vidrio: VID2, marco: MARCO, nx: 2});
  }

  // rear roof slab
  caja(0.1, 18.35, 10.3, 10.75, 12.15, 31.85, 'liso', BLANCO);
  caja(0.1, 18.35, 10.75, 10.9, 12.13, 31.85, 'liso', 0xf3f3ef);
  techo(0.4, 18.05, 12.4, 31.6, 10.91, 'concreto', CUB);
  sofito(0.1, 18.35, 12.15, 31.85, 10.29, SOFITO);

  // raised central roof and rooftop equipment
  caja(5.0, 12.4, 10.9, 11.4, 13.4, 24.0, 'liso', BLANCO);
  caja(4.7, 12.8, 11.4, 11.68, 12.9, 24.4, 'liso', 0xf0f0ec);
  sofito(4.7, 12.8, 12.9, 24.4, 11.39, SOFITO);
  techo(5.0, 12.5, 13.2, 24.1, 11.69, 'concreto', CUB);
  caja(14.0, 15.6, 10.9, 11.6, 24.5, 26.0, 'metal', 0xaeb2b3);
  caja(3.0, 4.2, 10.9, 11.5, 27.0, 28.4, 'metal', 0xaeb2b3);
}
