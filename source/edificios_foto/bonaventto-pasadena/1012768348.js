export const medidas = { ancho: 11.9, fondo: 19.1, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xdfe0de, blanco2 = 0xcfd2d2, teja = 0x6f7174, cafe = 0x6b4438, cafeOsc = 0x4c3029;
  const beige = 0xaaa38f, reja = 0xe4e7ea, rojo = 0x9a5444, marco = 0xe8eaea, vid = 0x54707a, gris = 0x8b8d8c;

  // ---------- Forecourt ----------
  caja(0, 8.7, 0, 0.06, 0.02, 5.7, 'ladrillo', rojo);
  caja(8.7, 11.9, 0, 0.06, 0.02, 5.7, 'concreto', 0x9b9a94);

  // ---------- Main volumes ----------
  caja(0, 11.9, 0, 5.7, 5.6, 13.85, 'liso', blanco);
  caja(7.4, 11.9, 0, 5.7, 5.2, 5.6, 'liso', blanco);
  // rear wing on the left
  caja(0, 2.45, 0, 5.4, 13.85, 18.95, 'liso', blanco2);
  caja(0, 2.45, 5.4, 5.55, 13.85, 18.95, 'concreto', gris);

  // plinths
  caja(0, 7.4, 0, 0.35, 5.54, 5.6, 'concreto', gris);
  caja(7.4, 11.9, 0, 0.35, 5.14, 5.2, 'concreto', gris);

  // ---------- Main roof: low tiled slopes ----------
  caja(0, 11.9, 5.55, 5.7, 4.9, 5.6, 'liso', blanco2);
  inclinado(0, 11.9, 5.7, 4.9, 6.4, 8.5, 'concreto', teja);
  techo(0, 11.9, 8.5, 9.2, 6.4, 'concreto', teja);
  inclinado(0, 11.9, 6.4, 9.2, 5.7, 13.85, 'concreto', teja);
  for (const x of [0.01, 11.89]) {
    cuad([x, 5.7, 4.9], [x, 6.4, 8.5], [x, 6.4, 9.2], [x, 5.7, 13.85], 'liso', blanco2);
  }
  // tile ribs on the front slope
  for (let i = 0; i <= 28; i++) {
    const x = 0.1 + i * 0.41;
    cuad([x, 5.72, 4.9], [x + 0.08, 5.72, 4.9], [x + 0.08, 6.42, 8.5], [x, 6.42, 8.5], 'concreto', 0x5d6063);
  }
  // gutter
  caja(0, 11.9, 5.6, 5.72, 4.82, 4.9, 'metal', 0x9a9d9e);

  // white rooftop volume
  caja(4.6, 8.2, 5.7, 7.6, 6.9, 10.6, 'liso', 0xe6e7e6);
  caja(4.55, 8.25, 7.6, 7.7, 6.85, 10.65, 'liso', blanco2);
  ventana('der', 7.8, 9.2, 6.65, 7.3, 8.2, {vidrio: vid, marco: marco, nx: 2});
  ventana('fondo', 5.4, 7.2, 6.5, 7.3, 10.6, {vidrio: vid, marco: marco, nx: 2});
  // brick chimney
  caja(2.5, 3.5, 5.7, 7.0, 7.6, 8.6, 'ladrillo', 0xb5704c);
  caja(2.42, 3.58, 7.0, 7.1, 7.52, 8.68, 'concreto', gris);

  // ---------- Tiled canopy between floors ----------
  caja(0, 7.4, 2.72, 2.88, 4.6, 5.6, 'liso', blanco);
  inclinado(0, 7.4, 2.88, 4.6, 3.25, 5.6, 'concreto', teja);
  for (const x of [0.01, 7.39]) {
    cuad([x, 2.88, 4.6], [x, 2.9, 4.6], [x, 3.25, 5.6], [x, 2.88, 5.6], 'liso', blanco2);
  }

  // ---------- Main facade, upper floor ----------
  ventana('frente', 0.35, 4.2, 3.7, 5.15, 5.6, {vidrio: 0x4b7580, marco: marco, nx: 4});
  caja(0.25, 4.3, 3.58, 3.7, 5.45, 5.6, 'liso', blanco2);
  ventana('frente', 5.0, 6.9, 3.7, 5.15, 5.6, {vidrio: 0x4b7580, marco: marco, nx: 2});
  caja(4.9, 7.0, 3.58, 3.7, 5.45, 5.6, 'liso', blanco2);
  // right body: small, regular openings
  rejilla(7.7, 11.6, 3.5, 5.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.2, {vidrio: vid, marco: marco, ny: 2});
  }, {margenX: 0.22, margenY: 0.2});
  caja(7.4, 11.9, 2.85, 3.0, 5.1, 5.2, 'liso', blanco2);

  // ---------- Main facade, ground floor ----------
  // garage door
  pano('frente', 0.4, 3.3, 0.06, 2.45, 5.53, 'metal', 0xb9bcbb);
  for (let i = 0; i < 7; i++) caja(0.4, 3.3, 0.3 + i * 0.32, 0.34 + i * 0.32, 5.49, 5.6, 'metal', 0x8f9393);
  caja(0.28, 0.4, 0, 2.57, 5.46, 5.6, 'liso', marco);
  caja(3.3, 3.42, 0, 2.57, 5.46, 5.6, 'liso', marco);
  caja(0.28, 3.42, 2.45, 2.57, 5.46, 5.6, 'liso', marco);
  // entrance
  caja(3.9, 4.95, 0.06, 2.35, 5.5, 5.6, 'liso', cafeOsc);
  ventana('frente', 5.0, 5.35, 0.3, 2.35, 5.6, {vidrio: vid, marco: cafeOsc});
  caja(3.7, 5.5, 0, 0.16, 5.05, 5.6, 'concreto', gris);
  ventana('frente', 5.7, 7.2, 0.95, 2.35, 5.6, {vidrio: vid, marco: marco, nx: 2});
  rejilla(7.7, 11.6, 0.75, 2.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.2, {vidrio: vid, marco: marco, ny: 2});
  }, {margenX: 0.22, margenY: 0.15});

  // ---------- Sides and back ----------
  ventana('der', 7.2, 8.4, 3.8, 5.0, 11.84, {vidrio: vid, marco: marco, nx: 2});
  ventana('der', 10.4, 11.6, 3.8, 5.0, 11.84, {vidrio: vid, marco: marco, nx: 2});
  rejilla(3.0, 11.5, 3.6, 5.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.83, {vidrio: vid, marco: marco, nx: 2, saliente: 0.05});
  }, {margenX: 0.5, margenY: 0.1});
  ventana('der', 15.0, 16.6, 3.6, 4.9, 2.43, {vidrio: vid, marco: marco, nx: 2, saliente: 0.05});
  ventana('der', 15.0, 16.6, 0.9, 2.2, 2.43, {vidrio: vid, marco: marco, nx: 2, saliente: 0.05});
  ventana('fondo', 0.6, 1.9, 3.6, 4.9, 18.95, {vidrio: vid, marco: marco, nx: 2, saliente: 0.04});

  // ---------- Front enclosure ----------
  // steel posts and the long brown beam
  caja(0.02, 0.2, 0, 2.6, 0.1, 0.28, 'metal', cafeOsc);
  caja(4.1, 4.28, 0, 2.6, 0.1, 0.28, 'metal', cafeOsc);
  caja(8.5, 8.68, 0, 2.6, 0.1, 0.28, 'metal', cafeOsc);
  caja(0.02, 8.68, 2.6, 2.75, 0.08, 0.3, 'metal', cafe);
  // closed slatted leaf
  for (let i = 0; i < 17; i++) {
    const y = 0.15 + i * 0.141;
    caja(4.28, 8.5, y, y + 0.095, 0.14, 0.2, 'metal', cafe);
  }
  for (const x of [4.28, 5.65, 7.05, 8.42]) caja(x, x + 0.08, 0.06, 2.6, 0.2, 0.25, 'metal', cafeOsc);

  // concrete pillar
  caja(8.7, 9.35, 0, 2.6, 0.04, 0.5, 'concreto', beige);
  caja(8.67, 9.38, 2.6, 2.68, 0.02, 0.53, 'concreto', 0x918b7b);

  // white picket fence on a low wall
  caja(9.35, 11.88, 0, 0.55, 0.1, 0.3, 'concreto', 0xc9cac6);
  for (let i = 0; i < 13; i++) {
    const x = 9.45 + i * 0.185;
    caja(x, x + 0.08, 0.55, 2.4, 0.16, 0.22, 'metal', reja);
  }
  caja(9.35, 11.88, 0.8, 0.88, 0.14, 0.25, 'metal', reja);
  caja(9.35, 11.88, 2.05, 2.13, 0.14, 0.25, 'metal', reja);
  caja(11.74, 11.88, 0, 2.6, 0.1, 0.3, 'metal', reja);

  // left yard boundary: low wall, cream bars and pillars
  caja(0.02, 0.2, 0, 0.6, 0.28, 5.6, 'concreto', beige);
  for (let i = 0; i < 26; i++) {
    const z = 0.4 + i * 0.19;
    caja(0.08, 0.13, 0.6, 2.2, z, z + 0.05, 'metal', 0xb9ad93);
  }
  caja(0.06, 0.15, 2.12, 2.2, 0.28, 5.6, 'metal', 0xb9ad93);
  caja(0.02, 0.32, 0, 2.4, 2.7, 3.0, 'concreto', beige);
  // right yard boundary wall
  caja(11.72, 11.88, 0, 2.2, 0.3, 5.2, 'liso', blanco2);
  caja(11.69, 11.89, 2.2, 2.28, 0.3, 5.2, 'concreto', gris);
}
