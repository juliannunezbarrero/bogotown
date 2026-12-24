export const medidas = { ancho: 9.6, fondo: 28.0, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d3bd, BLANCO = 0xe2dfd5, ROJO = 0xa3262a, TEJA = 0x9a5a42, TEJA2 = 0xb57256;
  const OSCURO = 0x2c2a29, PIEDRA = 0x9b9284, GRIS = 0x77736c, AZUL = 0x34466f, VIDRIO = 0x33434a, MADERA = 0x5a4030;

  // Clay tile slope: base plane plus raised rows of tiles
  function tejado(x0, x1, y0, z0, y1, z1){
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TEJA);
    const n = Math.round((x1 - x0) / 0.3), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w + w * 0.2, b = a + w * 0.55;
      inclinado(a, b, y0 + 0.035, z0, y1 + 0.035, z1, 'liso', i % 3 === 1 ? 0xa86650 : TEJA2);
    }
  }
  // Triangular gable wall
  function hastial(x, z0, z1, y, zc, yc, color){
    cuad([x, y, z0], [x, y, zc], [x, y, z1], [x, yc, zc], 'liso', color);
  }

  // ---------- Front shop volume, single storey ----------
  caja(2.5, 9.6, 0, 3.2, 1.2, 3.0, 'liso', CREMA);
  caja(2.5, 4.9, 0, 3.2, 0, 1.2, 'liso', CREMA);
  caja(7.7, 9.6, 0, 3.2, 0, 1.2, 'liso', CREMA);
  caja(4.9, 7.7, 2.55, 3.2, 0, 1.2, 'liso', CREMA);

  // Plinth and stone cladding
  caja(2.5, 4.9, 0, 0.45, -0.05, 0, 'concreto', GRIS);
  caja(7.7, 9.6, 0, 0.3, -0.05, 0, 'concreto', GRIS);
  pano('frente', 7.95, 9.6, 0.3, 2.55, -0.02, 'ladrillo', PIEDRA);

  // Red columns
  caja(4.8, 5.05, 0, 2.6, -0.1, 0.15, 'liso', ROJO);
  caja(7.6, 7.85, 0, 2.6, -0.1, 0.15, 'liso', ROJO);

  // Recessed entrance: dark back wall, glazing and door
  pano('frente', 4.9, 7.7, 0, 2.55, 1.18, 'liso', OSCURO);
  ventana('frente', 5.0, 6.3, 0.75, 2.4, 1.17, {vidrio: VIDRIO, marco: ROJO, nx: 2, ny: 1});
  ventana('frente', 6.45, 7.6, 0.05, 2.4, 1.17, {vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2});
  caja(5.0, 6.3, 0, 0.7, 1.05, 1.2, 'liso', ROJO);

  // Cream shopfront, left side
  ventana('frente', 2.8, 4.55, 0.65, 1.3, 0, {vidrio: VIDRIO, marco: 0xe8e4d8, nx: 3, ny: 1});
  aviso('frente', 2.75, 4.6, 1.45, 2.35, -0.09, 'DESAYUNOS ALMUERZOS', {fondo: 0x9c2424, tinta: 0xf4efe4});
  caja(2.75, 4.6, 1.45, 2.35, -0.08, 0, 'liso', 0x7d1d1d);

  // Main sign band
  caja(2.6, 7.6, 2.6, 3.05, -0.14, 0, 'liso', 0xd8d5cc);
  aviso('frente', 2.65, 5.1, 2.63, 3.02, -0.15, 'Mr. Dentro', {fondo: 0xd8d5cc, tinta: 0x7a2630});
  aviso('frente', 5.15, 7.55, 2.66, 2.99, -0.15, 'Café - Restaurante', {fondo: 0x7a2c26, tinta: 0xf0e4cc});

  // Right side: metal gate, glazed upper light, blue awning
  caja(8.2, 9.35, 0, 2.1, -0.06, 0, 'metal', 0x4a4540);
  for (let i = 0; i < 7; i++){
    const x = 8.27 + i * 0.16;
    caja(x, x + 0.04, 0.1, 2.0, -0.09, -0.06, 'metal', 0x2b2927);
  }
  ventana('frente', 8.2, 9.35, 2.12, 2.45, 0, {vidrio: VIDRIO, marco: 0x4a4540, nx: 3, ny: 1});
  cuad([7.95, 2.9, 0], [9.55, 2.9, 0], [9.55, 2.55, -0.85], [7.95, 2.55, -0.85], 'liso', AZUL);
  cuad([7.95, 2.55, -0.85], [9.55, 2.55, -0.85], [9.55, 2.35, -0.85], [7.95, 2.35, -0.85], 'liso', AZUL);

  // Front tiled lean-to and eave
  tejado(2.5, 9.6, 3.15, -0.4, 4.05, 3.0);
  caja(2.5, 9.6, 3.03, 3.14, -0.4, 0, 'liso', MADERA);
  for (const x of [2.5, 9.6]){
    cuad([x, 3.2, 0], [x, 3.2, 3.0], [x, 4.05, 3.0], [x, 3.25, 0], 'liso', CREMA);
  }

  // ---------- Main house, higher volume set back ----------
  caja(2.5, 9.6, 0, 5.2, 3.0, 11.2, 'liso', BLANCO);
  hastial(2.5, 3.0, 11.2, 5.2, 7.1, 6.3, BLANCO);
  hastial(9.6, 3.0, 11.2, 5.2, 7.1, 6.3, BLANCO);
  tejado(2.5, 9.6, 5.12, 2.7, 6.3, 7.1);
  tejado(2.5, 9.6, 5.2, 11.2, 6.3, 7.1);
  caja(2.5, 9.6, 6.24, 6.38, 7.0, 7.2, 'liso', TEJA);
  caja(2.5, 9.6, 5.02, 5.11, 2.7, 3.0, 'liso', MADERA);

  // Upper windows with white grilles
  for (const [a, b] of [[3.1, 5.1], [6.3, 9.2]]){
    ventana('frente', a, b, 4.18, 4.95, 3.0, {vidrio: 0x5c6a70, marco: 0xf0eee8, nx: Math.round((b - a) / 0.3), ny: 3, grosor: 0.05});
  }
  // Left side windows
  ventana('izq', 4.6, 6.0, 3.3, 4.3, 2.5, {vidrio: 0x4b585e, marco: 0xf0eee8, nx: 5, ny: 3, grosor: 0.05});
  ventana('izq', 8.0, 9.4, 3.3, 4.3, 2.5, {vidrio: 0x4b585e, marco: 0xf0eee8, nx: 5, ny: 3, grosor: 0.05});
  pano('izq', 3.0, 11.2, 0, 0.5, 2.485, 'concreto', GRIS);

  // ---------- Rear volume, wider ----------
  caja(0, 9.6, 0, 3.9, 11.2, 20.4, 'liso', BLANCO);
  hastial(0, 11.2, 20.4, 3.9, 15.8, 5.1, BLANCO);
  hastial(9.6, 11.2, 20.4, 3.9, 15.8, 5.1, BLANCO);
  tejado(0, 9.6, 3.9, 11.2, 5.1, 15.8);
  tejado(0, 9.6, 3.9, 20.4, 5.1, 15.8);
  caja(0, 9.6, 5.04, 5.18, 15.7, 15.9, 'liso', TEJA);
  ventana('frente', 0.6, 1.9, 1.2, 2.5, 11.2, {vidrio: VIDRIO, marco: 0xf0eee8, nx: 3, ny: 2});
  ventana('fondo', 1.7, 3.0, 1.1, 2.4, 20.4, {vidrio: VIDRIO, marco: 0xf0eee8, nx: 2, ny: 2});
  ventana('fondo', 3.8, 4.8, 0.05, 2.3, 20.4, {vidrio: VIDRIO, marco: MADERA, nx: 1, ny: 3});

  // ---------- Back service wing ----------
  caja(5.95, 9.6, 0, 2.8, 20.4, 28.0, 'liso', CREMA);
  tejado(5.95, 9.6, 2.82, 28.0, 3.7, 20.4);
  for (const x of [5.95, 9.6]){
    cuad([x, 2.8, 20.4], [x, 2.8, 28.0], [x, 2.82, 28.0], [x, 3.7, 20.4], 'liso', CREMA);
  }
  ventana('izq', 21.6, 22.9, 1.0, 2.2, 5.95, {vidrio: VIDRIO, marco: 0xf0eee8, nx: 2, ny: 2});
  ventana('izq', 24.6, 25.9, 1.0, 2.2, 5.95, {vidrio: VIDRIO, marco: 0xf0eee8, nx: 2, ny: 2});
  ventana('fondo', 7.0, 8.4, 1.0, 2.2, 27.93, {vidrio: VIDRIO, marco: 0xf0eee8, nx: 2, ny: 2});
}
