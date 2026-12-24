export const medidas = { ancho: 15.2, fondo: 30.6, alto: 20.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa39a8c, BANDA = 0x94877a, REMATE = 0x5a5148, MARCO = 0x453d36;
  const VID = 0x8296a6, VIDOSC = 0x4c5860, BLANCO = 0xd9d6cf, TECHO = 0x85807a;
  const VERDES = [0x3f5a2c, 0x4d6a35, 0x36502a, 0x587440];
  const H = 2.8, S0 = 4.7; // storey height, sill of the 2nd floor

  // ---------- main volumes ----------
  caja(1.0, 14.9, 0, 3.2, 0.9, 30.2, 'concreto', MURO);
  caja(1.1, 14.9, 3.2, 15.9, 2.1, 30.2, 'concreto', MURO);
  caja(1.1, 4.7, 3.2, 15.9, 1.3, 2.1, 'concreto', MURO);
  caja(1.1, 4.7, 15.9, 18.7, 1.3, 2.9, 'concreto', MURO);
  caja(1.1, 14.9, 15.9, 17.3, 2.9, 30.2, 'concreto', MURO);
  caja(4.7, 14.9, 17.3, 17.6, 2.1, 2.9, 'concreto', MURO);
  caja(1.1, 14.9, 17.3, 17.6, 2.9, 30.2, 'concreto', MURO);
  techo(1.35, 14.65, 2.95, 29.95, 17.62, 'concreto', TECHO);

  // roof parapets and copings
  caja(4.7, 14.9, 17.6, 18.7, 2.1, 2.35, 'concreto', 0xb0a99d);
  caja(1.1, 1.35, 17.6, 18.7, 2.9, 30.2, 'concreto', MURO);
  caja(14.65, 14.9, 17.6, 18.7, 2.35, 30.2, 'concreto', MURO);
  caja(1.35, 14.65, 17.6, 18.7, 29.95, 30.2, 'concreto', MURO);
  caja(4.7, 14.95, 18.7, 18.78, 2.05, 2.4, 'liso', REMATE);
  caja(1.05, 4.7, 18.7, 18.78, 1.25, 2.9, 'liso', REMATE);
  caja(1.05, 1.4, 18.7, 18.78, 2.9, 30.25, 'liso', REMATE);
  caja(14.6, 14.95, 18.7, 18.78, 2.4, 30.25, 'liso', REMATE);
  caja(1.4, 14.6, 18.7, 18.78, 29.9, 30.25, 'liso', REMATE);
  caja(1.05, 4.7, 17.5, 17.62, 1.18, 1.35, 'concreto', BANDA);

  // plants made of small uneven blocks
  function matas(x0, x1, y, z0, z1, n, alto){
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const h = alto * (0.6 + 0.4 * Math.abs(Math.sin(i * 2.3 + x0)));
      const d = 0.08 * Math.abs(Math.sin(i * 1.7 + y));
      caja(x0 + i * w, x0 + (i + 1) * w, y, y + h, z0 + d, z1 - d, 'concreto', VERDES[(i * 3 + n) % 4]);
    }
  }

  // ---------- ground floor ----------
  const pilares = [[1.0, 1.6], [3.75, 4.7], [10.0, 11.0], [13.8, 14.9]];
  for (const [a, b] of pilares) caja(a, b, 0, 3.2, 0.45, 0.9, 'concreto', MURO);
  const vanos = [[1.6, 3.75], [4.7, 10.0], [11.0, 13.8]];
  for (const [a, b] of vanos){
    caja(a, b, 0, 1.5, 0.6, 0.9, 'concreto', MURO);
    caja(a, b, 1.5, 1.58, 0.5, 0.9, 'liso', REMATE);
    ventana('frente', a + 0.03, b - 0.03, 1.58, 3.15, 0.9, {vidrio: VIDOSC, marco: MARCO});
  }
  for (const x of [2.7, 5.45, 6.05, 8.4, 8.95, 12.85, 13.3])
    caja(x - 0.04, x + 0.04, 1.58, 3.15, 0.8, 0.9, 'metal', MARCO);

  // ---------- large continuous band over the ground floor ----------
  caja(0.6, 15.2, 3.2, 4.62, -0.3, 2.1, 'concreto', BANDA);
  caja(0.6, 1.1, 3.2, 4.62, 2.1, 4.6, 'concreto', BANDA);
  caja(0.6, 15.2, 4.62, 4.7, -0.35, 2.1, 'liso', REMATE);
  caja(0.6, 1.1, 4.62, 4.7, 2.1, 4.6, 'liso', REMATE);

  // ---------- upper bands on the projecting right-hand body ----------
  for (let k = 1; k <= 4; k++){
    const y = S0 + k * H - 1.4;
    caja(4.6, 15.2, y, y + 1.32, 0.1, 2.1, 'concreto', BANDA);
    caja(4.55, 15.2, y + 1.32, y + 1.4, 0.05, 2.1, 'liso', REMATE);
    caja(10.15, 15.1, y - 0.04, y, 0.2, 2.1, 'liso', BLANCO);
  }

  // ---------- ribbon windows and recessed balconies, floors 2 to 5 ----------
  const cortes = [
    [5.55, 6.07, 7.8, 8.5, 9.07],
    [5.5, 6.0, 8.3, 8.85],
    [5.6, 6.1, 8.4, 8.95],
    [5.7, 6.2, 8.45, 8.95]
  ];
  for (let f = 0; f < 4; f++){
    const y0 = S0 + f * H, y1 = y0 + 1.4;
    const v = f === 0 ? 0x6f8483 : VID;
    caja(4.75, 10.1, y0, y1, 0.3, 2.1, 'liso', MARCO);
    ventana('frente', 4.75, 10.1, y0, y1, 0.3, {vidrio: v, marco: MARCO});
    ventana('der', 0.32, 2.05, y0, y1, 10.1, {vidrio: v, marco: MARCO});
    ventana('izq', 0.32, 1.28, y0, y1, 4.75, {vidrio: v, marco: MARCO});
    for (const x of cortes[f])
      caja(x - 0.035, x + 0.035, y0, y1, 0.21, 0.3, 'metal', MARCO);
    ventana('frente', 10.9, 13.7, y0, y0 + 1.25, 2.1, {vidrio: VIDOSC, marco: MARCO, nx: 3});
  }

  // second-floor terrace: planters, shrubs and glass balustrades
  caja(1.3, 4.5, 4.7, 5.0, -0.1, 0.4, 'liso', 0xc9c1b4);
  matas(1.35, 4.45, 5.0, -0.08, 0.38, 9, 0.65);
  baranda('frente', 0.65, 1.3, 4.7, -0.2, {alto: 0.8, vidrio: 0xa9bcc0, color: 0x8c9396});
  baranda('frente', 10.2, 15.1, 4.7, -0.2, {alto: 1.0, vidrio: 0xa9bcc0, color: 0x8c9396});
  baranda('der', -0.2, 2.0, 4.7, 15.1, {alto: 1.0, vidrio: 0xa9bcc0, color: 0x8c9396});
  matas(10.4, 14.8, 4.7, 0.1, 0.6, 11, 0.75);
  matas(13.0, 14.3, S0 + H, 0.3, 0.7, 4, 0.35);

  // ---------- left strip windows, floors 2 to 6 ----------
  for (let f = 0; f < 5; f++){
    const y0 = S0 + f * H + 0.05;
    ventana('frente', 1.75, 3.85, y0, y0 + 1.25, 1.3, {vidrio: f === 0 ? VIDOSC : VID, marco: MARCO});
    for (const x of [2.2, 3.4])
      caja(x - 0.03, x + 0.03, y0, y0 + 1.25, 1.21, 1.3, 'metal', MARCO);
    caja(1.65, 3.95, y0 - 0.09, y0, 1.15, 1.3, 'liso', REMATE);
  }

  // ---------- sixth floor set back behind its terrace ----------
  ventana('frente', 5.0, 10.2, 15.95, 17.25, 2.9, {vidrio: VID, marco: MARCO, nx: 6});
  ventana('frente', 10.9, 14.4, 15.95, 17.25, 2.9, {vidrio: VIDOSC, marco: MARCO, nx: 4});
  matas(5.4, 9.4, 15.9, 0.25, 0.65, 11, 0.55);
  matas(11.0, 14.9, 15.9, 0.25, 0.65, 10, 0.7);

  // ---------- left side: projecting bays and small windows ----------
  const miradores = [[8.2, 14.6], [19.8, 26.2]];
  for (const [a, b] of miradores){
    caja(0.6, 1.1, 3.2, 15.9, a, b, 'concreto', BANDA);
    for (let f = 0; f < 4; f++){
      const y0 = S0 + f * H;
      ventana('izq', a + 0.1, b - 0.1, y0, y0 + 1.4, 0.6, {vidrio: VID, marco: MARCO, nx: 6});
      ventana('frente', 0.64, 1.06, y0, y0 + 1.4, a, {vidrio: VID, marco: MARCO});
      caja(0.55, 1.1, y0 - 0.08, y0, a - 0.05, b + 0.05, 'liso', REMATE);
    }
    caja(0.55, 1.1, 15.9, 15.98, a - 0.05, b + 0.05, 'liso', REMATE);
    ventana('izq', a + 0.3, b - 0.3, 16.0, 17.25, 1.1, {vidrio: VID, marco: MARCO, nx: 5});
    ventana('izq', a + 0.6, b - 0.6, 1.6, 2.9, 1.0, {vidrio: VIDOSC, marco: MARCO, nx: 4});
  }
  for (const [a, b] of [[5.3, 7.3], [16.2, 18.2], [27.3, 29.0]]){
    for (let f = 0; f < 5; f++){
      const y0 = S0 + f * H + 0.05;
      ventana('izq', a, b, y0, y0 + 1.25, 1.1, {vidrio: VID, marco: MARCO, nx: 2});
      caja(0.98, 1.1, y0 - 0.08, y0, a - 0.08, b + 0.08, 'liso', REMATE);
    }
  }

  // ---------- right side: flat wall with alternating wide and narrow windows ----------
  for (const [a, b, n] of [[5.4, 9.0, 4], [11.0, 13.0, 2], [15.2, 18.8, 4], [20.8, 22.8, 2], [25.0, 28.4, 4]]){
    for (let f = 0; f < 5; f++){
      const y0 = S0 + f * H + 0.05;
      ventana('der', a, b, y0, y0 + 1.3, 14.9, {vidrio: VID, marco: MARCO, nx: n});
      caja(14.9, 15.02, y0 - 0.08, y0, a - 0.08, b + 0.08, 'liso', REMATE);
    }
    if (a > 10) ventana('der', a, b, 1.5, 2.8, 14.9, {vidrio: VIDOSC, marco: MARCO, nx: n});
  }
  // slab lines on the right side
  for (let k = 0; k < 5; k++)
    caja(14.9, 14.96, 3.2 + k * H, 3.35 + k * H, 2.1, 30.2, 'concreto', BANDA);
  // slatted timber entrance
  caja(14.9, 14.98, 0, 2.7, 4.6, 7.4, 'liso', 0x6b3a22);
  for (let i = 0; i < 12; i++)
    caja(14.98, 15.04, 0.05, 2.6, 4.7 + i * 0.22, 4.8 + i * 0.22, 'liso', 0x8a4c2c);
  caja(14.9, 15.18, 2.7, 2.88, 4.3, 7.7, 'concreto', BANDA);

  // ---------- back ----------
  for (let f = 0; f < 5; f++){
    const y0 = S0 + f * H + 0.05;
    for (const [a, b, n] of [[1.9, 5.1, 4], [6.6, 9.4, 3], [10.9, 14.1, 4]]){
      ventana('fondo', a, b, y0, y0 + 1.3, 30.2, {vidrio: VID, marco: MARCO, nx: n});
      caja(a - 0.08, b + 0.08, y0 - 0.08, y0, 30.2, 30.32, 'liso', REMATE);
    }
  }
  ventana('fondo', 1.9, 5.1, 1.2, 2.8, 30.2, {vidrio: VIDOSC, marco: MARCO, nx: 4});
  ventana('fondo', 10.9, 14.1, 1.2, 2.8, 30.2, {vidrio: VIDOSC, marco: MARCO, nx: 4});
  caja(7.4, 8.6, 0, 2.3, 30.2, 30.27, 'metal', 0x4d4843);

  // ---------- rooftop: dark penthouse, chimney, pergola, machine room ----------
  caja(4.6, 9.8, 17.6, 20.1, 4.6, 12.5, 'liso', 0x514b46);
  ventana('frente', 4.8, 9.6, 18.0, 19.8, 4.6, {vidrio: VIDOSC, marco: 0x35302c, nx: 6});
  ventana('izq', 5.2, 11.8, 18.0, 19.8, 4.6, {vidrio: VIDOSC, marco: 0x35302c, nx: 6});
  caja(4.2, 10.0, 20.1, 20.28, 3.7, 12.8, 'metal', 0x3d3834);
  for (let i = 0; i < 4; i++)
    caja(4.6, 9.8, 18.75 + i * 0.32, 18.83 + i * 0.32, 4.44, 4.6, 'metal', 0x3d3834);
  for (const x of [4.3, 9.8])
    caja(x, x + 0.1, 17.6, 20.1, 3.8, 3.9, 'metal', 0x3d3834);
  caja(9.8, 10.8, 17.6, 20.8, 4.8, 6.2, 'concreto', 0x9a9287);
  caja(6.0, 10.5, 17.6, 20.0, 18.0, 23.0, 'concreto', MURO);
  caja(5.9, 10.6, 20.0, 20.12, 17.9, 23.1, 'liso', REMATE);

  // roof terrace railing and greenery
  baranda('frente', 1.2, 14.8, 18.78, 2.25, {alto: 0.5, color: 0x3d3a36, cada: 0.4});
  matas(1.4, 4.4, 18.7, 2.4, 2.85, 7, 0.65);
  matas(11.4, 14.4, 17.6, 2.4, 3.1, 7, 2.0);
}
