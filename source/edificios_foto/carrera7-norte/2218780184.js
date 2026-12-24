export const medidas = { ancho: 15, fondo: 9.8, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e3df, W2 = 0xd3d2ce, B = 0xad6543, B2 = 0x9c5838, K = 0x29292b, G = 0x8d999b, GR = 0x77787a;
  const X0 = 0.05, X1 = 14.92, ZB = 9.65;
  const PISO = 2.65, Y1 = 3.8, YR = 15.0;
  const vent = {vidrio: G, marco: K};

  // ---------- Brick semi-basement / raised terrace ----------
  caja(X0, 12.1, 0, 1.55, -1.0, 1.4, 'ladrillo', B2);
  caja(X0, 12.1, 1.55, 1.62, -1.0, 1.4, 'concreto', GR);
  caja(X0, X1, 0, 1.6, 1.4, 8.3, 'ladrillo', B2);
  caja(12.1, X1, 0, 1.6, 0.8, 1.4, 'ladrillo', B2);
  caja(3.0, 12.1, 0, 1.6, 8.3, ZB, 'ladrillo', B2);
  // ventilation slots with bars
  for (const [a, b] of [[0.6, 3.6], [4.2, 7.0], [7.4, 9.9], [10.4, 11.9]]) {
    pano('frente', a, b, 0.4, 0.8, -1.01, 'liso', 0x151515);
    baranda('frente', a, b, 0.4, -1.03, {alto: 0.4, color: 0x303030, cada: 0.25});
  }
  // entrance steps
  for (let i = 0; i < 8; i++) {
    caja(12.1, X1, i * 0.2, (i + 1) * 0.2, -1.0 + i * 0.225, 0.8, 'concreto', i % 2 ? 0x8a5a4a : 0x7d5143);
  }
  baranda('der', -0.9, 0.9, 1.62, 12.05, {alto: 0.9, color: K, cada: 0.3});

  // ---------- Ground floor, recessed under the brick bays ----------
  caja(2.9, 11.5, 1.6, Y1, 0.9, ZB, 'liso', W);
  ventana('frente', 3.3, 3.8, 3.0, 3.65, 0.9, vent);
  ventana('frente', 4.55, 6.4, 2.3, 3.75, 0.9, {vidrio: G, marco: K, nx: 9, ny: 4});
  ventana('frente', 6.9, 11.35, 2.3, 3.75, 0.9, {vidrio: G, marco: K, nx: 22, ny: 3});

  // ---------- Left white section ----------
  caja(X0, 2.9, 1.6, YR, 1.4, 8.3, 'liso', W);
  ventana('frente', 1.2, 2.7, 2.35, 3.7, 1.4, {vidrio: G, marco: K, nx: 8, ny: 6});
  for (let i = 0; i < 4; i++) {
    const y = Y1 + 1.2 + i * PISO;
    ventana('frente', 1.1, 2.8, y, y + 1.45, 1.4, {vidrio: G, marco: K, nx: 2});
  }
  caja(0.9, 2.9, 3.85, 3.95, 1.25, 1.4, 'liso', W2);

  // ---------- Left brick bay ----------
  caja(2.9, 6.6, Y1, 12.0, 0.75, ZB, 'liso', W);
  cuad([2.9, Y1, 0.6], [6.6, Y1, 0.6], [6.6, Y1, 0.9], [2.9, Y1, 0.9], 'liso', W2);
  for (let i = 0; i < 4; i++) {
    const y = Y1 + i * PISO;
    caja(2.9, 6.6, y, y + 1.2, 0.6, 0.78, 'ladrillo', B);
    caja(2.9, 3.05, y, y + 1.2, 0.78, 1.4, 'ladrillo', B);
    if (i < 3) {
      ventana('frente', 2.95, 6.55, y + 1.2, y + PISO, 0.75, {vidrio: 0xa3adad, marco: K, nx: 3});
      ventana('izq', 0.8, 1.38, y + 1.2, y + PISO, 2.9, {vidrio: G, marco: K, saliente: 0.03});
    }
  }
  // fifth-floor recessed balcony
  caja(2.9, 6.6, 12.0, YR, 2.2, ZB, 'liso', W);
  techo(2.9, 6.6, 0.75, 2.2, 12.02, 'concreto', 0x9a8a7c);
  baranda('frente', 2.95, 6.58, 12.95, 0.69, {alto: 0.5, color: K, cada: 0.2});
  ventana('frente', 3.3, 6.2, 12.1, 14.25, 2.2, {vidrio: G, marco: K, nx: 3});

  // ---------- Right brick bay, projecting ----------
  caja(6.6, 11.5, Y1, YR, 0.15, ZB, 'liso', W);
  cuad([6.6, Y1, 0], [11.5, Y1, 0], [11.5, Y1, 0.9], [6.6, Y1, 0.9], 'liso', W2);
  for (let i = 0; i < 5; i++) {
    const y = Y1 + i * PISO, t = i === 4 ? y + 1.35 : y + 1.2;
    caja(6.52, 11.55, y, t, 0, 0.3, 'ladrillo', B);
    caja(6.52, 6.7, y, t, 0.3, i > 2 ? 2.2 : 0.76, 'ladrillo', B);
    caja(11.4, 11.55, y, t, 0.3, 0.8, 'ladrillo', B);
    if (i < 4) {
      ventana('frente', 6.65, 11.45, y + 1.2, y + PISO, 0.15, {vidrio: i % 2 ? 0x9aa5a6 : 0xa9b2b2, marco: K, nx: 4});
      ventana('izq', 0.2, 0.72, y + 1.2, y + PISO, 6.6, {vidrio: G, marco: K, saliente: 0.04});
      ventana('der', 0.2, 0.78, y + 1.2, y + PISO, 11.5, {vidrio: G, marco: K, saliente: 0.04});
    }
  }

  // ---------- Right white section over the entrance porch ----------
  caja(11.5, X1, 3.9, YR, 0.8, 8.3, 'liso', W);
  cuad([11.5, 3.9, 0.8], [X1, 3.9, 0.8], [X1, 3.9, 6.3], [11.5, 3.9, 6.3], 'liso', W2);
  caja(11.5, 13.2, 1.6, 3.9, 2.0, 8.3, 'liso', W);
  caja(13.2, X1, 1.6, 3.9, 6.3, 8.3, 'liso', W);
  caja(14.5, X1, 1.6, 3.9, 0.8, 2.2, 'liso', W);
  caja(14.6, X1, 1.6, 3.9, 2.75, 3.1, 'liso', W);
  ventana('frente', 11.7, 13.1, 1.62, 3.75, 2.0, {vidrio: 0x3c4345, marco: K, nx: 6, ny: 2});
  ventana('der', 3.2, 5.6, 2.4, 3.6, 13.2, {vidrio: G, marco: K, nx: 3});
  aviso('frente', 14.54, 14.88, 3.0, 3.35, 0.78, 'A', {fondo: W, tinta: 0x35584a});
  aviso('frente', 14.54, 14.88, 2.62, 2.97, 0.78, 'M', {fondo: W, tinta: 0x35584a});
  aviso('frente', 14.54, 14.88, 2.24, 2.59, 0.78, 'A', {fondo: W, tinta: 0x35584a});
  for (let i = 0; i < 4; i++) {
    const y = Y1 + 1.2 + i * PISO;
    ventana('frente', 11.95, 14.15, y, y + 1.45, 0.8, {vidrio: G, marco: K, nx: 2});
    // fine slab joints on the blank side walls
    pano('der', 0.8, 8.3, y - 0.45, y - 0.42, X1 + 0.01, 'liso', 0xc9c8c4);
    pano('der', 0.8, 8.3, y - 0.05, y - 0.02, X1 + 0.01, 'liso', 0xcfceca);
    pano('izq', 1.4, 8.3, y - 0.45, y - 0.42, X0 - 0.01, 'liso', 0xc9c8c4);
  }

  // ---------- Back ----------
  caja(11.5, 12.1, 1.6, YR, 8.3, ZB, 'liso', W);
  for (let i = 0; i < 5; i++) {
    const y = 2.4 + i * PISO;
    ventana('fondo', 3.6, 5.8, y, y + 1.35, ZB, {vidrio: G, marco: K, nx: 2});
    ventana('fondo', 6.8, 7.8, y + 0.5, y + 1.35, ZB, vent);
    ventana('fondo', 8.9, 11.3, y, y + 1.35, ZB, {vidrio: G, marco: K, nx: 2});
    ventana('fondo', 0.8, 2.2, y, y + 1.35, 8.3, vent);
    ventana('fondo', 12.8, 14.2, y, y + 1.35, 8.3, vent);
  }

  // ---------- Roof terrace and parapets ----------
  const P = 15.45;
  techo(X0, X1, 2.2, 8.3, YR + 0.02, 'concreto', 0x96918a);
  techo(6.6, 11.5, 0.3, 2.2, YR + 0.02, 'concreto', 0x96918a);
  techo(3.0, 12.1, 8.3, ZB, YR + 0.02, 'concreto', 0x96918a);
  caja(X0, 2.9, YR, P, 1.4, 1.55, 'liso', W);
  caja(X0, X0 + 0.15, YR, P, 1.55, 8.3, 'liso', W);
  caja(X0, 3.0, YR, P, 8.15, 8.3, 'liso', W);
  caja(2.9, 6.6, YR, P, 2.2, 2.35, 'liso', W);
  caja(11.5, X1, YR, P, 0.8, 0.95, 'liso', W);
  caja(X1 - 0.15, X1, YR, P, 0.95, 8.3, 'liso', W);
  caja(12.1, X1, YR, P, 8.15, 8.3, 'liso', W);
  caja(3.0, 12.1, YR, P, ZB - 0.15, ZB, 'liso', W);
  caja(3.0, 3.15, YR, P, 8.3, ZB - 0.15, 'liso', W);
  caja(11.95, 12.1, YR, P, 8.3, ZB - 0.15, 'liso', W);
  baranda('frente', 6.6, 11.5, 15.75, 0.15, {alto: 0.4, color: K, cada: 0.25});
  baranda('frente', 11.55, 14.85, P, 0.88, {alto: 0.65, color: K, cada: 0.25});
  baranda('der', 0.9, 8.2, P, 14.84, {alto: 0.65, color: K, cada: 0.3});

  // set-back rooftop room
  caja(2.95, 7.6, YR, 17.35, 3.6, 8.9, 'liso', W);
  caja(2.88, 7.68, 17.35, 17.45, 3.5, 9.0, 'concreto', 0xb9b7b2);
  ventana('frente', 3.4, 5.0, 15.5, 16.95, 3.6, {vidrio: G, marco: K, nx: 2});
  ventana('frente', 5.5, 7.3, 15.05, 17.0, 3.6, {vidrio: G, marco: K, nx: 2});
  ventana('fondo', 4.0, 6.5, 15.8, 16.9, 8.9, {vidrio: G, marco: K, nx: 2});

  // steel and glass pergola
  const px0 = 6.8, px1 = 14.88, pz0 = 0.95, pz1 = 8.2, py = 17.1;
  for (const x of [px0, 9.45, 12.1, px1 - 0.1]) {
    for (const z of [pz0, 4.5, pz1 - 0.1]) {
      caja(x, x + 0.1, YR, py, z, z + 0.1, 'metal', K);
    }
  }
  for (const z of [pz0, 2.75, 4.5, 6.3, pz1 - 0.1]) {
    caja(px0, px1, py, py + 0.12, z, z + 0.1, 'metal', K);
  }
  for (let i = 0; i <= 8; i++) {
    const x = px0 + i * (px1 - px0 - 0.08) / 8;
    caja(x, x + 0.08, py + 0.1, py + 0.2, pz0, pz1, 'metal', K);
  }
  cuad([px0, py + 0.21, pz0], [px1, py + 0.21, pz0], [px1, py + 0.21, pz1], [px0, py + 0.21, pz1], 'vidrio', 0x8b9da6);
  // glazed rear half of the terrace enclosure
  ventana('der', 4.6, 8.1, P, py, 14.8, {vidrio: 0x9fb0b8, marco: K, nx: 4});
  ventana('fondo', 12.2, 14.8, P, py, 8.18, {vidrio: 0x9fb0b8, marco: K, nx: 3});
}
