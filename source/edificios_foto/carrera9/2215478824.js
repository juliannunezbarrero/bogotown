export const medidas = { ancho: 11.9, fondo: 14.5, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd3cabb, cremaLado = 0xcfc8b9, rosa = 0xb98482, rosaOsc = 0xa86f6c;
  const teja = 0x8d8780, borde = 0x4e2f2e, vid = 0x39414a, marco = 0x4a4644, blanco = 0xd9d4ca;
  const X = 11.8, Z = 14.3, H0 = 7.5, H1 = 8.6;

  // main volume
  caja(0, X, 0, H0, 0, Z, 'liso', crema);

  // wedge below the single-pitch roof, rising to the back
  cuad([X, H0 - 0.02, 0], [X, H0 - 0.02, Z], [X, H1, Z], [X, H0 + 0.05, 0], 'liso', cremaLado);
  cuad([0, H0 - 0.02, 0], [0, H0 - 0.02, Z], [0, H1, Z], [0, H0 + 0.05, 0], 'liso', cremaLado);
  pano('fondo', 0, X, H0 - 0.02, H1, Z, 'liso', crema);

  // roof with thin dark edges
  const yf = 7.62, yb = 8.73;
  inclinado(0, 11.9, yf, -0.3, yb, 14.5, 'metal', teja);
  cuad([0, yf - 0.1, -0.3], [11.9, yf - 0.1, -0.3], [11.9, yb - 0.1, 14.5], [0, yb - 0.1, 14.5], 'liso', borde);
  cuad([11.9, yf - 0.14, -0.3], [11.9, yb - 0.14, 14.5], [11.9, yb, 14.5], [11.9, yf, -0.3], 'liso', borde);
  cuad([0, yf - 0.14, -0.3], [0, yb - 0.14, 14.5], [0, yb, 14.5], [0, yf, -0.3], 'liso', borde);
  caja(0, 11.9, 7.42, 7.61, -0.3, 0.02, 'liso', borde);
  caja(0, 11.9, 8.5, 8.71, Z - 0.02, 14.5, 'liso', borde);
  // corrugation ribs
  for (let i = 1; i < 12; i++) {
    const x = i * 0.99;
    cuad([x - 0.03, yf + 0.015, -0.3], [x + 0.03, yf + 0.015, -0.3],
         [x + 0.03, yb + 0.015, 14.5], [x - 0.03, yb + 0.015, 14.5], 'metal', 0x77716b);
  }

  // MAIN FACADE: pink ground floor
  caja(0, X, 0, 2.55, -0.05, 0.02, 'liso', rosa);
  caja(0, X, 0, 0.3, -0.08, 0.02, 'concreto', 0x827b74);
  caja(0, X, 2.5, 2.64, -0.1, 0.02, 'liso', blanco);

  // central pink stair band
  const b0 = 5.0, b1 = 6.8;
  caja(b0, b1, 2.5, 7.45, -0.12, 0.02, 'liso', rosa);

  // window pairs either side of the stair
  const cols = [[0.45, 2.05], [2.8, 4.4], [7.4, 9.0], [9.75, 11.35]];
  for (const [a, b] of cols) {
    for (const y of [3.4, 5.9]) {
      ventana('frente', a, b, y, y + 1.25, 0, {vidrio: vid, marco: marco, nx: 2, ny: 1});
      caja(a - 0.08, b + 0.08, y - 0.1, y, -0.1, 0.02, 'liso', blanco);
    }
  }
  // stair windows
  for (const y of [3.3, 5.8]) {
    ventana('frente', 5.4, 6.4, y, y + 1.35, -0.12, {vidrio: vid, marco: marco, nx: 1, ny: 2});
  }

  // ground floor windows and doors
  for (const [a, b] of [[0.45, 2.05], [9.75, 11.35]]) {
    ventana('frente', a, b, 0.95, 2.15, -0.05, {vidrio: vid, marco: blanco, nx: 3, ny: 1});
    caja(a - 0.08, b + 0.08, 0.85, 0.95, -0.14, 0.02, 'liso', blanco);
  }
  for (const [d, w] of [[3.45, 2.5], [7.45, 8.5]]) {
    caja(d, d + 0.92, 0, 2.15, -0.1, 0.02, 'metal', 0x5b3835);
    ventana('frente', w, w + 0.8, 0.95, 2.15, -0.05, {vidrio: vid, marco: blanco});
  }
  // common entrance under the stair band
  caja(5.15, 6.65, 0, 2.35, -0.1, 0.02, 'metal', 0x4a3432);
  ventana('frente', 5.3, 5.85, 0.9, 2.2, -0.1, {vidrio: vid, marco: marco, saliente: 0.04});
  ventana('frente', 5.95, 6.5, 0.9, 2.2, -0.1, {vidrio: vid, marco: marco, saliente: 0.04});
  caja(4.95, 6.85, 2.42, 2.56, -0.6, 0.02, 'concreto', 0xa29a90);

  // dark downpipes at both ends
  caja(X - 0.13, X - 0.02, 0, 7.45, -0.13, 0.02, 'metal', 0x33302f);
  caja(0.02, 0.12, 0, 7.45, -0.13, 0.02, 'metal', 0x4b4543);

  // RIGHT SIDE: blank gable wall, pink base, one small window in a pink panel
  pano('der', 0, Z, 2.45, H0, X + 0.01, 'liso', cremaLado);
  caja(X - 0.02, X + 0.05, 0, 2.45, 0, Z, 'liso', 0xbf918d);
  caja(X - 0.02, X + 0.07, 2.4, 2.5, 0, Z, 'liso', rosaOsc);
  caja(X - 0.02, X + 0.03, 5.45, 7.35, 7.9, 9.2, 'liso', rosa);
  ventana('der', 8.2, 8.9, 6.15, 7.05, X + 0.03, {vidrio: vid, marco: marco, saliente: 0.05});

  // LEFT SIDE: party wall with floor joints
  for (const y of [2.5, 5.0]) pano('izq', 0, Z, y, y + 0.06, 0, 'concreto', 0xb5ac9e);

  // BACK: inferred, same rhythm
  pano('fondo', 0, X, 0, 2.5, Z + 0.01, 'liso', rosa);
  for (const [a, b] of cols) {
    for (const y of [3.4, 5.9]) {
      ventana('fondo', a + 0.1, b - 0.1, y, y + 1.2, Z, {vidrio: vid, marco: marco, nx: 2, ny: 1});
    }
    ventana('fondo', a + 0.1, b - 0.1, 1.0, 2.1, Z + 0.01, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  }
  caja(5.45, 6.35, 0, 2.1, Z - 0.02, Z + 0.06, 'metal', 0x5b3835);
  for (const y of [3.7, 6.2]) {
    ventana('fondo', 5.5, 6.3, y, y + 0.8, Z, {vidrio: vid, marco: marco});
  }
}
