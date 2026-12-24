export const medidas = { ancho: 6.0, fondo: 14.7, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6, blanco = 0xe2dfd8, sucio = 0xc9c5bc, rojo = 0x8a3530, teja = 0x98543f, tejaOsc = 0x7d4333;
  const puerta = 0xeceae5, linea = 0xb9b8b4, vid = 0x35414a;

  // ---- Main volumes ----
  caja(0, W, 0, 3.0, 0.25, 10, 'liso', blanco);
  caja(0, W, 3.0, 5.8, -0.5, 10, 'liso', blanco);
  caja(0, W, 0, 2.8, 10, 14.7, 'liso', sucio);
  caja(0, W, 2.8, 2.95, 10, 14.7, 'concreto', 0x9c978e);

  // ---- Ground floor: maroon piers framing recessed doors ----
  caja(0, 0.32, 0, 2.85, 0, 0.25, 'ladrillo', rojo);
  caja(3.45, 3.8, 0, 2.85, 0, 0.25, 'ladrillo', rojo);
  caja(5.68, W, 0, 2.85, 0, 0.25, 'ladrillo', rojo);
  caja(0.32, 3.45, 2.5, 2.85, 0, 0.25, 'liso', blanco);
  caja(3.8, 5.68, 2.5, 2.85, 0, 0.25, 'liso', blanco);
  caja(4.8, 5.68, 0, 0.95, 0, 0.25, 'liso', blanco);
  caja(4.8, 4.9, 0.95, 2.5, 0, 0.25, 'liso', blanco);
  caja(4.8, 5.68, 0, 0.35, -0.03, 0, 'ladrillo', rojo);

  // White metal garage door with four leaves and lattice glazing
  caja(0.32, 3.45, 0, 2.5, 0.17, 0.25, 'metal', puerta);
  rejilla(0.36, 3.41, 0.08, 2.45, 4, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, 0.12, 0.78, 0.14, 0.17, 'metal', puerta);
    caja(a0, a1, 0.86, 1.5, 0.14, 0.17, 'metal', puerta);
    ventana('frente', a0, a1, 1.6, 2.42, 0.17, {vidrio: vid, marco: puerta, grosor: 0.05, saliente: 0.04, nx: 2, ny: 3});
    // diamond ironwork
    const m = (a0 + a1) / 2, h = 2.01, z = 0.125, t = 0.035;
    const P = [[a0 + 0.05, h], [m, 2.37], [a1 - 0.05, h], [m, 1.65]];
    for (let k = 0; k < 4; k++) {
      const p = P[k], q = P[(k + 1) % 4];
      cuad([p[0], p[1] - t, z], [q[0], q[1] - t, z], [q[0], q[1] + t, z], [p[0], p[1] + t, z], 'metal', puerta);
    }
  }, {margenX: 0.04, margenY: 0});
  for (let i = 1; i < 4; i++) {
    const x = 0.36 + i * 3.05 / 4;
    pano('frente', x - 0.012, x + 0.012, 0.05, 2.45, 0.165, 'metal', linea);
  }
  caja(1.94, 1.98, 1.0, 1.25, 0.09, 0.14, 'metal', 0x77736c);

  // Pedestrian door
  caja(3.8, 4.8, 0, 2.5, 0.17, 0.25, 'metal', puerta);
  caja(3.92, 4.68, 0.15, 1.05, 0.14, 0.17, 'metal', puerta);
  ventana('frente', 3.92, 4.68, 1.15, 2.05, 0.17, {vidrio: vid, marco: puerta, grosor: 0.05, saliente: 0.04, nx: 3, ny: 3});
  ventana('frente', 3.92, 4.68, 2.12, 2.44, 0.17, {vidrio: vid, marco: puerta, grosor: 0.04, saliente: 0.04, nx: 3});
  caja(4.6, 4.65, 0.98, 1.12, 0.09, 0.17, 'metal', 0x77736c);

  // Small ground-floor window with grille
  ventana('frente', 4.9, 5.68, 0.95, 2.5, 0.24, {vidrio: vid, marco: puerta, grosor: 0.06, saliente: 0.06, nx: 3, ny: 4});
  caja(4.82, 5.68, 0.89, 0.95, -0.06, 0.2, 'concreto', sucio);

  // ---- Slab and tiled canopy between floors ----
  caja(0, W, 2.85, 3.0, -1.05, 0.25, 'liso', blanco);
  cuad([0, 2.97, -1.12], [W, 2.97, -1.12], [W, 3.32, -0.5], [0, 3.32, -0.5], 'ladrillo', teja);
  cuad([0, 2.97, -1.05], [0, 2.97, -0.5], [0, 3.32, -0.5], [0, 3.01, -1.05], 'liso', blanco);
  cuad([W, 2.97, -1.05], [W, 2.97, -0.5], [W, 3.32, -0.5], [W, 3.01, -1.05], 'liso', blanco);
  for (let i = 0; i < 24; i++) {
    const x = i * 0.25;
    cuad([x, 2.97, -1.12], [x + 0.12, 3.02, -1.12], [x + 0.12, 3.37, -0.5], [x, 3.32, -0.5], 'liso', tejaOsc);
  }

  // ---- Upper floor ----
  const ventAlta = (a0, a1, nx) => {
    ventana('frente', a0, a1, 3.95, 5.25, -0.5, {vidrio: vid, marco: 0xf0eee9, grosor: 0.08, saliente: 0.07, nx: nx, ny: 2});
    caja(a0 - 0.1, a1 + 0.1, 3.86, 3.95, -0.62, -0.5, 'liso', rojo);
    caja(a0 - 0.1, a1 + 0.1, 5.25, 5.33, -0.6, -0.5, 'liso', blanco);
  };
  ventAlta(0.55, 2.75, 4);
  ventAlta(3.45, 5.45, 4);
  caja(0, 0.16, 3.32, 5.8, -0.56, -0.5, 'liso', rojo);
  caja(W - 0.16, W, 3.32, 5.8, -0.56, -0.5, 'liso', rojo);
  caja(0.16, W - 0.16, 5.55, 5.72, -0.56, -0.5, 'liso', rojo);

  // ---- Gabled tile roof, ridge parallel to the street ----
  const zF = -0.9, zR = 4.75, zB = 10.4, yE = 5.75, yR = 7.1;
  cuad([0, yE, zF], [W, yE, zF], [W, yR, zR], [0, yR, zR], 'ladrillo', teja);
  cuad([0, yE, zB], [W, yE, zB], [W, yR, zR], [0, yR, zR], 'ladrillo', teja);
  for (let i = 0; i < 24; i++) {
    const x = i * 0.25;
    cuad([x, yE, zF], [x + 0.12, yE + 0.05, zF], [x + 0.12, yR + 0.05, zR], [x, yR, zR], 'liso', tejaOsc);
    cuad([x, yE, zB], [x + 0.12, yE + 0.05, zB], [x + 0.12, yR + 0.05, zR], [x, yR, zR], 'liso', tejaOsc);
  }
  caja(0, W, 7.04, 7.18, zR - 0.12, zR + 0.12, 'liso', tejaOsc);
  // eaves
  caja(0, W, 5.66, 5.76, zF, -0.5, 'liso', blanco);
  caja(0, W, 5.66, 5.76, 10, zB, 'liso', blanco);
  // gable walls
  for (const x of [0, W]) {
    cuad([x, 5.75, -0.5], [x, 5.75, zR], [x, yR, zR], [x, 5.84, -0.5], 'liso', sucio);
    cuad([x, 5.75, 10], [x, 5.75, zR], [x, yR, zR], [x, 5.84, 10], 'liso', sucio);
  }

  // ---- Back ----
  ventana('fondo', 0.7, 2.5, 3.95, 5.2, 10, {vidrio: vid, marco: 0xf0eee9, nx: 3});
  ventana('fondo', 3.5, 5.3, 3.95, 5.2, 10, {vidrio: vid, marco: 0xf0eee9, nx: 3});
  ventana('fondo', 0.8, 2.6, 1.0, 2.2, 14.7, {vidrio: vid, marco: 0xf0eee9, nx: 3, saliente: 0});
  pano('fondo', 3.8, 4.7, 0, 2.1, 14.7, 'metal', puerta);
  // low parapet around the rear roof
  caja(0, 0.12, 2.95, 3.25, 10, 14.7, 'liso', sucio);
  caja(W - 0.12, W, 2.95, 3.25, 10, 14.7, 'liso', sucio);
  caja(0.12, W - 0.12, 2.95, 3.25, 14.58, 14.7, 'liso', sucio);
}
