export const medidas = { ancho: 10, fondo: 17.1, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 17.1;
  const blanco = 0xe4e3df, blanco2 = 0xd6d5d0, bronce = 0x6b5640, junta = 0x3a2e22;
  const remate = 0x75624c, vid = 0x3b474b, marco = 0xc9cccb, piedra = 0xc4b49a;
  const R = 0.35; // depth of the window recesses

  // main volume, set behind the front wall layer
  caja(0, W, 0, 6.55, R, D, 'liso', blanco);
  techo(0.2, W - 0.2, R, D - 0.2, 6.57, 'concreto', 0x8f8d88);

  // front wall layer: horizontal bands
  caja(0, W, 5.1, 6.9, 0, R, 'liso', blanco);
  caja(0, W, 2.65, 3.15, 0, R, 'liso', blanco);
  // upper floor piers
  caja(0, 0.7, 3.15, 5.1, 0, R, 'liso', blanco);
  caja(3.1, 3.5, 3.15, 5.1, 0, R, 'liso', blanco);
  caja(5.4, 6.3, 3.15, 5.1, 0, R, 'liso', blanco);
  caja(9.35, W, 3.15, 5.1, 0, R, 'liso', blanco);
  // ground floor walls
  caja(0, 0.7, 0, 2.65, 0, R, 'liso', blanco);
  caja(1.6, 3.5, 0, 2.65, 0, R, 'liso', blanco);
  caja(5.4, 6.3, 0, 2.65, 0, R, 'liso', blanco);
  caja(9.35, W, 0, 2.65, 0, R, 'liso', blanco);
  caja(6.3, 9.35, 0, 0.2, 0, R, 'liso', blanco2);
  // faint panel joints on the ground floor wall
  for (const y of [0.75, 1.4, 2.05]) pano('frente', 1.6, 3.5, y, y + 0.015, -0.006, 'liso', 0xc6c5c0);

  // parapets on sides and back
  caja(0, 0.2, 6.55, 6.9, R, D, 'liso', blanco);
  caja(W - 0.2, W, 6.55, 6.9, R, D, 'liso', blanco);
  caja(0.2, W - 0.2, 6.55, 6.9, D - 0.2, D, 'liso', blanco);
  // brown coping
  caja(0, W, 6.9, 7.08, -0.07, R, 'concreto', remate);
  caja(0, 0.22, 6.9, 7.0, R, D, 'concreto', remate);
  caja(W - 0.22, W, 6.9, 7.0, R, D, 'concreto', remate);
  caja(0.22, W - 0.22, 6.9, 7.0, D - 0.22, D, 'concreto', remate);

  // upper windows (frameless-looking glass, recessed)
  const op = { vidrio: vid, marco: marco, grosor: 0.04, saliente: 0.03 };
  ventana('frente', 0.7, 3.1, 3.15, 5.1, R, op);
  ventana('frente', 3.5, 5.4, 3.15, 5.1, R, op);
  ventana('frente', 6.3, 9.35, 3.15, 5.1, R, op);
  // thin projecting sills
  caja(0.65, 3.15, 3.09, 3.15, -0.04, 0.05, 'liso', blanco2);
  caja(6.3, 9.4, 3.09, 3.15, -0.04, 0.05, 'liso', blanco2);

  // ground floor: narrow glass door on the left
  ventana('frente', 0.7, 1.6, 0.04, 2.65, R, op);
  aviso('frente', 0.76, 1.54, 1.15, 1.6, R - 0.04, 'Miss Spa', { fondo: 0xa9b5b2, tinta: 0x4d7770 });
  // large right shopfront
  ventana('frente', 6.3, 9.35, 0.2, 2.65, R, { vidrio: 0x252c36, marco: 0x55585a, grosor: 0.04, saliente: 0.03, nx: 2, ny: 1 });

  // main entrance: glass door leaf, fixed pane, step and handles
  ventana('frente', 3.5, 4.72, 0.06, 2.65, R, op);
  ventana('frente', 4.72, 5.4, 0.06, 2.65, R, { vidrio: 0x63716f, marco: marco, grosor: 0.04, saliente: 0.03 });
  caja(3.5, 5.4, 0, 0.06, -0.12, R, 'concreto', piedra);
  caja(4.4, 4.75, 1.12, 1.27, R - 0.08, R, 'metal', 0xb9bcbc);
  caja(4.2, 4.48, 1.68, 1.76, R - 0.07, R, 'metal', 0xd2d4d3);

  // canopy above the entrance, with the address
  caja(3.15, 5.44, 2.68, 3.08, -0.42, 0, 'liso', 0xe9e8e4);
  aviso('frente', 4.0, 5.1, 2.79, 2.98, -0.43, 'Cra 11a # 93 - 17', { fondo: 0xe9e8e4, tinta: 0x8a6a35 });

  // low stone planter
  caja(1.75, 3.45, 0, 0.24, -0.38, 0, 'concreto', piedra);
  caja(1.83, 3.37, 0.24, 0.33, -0.3, -0.04, 'liso', 0x55713a);

  // tall bronze pier: dark core with twelve separate cladding blocks
  caja(5.46, 6.28, 0, 7.86, -0.48, 1.38, 'liso', junta);
  const n = 12, h = 7.9 / n;
  for (let i = 0; i < n; i++) {
    const y0 = i * h + (i ? 0.018 : 0);
    const y1 = (i + 1) * h;
    caja(5.44, 6.3, y0, y1, -0.5, 1.4, 'concreto', i % 3 === 1 ? 0x725c44 : bronce);
  }

  // small utility details by the left edge
  caja(0.2, 0.38, 1.3, 1.65, -0.05, 0, 'metal', 0xb5b6b2);

  // inferred rear facade
  for (const y of [0.9, 3.95]) {
    ventana('fondo', 0.9, 3.1, y, y + 1.5, D, { vidrio: vid, marco: marco, nx: 2, saliente: 0, grosor: 0.05 });
    ventana('fondo', 6.9, 9.1, y, y + 1.5, D, { vidrio: vid, marco: marco, nx: 2, saliente: 0, grosor: 0.05 });
  }
  ventana('fondo', 4.4, 5.6, 3.95, 5.45, D, { vidrio: vid, marco: marco, saliente: 0, grosor: 0.05 });
  pano('fondo', 4.5, 5.5, 0, 2.2, D + 0, 'metal', 0x6d706f);

  // inferred low skylight on the roof, hidden from the street
  caja(3.8, 6.2, 6.55, 6.85, 8.5, 11, 'liso', blanco2);
  techo(3.95, 6.05, 8.65, 10.85, 6.87, 'vidrio', 0x71858a);
}
