export const medidas = { ancho: 9.1, fondo: 27.1, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e3da, BLANCO2 = 0xd9d5ca, TEJA = 0xb5694a, TEJA2 = 0xc67d5b;
  const NEGRO = 0x2b2d2c, BARRA = 0x3c3f3d, GRIS = 0x9b978d, VID = 0x46545c, MARCO = 0x4a4a48;
  const F = 0.12; // front wall plane

  // Tiled slope with raised ridges, from (y0,z0) to (y1,z1)
  function tejado(x0, x1, y0, z0, y1, z1, paso){
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TEJA);
    const n = Math.round((x1 - x0) / paso), w = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w + w * 0.15, b = x0 + (i + 1) * w - w * 0.15, m = (a + b) / 2;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', TEJA2);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', TEJA);
    }
  }

  // ---------- Front garage volume ----------
  caja(0, 5.1, 0, 2.7, 0.5, 6, 'liso', BLANCO);
  caja(0, 0.4, 0, 2.7, F, 0.5, 'liso', BLANCO);
  caja(3.25, 3.85, 0, 2.7, F, 0.5, 'liso', BLANCO);
  caja(4.8, 5.1, 0, 2.7, F, 0.5, 'liso', BLANCO);
  caja(0.4, 3.25, 2.4, 2.7, F, 0.5, 'liso', BLANCO);
  caja(3.85, 4.8, 2.4, 2.7, F, 0.5, 'liso', BLANCO);

  // Dark garage door with vertical bars
  caja(0.4, 3.25, 0.04, 2.4, 0.38, 0.5, 'metal', NEGRO);
  for (let i = 0; i <= 18; i++){
    const x = 0.42 + i * (2.76 / 18);
    caja(x, x + 0.05, 0.06, 2.38, 0.33, 0.39, 'metal', BARRA);
  }
  caja(0.4, 3.25, 0.04, 0.14, 0.31, 0.39, 'metal', NEGRO);
  caja(0.4, 3.25, 1.18, 1.26, 0.31, 0.39, 'metal', NEGRO);
  caja(0.4, 3.25, 2.3, 2.4, 0.31, 0.39, 'metal', NEGRO);
  caja(1.8, 1.87, 0.04, 2.4, 0.3, 0.39, 'metal', NEGRO);

  // Narrow pedestrian door
  caja(3.85, 4.8, 0.04, 2.4, 0.38, 0.5, 'metal', NEGRO);
  for (let i = 0; i < 6; i++){
    const x = 3.93 + i * 0.147;
    caja(x, x + 0.04, 0.1, 2.34, 0.34, 0.39, 'metal', BARRA);
  }
  caja(4.62, 4.68, 1.0, 1.2, 0.29, 0.39, 'metal', 0xa9a59a);

  // Terracotta eave above garage and door
  tejado(0, 5.2, 2.72, -0.42, 3.12, 0.7, 0.22);
  inclinado(0, 5.2, 3.12, 0.7, 2.72, 1.8, 'liso', TEJA);
  caja(0, 5.2, 2.62, 2.72, -0.38, 0.5, 'liso', 0xcfc4b2);
  caja(0, 5.2, 3.1, 3.2, 0.61, 0.79, 'liso', TEJA2);
  for (const x of [0, 5.2])
    cuad([x, 2.7, -0.42], [x, 3.12, 0.7], [x, 2.72, 1.8], [x, 2.65, 0.7], 'liso', BLANCO2);
  caja(5.1, 5.2, 2.6, 2.75, 0.3, 1.8, 'liso', BLANCO2);
  techo(0, 5.1, 1.8, 6, 2.715, 'concreto', GRIS);

  // ---------- White street wall with two slit windows, patio behind ----------
  caja(5.1, 9.1, 0, 2.85, F, 0.36, 'liso', BLANCO);
  caja(5.2, 9.1, 2.85, 2.93, 0.06, 0.42, 'concreto', BLANCO2);
  caja(5.1, 9.1, 0, 0.25, 0.09, F, 'concreto', 0xb9b4a8);
  ventana('frente', 6.2, 6.6, 1.05, 2.3, F, {vidrio: VID, marco: BLANCO2, grosor: 0.06, nx: 1, ny: 3});
  ventana('frente', 7.6, 8.0, 1.05, 2.3, F, {vidrio: VID, marco: BLANCO2, grosor: 0.06, nx: 1, ny: 3});
  for (const x of [6.12, 7.52]) caja(x, x + 0.56, 0.96, 1.03, 0.03, F, 'concreto', BLANCO2);
  caja(8.9, 9.1, 0, 2.85, 0.36, 6, 'liso', BLANCO);
  caja(5.1, 8.9, 0, 0.08, 0.36, 6, 'concreto', 0xa8a196);

  // ---------- Main house, set back, two storeys ----------
  const A = 6, B = 18.7;
  caja(0, 9.1, 0, 5.4, A, B, 'liso', BLANCO);
  // Ground floor facing the patio
  ventana('frente', 5.5, 7.3, 0.7, 2.2, A, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(7.65, 8.6, 0.08, 2.25, A - 0.05, A, 'liso', 0x5b4030);
  // Upper floor
  caja(0, 9.1, 2.75, 2.9, A - 0.08, A, 'concreto', BLANCO2);
  for (const [a, b] of [[0.8, 2.9], [3.7, 5.3], [6.2, 8.3]]){
    ventana('frente', a, b, 3.6, 4.85, A, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(a - 0.1, b + 0.1, 3.47, 3.55, A - 0.14, A, 'concreto', BLANCO2);
  }

  // Low gabled tile roof
  const zc = (A + B) / 2;
  tejado(0, 9.1, 5.38, A - 0.4, 6.35, zc, 0.35);
  inclinado(0, 9.1, 6.35, zc, 5.4, B, 'liso', TEJA);
  caja(0, 9.1, 6.3, 6.45, zc - 0.12, zc + 0.12, 'liso', TEJA2);
  caja(0, 9.1, 5.28, 5.38, A - 0.4, A, 'liso', 0xcfc4b2);
  for (const x of [0, 9.1])
    cuad([x, 5.38, A - 0.4], [x, 6.35, zc], [x, 5.4, B], [x, 5.35, zc], 'liso', BLANCO);

  // Rear face of main house towards the courtyard
  ventana('fondo', 0.8, 2.6, 0.9, 2.2, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(3.5, 4.4, 0, 2.2, B, B + 0.04, 'liso', 0x5b4030);
  for (const [a, b] of [[0.8, 2.4], [3.6, 5.2], [6.8, 8.4]])
    ventana('fondo', a, b, 3.6, 4.8, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Rear wing around the courtyard ----------
  caja(6.65, 9.1, 0, 2.8, B, 24.5, 'liso', BLANCO2);
  caja(0, 9.1, 0, 2.8, 24.5, 26.95, 'liso', BLANCO2);
  techo(6.65, 9.1, B, 24.5, 2.815, 'concreto', GRIS);
  techo(0, 9.1, 24.5, 26.95, 2.815, 'concreto', GRIS);
  caja(0, 9.1, 2.8, 3.0, 26.8, 26.95, 'concreto', BLANCO2);
  caja(8.95, 9.1, 2.8, 3.0, B, 26.8, 'concreto', BLANCO2);
  ventana('izq', 20, 21.6, 0.9, 2.1, 6.65, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 1.2, 2.8, 0.9, 2.1, 24.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(4.2, 5.1, 0, 2.1, 24.46, 24.5, 'liso', 0x5b4030);
}
