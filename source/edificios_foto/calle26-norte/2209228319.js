export const medidas = { ancho: 22.4, fondo: 18.6, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e3, GRIS = 0x85868a, OSCURO = 0x24272b, NARANJA = 0xe8622a;
  const MOSTAZA = 0xd59a2c, BEIGE = 0xb9b1a2, LOSA = 0x8d8c87, VID = 0x2c3a44, ZOC = 0x6d6e70;
  const F = 0.4, B = 18.5;

  // parapet ring around a flat roof
  function antepecho(x0, x1, z0, z1, y0, y1, color){
    const t = 0.2;
    caja(x0, x1, y0, y1, z0, z0 + t, 'liso', color);
    caja(x0, x1, y0, y1, z1 - t, z1, 'liso', color);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'liso', color);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'liso', color);
  }

  // ---------- 1. Set-back mustard service bay (left) ----------
  const L0 = 0.15, L1 = 7.55, LF = 6.75;
  caja(L0, L1, 0, 4.5, 10.2, B, 'liso', MOSTAZA);
  caja(L0, L0 + 0.3, 0, 4.5, LF, 10.2, 'liso', MOSTAZA);
  caja(L1 - 0.3, L1, 0, 4.5, LF, 10.2, 'liso', MOSTAZA);
  caja(3.7, 4.0, 0, 3.4, LF, LF + 0.3, 'liso', MOSTAZA);
  caja(L0 + 0.3, L1 - 0.3, 3.4, 4.5, LF, 10.2, 'liso', MOSTAZA);
  techo(L0 + 0.2, L1 - 0.2, LF + 0.2, B - 0.2, 4.52, 'concreto', LOSA);
  antepecho(L0, L1, LF, B, 4.5, 5.0, MOSTAZA);
  caja(L0, L1, 4.98, 5.08, LF - 0.04, LF + 0.22, 'metal', 0x8f6a24);
  caja(L0, L1, 3.3, 3.42, LF - 0.05, LF + 0.1, 'metal', 0x4a4034);
  // recessed back wall of the bay
  pano('frente', L0 + 0.3, L1 - 0.3, 0, 3.4, 10.17, 'liso', 0x5c5342);
  pano('frente', 0.7, 3.4, 0, 2.9, 10.14, 'metal', 0x3a3c3e);
  for (let i = 1; i < 7; i++) caja(0.7, 3.4, i * 0.41, i * 0.41 + 0.04, 10.09, 10.16, 'metal', 0x55585a);
  ventana('frente', 4.3, 5.9, 1.0, 2.7, 10.17, {vidrio: VID, marco: 0xd0d0cc, nx: 2});
  pano('frente', 6.1, 7.0, 0, 2.3, 10.14, 'metal', 0x4a4d50);

  // ---------- 2. White block (centre) ----------
  const W0 = 7.55, W1 = 14.7;
  caja(W0, W1, 0, 4.25, F, B, 'liso', BLANCO);
  techo(W0 + 0.2, W1 - 0.2, F + 0.2, B - 0.2, 4.27, 'concreto', LOSA);
  antepecho(W0, W1, F, B, 4.25, 4.7, BLANCO);
  caja(W0, W1, 4.68, 4.77, F - 0.05, F + 0.23, 'liso', 0xb9bbbb);
  caja(W0, W1, 0, 0.3, F - 0.04, F, 'concreto', ZOC);
  // dark glazed front
  pano('frente', 7.75, 11.75, 0.3, 3.5, F - 0.015, 'liso', OSCURO);
  ventana('frente', 7.85, 9.15, 0.9, 3.35, F - 0.02, {vidrio: VID, marco: 0x3a3e42, nx: 2, ny: 2});
  ventana('frente', 10.35, 11.65, 0.9, 3.35, F - 0.02, {vidrio: VID, marco: 0x3a3e42, nx: 2, ny: 2});
  ventana('frente', 9.25, 10.25, 0.05, 2.5, F - 0.05, {vidrio: 0x26323a, marco: 0x85898c});
  ventana('frente', 9.25, 10.25, 2.55, 3.35, F - 0.02, {vidrio: VID, marco: 0x3a3e42});
  caja(10.08, 10.12, 1.0, 1.45, F - 0.15, F - 0.04, 'metal', 0xc0c4c6);
  // small framed window
  ventana('frente', 12.7, 13.8, 1.1, 2.75, F, {vidrio: VID, marco: 0x9a9c9c, nx: 2});
  caja(12.6, 13.9, 0.98, 1.08, F - 0.1, F, 'concreto', 0xb0b0aa);
  // small red-orange sign
  caja(8.8, 11.1, 3.7, 4.3, F - 0.1, F, 'metal', 0xc94a2a);
  aviso('frente', 8.85, 11.05, 3.74, 4.26, F - 0.12, 'Lubricantes', {fondo: 0xd94f2a, tinta: 0xffffff});

  // ---------- 3. Lubricants shop (right) ----------
  const R0 = 14.7, R1 = 22.25;
  caja(R0, R1, 0, 4.6, 2.2, B, 'liso', BEIGE);
  caja(R0, R1, 3.2, 4.6, F, 2.2, 'liso', GRIS);
  const pilares = [[14.7, 15.1], [17.35, 17.75], [19.55, 19.95], [21.85, 22.25]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, 3.2, F, 2.2, 'liso', BEIGE);
    caja(a, b, 0, 0.35, F - 0.04, F, 'concreto', ZOC);
  }
  // left module: display window above a low wall
  caja(15.1, 17.35, 0, 0.9, F + 0.2, 2.2, 'liso', BEIGE);
  caja(15.1, 17.35, 0.9, 3.2, F + 0.35, 2.2, 'liso', 0x77736b);
  ventana('frente', 15.2, 17.25, 0.95, 3.0, F + 0.35, {vidrio: VID, marco: 0x5a5c5e, nx: 3});
  // centre module: recessed dark entrance
  pano('frente', 17.75, 19.55, 0, 3.2, 2.17, 'liso', OSCURO);
  ventana('frente', 17.85, 18.62, 0.05, 2.6, 2.15, {vidrio: 0x222c33, marco: 0x6d7072});
  ventana('frente', 18.68, 19.45, 0.05, 2.6, 2.15, {vidrio: 0x222c33, marco: 0x6d7072});
  // right module: glazed shop window
  caja(19.95, 21.85, 0, 0.6, F + 0.2, 2.2, 'liso', BEIGE);
  caja(19.95, 21.85, 0.6, 3.2, F + 0.35, 2.2, 'liso', 0x77736b);
  ventana('frente', 20.05, 21.75, 0.65, 3.0, F + 0.35, {vidrio: VID, marco: 0x5a5c5e, nx: 2, ny: 2});
  // grey awning band and orange illuminated fascia
  caja(R0, R1, 3.1, 3.5, -0.35, F, 'metal', 0x6b6d70);
  inclinado(R0, R1, 3.51, -0.35, 3.72, F, 'metal', 0x7d8083);
  caja(R0, R1, 3.7, 5.05, F - 0.25, F + 0.1, 'liso', NARANJA);
  aviso('frente', 15.5, 21.4, 3.82, 4.93, F - 0.27, 'Lubricantes', {fondo: NARANJA, tinta: 0xffffff});
  caja(R0, R1, 5.03, 5.1, F - 0.28, F + 0.12, 'metal', 0xd8d8d4);
  techo(R0 + 0.2, R1 - 0.2, F + 0.3, B - 0.2, 4.62, 'concreto', LOSA);
  antepecho(R0, R1, F + 0.1, B, 4.6, 5.0, GRIS);

  // ---------- 4. Roof structures ----------
  caja(12.2, 16.8, 4.25, 5.9, 11.5, 16.5, 'liso', 0x74777a);
  inclinado(12.0, 17.0, 5.92, 11.2, 6.3, 16.7, 'metal', 0x55595d);
  caja(12.2, 16.8, 5.88, 6.25, 16.2, 16.5, 'liso', 0x74777a);
  cuad([12.2, 5.9, 11.5], [12.2, 5.9, 16.5], [12.2, 6.28, 16.5], [12.2, 5.94, 11.5], 'liso', 0x74777a);
  cuad([16.8, 5.9, 11.5], [16.8, 5.9, 16.5], [16.8, 6.28, 16.5], [16.8, 5.94, 11.5], 'liso', 0x74777a);
  ventana('frente', 12.8, 14.2, 4.85, 5.65, 11.5, {vidrio: VID, marco: 0xa0a2a2, nx: 2});
  ventana('frente', 14.8, 16.2, 4.85, 5.65, 11.5, {vidrio: VID, marco: 0xa0a2a2, nx: 2});
  // water tank on its plinth, and air-conditioning units
  caja(18.4, 20.2, 4.6, 5.2, 12.6, 14.4, 'concreto', 0x9a978f);
  caja(18.6, 20.0, 5.2, 6.45, 12.8, 14.2, 'liso', 0x2f3338);
  caja(18.95, 19.65, 6.45, 6.6, 13.15, 13.85, 'liso', 0x23272b);
  caja(9.2, 10.3, 4.25, 5.05, 7.0, 7.8, 'metal', 0xb8bbbb);
  caja(17.8, 18.9, 4.6, 5.35, 6.0, 6.8, 'metal', 0xb8bbbb);

  // ---------- 5. Sides and back ----------
  // exposed left flank of the white block
  ventana('izq', 1.6, 3.4, 1.1, 2.9, W0, {vidrio: VID, marco: 0x5a5c5e, nx: 2});
  ventana('izq', 4.2, 5.8, 1.1, 2.9, W0, {vidrio: VID, marco: 0x5a5c5e, nx: 2});
  pano('izq', F, LF, 0, 0.3, W0 - 0.02, 'concreto', ZOC);
  // right flank facing the service station forecourt
  pano('der', F, B, 0, 0.35, R1 + 0.02, 'concreto', ZOC);
  pano('der', F, B, 3.8, 4.5, R1 + 0.02, 'liso', NARANJA);
  rejilla(3.0, 15.0, 1.4, 2.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, R1, {vidrio: VID, marco: 0x8a8c8c, nx: 2});
  }, {margenX: 0.7, margenY: 0});
  // mostly blank rear wall with small high windows and a service door
  for (const x of [2.2, 9.0, 12.0, 16.0, 19.2])
    ventana('fondo', x, x + 1.3, 2.3, 3.1, B, {vidrio: VID, marco: 0x8a8c8c, nx: 2});
  pano('fondo', 5.2, 6.2, 0, 2.2, B + 0.02, 'metal', 0x55585a);
  // downpipes
  caja(14.62, 14.74, 0, 3.1, F - 0.1, F, 'metal', 0x9b9d9d);
  caja(7.45, 7.55, 0, 4.4, B, B + 0.08, 'metal', 0x9b9d9d);
}
