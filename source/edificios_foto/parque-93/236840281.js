export const medidas = { ancho: 20, fondo: 34.6, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb27c62, LAD2 = 0xa46c54, PIE = 0xd8c39a, PIE2 = 0xcdb488;
  const VID = 0x3b4650, MAR = 0x2b2522, OSC = 0x2a2422, BEI = 0xd9bd8c, GRI = 0x8f8c84;
  const AMA = 0xe0b62c, AZU = 0x1f2c66, CUB = 0x77736c;
  const op = { vidrio: VID, marco: MAR };
  const X0 = 0.5, X1 = 19.5, E0 = 7.9, E1 = 12.1;

  // ---------- main body ----------
  caja(0.1, 19.9, 0, 13.5, 1.0, 34.4, 'ladrillo', LAD);
  techo(0.3, 19.7, 1.0, 34.2, 13.52, 'concreto', CUB);

  // dark cores behind the window strips of the projecting front volume
  caja(0.6, E0 - 0.05, 0, 6.1, 0.15, 1.0, 'liso', OSC);
  caja(E1 + 0.05, 19.4, 0, 6.1, 0.15, 1.0, 'liso', OSC);
  caja(0.6, 19.4, 6.1, 13.4, 0.15, 1.0, 'liso', OSC);

  // ---------- brick and stone bands ----------
  const piedra = (a, b, y0, y1) => caja(a, b, y0, y1, -0.05, 1.0, 'concreto', PIE);
  const ladr = (a, b, y0, y1) => caja(a, b, y0, y1, 0, 1.0, 'ladrillo', LAD);
  // trapezoidal stone drop hanging from a sill
  const remate = (a, b, c, d, yt, yb, z) =>
    cuad([a, yt, z], [b, yt, z], [d, yb, z], [c, yb, z], 'concreto', PIE2);

  for (const [a, b] of [[X0, E0], [E1, X1]]) {
    piedra(a, b, 2.6, 2.85);
    ladr(a, b, 2.85, 4.3);
    piedra(a, b, 4.3, 4.5);
    remate(a, a + 1.2, a, a + 0.85, 4.3, 4.08, -0.02);
    remate(b - 1.2, b, b - 0.85, b, 4.3, 4.08, -0.02);
  }
  piedra(X0, X1, 6.0, 6.25);
  ladr(X0, X1, 6.25, 7.6);
  piedra(X0, X1, 7.6, 7.8);
  piedra(X0, X1, 9.25, 9.5);
  ladr(X0, X1, 9.5, 10.9);
  piedra(X0, X1, 10.9, 11.1);
  piedra(X0, X1, 12.5, 12.78);
  ladr(X0, X1, 12.78, 13.5);
  for (const y of [7.6, 10.9]) {
    remate(X0, X0 + 1.2, X0, X0 + 0.85, y, y - 0.22, -0.02);
    remate(X1 - 1.2, X1, X1 - 0.85, X1, y, y - 0.22, -0.02);
    caja(9.7, 10.3, y - 0.45, y, -0.06, 0.05, 'concreto', PIE2);
    remate(9.55, 10.45, 9.7, 10.3, y, y - 0.5, -0.07);
  }

  // terrace parapet
  caja(X0, X1, 13.5, 14.25, 0, 0.25, 'ladrillo', LAD);
  caja(X0 - 0.03, X1 + 0.03, 14.25, 14.33, -0.04, 0.3, 'concreto', 0x9b8a6c);
  remate(9.55, 10.45, 9.7, 10.3, 14.3, 13.8, -0.05);
  caja(X0, X0 + 0.2, 13.5, 14.25, 0.25, 1.2, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, 13.5, 14.25, 0.25, 1.2, 'ladrillo', LAD);
  caja(0.1, 0.35, 13.5, 14.0, 1.0, 6.5, 'ladrillo', LAD2);
  caja(19.65, 19.9, 13.5, 14.0, 1.0, 6.5, 'ladrillo', LAD2);
  for (let i = 0; i < 6; i++) {
    const z = 1.6 + i * 0.8;
    caja(0.12, 0.42, 14.0, 14.28, z, z + 0.32, 'liso', 0xb0623c);
    caja(0.15, 0.39, 14.28, 14.5, z + 0.04, z + 0.28, 'liso', 0x55683a);
  }

  // ---------- window strips ----------
  // second floor: two groups of four panes on each side of the entrance
  const grupos = (a, b, n, y0, y1) => {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++)
      ventana('frente', a + i * w, a + (i + 1) * w, y0, y1, 0.15,
        { vidrio: i % 2 ? 0x414d58 : VID, marco: MAR, nx: 4, ny: 1 });
  };
  grupos(0.6, E0 - 0.05, 2, 4.5, 6.0);
  grupos(E1 + 0.05, 19.4, 2, 4.5, 6.0);
  // third and fourth floors: five groups of four panes
  grupos(0.6, 19.4, 5, 7.8, 9.25);
  grupos(0.6, 19.4, 5, 11.1, 12.5);
  // glass turning the corners
  for (const [y0, y1] of [[4.5, 6.0], [7.8, 9.25], [11.1, 12.5]]) {
    ventana('izq', 0.15, 1.0, y0, y1, 0.6, op);
    ventana('der', 0.15, 1.0, y0, y1, 19.4, op);
  }
  ventana('der', 0.15, 0.7, 4.5, 6.0, E0 - 0.05, op);
  ventana('izq', 0.15, 0.7, 4.5, 6.0, E1 + 0.05, op);

  // ---------- ground floor, left ----------
  ladr(X0, E0, 0, 0.95);
  ladr(X0, 1.1, 0.95, 2.6);
  ladr(7.0, E0, 0.95, 2.6);
  caja(1.1, 7.0, 0.95, 1.15, -0.05, 0.2, 'concreto', PIE);
  remate(1.0, 2.0, 1.0, 1.7, 0.97, 0.75, -0.02);
  remate(6.1, 7.1, 6.4, 7.1, 0.97, 0.75, -0.02);
  ventana('frente', 1.1, 4.07, 1.15, 2.6, 0.15, { vidrio: 0x2b3238, marco: MAR, nx: 4, ny: 1 });
  caja(4.07, 4.62, 1.15, 2.6, 0.08, 0.2, 'metal', 0x3d2f27);
  ventana('frente', 4.62, 7.0, 1.15, 2.6, 0.15, { vidrio: 0x2b3238, marco: MAR, nx: 2, ny: 1 });
  // vertical street number
  const num = ['1', '0', '0', '4', '7'];
  for (let i = 0; i < num.length; i++)
    aviso('frente', 7.3, 7.6, 2.2 - i * 0.31, 2.49 - i * 0.31, -0.02, num[i], { fondo: LAD, tinta: 0x6e5a34 });

  // ---------- ground floor, right ----------
  ladr(E1, 15.8, 0, 0.4);
  ladr(E1, 12.8, 0.4, 2.6);
  ladr(15.2, 15.8, 0.4, 2.6);
  caja(12.8, 15.2, 0.4, 0.55, -0.05, 0.2, 'concreto', PIE);
  ventana('frente', 12.8, 15.2, 0.55, 2.6, 0.15, { vidrio: 0x2b3238, marco: MAR, nx: 3, ny: 1 });
  ladr(18.9, X1, 0, 2.6);
  // barred gate
  pano('frente', 15.8, 18.9, 0, 2.6, 0.13, 'liso', 0x15120f);
  for (let i = 0; i <= 20; i++) {
    const x = 15.83 + i * 0.15;
    caja(x, x + 0.05, 0, 2.6, 0.05, 0.14, 'metal', 0x33261f);
  }
  caja(15.8, 18.9, 1.25, 1.33, 0.04, 0.14, 'metal', 0x33261f);
  // brick guard booth
  caja(16.6, 18.6, 0, 2.45, -1.35, 0.14, 'ladrillo', LAD2);
  caja(16.52, 18.68, 2.45, 2.6, -1.42, 0.14, 'concreto', 0x6b4a3b);
  ventana('frente', 16.8, 17.6, 1.1, 2.25, -1.35, op);
  ventana('frente', 17.85, 18.5, 0.05, 2.3, -1.35, { vidrio: 0x262c31, marco: 0x1c1a19, nx: 1, ny: 2 });
  ventana('izq', -1.1, -0.25, 1.1, 2.25, 16.6, op);
  ventana('der', -1.1, -0.25, 1.1, 2.25, 18.6, op);
  // wall lamp
  caja(13.15, 13.35, 3.3, 3.6, -0.15, 0.02, 'metal', 0x4a3028);

  // ---------- recessed double height entrance ----------
  caja(E0, 8.3, 0, 6.0, 0.7, 1.0, 'concreto', PIE);
  caja(11.7, E1, 0, 6.0, 0.7, 1.0, 'concreto', PIE);
  caja(8.3, 11.7, 5.05, 6.0, 0.7, 1.0, 'concreto', PIE);
  cuad([E0, 5.99, 0], [E1, 5.99, 0], [E1, 5.99, 1], [E0, 5.99, 1], 'concreto', PIE2);
  cuad([8.3, 5.05, 0.7], [11.7, 5.05, 0.7], [11.7, 5.05, 1], [8.3, 5.05, 1], 'concreto', PIE2);
  // stone lining of the lower jambs
  pano('der', 0, 0.7, 0, 2.6, E0 + 0.02, 'concreto', PIE);
  pano('izq', 0, 0.7, 0, 2.6, E1 - 0.02, 'concreto', PIE);
  // big keystone
  remate(9.6, 10.4, 9.78, 10.22, 5.98, 5.08, 0.67);
  // stone joints
  for (const y of [1.25, 2.5, 3.75, 5.0]) {
    pano('frente', E0, 8.3, y, y + 0.025, 0.685, 'liso', 0xb39c72);
    pano('frente', 11.7, E1, y, y + 0.025, 0.685, 'liso', 0xb39c72);
  }
  // glazed screen
  const cx = [8.3, 8.85, 10, 11.15, 11.7], cy = [0, 2.45, 3.05, 3.7, 5.05];
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 4; i++)
      ventana('frente', cx[i], cx[i + 1], cy[j], cy[j + 1], 0.98,
        { vidrio: j === 0 ? 0x30383e : VID, marco: MAR, grosor: 0.06 });
  // blue and white safety tape
  for (const y of [1.1, 1.52])
    for (let i = 0; i < 12; i++) {
      const w = 2.75 / 12, a = 8.9 + i * w;
      pano('frente', a, a + w, y, y + 0.11, 0.9, 'liso', i % 2 ? 0xf0f0ee : 0x2456b4);
    }
  // handles and notices
  caja(9.8, 9.88, 1.1, 1.65, 0.84, 0.98, 'metal', 0xc09a48);
  caja(10.12, 10.2, 1.1, 1.65, 0.84, 0.98, 'metal', 0xc09a48);
  pano('frente', 10.25, 10.68, 1.9, 2.2, 0.9, 'liso', 0xeeeeea);
  pano('frente', 10.72, 11.05, 1.82, 2.24, 0.9, 'liso', 0xe4e8e2);

  // ---------- fifth floor: terrace, recessed glazing, brick crown ----------
  const F0 = 3.2, F1 = 16.8;
  caja(F0, F1, 13.5, 15.3, 3.0, 6.6, 'liso', OSC);
  for (let i = 0; i < 4; i++) {
    const w = (F1 - F0) / 4;
    ventana('frente', F0 + i * w, F0 + (i + 1) * w, 13.6, 15.25, 3.0, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
  }
  ventana('izq', 3.1, 6.4, 13.6, 15.25, F0, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
  ventana('der', 3.1, 6.4, 13.6, 15.25, F1, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
  caja(F0, F1, 15.5, 16.85, 0.4, 6.6, 'ladrillo', LAD);
  caja(F0 - 0.05, F1 + 0.05, 15.27, 15.52, 0.34, 6.6, 'concreto', PIE);
  caja(F0 - 0.04, F1 + 0.04, 16.85, 16.95, 0.35, 6.6, 'concreto', 0xa8946f);
  techo(F0 + 0.2, F1 - 0.2, 0.6, 6.5, 16.97, 'concreto', CUB);
  remate(9.55, 10.45, 9.72, 10.28, 16.93, 16.4, 0.34);
  // dark soffit with its lamps
  cuad([F0, 15.26, 0.36], [F1, 15.26, 0.36], [F1, 15.26, 3.0], [F0, 15.26, 3.0], 'liso', 0x30221d);
  for (let i = 0; i < 4; i++) {
    const x = 5 + i * 3.33;
    cuad([x, 15.24, 1.3], [x + 0.2, 15.24, 1.3], [x + 0.2, 15.24, 1.5], [x, 15.24, 1.5], 'liso', 0xe8e4d8);
  }
  // blue awnings at both ends of the terrace
  cuad([F0, 15.6, 0.8], [F0, 15.6, 6.5], [0.55, 14.6, 6.5], [0.55, 14.6, 0.8], 'liso', AZU);
  cuad([F1, 15.6, 0.8], [F1, 15.6, 6.5], [19.45, 14.6, 6.5], [19.45, 14.6, 0.8], 'liso', AZU);
  for (const x of [0.55, 19.39])
    for (const z of [0.8, 3.6, 6.4])
      caja(x, x + 0.06, 13.5, 14.62, z, z + 0.06, 'metal', 0x3a3d48);

  // upper volume, flush with the side walls
  caja(0.1, 19.9, 13.5, 17.2, 6.5, 13.5, 'ladrillo', LAD);
  caja(4.5, 19.9, 13.5, 17.2, 13.5, 20.5, 'ladrillo', LAD);
  techo(0.3, 19.7, 6.7, 13.5, 17.22, 'concreto', CUB);
  techo(4.5, 19.7, 13.5, 20.3, 17.22, 'concreto', CUB);
  caja(3.5, 16.5, 17.2, 17.7, 7.2, 12.5, 'ladrillo', LAD2);
  techo(3.7, 16.3, 7.4, 12.3, 17.72, 'concreto', CUB);

  // stair and lift tower on the left side
  caja(0.06, 4.5, 0, 19.45, 13.5, 20.5, 'ladrillo', LAD2);
  caja(0.02, 4.54, 19.45, 19.6, 13.46, 20.54, 'concreto', 0x8d6a55);
  techo(0.2, 4.35, 13.7, 20.3, 19.6, 'concreto', CUB);
  pano('frente', 1.5, 2.7, 18.0, 18.95, 13.48, 'liso', 0x1d1917);
  for (let i = 0; i < 4; i++)
    caja(1.5, 2.7, 18.08 + i * 0.23, 18.14 + i * 0.23, 13.42, 13.5, 'metal', 0x5a4036);

  // rear stepped volumes
  caja(1.2, 18.8, 13.5, 15.8, 20.5, 32.8, 'ladrillo', LAD);
  techo(1.4, 18.6, 20.6, 32.6, 15.82, 'concreto', CUB);
  caja(1.2, 18.8, 15.8, 17.0, 20.5, 22.8, 'ladrillo', LAD2);
  techo(1.4, 18.6, 20.6, 22.6, 17.02, 'concreto', CUB);
  caja(8, 10.2, 15.8, 16.7, 26, 28, 'metal', 0xa3a5a4);
  caja(12, 13.4, 15.8, 16.6, 26.5, 28, 'metal', 0x959896);
  // rear parapets
  caja(0.1, 0.35, 13.5, 13.9, 20.5, 34.4, 'ladrillo', LAD2);
  caja(19.65, 19.9, 13.5, 13.9, 20.5, 34.4, 'ladrillo', LAD2);
  caja(0.1, 19.9, 13.5, 13.9, 34.15, 34.4, 'ladrillo', LAD2);

  // ---------- rendered party walls with grey slab bands ----------
  const medianera = (cara, p, q, a, b) => {
    pano(cara, a, b, 3.1, 13.4, p, 'concreto', BEI);
    pano(cara, a, b, 0, 3.1, p, 'liso', AMA);
    for (const y of [5.95, 9.25, 12.55])
      pano(cara, a, b, y, y + 0.65, q, 'concreto', GRI);
  };
  medianera('izq', 0.08, 0.06, 2.2, 13.5);
  medianera('izq', 0.08, 0.06, 20.5, 33.7);
  medianera('der', 19.92, 19.94, 2.2, 33.7);
  pano('izq', 13.5, 20.5, 0, 3.1, 0.04, 'liso', AMA);

  // ---------- rear facade (inferred) ----------
  for (const y of [4.5, 7.8, 11.1]) {
    caja(1.4, 18.6, y - 0.2, y, 34.38, 34.48, 'concreto', PIE);
    caja(1.4, 18.6, y + 1.45, y + 1.68, 34.38, 34.48, 'concreto', PIE);
    rejilla(1.5, 18.5, y, y + 1.45, 5, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 34.4, { vidrio: VID, marco: MAR, nx: 4, ny: 1 }), { margenX: 0.12, margenY: 0 });
  }
  ventana('fondo', 2, 7, 1.15, 2.6, 34.4, { vidrio: VID, marco: MAR, nx: 5, ny: 1 });
  ventana('fondo', 13, 18, 1.15, 2.6, 34.4, { vidrio: VID, marco: MAR, nx: 5, ny: 1 });
  caja(9, 11, 0, 2.5, 34.38, 34.46, 'metal', 0x3b302a);
}
