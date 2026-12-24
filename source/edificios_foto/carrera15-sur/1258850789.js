export const medidas = { ancho: 13.4, fondo: 22.3, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xf1f1ee, B2 = 0xe2e3e2, MARCO = 0xe9ebec, VID = 0x55626a, OSC = 0x23272a, GRIS = 0x9a9c9b;
  const W = 13.4, ZB = 18, YS = 2.65, YT = 11.6;

  // ---------- Massing ----------
  caja(0, W, YS, 11.1, 0, ZB, 'liso', B);            // three upper storeys
  caja(0, W, 0, YS, 5, 22.3, 'liso', B2);            // ground floor, rear part
  caja(0, 4.8, 0, YS, 1.1, 5, 'liso', B);            // ground floor, left unit
  caja(8.5, W, 0, YS, 2.3, 5, 'liso', B);            // ground floor, right unit
  techo(0.05, W - 0.05, ZB, 22.25, YS + 0.02, 'concreto', GRIS);
  caja(0, W, YS, 3.0, 22.1, 22.3, 'liso', B2);
  caja(0, 0.2, YS, 3.0, ZB, 22.1, 'liso', B2);
  caja(W - 0.2, W, YS, 3.0, ZB, 22.1, 'liso', B2);

  // Projecting sign band over the ground floor
  caja(0, W, YS, 3.72, -0.22, 0, 'liso', B);
  caja(0, W, YS, 2.75, -0.27, -0.22, 'liso', B2);

  // Piers supporting the upper floors
  caja(4.35, 4.85, 0, YS, 0.15, 1.1, 'liso', B);
  caja(8.5, 9.15, 0, YS, 0.15, 2.3, 'liso', B);
  caja(12.95, W, 0, YS, 0.15, 2.3, 'liso', B);
  caja(0, 0.25, 0, YS, 0.15, 1.1, 'liso', B);

  // ---------- Parapet and roof ----------
  techo(0.2, W - 0.2, 0.2, ZB - 0.2, 11.12, 'concreto', 0x8f8f8b);
  caja(0, W, 11.1, YT, 0, 0.2, 'liso', B);
  caja(0, W, 11.1, YT, ZB - 0.2, ZB, 'liso', B2);
  caja(0, 0.2, 11.1, YT, 0.2, ZB - 0.2, 'liso', B2);
  caja(W - 0.2, W, 11.1, YT, 0.2, ZB - 0.2, 'liso', B2);
  caja(0, W, 11.32, 11.42, -0.06, 0, 'liso', 0xcfd1d1);
  caja(0, W, 11.42, YT + 0.05, -0.12, 0.22, 'liso', B);

  // Glass screen on the right edge of the roof and dish
  baranda('der', 0.3, 4.6, YT, W - 0.1, {alto: 0.9, color: 0x6d777c, vidrio: 0x8fb0c0});
  caja(12.62, 12.68, 11.1, 12.0, 1.4, 1.46, 'metal', 0x8c9092);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4, m = (a + b) / 2, r = 0.36;
    const q = t => [12.65 + r * Math.cos(t), 12.0 + r * Math.sin(t), 1.36];
    cuad([12.65, 12.0, 1.46], q(a), q(m), q(b), 'metal', 0xe6e7e7);
  }

  // Low rooftop volume and telecom antennas
  caja(8.0, 10.2, 11.1, 12.15, 3.6, 7.2, 'liso', B);
  caja(7.9, 10.3, 12.15, 12.25, 3.5, 7.3, 'concreto', 0xc4c4c0);
  caja(5.6, 8.0, 11.1, 11.9, 4.6, 7.2, 'concreto', 0xb3b1ab);
  caja(5.65, 7.95, 12.75, 12.81, 5.17, 5.23, 'metal', 0xa6abad);
  caja(5.65, 7.95, 12.75, 12.81, 6.57, 6.63, 'metal', 0xa6abad);
  const mastiles = [
    [5.8, 5.2, 13.75], [6.3, 5.2, 14.05], [6.85, 5.2, 14.2], [7.4, 5.2, 13.9], [7.85, 5.2, 14.0],
    [6.05, 6.6, 13.9], [6.7, 6.6, 14.15], [7.3, 6.6, 14.1], [7.8, 6.6, 13.8]
  ];
  mastiles.forEach(([x, z, h], i) => {
    caja(x - 0.03, x + 0.03, 11.9, h, z - 0.03, z + 0.03, 'metal', 0x979da0);
    const t = h - (i % 3) * 0.12;
    caja(x - 0.1, x + 0.1, t - 1.0, t, z - 0.16, z - 0.03, 'liso', 0xe4e6e6);
    if (i % 2) caja(x + 0.03, x + 0.17, t - 0.75, t - 0.1, z - 0.08, z + 0.08, 'liso', 0xd5d8d9);
  });

  // ---------- Upper windows: 3 bays x 3 storeys, uneven sliding panes ----------
  const cols = [[0.3, 4.1], [4.9, 8.2], [8.85, 13.05]];
  const filas = [
    {y0: 3.82, y1: 5.36, d: [
      [0.15, 0.27, 0.33, 0.43, 0.72, 0.83],
      [0.1, 0.18, 0.28, 0.38, 0.68, 0.88],
      [0.13, 0.21, 0.3, 0.46, 0.64, 0.8]]},
    {y0: 6.45, y1: 7.95, d: [
      [0.16, 0.36, 0.55, 0.75, 0.87],
      [0.1, 0.18, 0.26, 0.7, 0.8, 0.9],
      [0.15, 0.22, 0.32, 0.47, 0.67, 0.82]]},
    {y0: 9.05, y1: 10.5, d: [
      [0.17, 0.33, 0.5, 0.68, 0.85],
      [0.14, 0.21, 0.34, 0.5, 0.66, 0.82],
      [0.14, 0.21, 0.3, 0.41, 0.64, 0.8]]}
  ];
  filas.forEach(f => cols.forEach(([a, b], c) => {
    ventana('frente', a, b, f.y0, f.y1, 0, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.07});
    f.d[c].forEach(t => {
      const x = a + (b - a) * t;
      caja(x - 0.03, x + 0.03, f.y0 + 0.05, f.y1 - 0.05, -0.07, 0, 'metal', MARCO);
    });
    caja(a - 0.05, b + 0.05, f.y0 - 0.07, f.y0, -0.1, 0, 'liso', B2);
  }));
  // White blinds seen behind some panes
  const cortina = (c, f, t0, t1, baja) => {
    const [a, b] = cols[c], r = filas[f], L = b - a;
    const y0 = r.y0 + 0.07 + (r.y1 - r.y0 - 0.14) * baja;
    caja(a + L * t0 + 0.03, a + L * t1 - 0.03, y0, r.y1 - 0.07, -0.045, 0, 'liso', 0xd9dbd9);
  };
  cortina(0, 1, 0.16, 0.36, 0); cortina(0, 1, 0.36, 0.55, 0);
  cortina(0, 1, 0.55, 0.75, 0); cortina(0, 1, 0.75, 0.87, 0);
  cortina(0, 2, 0.17, 0.33, 0);
  cortina(1, 2, 0.34, 0.5, 0.45); cortina(1, 2, 0.5, 0.66, 0.45);
  cortina(2, 2, 0.41, 0.64, 0.6);
  // Small guard rail in the top right window
  baranda('frente', 12.25, 12.98, 9.05, -0.09, {alto: 0.4, color: 0xf0f0f0, cada: 0.12});

  // ---------- Signs ----------
  aviso('frente', 0.3, 1.35, 2.92, 3.62, -0.235, 'ASESORÍAS', {fondo: 0x27306b, tinta: 0xf2f3f8});
  aviso('frente', 2.0, 3.1, 2.92, 3.62, -0.235, 'TRÁMITES', {fondo: 0x27306b, tinta: 0xf2f3f8});
  caja(0.3, 3.1, 2.78, 2.9, -0.24, -0.22, 'liso', 0x27306b);
  caja(1.55, 1.8, 3.05, 3.5, -0.24, -0.22, 'liso', 0x6d78a8);
  caja(5.95, 9.05, 2.8, 3.7, -0.3, -0.22, 'liso', 0x1d2b22);
  aviso('frente', 6.05, 8.0, 3.1, 3.62, -0.31, 'PARRILLA MIXTA', {fondo: 0x1d2b22, tinta: 0xe9e3b4});
  aviso('frente', 6.6, 7.45, 2.84, 3.09, -0.31, 'LA 15', {fondo: 0x1d2b22, tinta: 0xd8c94a});
  aviso('frente', 8.3, 9.0, 2.95, 3.55, -0.31, 'Café', {fondo: 0x1d2b22, tinta: 0xa9c83c});
  caja(8.06, 8.26, 3.13, 3.37, -0.32, -0.3, 'liso', 0xa9c83c);

  // ---------- Ground floor, left: grilled window and door ----------
  ventana('frente', 0.4, 3.05, 0.95, 2.5, 1.1, {vidrio: 0x353c40, marco: B, grosor: 0.08, saliente: 0.08});
  for (let i = 1; i < 11; i++) {
    const x = 0.4 + 2.65 * i / 11;
    caja(x - 0.018, x + 0.018, 0.95, 2.5, 1.0, 1.1, 'metal', B);
  }
  for (let j = 1; j < 7; j++) {
    const y = 0.95 + 1.55 * j / 7;
    caja(0.4, 3.05, y - 0.018, y + 0.018, 1.0, 1.1, 'metal', B);
  }
  caja(3.35, 4.25, 0, 2.4, 1.03, 1.1, 'metal', 0xe3e5e6);
  for (let j = 0; j < 5; j++)
    caja(3.5, 4.1, 0.3 + j * 0.42, 0.5 + j * 0.42, 1.0, 1.03, 'vidrio', 0x3a4247);
  caja(0.25, 4.35, 0, 0.18, 1.04, 1.1, 'concreto', 0xa9a8a2);

  // ---------- Ground floor, centre: deep restaurant entrance ----------
  caja(4.8, 8.5, 0, 0.12, 0.3, 5, 'concreto', 0x8f8a82);
  pano('frente', 4.8, 8.5, 0.12, YS, 4.97, 'liso', OSC);
  ventana('frente', 5.2, 8.1, 0.12, 2.35, 4.95, {vidrio: 0x2b3236, marco: 0x4a4038, grosor: 0.08, nx: 4});
  pano('der', 1.1, 5, 0.12, YS, 4.82, 'liso', 0xc9c8c2);
  // Folded white slatted gate on the right jamb
  caja(8.4, 8.5, 0.12, 2.5, 0.35, 2.2, 'metal', B);
  for (let j = 0; j < 11; j++)
    caja(8.37, 8.4, 0.3 + j * 0.2, 0.36 + j * 0.2, 0.4, 2.15, 'metal', 0xb5babc);
  caja(4.85, 8.4, 2.5, YS, 0.9, 1.05, 'metal', 0xcfd2d3);
  // Colombian flag hanging from the soffit
  caja(7.75, 8.05, 1.95, YS, 0.5, 0.53, 'liso', 0xf0c419);
  caja(7.75, 8.05, 1.6, 1.95, 0.5, 0.53, 'liso', 0x24418f);
  caja(7.75, 8.05, 1.25, 1.6, 0.5, 0.53, 'liso', 0xb8262e);

  // ---------- Ground floor, right: cafe terrace front ----------
  ventana('frente', 9.25, 10.45, 0.05, 2.45, 2.3, {vidrio: 0x2d3438, marco: 0x3d4042, nx: 2});
  ventana('frente', 10.6, 12.85, 0.95, 2.45, 2.3, {vidrio: 0x343d41, marco: 0x3d4042, nx: 3});
  caja(10.55, 12.9, 0, 0.9, 2.1, 2.3, 'liso', 0x6b5a48);
  caja(10.5, 12.95, 0.9, 0.97, 1.95, 2.3, 'liso', 0xd6d3ca);
  caja(9.15, 12.95, 0, 0.06, 0.3, 2.3, 'concreto', 0x97938b);
  caja(9.15, 12.95, 2.45, YS, 1.9, 2.3, 'liso', B);

  // ---------- Back ----------
  for (let f = 0; f < 3; f++) {
    const y = 3.95 + f * 2.62;
    ventana('fondo', 0.8, 3.9, y, y + 1.35, ZB, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('fondo', 5.9, 7.5, y + 0.4, y + 1.35, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 9.5, 12.6, y, y + 1.35, ZB, {vidrio: VID, marco: MARCO, nx: 4});
  }
}
