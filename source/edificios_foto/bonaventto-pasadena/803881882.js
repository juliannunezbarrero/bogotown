export const medidas = { ancho: 9.0, fondo: 24.7, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd3c6a0, RAYA = 0xb99f62, CLARO = 0xddd5bd, BLANCO = 0xe2ddd0;
  const LADR = 0x84473a, NEGRO = 0x25252a, MARCO = 0x34302c, CORT = 0x8d9490, OSC = 0x34393b;
  const GRIS = 0x8d8778;

  // ---------- main volumes ----------
  caja(0, 8.85, 0, 2.6, 5.6, 12.6, 'liso', CREMA);
  caja(0, 8.85, 2.6, 2.85, 4.8, 12.6, 'liso', CLARO);
  caja(0, 8.85, 2.85, 5.3, 5.9, 12.6, 'liso', CREMA);
  caja(0, 3.4, 2.85, 5.3, 5.0, 5.9, 'liso', CREMA);
  caja(8.3, 8.85, 2.85, 5.3, 5.0, 5.9, 'liso', CREMA);
  caja(3.4, 8.3, 5.08, 5.3, 5.0, 5.9, 'liso', CREMA);
  // cornice and parapet
  caja(0, 8.85, 5.3, 5.62, 4.85, 12.6, 'liso', CREMA);
  caja(0, 8.85, 5.62, 5.75, 4.72, 12.6, 'concreto', GRIS);
  caja(0, 8.85, 5.75, 5.87, 4.95, 5.15, 'concreto', 0x9b8b73);
  // exposed brick wall on the right side
  caja(8.85, 9, 0, 6.2, 5.12, 12.6, 'ladrillo', LADR);
  // middle and rear bodies, around the patio
  caja(3.3, 9, 0, 5.62, 12.6, 19.25, 'liso', CREMA);
  caja(3.3, 9, 5.62, 5.75, 12.6, 19.25, 'concreto', GRIS);
  caja(0.12, 9, 0, 2.9, 19.25, 24.6, 'liso', CREMA);
  caja(0.12, 9, 2.9, 3.05, 19.25, 24.6, 'concreto', GRIS);
  // chimney
  caja(8.05, 8.8, 5.75, 6.88, 10.3, 11.1, 'ladrillo', 0x92523c);
  caja(8.0, 8.85, 6.88, 7.0, 10.25, 11.15, 'concreto', 0x77695c);

  // ---------- striped stone cladding ----------
  for (let i = 0; i < 9; i++) {
    const y = 2.98 + i * 0.26;
    const h = i % 2 ? 0.05 : 0.09;
    pano('frente', 0, 0.66, y, y + h, 4.985, 'liso', RAYA);
    pano('frente', 3.06, 3.4, y, y + h, 4.985, 'liso', RAYA);
    pano('frente', 8.3, 8.85, y, y + h, 4.985, 'liso', RAYA);
    pano('der', 5.0, 5.9, y, y + h, 3.415, 'liso', RAYA);
    if (y + h < 5.05) pano('frente', 3.4, 8.3, y, y + h, 5.885, 'liso', RAYA);
  }
  for (let i = 0; i < 9; i++) {
    const y = 0.25 + i * 0.26;
    pano('frente', 0, 8.85, y, y + 0.07, 5.585, 'liso', RAYA);
  }
  pano('frente', 0, 8.85, 5.4, 5.45, 4.835, 'liso', RAYA);

  // ---------- upper floor, left bay ----------
  ventana('frente', 0.7, 3.0, 3.75, 5.0, 5.0, {vidrio: CORT, marco: MARCO, grosor: 0.08});
  pano('frente', 1.17, 1.25, 3.8, 4.95, 4.93, 'metal', MARCO);
  pano('frente', 2.45, 2.53, 3.8, 4.95, 4.93, 'metal', MARCO);
  caja(0.62, 3.08, 3.66, 3.75, 4.9, 5.0, 'liso', CLARO);
  pano('frente', 0.7, 3.0, 2.87, 3.66, 4.98, 'liso', CLARO);
  for (let i = 0; i < 4; i++) {
    const a = 0.78 + i * 0.54;
    const ya = i % 2 ? 3.58 : 2.93, yb = i % 2 ? 2.93 : 3.58;
    cuad([a, ya, 4.965], [a + 0.1, ya, 4.965], [a + 0.6, yb, 4.965], [a + 0.5, yb, 4.965], 'liso', 0xc7b78e);
  }

  // ---------- recessed balcony ----------
  ventana('frente', 4.1, 5.85, 3.65, 5.02, 5.9, {vidrio: CORT, marco: MARCO, grosor: 0.08});
  pano('frente', 5.27, 5.35, 3.7, 4.97, 5.83, 'metal', MARCO);
  ventana('frente', 5.98, 6.62, 2.87, 5.02, 5.9, {vidrio: 0x6d7370, marco: MARCO, grosor: 0.1, ny: 2});
  ventana('frente', 6.62, 8.25, 3.65, 5.02, 5.9, {vidrio: CORT, marco: MARCO, grosor: 0.08});
  pano('frente', 7.62, 7.7, 3.7, 4.97, 5.83, 'metal', MARCO);
  baranda('frente', 3.4, 8.3, 2.85, 4.97, {alto: 0.95, color: NEGRO, cada: 0.35});
  // wrought-iron lyre motifs
  for (let i = 0; i < 7; i++) {
    const c = 3.75 + i * 0.7, z = 4.95;
    for (const s of [-1, 1]) {
      cuad([c, 2.88, z], [c + s * 0.03, 2.88, z], [c + s * 0.16, 3.5, z], [c + s * 0.13, 3.5, z], 'metal', NEGRO);
      cuad([c + s * 0.13, 3.5, z], [c + s * 0.16, 3.5, z], [c + s * 0.05, 3.78, z], [c + s * 0.02, 3.78, z], 'metal', NEGRO);
    }
  }

  // ---------- ground floor of the house ----------
  ventana('frente', 0.7, 3.0, 0.85, 2.3, 5.6, {vidrio: OSC, marco: MARCO, nx: 4});
  caja(0.62, 3.08, 0.75, 0.85, 5.5, 5.6, 'liso', CLARO);
  caja(3.95, 5.15, 0, 0.12, 5.2, 5.6, 'concreto', 0x9a8f80);
  caja(4.0, 5.1, 0.12, 2.3, 5.53, 5.6, 'liso', 0x3e2c22);
  ventana('frente', 4.72, 5.04, 0.3, 2.2, 5.53, {vidrio: OSC, marco: MARCO, ny: 3, saliente: 0.03});
  ventana('frente', 5.7, 8.4, 0.1, 2.3, 5.6, {vidrio: OSC, marco: MARCO, nx: 6, ny: 2});

  // ---------- street wall and gates ----------
  const F0 = 0.56, F1 = 0.96;
  caja(0, 0.7, 0, 2.3, F0, F1, 'liso', 0xcfc3ae);
  caja(2.0, 2.7, 0, 2.3, F0, F1, 'liso', 0xcfc3ae);
  caja(8.0, 8.72, 0, 2.3, F0, F1, 'liso', 0xcfc3ae);
  caja(8.72, 9, 0, 2.3, F0, 1.35, 'ladrillo', 0x9a563f);
  caja(0, 9, 2.3, 2.5, 0.51, 1.1, 'liso', BLANCO);
  // pedestrian gate and garage gate
  const reja = (a, b) => {
    baranda('frente', a, b, 0, 0.76, {alto: 2.15, color: NEGRO, cada: 0.14});
    caja(a, b, 0.08, 0.16, 0.73, 0.79, 'metal', NEGRO);
    caja(a, b, 1.05, 1.12, 0.73, 0.79, 'metal', NEGRO);
    caja(a, b, 1.95, 2.02, 0.73, 0.79, 'metal', NEGRO);
  };
  reja(0.7, 2.0);
  reja(2.7, 8.0);
  caja(5.31, 5.39, 0, 2.3, 0.72, 0.8, 'metal', NEGRO);
  caja(0.7, 0.76, 0, 2.3, 0.72, 0.8, 'metal', NEGRO);
  caja(1.94, 2.0, 0, 2.3, 0.72, 0.8, 'metal', NEGRO);
  // side boundaries of the front yard
  caja(0, 0.15, 0, 2.2, F1, 5.6, 'liso', CLARO);
  caja(8.78, 9, 0, 0.5, 1.35, 5.12, 'ladrillo', 0x9a563f);
  baranda('der', 1.35, 5.12, 0.5, 8.9, {alto: 1.65, color: NEGRO, cada: 0.16});

  // ---------- rooftop glazed pergola ----------
  const xa = 1.2, xb = 4.9, za = 6.3, zb = 9.6, ya = 6.8, yb = 6.05;
  cuad([xa, ya, za], [xb, yb, za], [xb, yb, zb], [xa, ya, zb], 'vidrio', 0x7d8b90);
  for (const z of [za, zb]) {
    cuad([xa, ya - 0.1, z], [xb, yb - 0.1, z], [xb, yb + 0.03, z], [xa, ya + 0.03, z], 'metal', NEGRO);
    for (let i = 0; i <= 3; i++) {
      const x = xa + (xb - xa - 0.07) * i / 3;
      const y = ya + (yb - ya) * (x - xa) / (xb - xa);
      caja(x, x + 0.07, 5.75, y, z - 0.035, z + 0.035, 'metal', NEGRO);
    }
  }
  for (let i = 0; i <= 5; i++) {
    const x = xa + (xb - xa - 0.06) * i / 5;
    const y = ya + (yb - ya) * (x - xa) / (xb - xa);
    caja(x, x + 0.06, y - 0.08, y + 0.03, za, zb, 'metal', NEGRO);
  }
  baranda('frente', 0.05, 1.2, 5.75, 6.3, {alto: 0.85, color: NEGRO, cada: 0.4});
  baranda('izq', 6.3, 12.5, 5.75, 0.06, {alto: 0.85, color: NEGRO, cada: 0.6});

  // ---------- patio and rear ----------
  ventana('fondo', 0.7, 2.6, 0.9, 2.2, 12.6, {vidrio: CORT, marco: MARCO, nx: 2});
  ventana('fondo', 0.7, 2.6, 3.75, 5.0, 12.6, {vidrio: CORT, marco: MARCO, nx: 2});
  for (const z of [13.4, 16.4]) {
    ventana('izq', z, z + 1.8, 0.9, 2.2, 3.3, {vidrio: CORT, marco: MARCO, nx: 2});
    ventana('izq', z, z + 1.8, 3.75, 5.0, 3.3, {vidrio: CORT, marco: MARCO, nx: 2});
  }
  ventana('fondo', 4.0, 5.9, 3.75, 5.0, 19.25, {vidrio: CORT, marco: MARCO, nx: 2});
  ventana('fondo', 6.6, 8.5, 3.75, 5.0, 19.25, {vidrio: CORT, marco: MARCO, nx: 2});
  ventana('fondo', 0.9, 2.9, 0.9, 2.2, 24.6, {vidrio: CORT, marco: MARCO, nx: 2});
  ventana('fondo', 3.9, 4.8, 0.05, 2.2, 24.6, {vidrio: OSC, marco: MARCO, ny: 2});
  ventana('fondo', 5.8, 8.0, 0.9, 2.2, 24.6, {vidrio: CORT, marco: MARCO, nx: 3});
}
