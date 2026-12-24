// NOTE: the marked building is almost entirely hidden in these photos. Photos 1 and 3 show only
// utility poles and trees between the marks. Photo 2 shows only fragments of a low white
// building with dark openings and a brown slatted gate behind the trees.
// Taken from the photos: low height, white walls, dark openings, brown gate.
// Inferred: two storeys, window layout, gabled roof, sides and back.
export const medidas = { ancho: 9.2, fondo: 20.1, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.2, D = 19.8, H = 5.2;
  const BLANCO = 0xd9d8d2, ZOCALO = 0x77746e, TEJA = 0x7b5646;
  const MADERA = 0x6b4a35, MADERA2 = 0x573a29, VIDRIO = 0x35424a, MARCO = 0xeceae4;

  // Main volume
  caja(0, W, 0, H, 0, D, 'liso', BLANCO);

  // Low gabled roof, ridge parallel to the street
  const zr = 10.05, yr = 6.9, ye = 5.3, z0 = -0.35, z1 = 20.1;
  const yF = ye + (0 - z0) * (yr - ye) / (zr - z0);
  const yB = ye + (z1 - D) * (yr - ye) / (z1 - zr);
  cuad([0, ye, z0], [W, ye, z0], [W, yr, zr], [0, yr, zr], 'ladrillo', TEJA);
  cuad([0, ye, z1], [W, ye, z1], [W, yr, zr], [0, yr, zr], 'ladrillo', TEJA);

  // Gable walls and closure under the eaves
  for (const x of [0, W]) {
    cuad([x, H, 0], [x, H, zr], [x, yr, zr], [x, yF, 0], 'liso', BLANCO);
    cuad([x, H, zr], [x, H, D], [x, yB, D], [x, yr, zr], 'liso', BLANCO);
  }
  caja(0, W, H - 0.05, ye, z0, 0, 'liso', MARCO);
  caja(0, W, H - 0.05, ye, D, z1, 'liso', MARCO);

  // Front plinth, interrupted at the door and gate
  caja(0, 3.35, 0, 0.4, -0.05, 0, 'concreto', ZOCALO);
  caja(4.55, 5.25, 0, 0.4, -0.05, 0, 'concreto', ZOCALO);
  caja(8.75, W, 0, 0.4, -0.05, 0, 'concreto', ZOCALO);

  // Floor band
  caja(0, W, 2.62, 2.78, -0.06, 0, 'liso', MARCO);

  // Ground floor: window, entrance, brown slatted gate
  ventana('frente', 0.6, 2.9, 0.95, 2.25, 0, {vidrio: VIDRIO, marco: MARCO, nx: 3});
  caja(0.5, 3.0, 0.83, 0.95, -0.12, 0, 'concreto', 0xb5b2aa);

  caja(3.4, 4.5, 0, 2.3, -0.05, 0, 'liso', MARCO);
  caja(3.5, 4.4, 0, 2.2, -0.09, -0.05, 'liso', MADERA);
  ventana('frente', 3.75, 4.15, 1.3, 1.95, -0.09, {vidrio: VIDRIO, marco: MADERA2, grosor: 0.05, saliente: 0.03});
  caja(4.24, 4.3, 0.95, 1.15, -0.14, -0.09, 'metal', 0xb8b8b4);
  caja(3.25, 4.65, 2.42, 2.54, -0.75, 0, 'concreto', 0xb5b2aa);

  caja(5.3, 8.7, 0, 2.4, -0.05, 0, 'liso', MADERA2);
  for (let i = 0; i < 14; i++) {
    const a = 5.36 + i * 0.236;
    caja(a, a + 0.19, 0.06, 2.34, -0.09, -0.05, 'liso', MADERA);
  }

  // Upper floor windows
  rejilla(0.4, 8.8, 3.35, 4.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, -0.12, 0, 'concreto', 0xb5b2aa);
  }, {margenX: 0.4, margenY: 0});

  // Gutter and downpipe
  caja(0, W, 5.15, 5.29, -0.45, -0.35, 'metal', 0x8b8c8a);
  caja(0.06, 0.15, 0, 5.15, -0.1, 0, 'metal', 0xa9aaa7);

  // Inferred side walls: few small windows
  for (const cara of ['izq', 'der']) {
    const p = cara === 'izq' ? 0 : W;
    for (const z of [3.2, 8.6, 14.6]) {
      ventana(cara, z, z + 1.2, 3.5, 4.6, p, {vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0});
    }
  }

  // Inferred back
  rejilla(0.4, 8.8, 3.4, 4.65, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 0.9, 3.7, 0.1, 2.3, D, {vidrio: VIDRIO, marco: MARCO, nx: 3});
  ventana('fondo', 6.2, 8.2, 1.0, 2.25, D, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  caja(4.6, 5.5, 0, 2.15, D, D + 0.06, 'liso', MADERA);
}
