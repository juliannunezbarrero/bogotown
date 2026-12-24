// The footbridge crossing the photos is treated as public infrastructure, not as this building.
// Modelled: the white house with steep clay-tile roofs seen behind it. Hidden sides are inferred.
export const medidas = { ancho: 22.4, fondo: 22.9, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e1d8, TEJA = 0x9c5542, TEJA2 = 0x7d4033, LADR = 0x99584a;
  const GRIS = 0x85868a, MARCO = 0xf0eee8, VID = 0x4a5a66, ZOC = 0x8b867c, MAD = 0x5a3b2a;

  // gabled roof with its ridge parallel to the street
  function tejado(x0, x1, z0, z1, ye, yr, vf, vb) {
    const zm = (z0 + z1) / 2, m = (yr - ye) / (zm - z0);
    const zf = z0 - vf, yf = ye - vf * m, zb = z1 + vb, yb = ye - vb * m;
    cuad([x0, yf, zf], [x1, yf, zf], [x1, yr, zm], [x0, yr, zm], 'ladrillo', TEJA);
    cuad([x0, yb, zb], [x1, yb, zb], [x1, yr, zm], [x0, yr, zm], 'ladrillo', TEJA);
    // brick gable ends
    for (const x of [x0, x1]) {
      cuad([x, ye, z0], [x, ye, z1], [x, yr, zm], [x, (ye + yr) / 2, (z0 + zm) / 2], 'ladrillo', LADR);
    }
    // tile ribs
    const n = Math.floor((x1 - x0) / 0.55);
    for (let i = 0; i < n; i++) {
      const a = x0 + (i + 0.35) * (x1 - x0) / n, b = a + 0.14, h = 0.03;
      cuad([a, yf + h, zf], [b, yf + h, zf], [b, yr + h, zm], [a, yr + h, zm], 'liso', TEJA2);
      cuad([a, yb + h, zb], [b, yb + h, zb], [b, yr + h, zm], [a, yr + h, zm], 'liso', TEJA2);
    }
    caja(x0, x1, yr - 0.08, yr + 0.1, zm - 0.12, zm + 0.12, 'ladrillo', TEJA2);
  }

  // stepped volumes following the oblique left boundary
  caja(4.7, 14.4, 0, 5.4, 0, 8.5, 'liso', BLANCO);
  caja(14.4, 22.0, 0, 4.9, 0, 8.5, 'liso', BLANCO);
  caja(9.2, 22.0, 0, 5.2, 8.5, 15.5, 'liso', BLANCO);
  caja(13.8, 21.9, 0, 5.0, 15.5, 22.6, 'liso', BLANCO);

  tejado(4.7, 14.4, 0, 8.5, 5.4, 8.3, 0.35, 0);
  tejado(14.4, 22.0, 0, 8.5, 4.9, 7.6, 0.35, 0);
  tejado(9.2, 22.0, 8.5, 15.5, 5.2, 7.9, 0, 0);
  tejado(13.8, 21.9, 15.5, 22.6, 5.0, 7.5, 0, 0.15);

  // low brick wing on the left
  caja(2.3, 4.7, 0, 2.9, 0.8, 4.6, 'ladrillo', LADR);
  cuad([2.2, 2.9, 0.75], [2.2, 2.9, 4.6], [4.7, 3.6, 4.6], [4.7, 3.6, 0.75], 'metal', GRIS);
  cuad([2.3, 2.9, 0.8], [4.7, 2.9, 0.8], [4.7, 3.57, 0.8], [3.5, 3.23, 0.8], 'ladrillo', LADR);
  cuad([2.3, 2.9, 4.6], [4.7, 2.9, 4.6], [4.7, 3.57, 4.6], [3.5, 3.23, 4.6], 'ladrillo', LADR);
  ventana('frente', 2.8, 4.2, 1.0, 2.3, 0.8, { vidrio: VID, marco: MARCO, nx: 2 });

  // front plinth, floor band and white fascia
  caja(4.7, 22.0, 0, 0.45, -0.05, 0, 'concreto', ZOC);
  caja(4.7, 22.0, 2.65, 2.83, -0.08, 0, 'liso', MARCO);
  caja(14.4, 22.0, 4.35, 4.6, -0.14, 0, 'liso', MARCO);
  caja(4.7, 14.4, 4.85, 5.1, -0.14, 0, 'liso', MARCO);
  // brick pier between the two units
  caja(14.25, 14.55, 0, 5.3, -0.2, 0.05, 'ladrillo', LADR);

  // upper floor windows
  rejilla(4.7, 14.25, 3.2, 4.65, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0, { vidrio: VID, marco: MARCO, nx: 2 });
    caja(a - 0.08, b + 0.08, c - 0.1, c, -0.14, 0, 'concreto', ZOC);
  }, { margenX: 0.45, margenY: 0 });
  rejilla(14.55, 22.0, 3.1, 4.25, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0, { vidrio: VID, marco: MARCO, nx: 2 });
    caja(a - 0.08, b + 0.08, c - 0.1, c, -0.14, 0, 'concreto', ZOC);
  }, { margenX: 0.4, margenY: 0 });

  // ground floor
  ventana('frente', 5.2, 7.2, 0.85, 2.35, 0, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('frente', 9.6, 11.4, 0.85, 2.35, 0, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 12.0, 13.8, 0.85, 2.35, 0, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 16.6, 18.4, 0.85, 2.3, 0, { vidrio: VID, marco: MARCO, nx: 2 });
  for (const x of [7.9, 15.0]) {
    caja(x, x + 1.1, 0, 2.2, -0.07, 0, 'liso', MAD);
    caja(x - 0.25, x + 1.35, 2.4, 2.55, -0.8, 0, 'ladrillo', TEJA);
  }
  // garage door
  caja(19.0, 21.6, 0, 2.35, -0.07, 0, 'metal', 0xb9b8b2);
  for (let i = 1; i < 6; i++) caja(19.0, 21.6, i * 0.39, i * 0.39 + 0.03, -0.09, -0.07, 'metal', GRIS);

  // white dormers on the front roof slopes
  function buhardilla(x, y0, y1, z0, z1) {
    caja(x, x + 1.8, y0, y1, z0, z1, 'liso', BLANCO);
    ventana('frente', x + 0.2, x + 1.6, y1 - 0.85, y1 - 0.15, z0, { vidrio: VID, marco: MARCO, nx: 2 });
    caja(x - 0.12, x + 1.92, y1, y1 + 0.12, z0 - 0.2, z1 + 0.1, 'ladrillo', TEJA2);
  }
  for (const x of [5.6, 8.6, 11.6]) buhardilla(x, 5.5, 7.2, 1.2, 3.0);
  for (const x of [15.6, 18.9]) buhardilla(x, 5.0, 6.6, 1.2, 3.0);

  // chimneys
  caja(12.9, 13.7, 6.8, 8.75, 4.7, 5.4, 'ladrillo', LADR);
  caja(12.8, 13.8, 8.75, 8.9, 4.6, 5.5, 'concreto', ZOC);
  caja(17.2, 17.9, 6.5, 8.3, 12.4, 13.0, 'ladrillo', LADR);
  caja(17.1, 18.0, 8.3, 8.42, 12.3, 13.1, 'concreto', ZOC);

  // left side, stepped
  const op = { vidrio: VID, marco: MARCO, nx: 2 };
  ventana('izq', 1.4, 2.9, 3.8, 4.8, 4.7, op);
  ventana('izq', 5.4, 7.4, 3.2, 4.6, 4.7, op);
  ventana('izq', 5.4, 7.4, 0.9, 2.3, 4.7, op);
  for (const z of [9.3, 12.5]) {
    ventana('izq', z, z + 1.9, 3.2, 4.5, 9.2, op);
    ventana('izq', z, z + 1.9, 0.9, 2.3, 9.2, op);
  }
  for (const z of [16.3, 19.7]) {
    ventana('izq', z, z + 1.9, 3.1, 4.4, 13.8, op);
    ventana('izq', z, z + 1.9, 0.9, 2.3, 13.8, op);
  }

  // back walls exposed by the steps
  ventana('fondo', 5.6, 7.8, 3.2, 4.6, 8.5, op);
  ventana('fondo', 5.6, 7.8, 0.9, 2.3, 8.5, op);
  ventana('fondo', 10.3, 12.6, 3.2, 4.5, 15.5, op);
  ventana('fondo', 10.3, 12.6, 0.1, 2.3, 15.5, op);
  rejilla(13.8, 21.9, 3.1, 4.4, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 22.6, op);
    ventana('fondo', a, b, 0.9, 2.3, 22.6, op);
  }, { margenX: 0.5, margenY: 0 });

  // right side: mostly blank wall with a few small windows
  for (const z of [3.4, 11.2]) {
    ventana('der', z, z + 1.3, 3.2, 4.3, 22.0, op);
    ventana('der', z, z + 1.3, 1.1, 2.2, 22.0, op);
  }
  ventana('der', 18.4, 19.7, 3.2, 4.3, 21.9, op);
}
