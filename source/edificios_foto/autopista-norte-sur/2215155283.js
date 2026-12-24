export const medidas = { ancho: 15, fondo: 40.1, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15, F = 40.1;
  const blanco = 0xe4e5e6, negro = 0x232426, marmol = 0xd3d8da, naranja = 0xc9854f;
  const amarillo = 0xc0922c, ladr = 0x8a5a48, vid = 0x8d979c, marco = 0xc9cccd, gris = 0x8c8c88;

  // ---------- Massing: front block ----------
  const D = 7.5;
  caja(0.12, W, 0, 3.4, 0.9, D, 'liso', blanco);
  caja(0.12, W, 3.4, 4.95, 0.05, D, 'liso', negro);
  caja(0.12, W, 4.95, 7.1, 0.5, D, 'liso', blanco);
  caja(0.12, W, 7.1, 10.8, 0, D, 'liso', blanco);
  // black left party wall
  caja(0, 0.12, 0, 10.8, 0, D, 'liso', negro);
  // black frame at the left of the second floor
  caja(0.12, 0.42, 4.95, 7.1, 0.02, 0.5, 'liso', negro);
  // slab edge shadow line under the top floor
  caja(0.12, W, 7.04, 7.1, 0.01, 0.5, 'liso', 0xb9bbbc);

  // ---------- Rear volumes ----------
  const E = 26;
  caja(0, W, 0, 10.1, D, E, 'liso', amarillo);
  techo(0.2, W - 0.2, D + 0.05, E - 0.2, 10.13, 'metal', 0x85888a);
  caja(0, W, 0, 7.4, E, F - 0.1, 'ladrillo', ladr);
  techo(0.2, W - 0.2, E + 0.05, F - 0.3, 7.43, 'concreto', gris);
  // concrete bands on the yellow and brick side walls
  pano('izq', D, E, 0, 3.2, -0.0 + 0, 'concreto', 0xa7a59c);
  for (let i = 0; i < 4; i++) {
    const x = 1.8 + i * 3.1;
    ventana('fondo', x, x + 1.9, 1.2, 2.7, F - 0.1, {vidrio: vid, marco: marco, nx: 2, saliente: 0.05});
    ventana('fondo', x, x + 1.9, 4.6, 6.1, F - 0.1, {vidrio: vid, marco: marco, nx: 2, saliente: 0.05});
  }

  // ---------- Roof and black cornice ----------
  techo(0.15, W - 0.05, 0.1, D - 0.05, 10.83, 'concreto', gris);
  caja(0, W, 10.8, 10.98, -0.12, 0.2, 'liso', negro);
  caja(0, 0.2, 10.8, 10.98, 0.2, D, 'liso', negro);
  caja(W - 0.2, W, 10.8, 10.98, 0.2, D, 'liso', 0xb5b6b5);
  caja(0.2, W - 0.2, 10.8, 10.98, D - 0.2, D, 'liso', 0xb5b6b5);
  // exposed rebar stubs
  const varillas = [[2.0, 0.55], [2.55, 0.25], [6.1, 0.55], [7.1, 0.35], [8.1, 0.6], [10.25, 0.62], [12.45, 0.6], [14.2, 0.3]];
  for (const [x, h] of varillas) caja(x, x + 0.045, 10.95, 10.98 + h, 0.02, 0.065, 'metal', 0x4b4039);

  // ---------- Windows with uneven panes ----------
  function ventanal(cortes, y0, y1, p) {
    const a = cortes[0], b = cortes[cortes.length - 1];
    for (let i = 0; i < cortes.length - 1; i++) {
      ventana('frente', cortes[i], cortes[i + 1], y0, y1, p, {vidrio: vid, marco: marco, grosor: 0.06, saliente: 0.06});
    }
    // dark projecting sill
    caja(a - 0.18, b + 0.18, y0 - 0.12, y0, p - 0.2, p + 0.02, 'liso', negro);
  }
  // third floor
  ventanal([1.8, 2.2, 4.0, 5.85, 6.75], 8.7, 10.3, 0);
  ventanal([8.2, 9.0, 10.8, 12.55, 13.55], 8.7, 10.3, 0);
  // second floor
  ventanal([0.5, 1.3, 3.7], 5.2, 7.0, 0.5);
  ventanal([5.1, 5.65, 8.5, 9.1], 5.2, 7.0, 0.5);
  ventanal([10.9, 13.6, 14.45], 5.2, 7.0, 0.5);

  // ---------- Marble sign fascia ----------
  caja(0.42, 10.8, 3.4, 4.95, -0.06, 0.05, 'liso', marmol);
  const vetas = [[1.3, 4.9, 2.3, 4.1], [2.3, 4.1, 2.7, 3.45], [3.0, 4.85, 3.5, 4.3], [8.4, 3.5, 9.2, 4.3], [9.2, 4.3, 9.7, 4.9], [8.9, 4.0, 10.0, 3.6]];
  for (const [xa, ya, xb, yb] of vetas) {
    cuad([xa, ya, -0.065], [xb, yb, -0.065], [xb + 0.05, yb, -0.065], [xa + 0.05, ya, -0.065], 'liso', 0xaeb4b7);
  }
  // timber-look slats, left strip and stepped right strip
  for (let i = 0; i < 5; i++) {
    const x = 0.44 + i * 0.12;
    caja(x, x + 0.075, 3.4, 4.95, -0.12, -0.05, 'liso', naranja);
  }
  caja(10.8, W, 3.4, 4.95, -0.06, 0.05, 'liso', negro);
  for (let i = 0; i < 9; i++) {
    const x = 10.2 + i * 0.12;
    const alto = i < 4 ? 4.95 : (i < 7 ? 4.45 : 4.2);
    caja(x, x + 0.075, 3.4, alto, -0.12, -0.05, 'liso', naranja);
  }
  caja(10.7, W, 4.95, 5.06, -0.06, 0.5, 'liso', negro);
  caja(0.12, 10.7, 4.95, 5.0, -0.06, 0.5, 'liso', 0xb9bdbf);

  // Logo: four alternating tiles and two lines of lettering
  const lx = 3.75, t = 0.54;
  caja(lx, lx + t, 4.2, 4.2 + t, -0.15, -0.05, 'liso', 0xf0a02c);
  caja(lx + t + 0.05, lx + 2 * t + 0.05, 4.2, 4.2 + t, -0.15, -0.05, 'liso', 0x151515);
  caja(lx, lx + t, 3.61, 3.61 + t, -0.15, -0.05, 'liso', 0x151515);
  caja(lx + t + 0.05, lx + 2 * t + 0.05, 3.61, 3.61 + t, -0.15, -0.05, 'liso', 0xf0a02c);
  aviso('frente', 4.95, 8.3, 4.14, 4.82, -0.08, 'QUALITY', {fondo: marmol, tinta: 0x111111});
  aviso('frente', 5.35, 8.3, 3.55, 4.12, -0.08, 'FLOORS', {fondo: marmol, tinta: 0x111111});

  // ---------- Ground floor ----------
  // piers standing forward of the recessed shopfront
  caja(0.12, 0.8, 0, 3.4, 0.05, 0.9, 'liso', blanco);
  caja(5.9, 6.35, 0, 3.4, 0.05, 0.9, 'liso', blanco);
  caja(10.75, 11.15, 0, 3.4, 0.05, 0.9, 'liso', blanco);
  caja(13.15, 13.55, 0, 3.4, 0.05, 0.9, 'liso', 0x2e2f31);
  caja(14.6, W, 0, 3.4, 0.05, 0.9, 'liso', 0x2e2f31);

  // two wide shop openings with rolled shutters above
  function local(a, b, n) {
    ventana('frente', a, b, 0.05, 2.8, 0.9, {vidrio: 0x20262a, marco: 0x2b2c2e, nx: n, grosor: 0.08, saliente: 0.05});
    caja(a, b, 2.8, 3.4, 0.45, 0.9, 'metal', 0x4a4c4e);
    for (let i = 1; i < 4; i++) caja(a, b, 2.8 + i * 0.15, 2.83 + i * 0.15, 0.42, 0.46, 'metal', 0x313335);
    caja(a, a + 0.08, 0, 2.8, 0.45, 0.9, 'metal', 0x3a3c3e);
    caja(b - 0.08, b, 0, 2.8, 0.45, 0.9, 'metal', 0x3a3c3e);
  }
  local(0.8, 5.9, 4);
  local(6.35, 10.75, 3);
  // secondary shop sign over the left opening
  caja(0.85, 4.1, 2.85, 3.36, 0.28, 0.46, 'liso', 0x292a2b);
  caja(0.95, 1.33, 2.92, 3.28, 0.25, 0.29, 'liso', 0xf0a02c);
  aviso('frente', 1.4, 4.0, 2.9, 3.31, 0.26, 'QUALITY FLOORS', {fondo: 0x292a2b, tinta: 0xd9b26a});

  // white metal double door with grille
  ventana('frente', 11.15, 13.15, 0.05, 3.3, 0.9, {vidrio: 0x59636a, marco: 0xe2e3e2, nx: 2, grosor: 0.1, saliente: 0.08});
  caja(11.2, 13.1, 0.05, 1.0, 0.82, 0.9, 'metal', 0xdadbda);
  caja(11.2, 13.1, 2.4, 2.5, 0.8, 0.9, 'metal', 0xe2e3e2);
  for (let i = 0; i < 11; i++) {
    const x = 11.32 + i * 0.164;
    caja(x, x + 0.03, 1.0, 3.25, 0.81, 0.85, 'metal', 0xe8e8e6);
  }
  caja(11.2, 13.1, 1.65, 1.7, 0.8, 0.85, 'metal', 0xe8e8e6);

  // narrow white lattice gate at the right end
  ventana('frente', 13.55, 14.6, 0.05, 2.75, 0.9, {vidrio: 0x3a4044, marco: 0xe2e3e2, grosor: 0.08, saliente: 0.08});
  caja(13.55, 14.6, 2.75, 3.4, 0.6, 0.9, 'liso', 0x2e2f31);
  for (let i = 0; i < 4; i++) {
    const x = 13.76 + i * 0.19;
    caja(x, x + 0.035, 0.08, 2.72, 0.81, 0.86, 'metal', 0xe8e8e6);
  }
  for (let j = 0; j < 9; j++) {
    const y = 0.3 + j * 0.28;
    caja(13.6, 14.55, y, y + 0.035, 0.8, 0.85, 'metal', 0xe8e8e6);
  }
  // thresholds
  caja(0.8, 14.6, 0, 0.06, 0.1, 0.9, 'concreto', 0x9a8f86);
}
