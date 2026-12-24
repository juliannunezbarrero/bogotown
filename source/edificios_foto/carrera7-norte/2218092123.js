export const medidas = { ancho: 11.4, fondo: 10.1, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3df, BLANCO2 = 0xd3d3d1, AZUL = 0x1d3a78, OSCURO = 0x1c1b1d;
  const PIEDRA = [0xa39480, 0x8f8171, 0xb5a78f, 0x9b8f80, 0x857a6f, 0xaa9a80, 0xbcae98];
  const CORTINA = 0x2f4a80, MARCO = 0xd8d8d6, MORADO = 0x3d3f8f;

  // stone cladding on the front, skipping the openings
  function piedra(x0, x1, y0, y1, p, hueco, s) {
    const nx = Math.max(1, Math.round((x1 - x0) / 0.46));
    const ny = Math.max(1, Math.round((y1 - y0) / 0.21));
    const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = x0 + i * dx, b = y0 + j * dy;
      if (hueco && a >= hueco[0] && a + dx <= hueco[1] && b >= hueco[2] && b + dy <= hueco[3]) continue;
      const k = (i * 5 + j * 3 + ((i * j + s) % 4) * 2 + (i * i + j) % 3) % PIEDRA.length;
      pano('frente', a, a + dx, b, b + dy, p, 'liso', PIEDRA[k]);
    }
  }

  // ===== 1. CORNER BUILDING (DROGUERIA), two storeys =====
  // ground floor, slightly set back under the upper storey
  caja(0.4, 5.7, 0, 3.0, 0.8, 10.1, 'liso', BLANCO);
  caja(0.4, 2.1, 0, 3.0, 0, 0.8, 'liso', 0x9b8f80);
  caja(3.95, 5.7, 0, 3.0, 0, 0.8, 'liso', 0x9b8f80);
  caja(2.1, 3.95, 2.55, 3.0, 0, 0.8, 'liso', BLANCO2);
  pano('izq', 0, 0.8, 0, 3.0, 0.385, 'liso', BLANCO);
  // upper storey
  caja(0.15, 5.7, 2.85, 5.9, -0.3, 10.1, 'liso', BLANCO);

  // stone cladding
  piedra(0.78, 2.08, 0.15, 2.75, -0.012, null, 1);
  piedra(3.97, 5.12, 0.15, 2.75, -0.012, null, 2);
  piedra(0.15, 5.7, 3.4, 5.9, -0.312, [2.4, 4.3, 4.05, 4.95], 3);

  // white corner columns and plinth
  caja(0.4, 0.78, 0, 2.85, -0.08, 0.1, 'liso', BLANCO);
  caja(5.12, 5.7, 0, 2.85, -0.08, 0.1, 'liso', BLANCO);
  caja(0.78, 2.1, 0, 0.15, -0.05, 0.05, 'concreto', 0xb9b5ad);
  caja(3.95, 5.12, 0, 0.15, -0.05, 0.05, 'concreto', 0xb9b5ad);

  // recessed shop entrance with counter
  pano('frente', 2.1, 3.95, 0.08, 2.55, 0.78, 'liso', OSCURO);
  caja(2.1, 3.95, 0, 0.08, -0.1, 0.8, 'concreto', 0xaaa59c);
  caja(2.1, 2.2, 0.08, 2.55, -0.04, 0.12, 'metal', BLANCO2);
  caja(3.82, 3.95, 0.08, 2.55, -0.04, 0.12, 'metal', BLANCO2);
  caja(2.1, 3.95, 2.47, 2.6, -0.04, 0.12, 'metal', BLANCO2);
  caja(2.65, 3.75, 0.08, 1.2, 0.45, 0.78, 'metal', 0xb9b9b4);
  ventana('frente', 2.7, 3.7, 0.35, 1.12, 0.45, {vidrio: 0x8a979a, marco: 0xd0d0cc, grosor: 0.04, saliente: 0.03, nx: 2, ny: 3});
  for (let i = 0; i < 3; i++) {
    caja(2.3, 3.75, 1.45 + i * 0.32, 1.49 + i * 0.32, 0.66, 0.79, 'liso', 0x77716a);
  }
  aviso('frente', 2.9, 3.3, 2.62, 2.75, -0.02, '10-10', {fondo: 0x23304d, tinta: 0xffffff});

  // main upper window
  ventana('frente', 2.15, 4.5, 3.9, 5.05, -0.32, {vidrio: CORTINA, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 4, ny: 1});
  caja(2.08, 4.57, 3.82, 3.9, -0.42, -0.28, 'concreto', 0xc9c5bc);

  // wrap-around drugstore sign
  caja(0.06, 5.6, 2.78, 3.42, -0.46, -0.28, 'liso', AZUL);
  aviso('frente', 0.95, 5.5, 2.81, 3.39, -0.475, 'DROGUERIA', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 0.3, 0.9, 2.86, 3.34, -0.475, '✚', {fondo: 0xd9793a, tinta: 0xffffff});
  caja(0.05, 0.2, 2.84, 3.42, -0.46, 5.2, 'liso', AZUL);
  aviso('izq', -0.3, 4.4, 2.87, 3.39, 0.035, 'DROGUERIA', {fondo: AZUL, tinta: 0xffffff});
  aviso('izq', 4.5, 5.05, 2.9, 3.36, 0.035, '✚', {fondo: 0xd9793a, tinta: 0xffffff});
  // green street plate
  aviso('frente', 0.5, 1.05, 3.62, 3.84, -0.33, 'CALLE', {fondo: 0x1f6b45, tinta: 0xffffff});

  // left side: upper windows
  ventana('izq', 0.8, 2.85, 3.9, 5.1, 0.15, {vidrio: 0x6b4a4c, marco: MARCO, nx: 4, ny: 1});
  ventana('izq', 4.1, 5.9, 3.9, 5.1, 0.15, {vidrio: CORTINA, marco: MARCO, nx: 3, ny: 1});
  ventana('izq', 8.0, 9.6, 3.9, 5.1, 0.15, {vidrio: 0x59626a, marco: MARCO, nx: 3, ny: 1});
  for (const v of [[0.8, 2.85], [4.1, 5.9], [8.0, 9.6]]) {
    caja(0.06, 0.2, 3.82, 3.9, v[0] - 0.06, v[1] + 0.06, 'liso', BLANCO2);
  }
  // left side: second shop door and small barred window
  pano('izq', 0.85, 2.25, 0.05, 2.6, 0.38, 'liso', OSCURO);
  caja(0.32, 0.42, 0, 2.68, 0.77, 0.87, 'metal', BLANCO2);
  caja(0.32, 0.42, 0, 2.68, 2.23, 2.33, 'metal', BLANCO2);
  caja(0.32, 0.42, 2.58, 2.68, 0.77, 2.33, 'metal', BLANCO2);
  ventana('izq', 1.0, 2.1, 0.15, 1.15, 0.38, {vidrio: 0x7d8a8e, marco: 0xc8c8c4, grosor: 0.04, saliente: 0.03, nx: 2, ny: 3});
  ventana('izq', 8.1, 9.2, 1.35, 2.4, 0.4, {vidrio: 0x4a5258, marco: BLANCO, nx: 5, ny: 4});
  pano('izq', 2.4, 10.1, 0, 0.25, 0.385, 'concreto', 0xb4b2ad);

  // roof with parapet
  techo(0.3, 5.55, -0.15, 9.95, 5.92, 'concreto', 0x8b8984);
  caja(0.15, 5.7, 5.9, 6.05, -0.3, -0.12, 'concreto', 0xb7b4ad);
  caja(0.15, 0.33, 5.9, 6.05, -0.12, 10.1, 'liso', BLANCO);
  caja(5.52, 5.7, 5.9, 6.05, -0.12, 10.1, 'liso', BLANCO2);
  caja(0.33, 5.52, 5.9, 6.05, 9.92, 10.1, 'liso', BLANCO2);
  caja(0.1, 5.7, 6.05, 6.11, -0.36, -0.1, 'metal', 0x39414f);
  caja(0.1, 0.36, 6.05, 6.11, -0.1, 10.1, 'metal', 0x2f4270);
  caja(5.5, 5.7, 6.05, 6.11, -0.1, 10.1, 'metal', 0x4a4f58);
  caja(0.36, 5.5, 6.05, 6.11, 9.9, 10.1, 'metal', 0x4a4f58);
  // small floodlight on the parapet
  caja(2.82, 3.08, 6.11, 6.28, -0.3, -0.14, 'metal', 0x2a2a2c);

  // ===== 2. DENTAL CLINIC, one tall storey =====
  caja(5.7, 11.4, 0, 4.55, 0.7, 10.1, 'liso', BLANCO2);
  caja(5.7, 7.5, 0, 4.55, 0, 0.7, 'liso', BLANCO);
  caja(9.85, 11.4, 0, 4.55, 0, 0.7, 'liso', BLANCO);
  caja(7.5, 9.85, 2.8, 4.55, 0, 0.7, 'liso', BLANCO);

  // white metal door
  caja(5.92, 6.88, 0, 2.3, -0.03, 0.03, 'liso', 0xc6c6c3);
  caja(5.99, 6.81, 0.06, 2.23, -0.05, 0, 'metal', 0xebebe8);
  for (let i = 1; i < 4; i++) {
    pano('frente', 5.99 + i * 0.205 - 0.008, 5.99 + i * 0.205 + 0.008, 0.1, 2.2, -0.056, 'liso', 0xb9b9b6);
  }
  caja(6.7, 6.76, 1.0, 1.14, -0.09, -0.04, 'metal', 0x55565a);
  // plaque
  aviso('frente', 6.94, 7.36, 1.58, 1.92, -0.02, 'ODONTOLOGÍA', {fondo: 0x2c3354, tinta: 0xffffff});

  // recessed glazed shopfront
  caja(7.5, 9.85, 0, 0.1, -0.06, 0.7, 'concreto', 0xa9a6a0);
  ventana('frente', 7.5, 8.65, 0.1, 2.8, 0.3, {vidrio: 0x5d6a70, marco: 0xbfc2c4, grosor: 0.06, nx: 1, ny: 1});
  ventana('frente', 8.65, 9.85, 0.1, 2.8, 0.3, {vidrio: 0x5d6a70, marco: 0xbfc2c4, grosor: 0.06, nx: 1, ny: 1});
  caja(7.5, 9.85, 0, 2.8, 0.31, 0.7, 'liso', 0x33383c);
  aviso('frente', 7.57, 9.78, 0.95, 1.6, 0.225, 'Odontología y Tecnología', {fondo: 0x2f74b5, tinta: 0xffffff});
  pano('frente', 7.57, 9.78, 1.6, 1.66, 0.225, 'liso', 0xc9a94a);
  // shutter housing and side guides
  caja(7.4, 9.95, 2.8, 3.2, -0.1, 0.05, 'metal', 0xd6d6d3);
  for (let i = 1; i < 16; i++) {
    const x = 7.4 + i * 2.55 / 16;
    pano('frente', x - 0.012, x + 0.012, 2.83, 3.17, -0.106, 'liso', 0xaeaeab);
  }
  caja(7.42, 7.52, 0, 2.8, -0.06, 0.1, 'metal', 0xdededb);
  caja(9.83, 9.93, 0, 2.8, -0.06, 0.1, 'metal', 0xdededb);

  // small window with ornamental white grille
  ventana('frente', 10.35, 11.15, 1.3, 2.15, 0, {vidrio: 0x4b5054, marco: 0xf0f0ed, grosor: 0.06, saliente: 0.05});
  rejilla(10.4, 11.1, 1.35, 2.1, 4, 4, (a0, a1, y0, y1) => {
    const t = 0.018, z = -0.065;
    cuad([a0, y0, z], [a0 + t, y0, z], [a1, y1, z], [a1 - t, y1, z], 'liso', 0xf0f0ed);
    cuad([a0, y1, z], [a0 + t, y1, z], [a1, y0, z], [a1 - t, y0, z], 'liso', 0xf0f0ed);
  }, {margenX: 0, margenY: 0});
  // base
  caja(5.7, 5.92, 0, 0.2, -0.03, 0.03, 'concreto', 0xbdbbb6);
  caja(6.88, 7.42, 0, 0.2, -0.03, 0.03, 'concreto', 0xbdbbb6);
  caja(9.93, 11.4, 0, 0.2, -0.03, 0.03, 'concreto', 0xbdbbb6);

  // full-width sign
  caja(5.74, 11.34, 3.48, 4.58, -0.16, 0.02, 'liso', MORADO);
  aviso('frente', 6.7, 10.75, 3.98, 4.55, -0.175, 'Dr. Marco F. Silva', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 6.7, 8.55, 3.7, 3.98, -0.175, 'ODONTOLOGÍA', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 8.55, 10.75, 3.7, 3.98, -0.175, '300 360 4573', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 6.7, 11.32, 3.5, 3.7, -0.175, 'DISEÑO DE SONRISA · LÁSER · ESTÉTICA DENTAL · TECNOLOGÍA DIGITAL', {fondo: 0x34408f, tinta: 0xe8ecff});
  // smile picture at the left end
  pano('frente', 5.76, 6.68, 3.5, 4.56, -0.17, 'liso', 0xb98a78);
  cuad([5.8, 4.12, -0.18], [6.2, 3.8, -0.18], [6.62, 4.18, -0.18], [6.2, 4.36, -0.18], 'liso', 0xb5525a);
  cuad([5.9, 4.12, -0.188], [6.2, 3.9, -0.188], [6.52, 4.16, -0.188], [6.2, 4.24, -0.188], 'liso', 0xf6f3ec);
  // tooth logo at the right end
  pano('frente', 10.84, 11.22, 4.18, 4.46, -0.175, 'liso', 0xffffff);
  cuad([10.86, 4.18, -0.175], [11.01, 4.18, -0.175], [10.97, 3.94, -0.175], [10.91, 3.94, -0.175], 'liso', 0xffffff);
  cuad([11.05, 4.18, -0.175], [11.2, 4.18, -0.175], [11.15, 3.94, -0.175], [11.09, 3.94, -0.175], 'liso', 0xffffff);

  // roof: front parapet hides a low metal roof
  caja(5.7, 11.4, 4.55, 4.78, 0, 0.2, 'liso', BLANCO);
  caja(5.7, 11.4, 4.78, 4.83, -0.05, 0.24, 'concreto', 0xb5b5b2);
  caja(11.22, 11.4, 4.55, 4.78, 0.2, 10.1, 'liso', BLANCO2);
  caja(5.7, 11.22, 4.55, 4.65, 9.92, 10.1, 'liso', BLANCO2);
  inclinado(5.7, 11.22, 4.74, 0.2, 4.58, 9.92, 'metal', 0x8d9092);
  for (let i = 1; i < 12; i++) {
    const x = 5.7 + i * 0.46;
    inclinado(x - 0.03, x + 0.03, 4.765, 0.2, 4.605, 9.92, 'metal', 0x74787a);
  }

  // ===== BACK (inferred) =====
  ventana('fondo', 1.2, 2.6, 3.9, 5.0, 10.02, {vidrio: 0x59626a, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
  ventana('fondo', 3.6, 4.6, 3.9, 5.0, 10.02, {vidrio: 0x59626a, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
}
