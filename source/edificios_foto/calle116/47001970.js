export const medidas = { ancho: 20.3, fondo: 32.7, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeceded, N = 0x25272b, G = 0x8d8e8a, S = 0xd3d3cc, CH = 0x3b3e44;
  const MARCO = 0x2b2926, V = 0x59564f;
  const H = 14.9, R = 14.4, X0 = 0.25, X1 = 20.3, B = 1.3;
  const P = 1.5, F = 2.65, VH = 1.42;

  // ---------- Main volumes, with roof deck and parapets ----------
  function bloque(x0, x1, z0, z1, frente){
    caja(x0, x1, 0, R, z0, z1, 'liso', W);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.05, z1 - 0.2, R + 0.02, 'concreto', 0x85827c);
    caja(x0, x0 + 0.2, R, H, z0, z1, 'liso', W);
    caja(x1 - 0.2, x1, R, H, z0, z1, 'liso', W);
    caja(x0 + 0.2, x1 - 0.2, R, H, z1 - 0.2, z1, 'liso', W);
    if (frente) caja(x0 + 0.2, x1 - 0.2, R, H, z0, z0 + 0.2, 'liso', W);
    caja(x0, x0 + 0.22, H, H + 0.06, z0, z1, 'liso', 0x55575a);
    caja(x1 - 0.22, x1, H, H + 0.06, z0, z1, 'liso', 0x55575a);
    caja(x0 + 0.22, x1 - 0.22, H, H + 0.06, z1 - 0.22, z1, 'liso', 0x55575a);
  }
  bloque(X0, X1, B, 14, false);
  bloque(6.2, 14, 14, 23, false);
  bloque(X0, X1, 23, 26, true);
  bloque(X0, 14, 26, 32.7, false);

  // ---------- Dark plinth and front step ----------
  caja(X0, X1, 0, P, 0, B, 'liso', N);
  caja(X0, X1, 0, 0.3, -0.45, 0, 'liso', 0x2c2e32);
  caja(X0, X1, 0.3, 0.42, -0.2, 0, 'liso', 0x33353a);

  // ---------- Full-height white piers ----------
  const pilas = [[2.2, 3.6], [8.6, 10.8], [18.2, X1]];
  for (const [a, b] of pilas) caja(a, b, P, H, 0, B, 'liso', W);

  // ---------- Window bays: white bands, set-back windows, sills ----------
  // a,b: band extent; z: band plane; wa,wb: glazed body; wz: glass plane
  const zonas = [
    { a: X0,   b: 2.2,  z: 0,   wa: 0.65, wb: 2.2,  wz: 0.3,  lado: 'izq', rejas: 2 },
    { a: 6.4,  b: 8.6,  z: 0,   wa: 6.85, wb: 8.6,  wz: 0.3,  lado: 'izq', rejas: 2 },
    { a: 10.8, b: 13.3, z: 0,   wa: 10.8, wb: 12.8, wz: 0.3,  lado: 'der', rejas: 1 },
    { a: 13.3, b: 15.2, z: 0.7, wa: 12.8, wb: 15.6, wz: 0.95, lado: '',    rejas: 1 },
    { a: 15.2, b: 18.2, z: 0,   wa: 15.6, wb: 18.2, wz: 0.3,  lado: 'izq', rejas: 1 }
  ];
  const cortinas = [0x4a4740, 0x6b675e, 0x45443f, 0x77736a, 0x625e55];
  zonas.forEach((q, i) => {
    for (let k = 0; k < 5; k++){
      const s = P + F * k, t = s + VH;
      const top = k === 4 ? H : s + F;
      caja(q.a, q.b, t, top, q.z, B, 'liso', W);
      caja(q.wa, q.wb, s, t, q.wz, B, 'liso', MARCO);
      const v = cortinas[(i * 2 + k * 3) % 5];
      const y0 = s + 0.07, y1 = t - 0.02;
      const est = q.wb - 0.48;
      ventana('frente', q.wa + 0.03, est, y0, y1, q.wz, { vidrio: v, marco: MARCO, grosor: 0.06 });
      ventana('frente', est, q.wb - 0.03, y0, y1, q.wz, { vidrio: V, marco: MARCO, grosor: 0.06 });
      if (q.lado === 'izq')
        ventana('izq', q.wz + 0.05, i === 4 ? 0.93 : B - 0.03, y0, y1, q.wa, { vidrio: V, marco: MARCO, grosor: 0.05, saliente: 0.04 });
      if (q.lado === 'der')
        ventana('der', q.wz + 0.05, 0.93, y0, y1, q.wb, { vidrio: V, marco: MARCO, grosor: 0.05, saliente: 0.04 });
      // sill
      const sa = i === 3 ? q.a : q.a - 0.06, sb = i === 3 ? q.b : q.b + 0.06;
      caja(sa, sb, s - 0.05, s + 0.06, q.z - 0.08, q.wz + 0.05, 'liso', k === 0 ? S : G);
      // security bars on the lower storeys
      if (k < q.rejas)
        baranda('frente', q.wa + 0.05, q.wb - 0.05, s + 0.06, q.wz - 0.12, { alto: 1.3, color: 0x1c1c1c, cada: 0.17 });
    }
    caja(q.a, q.b, H, H + 0.06, q.z - 0.04, q.z + 0.22, 'liso', 0x55575a);
  });
  for (const [a, b] of pilas) caja(a, b, H, H + 0.06, -0.04, 0.22, 'liso', 0x55575a);

  // ---------- Recessed dark stair shaft with vertical slats ----------
  pano('frente', 3.6, 6.4, P, R, B - 0.02, 'liso', N);
  caja(3.6, 6.4, 13.75, 14.65, 0.55, B, 'liso', N);
  caja(3.6, 6.4, R, H, B, B + 0.2, 'liso', N);
  const n = 17;
  for (let i = 0; i < n; i++){
    const x = 3.72 + i * 0.152;
    const y1 = x > 5.45 ? 12.85 : 13.75;
    caja(x, x + 0.065, P + 0.4, y1, 0.5, B, 'liso', 0xc9c6ba);
  }
  // glass-block panel at the top right of the slats
  caja(5.5, 6.32, 12.85, 13.75, 0.55, B, 'liso', 0x7d8584);
  ventana('frente', 5.5, 6.32, 12.85, 13.75, 0.55, { vidrio: 0x9fb0ae, marco: 0x8a918f, grosor: 0.04, saliente: 0.03, nx: 5, ny: 5 });
  // meter / intercom boxes
  for (let i = 0; i < 4; i++)
    caja(3.72 + i * 0.32, 3.98 + i * 0.32, P, P + 0.28, 0.4, 0.7, 'metal', 0x4b4d50);
  // floodlight
  caja(4.75, 5.05, 14.2, 14.35, 0.25, 0.55, 'metal', 0x77756f);

  // ---------- Shelves with flowerpots ----------
  caja(3.2, 6.2, 1.12, 1.23, -0.35, 0, 'liso', S);
  caja(13.5, 15.8, 1.12, 1.23, -0.35, 0, 'liso', S);
  caja(5.65, 5.9, 1.23, 1.45, -0.3, -0.05, 'liso', 0x8a6a3a);
  caja(5.6, 5.95, 1.45, 1.8, -0.32, -0.03, 'liso', 0xb7a23a);
  for (const x of [13.95, 14.95]){
    caja(x, x + 0.32, 1.23, 1.52, -0.32, -0.02, 'liso', 0xb0603c);
    caja(x + 0.09, x + 0.23, 1.52, 2.0, -0.24, -0.1, 'liso', 0x55703c);
  }

  // ---------- Roof spouts, downpipe, street plate ----------
  for (const [x, z] of [[1.4, 0], [8.2, 0], [10.5, 0], [14.1, 0.7], [16.9, 0]])
    caja(x, x + 0.24, 14.2, 14.35, z - 0.38, z, 'concreto', 0x8b8780);
  caja(19.45, 19.53, P, 14.3, -0.07, 0, 'metal', 0xc4c6c6);
  caja(19.4, 19.58, 5.0, 5.25, -0.1, 0, 'metal', 0x777a7c);
  pano('frente', 0.4, 0.95, 3.5, 3.72, -0.02, 'liso', 0x4f8f7c);

  // ---------- Rooftop: stair penthouse and chimneys ----------
  caja(3.75, 6.75, R, 15.75, 1.8, 6.5, 'liso', CH);
  ventana('frente', 3.9, 6.6, 15.0, 15.68, 1.8, { vidrio: 0x5c6468, marco: 0x2a2520, nx: 4 });
  caja(3.6, 6.95, 15.75, 15.9, 1.45, 6.8, 'liso', 0x3a2a26);
  inclinado(3.6, 6.95, 15.9, 1.45, 16.2, 6.8, 'liso', 0x4a332d);
  caja(3.6, 6.95, 15.9, 16.2, 6.7, 6.8, 'liso', 0x3a2a26);

  function chimenea(x0, x1, z0, z1, y){
    caja(x0, x1, R, y, z0, z1, 'liso', CH);
    pano('der', z0 + 0.3, z1 - 0.3, y - 0.75, y - 0.25, x1 + 0.01, 'liso', 0x17181a);
    pano('izq', z0 + 0.3, z1 - 0.3, y - 0.75, y - 0.25, x0 - 0.01, 'liso', 0x17181a);
  }
  chimenea(8.9, 10.1, 2.4, 4.0, 17.0);
  chimenea(10.7, 11.8, 6.2, 7.8, 17.0);
  chimenea(8.5, 9.7, 26.5, 28.1, 16.8);

  // ---------- Left side: dark chimney shaft, plinth, windows ----------
  caja(0, 1.2, 0, 15.6, 4.6, 7.0, 'liso', CH);
  caja(0.2, 1.2, 15.6, 16.8, 5.0, 6.6, 'liso', CH);
  cuad([0, 15.6, 4.6], [0, 15.6, 7.0], [0.2, 16.8, 6.6], [0.2, 16.8, 5.0], 'liso', CH);
  cuad([0, 15.6, 4.6], [0.2, 16.8, 5.0], [1.2, 16.8, 5.0], [1.2, 15.6, 4.6], 'liso', CH);
  cuad([0, 15.6, 7.0], [0.2, 16.8, 6.6], [1.2, 16.8, 6.6], [1.2, 15.6, 7.0], 'liso', CH);
  for (let i = 0; i < 3; i++)
    ventana('izq', 4.8 + i * 0.7, 5.35 + i * 0.7, 1.7, 2.2, 0, { vidrio: 0x8d8f88, marco: N, grosor: 0.04, saliente: 0 });

  pano('izq', 0, 4.6, 0, P, X0 - 0.01, 'liso', N);
  pano('izq', 7.0, 14, 0, P, X0 - 0.01, 'liso', N);
  pano('izq', 23, 32.7, 0, P, X0 - 0.01, 'liso', N);
  // low dark terrace wall closing the side court
  caja(X0, 0.5, 0, 1.1, 14, 23, 'liso', N);
  caja(X0, 6.2, 0, 0.5, 14, 23, 'concreto', 0x6d6a66);

  // dark vertical strip of the rear wing
  caja(0.1, X0, 0, R, 26.6, 28.0, 'liso', CH);

  function hueco(cara, a0, a1, s, p, nx, v){
    ventana(cara, a0, a1, s + 0.05, s + VH, p, { vidrio: v, marco: MARCO, nx });
    const e = 0.1;
    if (cara === 'izq') caja(p - e, p, s - 0.05, s + 0.04, a0 - 0.05, a1 + 0.05, 'liso', G);
    else if (cara === 'der') caja(p, p + e, s - 0.05, s + 0.04, a0 - 0.05, a1 + 0.05, 'liso', G);
    else if (cara === 'fondo' && p < 32) caja(a0 - 0.05, a1 + 0.05, s - 0.05, s + 0.04, p, p + e, 'liso', G);
    else if (cara === 'frente') caja(a0 - 0.05, a1 + 0.05, s - 0.05, s + 0.04, p - e, p, 'liso', G);
  }

  for (let k = 0; k < 5; k++){
    const s = P + F * k, v = cortinas[(k * 2 + 1) % 5], u = cortinas[(k + 3) % 5];
    // left side, front block and rear wing
    hueco('izq', 8.6, 10.6, s, X0, 2, v);
    hueco('izq', 11.6, 13.2, s, X0, 2, u);
    hueco('izq', 23.7, 25.9, s, X0, 2, u);
    hueco('izq', 28.8, 31.6, s, X0, 3, v);
    ventana('izq', 27.0, 27.6, s + 0.4, s + 1.2, 0.1, { vidrio: V, marco: N, saliente: 0.04 });
    // left court
    hueco('izq', 15.4, 17.4, s, 6.2, 2, v);
    hueco('izq', 19.2, 21.2, s, 6.2, 2, u);
    hueco('fondo', 1.6, 3.8, s, 14, 2, u);
    hueco('frente', 1.6, 3.8, s, 23, 2, v);
    // right court
    hueco('der', 15.4, 17.4, s, 14, 2, u);
    hueco('der', 19.2, 21.2, s, 14, 2, v);
    hueco('fondo', 15.6, 18.6, s, 14, 3, v);
    hueco('frente', 15.6, 18.6, s, 23, 3, u);
    // rear faces
    hueco('fondo', 15.6, 18.6, s, 26, 3, u);
    hueco('der', 28.0, 30.6, s, 14, 2, v);
    // back facade: windows sit in the wall plane, inside the lot limit
    rejilla(1.0, 13.3, s, s + VH, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0 + 0.05, y1, 32.64, { vidrio: u, marco: MARCO, nx: 2, saliente: 0.05 });
      pano('fondo', a0 + 0.05, a1 - 0.05, y0 + 0.1, y1 - 0.05, 32.7, 'vidrio', u);
    }, { margenX: 0.45, margenY: 0 });
  }
}
