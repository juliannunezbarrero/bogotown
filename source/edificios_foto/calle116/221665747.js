export const medidas = { ancho: 29.2, fondo: 17.0, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5714f, BR2 = 0x9a5a40, GR = 0x9d9686, GR2 = 0x837d70, WH = 0xe4e4df;
  const GREEN = 0x4f7a5c, GL = 0x46586a, GLB = 0x3c5f86, DK = 0x3a3532, MW = 0xd9d9d4, MD = 0x4a4a48;
  const Y0 = 3.2, H = 2.7, YT = 14.0, YA = 16.6;

  // ---------- main masses ----------
  caja(0.25, 6.4, 0, YT, 3.6, 16.85, 'ladrillo', BR);
  // recessed ground floor of the main body
  caja(6.4, 10.75, 0, Y0, 1.8, 16.85, 'ladrillo', BR2);
  caja(10.75, 13.95, 0, Y0, 1.8, 13.95, 'ladrillo', BR2);
  caja(13.95, 29.05, 0, Y0, 1.8, 16.85, 'ladrillo', BR2);
  // upper floors
  caja(6.4, 10.75, Y0, YT, 0.6, 16.85, 'ladrillo', BR);
  caja(10.75, 13.95, Y0, YT, 0.6, 13.95, 'ladrillo', BR);
  caja(13.95, 29.05, Y0, YT, 0.6, 16.85, 'ladrillo', BR);

  // ---------- white glazed stair tower ----------
  caja(0.25, 3.3, 0, 17.0, 3.15, 7.2, 'liso', WH);
  caja(0.25, 1.3, 17.0, 17.6, 3.15, 5.2, 'liso', WH);
  caja(1.3, 3.3, 17.0, 17.15, 3.15, 7.2, 'concreto', 0xc4c4be);
  for (let f = 0; f < 5; f++) {
    const y = Y0 + f * H;
    ventana('frente', 0.65, 2.9, y + 0.35, y + 2.35, 3.15, {vidrio: 0x7e93a0, marco: MW, nx: 2, ny: 2});
  }
  ventana('frente', 0.65, 2.9, 0.15, 2.7, 3.15, {vidrio: GL, marco: MW, nx: 3, ny: 2});
  for (let f = 1; f < 5; f++) {
    const y = Y0 + f * H;
    ventana('izq', 4.2, 5.4, y + 0.6, y + 2.1, 0.25, {vidrio: 0x7e93a0, marco: MW, saliente: 0.03});
  }

  // ---------- recessed link between tower and first bay ----------
  caja(3.3, 6.4, Y0 + H, YT, 3.4, 3.6, 'concreto', GR);
  for (let f = 0; f < 4; f++) {
    const y = Y0 + f * H, p = f === 0 ? 3.6 : 3.4;
    ventana('frente', 3.8, 5.8, y + 0.65, y + 2.2, p, {vidrio: GL, marco: MW, nx: 2});
    caja(3.3, 6.4, y - 0.1, y + 0.1, 3.3, 3.6, 'concreto', GR2);
  }
  ventana('frente', 3.8, 5.8, 0.2, 2.6, 3.6, {vidrio: GL, marco: MW, nx: 2});

  // ---------- projecting grey bays ----------
  const bays = [[6.4, 13.2, 7.0, 11.5], [22.5, 29.05, 23.1, 27.5]];
  for (const [x0, x1, w0, w1] of bays) {
    // frame around recessed balcony windows
    caja(x0, w0, Y0, YT + 0.35, 0.02, 0.6, 'concreto', GR);
    caja(w1, x1, Y0, YT + 0.35, 0.02, 0.6, 'concreto', GR);
    for (let f = 0; f < 4; f++) {
      const y = Y0 + f * H;
      caja(w0, w1, y, y + 0.28, 0.02, 0.6, 'concreto', GR);
      caja(w0, w1, y + 2.45, y + H, 0.02, 0.6, 'concreto', GR);
      ventana('frente', w0 + 0.03, w1 - 0.03, y + 0.3, y + 2.43, 0.6, {vidrio: GL, marco: MD, nx: 3});
      // thin balcony slab and railing
      caja(w0 - 0.15, w1 + 0.15, y + 0.13, y + 0.28, -0.3, 0.02, 'concreto', GR2);
      baranda('frente', w0 - 0.1, w1 + 0.1, y + 0.28, -0.25, {alto: 0.85, color: 0x8d8f8e, cada: 0.3});
      baranda('izq', -0.25, 0.02, y + 0.28, w0 - 0.1, {alto: 0.85, color: 0x8d8f8e, cada: 0.3});
      baranda('der', -0.25, 0.02, y + 0.28, w1 + 0.1, {alto: 0.85, color: 0x8d8f8e, cada: 0.3});
      // floor joints on the blank side strip
      caja(w1 + 0.15, x1, y - 0.03, y + 0.05, -0.02, 0.02, 'concreto', GR2);
    }
    caja(w0, w1, YT, YT + 0.35, 0.02, 0.6, 'concreto', GR);
  }

  // ---------- brick section between the bays ----------
  for (let f = 0; f < 4; f++) {
    const y = Y0 + f * H;
    ventana('frente', 14.0, 17.2, y + 0.6, y + 2.25, 0.6, {vidrio: GLB, marco: MW, nx: 3});
    caja(13.85, 17.35, y + 0.47, y + 0.58, 0.45, 0.6, 'concreto', GR);
    caja(13.2, 22.5, y - 0.04, y + 0.08, 0.55, 0.6, 'ladrillo', BR2);
    baranda('frente', 14.0, 17.2, y + 0.58, 0.48, {alto: 0.5, color: 0x8d8f8e, cada: 0.4});
  }
  caja(13.2, 22.5, YT, YT + 0.35, 0.6, 0.85, 'concreto', GR);

  // ---------- ground floor ----------
  // concrete edge beam and columns under the overhang
  caja(6.4, 29.05, 2.9, Y0, 0.6, 1.8, 'concreto', GR);
  for (const x of [6.4, 12.6, 18.2, 22.5, 28.4]) {
    caja(x, x + 0.6, 0, Y0, 0.25, 0.85, 'concreto', GR);
  }
  // garage entrance
  pano('frente', 7.2, 11.4, 0, 2.7, 1.77, 'metal', DK);
  for (let i = 1; i < 6; i++) {
    caja(7.2, 11.4, i * 0.45 - 0.02, i * 0.45 + 0.02, 1.72, 1.8, 'metal', 0x5a534d);
  }
  // main entrance
  caja(13.6, 17.8, 0, 0.75, 0, 1.8, 'ladrillo', BR2);
  ventana('frente', 14.0, 16.4, 0.75, 2.85, 1.8, {vidrio: GL, marco: MD, nx: 3});
  // ground floor windows
  ventana('frente', 19.2, 21.8, 1.0, 2.6, 1.8, {vidrio: GL, marco: MD, nx: 3});
  ventana('frente', 23.5, 27.9, 0.7, 2.75, 1.8, {vidrio: GL, marco: MD, nx: 4});
  baranda('frente', 23.2, 28.3, 0, 0.7, {alto: 1.3, color: 0x77787a, cada: 0.3});

  // stepped brick stair along the facade
  for (let i = 0; i < 5; i++) {
    caja(11.6 + i * 0.4, 13.6, i * 0.15, (i + 1) * 0.15, -1.1, 0, 'ladrillo', BR);
  }
  caja(13.6, 17.8, 0, 0.75, -1.1, 0, 'ladrillo', BR);
  for (let i = 0; i < 5; i++) {
    caja(11.6 + i * 0.4, 12.0 + i * 0.4, 0, 0.6 + i * 0.18, -1.3, -1.1, 'ladrillo', BR);
  }
  caja(13.6, 17.8, 0, 1.3, -1.3, -1.1, 'ladrillo', BR);
  caja(13.6, 17.8, 1.3, 1.38, -1.35, -1.05, 'concreto', GR);
  // brick planters
  for (const [a, b] of [[18.0, 22.3], [22.6, 28.9]]) {
    caja(a, b, 0, 0.6, -1.3, 0.2, 'ladrillo', BR);
    caja(a + 0.15, b - 0.15, 0.6, 0.85, -1.1, 0.05, 'liso', 0x4d6a35);
  }
  // low wall and railing before the tower
  caja(0.35, 3.0, 0, 0.12, 3.08, 3.15, 'concreto', GR);

  // ---------- attic with green sloped roof ----------
  caja(6.4, 29.05, YT, YA, 3.6, 13.9, 'ladrillo', BR);
  caja(3.3, 6.4, YT, YA, 6.0, 13.9, 'ladrillo', BR);
  inclinado(6.4, 29.05, YT, 0.9, YA, 3.6, 'metal', GREEN);
  inclinado(3.3, 6.4, YT, 3.6, YA, 6.0, 'metal', GREEN);
  for (const x of [6.4, 29.05]) {
    cuad([x, YT, 0.9], [x, YT, 3.6], [x, YA, 3.6], [x, YA - 0.1, 3.496], 'ladrillo', BR);
  }
  // standing seams of the green roof
  for (let i = 0; i <= 22; i++) {
    const x = 6.5 + i * 1.02;
    cuad([x, YT, 0.84], [x + 0.06, YT, 0.84], [x + 0.06, YA, 3.54], [x, YA, 3.54], 'metal', 0x3f664b);
  }
  // roof slabs
  caja(6.4, 29.05, YA, YA + 0.15, 3.45, 14.0, 'concreto', 0x8d8a82);
  caja(3.3, 6.4, YA, YA + 0.15, 5.85, 14.0, 'concreto', 0x8d8a82);

  // gabled dormers
  for (const [a, b] of [[7.3, 11.1], [14.0, 17.2], [23.4, 27.2]]) {
    const m = (a + b) / 2, yb = 15.9, yt = 16.7;
    caja(a, b, YT, yb, 1.0, 3.6, 'concreto', GR);
    ventana('frente', a + 0.25, b - 0.25, YT + 0.45, yb - 0.15, 1.0, {vidrio: GL, marco: MW, nx: 3});
    cuad([a - 0.15, yb, 0.8], [m, yt, 0.8], [m, yt, 3.6], [a - 0.15, yb, 3.6], 'metal', GREEN);
    cuad([m, yt, 0.8], [b + 0.15, yb, 0.8], [b + 0.15, yb, 3.6], [m, yt, 3.6], 'metal', GREEN);
    cuad([a, yb, 1.0], [m - 0.02, yt - 0.02, 1.0], [m + 0.02, yt - 0.02, 1.0], [b, yb, 1.0], 'liso', GREEN);
  }

  // rooftop stair/tank housing and chimneys
  caja(17.5, 21.5, YA + 0.15, 17.55, 7.5, 11.0, 'ladrillo', BR);
  caja(9.0, 9.8, YA + 0.15, 17.5, 9.0, 9.8, 'ladrillo', BR2);
  caja(25.0, 25.8, YA + 0.15, 17.5, 9.0, 9.8, 'ladrillo', BR2);

  // ---------- rear terraces: parapets ----------
  for (const [a, b] of [[0.25, 10.75], [13.95, 29.05]]) {
    caja(a, b, YT, YT + 0.9, 16.65, 16.85, 'ladrillo', BR);
    caja(a, a + 0.2, YT, YT + 0.9, 13.9, 16.65, 'ladrillo', BR);
    caja(b - 0.2, b, YT, YT + 0.9, 13.9, 16.65, 'ladrillo', BR);
    techo(a + 0.2, b - 0.2, 13.9, 16.65, YT + 0.02, 'concreto', 0x99958c);
  }
  caja(0.25, 0.45, YT, YT + 0.9, 7.2, 13.9, 'ladrillo', BR);
  techo(0.45, 3.3, 7.2, 13.9, YT + 0.02, 'concreto', 0x99958c);

  // ---------- back facade ----------
  rejilla(0.6, 10.4, Y0, YT, 3, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.85, {vidrio: GL, marco: MW, nx: 2});
  }, {margenX: 0.6, margenY: 0.6});
  rejilla(14.3, 28.7, Y0, YT, 4, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.85, {vidrio: GL, marco: MW, nx: 2});
  }, {margenX: 0.7, margenY: 0.6});
  for (let f = 0; f < 4; f++) {
    const y = Y0 + f * H;
    ventana('fondo', 11.5, 13.1, y + 0.8, y + 2.1, 13.95, {vidrio: GL, marco: MW, nx: 2});
    caja(0.25, 10.75, y - 0.08, y + 0.08, 16.85, 16.89, 'concreto', GR);
    caja(13.95, 29.05, y - 0.08, y + 0.08, 16.85, 16.89, 'concreto', GR);
  }
  ventana('fondo', 2.0, 4.6, 0.8, 2.5, 16.85, {vidrio: GL, marco: MW, nx: 2});
  ventana('fondo', 17.0, 20.0, 0.1, 2.6, 16.85, {vidrio: GL, marco: MW, nx: 3});
  ventana('fondo', 23.0, 26.0, 0.8, 2.5, 16.85, {vidrio: GL, marco: MW, nx: 3});
  rejilla(6.8, 28.6, YT, YA, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.9, {vidrio: GL, marco: MW, nx: 2});
  }, {margenX: 0.7, margenY: 0.4});
}
