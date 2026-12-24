export const medidas = { ancho: 23.4, fondo: 8.9, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xe6e7e5, blanco2 = 0xd6d8d7, teja = 0xa3694e, tejaOsc = 0x87523d;
  const cafe = 0x40332d, cafeOsc = 0x2b2320, ladrillo = 0x81604f, vid = 0x3b4750, marco = 0x4a3d35;
  const gris = 0xa9aaa6;

  // Gabled clay-tile roof, ridge parallel to the street
  function cubierta(x0, x1, z0, z1, yE, yR, w0, w1, wz0, wz1) {
    const zR = (z0 + z1) / 2;
    caja(x0, x1, yE - 0.16, yE, z0, z1, 'liso', blanco2);
    cuad([x0, yE, z0], [x1, yE, z0], [x1, yR, zR], [x0, yR, zR], 'liso', teja);
    cuad([x1, yE, z1], [x0, yE, z1], [x0, yR, zR], [x1, yR, zR], 'liso', teja);
    // gable ends
    for (const x of [x0 + 0.02, x1 - 0.02]) {
      cuad([x, yE - 0.02, z0 + 0.05], [x, yE - 0.02, z1 - 0.05], [x, yR - 0.03, zR + 0.05], [x, yR - 0.03, zR - 0.05], 'liso', blanco);
    }
    // tile ridges running down the slope
    const n = Math.round((x1 - x0) / 0.36), paso = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * paso + 0.06, b = a + 0.1, c = b + 0.1;
      for (const z of [z0, z1]) {
        cuad([a, yE, z], [b, yE + h, z], [b, yR + h, zR], [a, yR, zR], 'liso', tejaOsc);
        cuad([b, yE + h, z], [c, yE, z], [c, yR, zR], [b, yR + h, zR], 'liso', teja);
      }
    }
    caja(x0, x1, yR - 0.08, yR + 0.12, zR - 0.13, zR + 0.13, 'liso', tejaOsc);
    // front gutter
    caja(x0, x1, yE - 0.12, yE + 0.03, z0 - 0.08, z0 + 0.02, 'metal', 0x6b5145);
  }

  // ---------- MASSING ----------
  // left wing
  caja(0.1, 5.3, 0, 5.2, 0, 4.3, 'liso', blanco);
  // central body: solid left bay, recessed garage, upper floor
  caja(5.3, 9.4, 0, 5.3, 0, 8.8, 'liso', blanco);
  caja(9.4, 19.2, 0, 2.6, 1.1, 8.8, 'liso', blanco2);
  caja(9.4, 19.2, 2.6, 5.3, 1.3, 8.8, 'liso', blanco);
  // right wing
  caja(19.2, 23.15, 0, 5.2, 0, 5.5, 'liso', blanco);

  // ---------- ROOFS ----------
  cubierta(0.05, 5.3, -0.5, 4.33, 5.3, 6.25);
  cubierta(5.3, 19.2, -0.5, 8.83, 5.45, 7.2);
  cubierta(19.2, 23.18, -0.5, 5.55, 5.3, 6.45);

  // ---------- BALCONY / OVERHANGING WHITE BAND ----------
  caja(9.4, 19.2, 2.5, 2.78, -0.6, 1.35, 'liso', blanco2);
  caja(9.4, 19.2, 2.5, 3.85, -0.75, -0.6, 'liso', blanco);
  caja(9.4, 9.55, 2.5, 3.85, -0.6, 0.02, 'liso', blanco);
  caja(19.05, 19.2, 2.5, 3.85, -0.6, 0.02, 'liso', blanco);
  caja(9.4, 19.2, 3.85, 3.92, -0.79, -0.56, 'liso', gris);
  // slender posts between parapet and eaves
  for (const x of [9.5, 12.7, 15.9, 19.0]) {
    caja(x - 0.07, x + 0.07, 3.8, 5.32, -0.5, -0.36, 'liso', marco);
    caja(x - 0.07, x + 0.07, 2.7, 3.9, -0.62, -0.36, 'liso', blanco2);
  }

  // ---------- GARAGE LEVEL ----------
  // dark vertical-slat doors
  pano('frente', 9.8, 18.8, 0.05, 2.42, 1.07, 'metal', cafeOsc);
  for (let i = 0; i <= 45; i++) {
    const x = 9.8 + i * 0.2;
    caja(x - 0.04, x + 0.04, 0.05, 2.42, 0.98, 1.1, 'metal', cafe);
  }
  for (const y of [0.05, 1.2, 2.34]) caja(9.8, 18.8, y, y + 0.1, 0.95, 1.1, 'metal', cafe);
  for (const x of [9.75, 12.75, 15.75, 18.75]) caja(x - 0.08, x + 0.08, 0, 2.52, 0.92, 1.12, 'metal', cafe);
  // low brick wall in front
  caja(9.4, 15.6, 0, 0.55, 0, 0.28, 'ladrillo', ladrillo);
  caja(9.4, 15.6, 0.55, 0.62, -0.03, 0.31, 'concreto', 0x9b8a7c);

  // ---------- BRICK PLINTHS ----------
  caja(0.1, 6.75, 0, 0.5, -0.07, 0.02, 'ladrillo', ladrillo);
  caja(8.05, 9.4, 0, 0.5, -0.07, 0.02, 'ladrillo', ladrillo);
  caja(19.2, 20.1, 0, 0.5, -0.07, 0.02, 'ladrillo', ladrillo);
  caja(22.7, 23.15, 0, 0.5, -0.07, 0.02, 'ladrillo', ladrillo);

  const op = (nx, ny) => ({ vidrio: vid, marco: marco, grosor: 0.08, saliente: 0.07, nx: nx, ny: ny });
  function vf(a, b, y0, y1, nx, ny) {
    ventana('frente', a, b, y0, y1, 0, op(nx, ny));
    caja(a - 0.12, b + 0.12, y0 - 0.12, y0, -0.14, 0.02, 'liso', gris);
  }

  // ---------- FRONT WINDOWS ----------
  vf(0.8, 2.2, 3.35, 4.65, 2, 2);
  vf(3.2, 4.6, 3.35, 4.65, 2, 2);
  vf(6.1, 8.6, 3.35, 4.65, 4, 2);
  vf(0.8, 2.2, 1.0, 2.2, 2, 2);
  vf(3.2, 4.6, 1.0, 2.2, 2, 2);
  // security bars on the ground floor
  for (const a of [0.8, 3.2]) {
    for (let i = 0; i <= 7; i++) caja(a + i * 0.2 - 0.012, a + i * 0.2 + 0.012, 0.95, 2.25, -0.13, -0.1, 'metal', cafeOsc);
    for (const y of [0.95, 1.6, 2.22]) caja(a - 0.02, a + 1.42, y, y + 0.03, -0.13, 0.01, 'metal', cafeOsc);
  }
  // recessed glazing behind the balcony
  rejilla(9.7, 16.4, 2.85, 4.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.3, op(2, 1));
  }, { margenX: 0.12, margenY: 0 });
  // pale vertical boarding at the right end of the balcony
  for (let i = 0; i < 12; i++) {
    const x = 16.65 + i * 0.2;
    caja(x, x + 0.15, 2.78, 5.0, 1.22, 1.32, 'liso', 0xb9b8b1);
  }

  // main entrance
  caja(6.75, 8.05, 0, 2.35, -0.05, 0.02, 'liso', marco);
  pano('frente', 6.87, 7.73, 0.06, 2.24, -0.065, 'liso', 0x64432f);
  pano('frente', 7.77, 7.98, 0.06, 2.24, -0.065, 'vidrio', vid);
  for (const y of [0.3, 0.95, 1.6]) caja(6.99, 7.61, y, y + 0.5, -0.09, -0.05, 'liso', 0x563827);
  caja(7.62, 7.67, 1.0, 1.2, -0.12, -0.06, 'metal', 0xb0a78f);
  caja(6.5, 8.3, 2.45, 2.58, -0.7, 0.02, 'liso', blanco2);
  caja(6.65, 8.15, 0, 0.1, -0.45, 0.02, 'concreto', 0x9a958b);

  // right wing: window above, service gate below
  vf(20.0, 22.4, 3.35, 4.65, 3, 2);
  pano('frente', 20.1, 22.7, 0.05, 2.4, -0.02, 'metal', cafeOsc);
  for (let i = 0; i <= 13; i++) caja(20.07 + i * 0.2, 20.13 + i * 0.2, 0, 2.4, -0.09, 0.01, 'metal', cafe);
  for (const y of [0.04, 1.2, 2.32]) caja(20.07, 22.73, y, y + 0.09, -0.11, 0.01, 'metal', cafe);

  // thin floor line on the side wings
  caja(0.1, 6.4, 2.65, 2.78, -0.05, 0.02, 'liso', blanco2);
  caja(19.2, 23.15, 2.65, 2.78, -0.05, 0.02, 'liso', blanco2);

  // ---------- SIDES ----------
  ventana('izq', 1.5, 2.8, 3.4, 4.6, 0.1, { vidrio: vid, marco: marco, saliente: 0.05, nx: 2, ny: 2 });
  ventana('izq', 5.7, 7.4, 3.4, 4.6, 5.3, op(2, 2));
  ventana('der', 2.0, 3.4, 3.4, 4.6, 23.15, { vidrio: vid, marco: marco, saliente: 0.04, nx: 2, ny: 2 });
  ventana('der', 6.5, 7.9, 3.4, 4.6, 19.2, op(2, 2));

  // ---------- BACK ----------
  const of = { vidrio: vid, marco: marco, grosor: 0.07, saliente: 0.05, nx: 2, ny: 2 };
  rejilla(5.8, 18.8, 0, 5.2, 4, 2, (a0, a1, y0, y1, i, j) => {
    const c = (a0 + a1) / 2, y = j === 0 ? 1.0 : 3.4;
    ventana('fondo', c - 0.8, c + 0.8, y, y + 1.2, 8.8, of);
  }, { margenX: 0, margenY: 0 });
  ventana('fondo', 1.8, 3.4, 3.4, 4.6, 4.3, of);
  ventana('fondo', 20.5, 22.0, 3.4, 4.6, 5.5, { vidrio: vid, marco: marco, saliente: 0.04, nx: 2, ny: 2 });
}
