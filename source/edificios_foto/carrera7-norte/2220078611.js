export const medidas = { ancho: 35, fondo: 18.1, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5785a, BR2 = 0xa86c50, CO = 0xaaa392, BL = 0xdcdcd8, BE = 0xc9c1ae;
  const OS = 0x34373a, VI = 0x4a5a66, GR = 0x8b8a84, AZ = 0x2c5f9e, MA = 0xe4e4e0;
  const L1 = 3.5, L2 = 6.7, L3 = 9.8, L4 = 12.9;
  const X0 = 0.75, XN = 13.1, XM = 31.8, XR = 34.8;

  // ---------- Main volumes ----------
  // front wing: recessed ground floor, upper floors on the facade line
  caja(X0, XN, 0, L1, 1.0, 6.3, 'liso', 0xb9b5aa);
  caja(X0, XN, L1, L3, 0, 6.3, 'ladrillo', BR);
  pano('frente', X0, XN, L1 - 0.02, L1 + 0.35, -0.02, 'concreto', CO);
  cuad([X0, L1, 0], [XN, L1, 0], [XN, L1, 1.0], [X0, L1, 1.0], 'liso', 0x8f8c84);
  caja(6.5, XN, L3, L4, 0, 6.3, 'ladrillo', BR);
  // central block, right end and oblique right side
  caja(XN, XM, 0, L4, 0, 17.8, 'ladrillo', BR);
  caja(XM, XR, 0, L4, 0, 5.3, 'ladrillo', BR);
  cuad([XR, 0, 5.3], [XM, 0, 14.3], [XM, L4, 14.3], [XR, L4, 5.3], 'ladrillo', BR2);
  cuad([XM, L4, 5.3], [XR, L4, 5.3], [33.3, L4, 9.8], [XM, L4, 14.3], 'concreto', GR);
  // rear wing, behind the light well
  caja(1.9, XN, 0, L4, 9.9, 17.8, 'liso', BL);

  // ---------- Ground floor, left corner shops ----------
  [[X0, 1.15], [4.7, 5.1], [8.7, 9.1], [12.7, XN]].forEach(c =>
    caja(c[0], c[1], 0, L1, 0, 1.0, 'liso', c[0] < 5 ? AZ : CO));
  ventana('frente', 1.3, 3.2, 0.5, 2.7, 1.0, {vidrio: VI, marco: AZ, nx: 2});
  ventana('frente', 3.35, 4.6, 0.05, 2.7, 1.0, {vidrio: 0x26323a, marco: OS, nx: 2});
  ventana('frente', 5.3, 8.5, 0.4, 2.7, 1.0, {vidrio: VI, marco: OS, nx: 3});
  ventana('frente', 9.3, 12.5, 0.1, 2.7, 1.0, {vidrio: VI, marco: OS, nx: 3});
  caja(X0 + 0.1, 5.1, 2.8, 3.9, -0.3, 0.1, 'liso', AZ);
  aviso('frente', X0 + 0.2, 5.0, 2.9, 3.8, -0.32, 'PAVCO', {fondo: 0xd9e4ee, tinta: 0x1f4f93});
  caja(5.1, 12.9, 2.85, 3.5, -0.08, 0.1, 'liso', 0x5d7894);

  // ---------- Exposed concrete frame on the big brick wall ----------
  const cols = [3.5, 10, 16.4, 22.6, 28.6, 34.45];
  cols.forEach((x, i) => {
    const top = i === 0 ? L3 : L4;
    caja(x - 0.24, x + 0.24, i < 2 ? L1 : 0, top, -0.05, 0.05, 'concreto', CO);
  });
  [L2, L3].forEach(y => caja(X0, XR, y - 0.27, y + 0.2, -0.045, 0.05, 'concreto', CO));
  caja(XN, XR, L1 - 0.2, L1 + 0.25, -0.045, 0.05, 'concreto', CO);
  caja(6.5, XR, L4 - 0.35, L4 + 0.02, -0.045, 0.05, 'concreto', 0x9a9384);

  // ---------- Left side, front wing ----------
  caja(X0 - 0.04, X0 + 0.05, 3.95, 9.5, 0.8, 5.7, 'liso', BL);
  rejilla(1.0, 5.5, 4.2, 9.4, 2, 2, (a, b, c, d) =>
    ventana('izq', a, b, c, d, X0 - 0.04, {vidrio: VI, marco: MA, nx: 2, ny: 2, saliente: 0.04}),
    {margenX: 0.3, margenY: 0.5});
  ventana('izq', 1.3, 3.4, 0.4, 2.8, X0, {vidrio: VI, marco: AZ, nx: 2, saliente: 0.04});
  pano('izq', 3.8, 5.9, 0, 2.8, X0 - 0.02, 'metal', 0x4b5157);

  // ---------- Set back fourth floor with sloping dark roof ----------
  techo(X0, 6.5, 0, 6.3, L3 + 0.02, 'concreto', GR);
  caja(X0, 5.2, L3, L3 + 0.35, 0, 0.18, 'ladrillo', BR);
  caja(X0, X0 + 0.18, L3, L3 + 0.35, 0.18, 6.3, 'ladrillo', BR);
  caja(1.5, 5.2, L3, 11.9, 1.3, 6.3, 'liso', BE);
  caja(5.2, 6.5, L3, 12.7, 0, 6.3, 'liso', BE);
  cuad([1.5, 11.9, 1.3], [5.2, 11.9, 1.3], [5.2, 12.67, 1.3], [1.5, 12.02, 1.3], 'liso', OS);
  cuad([1.5, 11.9, 6.3], [5.2, 11.9, 6.3], [5.2, 12.67, 6.3], [1.5, 12.02, 6.3], 'liso', BE);
  cuad([0.8, 11.9, 0.5], [5.25, 12.68, 0.5], [5.25, 12.68, 6.3], [0.8, 11.9, 6.3], 'metal', 0x3d4348);
  cuad([0.8, 11.68, 0.5], [5.25, 12.46, 0.5], [5.25, 12.68, 0.5], [0.8, 11.9, 0.5], 'metal', OS);
  cuad([0.8, 11.68, 0.5], [0.8, 11.68, 6.3], [0.8, 11.9, 6.3], [0.8, 11.9, 0.5], 'metal', OS);
  ventana('frente', 1.6, 5.1, 10.3, 11.8, 1.3, {vidrio: 0x3a4852, marco: OS, nx: 4});
  ventana('izq', 1.5, 6.0, 10.3, 11.7, 1.5, {vidrio: 0x3a4852, marco: OS, nx: 4});

  // ---------- Left side, rear wing ----------
  rejilla(10.2, 17.5, L1, L4, 3, 3, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 1.9, {vidrio: VI, marco: MA, nx: 2, ny: 2}),
    {margenX: 0.4, margenY: 0.75});
  [L1, L2, L3].forEach(y => caja(1.84, 1.95, y - 0.12, y + 0.12, 9.9, 17.8, 'concreto', CO));
  pano('izq', 10.4, 13.4, 0, 2.8, 1.88, 'metal', 0x4b5157);
  ventana('izq', 14.2, 15.5, 0.05, 2.7, 1.9, {vidrio: 0x26323a, marco: OS, nx: 2});
  ventana('izq', 15.9, 17.4, 0.9, 2.7, 1.9, {vidrio: VI, marco: MA, nx: 2});

  // light well windows
  rejilla(2.5, 12.5, L1, L4, 4, 3, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 9.9, {vidrio: VI, marco: MA, nx: 2}),
    {margenX: 0.5, margenY: 0.8});
  rejilla(1.5, 12.5, L1, L3, 4, 2, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 6.3, {vidrio: VI, marco: MA, nx: 2}),
    {margenX: 0.6, margenY: 0.8});

  // ---------- Back ----------
  rejilla(2.4, 31.4, L1, L4, 9, 3, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 17.8, {vidrio: VI, marco: MA, nx: 2}),
    {margenX: 0.75, margenY: 0.8});
  [L1, L2, L3].forEach(y => caja(1.9, XM, y - 0.15, y + 0.15, 17.75, 17.85, 'concreto', CO));

  // ---------- Right side: blank party wall with floor bands ----------
  [L1, L2, L3, L4 - 0.15].forEach(y => {
    caja(XR - 0.05, XR + 0.04, y - 0.18, y + 0.18, 0, 5.3, 'concreto', CO);
    caja(XM - 0.05, XM + 0.04, y - 0.18, y + 0.18, 14.4, 17.8, 'concreto', CO);
  });

  // ---------- Roof decks and parapets ----------
  techo(6.5, XN, 0, 6.3, L4 + 0.03, 'concreto', GR);
  techo(XN, XM, 0, 17.8, L4 + 0.03, 'concreto', GR);
  techo(XM, XR, 0, 5.3, L4 + 0.03, 'concreto', GR);
  caja(6.5, XR, L4, L4 + 0.3, 0, 0.2, 'concreto', 0x969082);
  caja(XR - 0.2, XR, L4, L4 + 0.3, 0.2, 5.3, 'concreto', 0x969082);
  caja(XN, XM, L4, L4 + 0.3, 17.6, 17.8, 'concreto', 0x969082);

  // brick penthouse set back from the wall
  caja(8, XN, L4, 15.2, 2.5, 6.3, 'ladrillo', BR2);
  caja(XN, 21.5, L4, 15.2, 2.5, 9.9, 'ladrillo', BR2);
  caja(7.9, 21.6, 15.1, 15.3, 2.4, 6.3, 'concreto', CO);
  caja(XN, 21.6, 15.1, 15.3, 6.3, 10, 'concreto', CO);
  ventana('frente', 16.6, 20.4, 13.6, 14.8, 2.5, {vidrio: 0x2f3a42, marco: OS, nx: 4});
  ventana('frente', 9.2, 11.4, 13.7, 14.8, 2.5, {vidrio: 0x2f3a42, marco: OS, nx: 2});
  ventana('der', 4, 8, 13.6, 14.8, 21.5, {vidrio: 0x2f3a42, marco: OS, nx: 3});
  baranda('frente', 8, 21.5, 15.3, 2.6, {alto: 1.1, color: 0x4b5157, cada: 0.5});
  baranda('der', 2.6, 9.9, 15.3, 21.45, {alto: 1.1, color: 0x4b5157, cada: 0.5});
  baranda('izq', 2.6, 6.2, 15.3, 8.05, {alto: 1.1, color: 0x4b5157, cada: 0.5});

  // rear wing top: beige gable wall with sloping roof
  caja(7.5, XN, L4, 15.6, 9.9, 17.8, 'liso', BE);
  cuad([1.9, L4, 9.9], [7.5, L4, 9.9], [7.5, 15.6, 9.9], [1.9, 13.3, 9.9], 'liso', BE);
  cuad([1.9, L4, 17.8], [7.5, L4, 17.8], [7.5, 15.6, 17.8], [1.9, 13.3, 17.8], 'liso', BE);
  cuad([1.9, L4, 9.9], [1.9, L4, 17.8], [1.9, 13.3, 17.8], [1.9, 13.3, 9.9], 'liso', BE);
  cuad([1.9, 13.3, 9.9], [7.5, 15.6, 9.9], [7.5, 15.6, 17.8], [1.9, 13.3, 17.8], 'metal', 0x59645f);
  techo(7.5, XN, 9.9, 17.8, 15.63, 'concreto', GR);
  baranda('frente', 7.6, XN, 15.6, 10.0, {alto: 1.7, color: 0x3a4048, cada: 0.35});
  baranda('izq', 10.0, 17.7, 15.6, 7.6, {alto: 1.7, color: 0x3a4048, cada: 0.35});

  // low pale rooftop rooms towards the right end
  caja(23, 30.5, L4, 14.2, 4, 10, 'liso', 0xd2cec3);
  inclinado(22.8, 30.7, 14.22, 3.8, 14.75, 10, 'metal', 0x9b9c98);
  cuad([22.8, 14.2, 10], [30.7, 14.2, 10], [30.7, 14.75, 10], [22.8, 14.75, 10], 'liso', 0xd2cec3);
  cuad([23, 14.2, 4], [23, 14.2, 10], [23, 14.75, 10], [23, 14.24, 4], 'liso', 0xd2cec3);
  cuad([30.5, 14.2, 4], [30.5, 14.2, 10], [30.5, 14.75, 10], [30.5, 14.24, 4], 'liso', 0xd2cec3);
  ventana('frente', 24, 26.5, 13.3, 14.0, 4, {vidrio: VI, marco: MA, nx: 3});
  ventana('frente', 27.3, 29.8, 13.3, 14.0, 4, {vidrio: VI, marco: MA, nx: 3});
}
