export const medidas = { ancho: 43.2, fondo: 30.9, alto: 21 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 43.2, R = 43.12;
  const LAD = 0x8a4a38, LAD2 = 0x74402f, CON = 0x9c9078, LOSA = 0xb5afa3, NEGRO = 0x2b2927;
  const GRIS = 0x8d8b87, BLANCO = 0xd3d3cf, VID = 0x46545a, ZOC = 0x9d978a;
  const ZF = 1.3;   // ground floor wall plane
  const ZV = 0.48;  // upper window plane
  const bays = [0, 6, 12, 17.7, 23.4, 27.7, 33.1, 38, W];
  const Y2a = 5.05, Y2b = 6.85, Y3a = 8.4, Y3b = 10.0, TOP = 11.3;

  // ---------- main volume ----------
  caja(0, 23.6, 0, 3.45, 1.4, 14, 'concreto', CON);
  caja(27.7, 38, 0, 3.45, 1.4, 14, 'concreto', CON);
  caja(23.6, 27.7, 0, 3.45, 4, 14, 'concreto', CON);
  caja(0, 37.9, 3.45, 11.2, 0.5, 14, 'concreto', CON);
  caja(37.9, R, 0, 7.05, 1.4, 14, 'concreto', CON);
  caja(37.9, R, 7.05, 11.2, 0.5, 14, 'concreto', CON);

  // ---------- upper facade: brick bands and piers ----------
  caja(0, 38, 3.55, Y2a, 0, 0.5, 'ladrillo', LAD);
  caja(0, 38, Y2b, Y3a, 0, 0.5, 'ladrillo', LAD);
  caja(38, W, 7.1, Y3a, 0, 0.5, 'ladrillo', LAD);
  caja(0, 23.4, Y3b, TOP, 0, 0.5, 'ladrillo', LAD);
  caja(23.4, W, Y3b, TOP - 0.1, 0, 0.5, 'ladrillo', LAD);
  caja(0, 23.4, TOP, TOP + 0.09, -0.06, 0.56, 'concreto', NEGRO);
  caja(23.4, W, TOP - 0.1, TOP - 0.01, -0.06, 0.56, 'concreto', NEGRO);
  // projecting slabs over the recessed ground floor and the gate
  caja(0, 38, 3.4, 3.55, -0.05, 1.42, 'concreto', LOSA);
  caja(38, W, 6.96, 7.1, -0.05, 1.42, 'concreto', LOSA);
  // brick return beside the gate
  caja(37.55, 38, 3.55, 7.1, 0, 1.42, 'ladrillo', LAD);
  // continuous dark sills
  caja(0, 38, Y2a - 0.05, Y2a + 0.04, -0.08, 0.5, 'concreto', 0x45423c);
  caja(0, W, Y3a - 0.05, Y3a + 0.04, -0.08, 0.5, 'concreto', 0x45423c);

  function hueco(i, piso){
    const ult = piso === 2 ? 7 : 8;
    const l = bays[i] + (i === 0 ? 0.55 : 0.2);
    const r = bays[i + 1] - (i === ult - 1 ? 0.45 : 0.2);
    return [l, r];
  }
  for (let piso = 2; piso <= 3; piso++){
    const n = piso === 2 ? 7 : 8;
    const y0 = piso === 2 ? Y2a : Y3a, y1 = piso === 2 ? Y2b : Y3b;
    let prev = 0;
    for (let i = 0; i < n; i++){
      const h = hueco(i, piso);
      caja(prev, h[0], y0, y1, 0, 0.5, 'ladrillo', LAD);
      caja(h[0] - 0.05, h[1] + 0.05, y1 - 0.1, y1 + 0.02, -0.05, 0.5, 'concreto', LOSA);
      prev = h[1];
    }
    caja(prev, n === 7 ? 38 : W, y0, y1, 0, 0.5, 'ladrillo', LAD);
  }

  // second floor windows
  for (let i = 0; i < 7; i++){
    const h = hueco(i, 2), a = h[0], b = h[1], w = b - a;
    const y0 = Y2a + 0.04, y1 = Y2b - 0.1;
    if (i === 4){
      pano('frente', a, b, y0, y1, ZV, 'liso', 0x24272a);
      for (let k = 0; k < 11; k++){
        const y = y0 + 0.06 + k * 0.15;
        caja(a, b, y, y + 0.08, 0.3, 0.4, 'metal', 0xd2d2cd);
      }
      for (const f of [0, 0.5, 1]){
        const x = a + 0.03 + f * (w - 0.06);
        caja(x - 0.03, x + 0.03, y0, y1, 0.27, 0.5, 'metal', 0xc4c4bf);
      }
    } else {
      const s = i < 4 ? 0.1 : 0.03, m = a + w * 0.5;
      const op = {vidrio: VID, marco: BLANCO, grosor: 0.06};
      if (i < 4) ventana('frente', a, a + w * s, y0, y1, ZV, op);
      const l = i < 4 ? a + w * s : a;
      const op2 = {vidrio: i === 5 ? 0x7d868a : VID, marco: i < 4 ? BLANCO : GRIS, grosor: 0.05};
      ventana('frente', l, m, y0, y1, ZV, op2);
      ventana('frente', m, b - w * 0.1, y0, y1, ZV, op2);
      ventana('frente', b - w * 0.1, b, y0, y1, ZV, op);
      if (i === 6) pano('frente', m + 0.07, b - w * 0.1 - 0.07, y0 + 0.07, y1 - 0.07, ZV - 0.04, 'liso', 0xb7a688);
    }
  }

  // third floor windows, with dark ventilation louvres
  function persiana(a, b, y0, y1){
    pano('frente', a, b, y0, y1, ZV - 0.03, 'liso', 0x17191b);
    const n = 4, d = (y1 - y0) / n;
    for (let k = 0; k < n; k++)
      caja(a, b, y0 + k * d + 0.03, y0 + k * d + 0.07, ZV - 0.09, ZV, 'metal', 0x4b4c4b);
    const m = (a + b) / 2;
    caja(m - 0.025, m + 0.025, y0, y1, ZV - 0.11, ZV, 'metal', GRIS);
  }
  const lou = [[0, 1], [2, 2], [0, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]]; // 1 low, 2 high
  for (let i = 0; i < 8; i++){
    const h = hueco(i, 3), a = h[0], b = h[1], w = b - a;
    const y0 = Y3a + 0.04, y1 = Y3b - 0.1;
    const xs = [a, a + w * 0.1, a + w * 0.5, a + w * 0.9, b];
    for (let k = 0; k < 4; k++){
      const centro = k === 1 || k === 2;
      ventana('frente', xs[k], xs[k + 1], y0, y1, ZV,
        {vidrio: centro ? 0x737b7f : 0x59646a, marco: GRIS, grosor: 0.045});
      if (centro){
        const t = lou[i][k - 1];
        if (t === 1) persiana(xs[k] + 0.05, xs[k + 1] - 0.05, y0 + 0.05, y0 + 0.6);
        if (t === 2) persiana(xs[k] + 0.05, xs[k + 1] - 0.05, y1 - 0.65, y1 - 0.05);
      }
    }
  }

  // ---------- ground floor ----------
  const G = 3.4;
  // left brick section with the electrical room door
  caja(0, 6.1, 0, G, ZF, 1.42, 'ladrillo', LAD2);
  caja(0, 6.1, 0, 0.3, ZF - 0.05, 1.42, 'concreto', ZOC);
  caja(3.0, 5.2, 0.3, 2.9, ZF - 0.06, 1.4, 'metal', 0x85857f);
  for (let d = 0; d < 2; d++){
    const x = 3.1 + d * 1.03;
    for (let k = 0; k < 12; k++)
      caja(x + 0.08, x + 0.89, 0.5 + k * 0.19, 0.57 + k * 0.19, ZF - 0.1, ZF, 'metal', 0x6b6c68);
  }
  cuad([3.3, 2.0, 1.18], [3.9, 2.0, 1.18], [3.62, 2.5, 1.18], [3.58, 2.5, 1.18], 'liso', 0xe0b526);
  caja(1.75, 1.82, 0, G, ZF - 0.07, ZF, 'metal', 0x3f3b37);
  caja(2.2, 2.55, 1.7, 2.1, ZF - 0.12, ZF, 'metal', 0x5d5049);

  // shopfronts
  caja(6.1, 17.8, 0, 0.55, ZF - 0.06, 1.42, 'concreto', ZOC);
  caja(6.1, 17.8, 3.25, G, ZF, 1.42, 'metal', 0x77736b);
  for (const p of [[6.1, 6.35], [11.8, 12.2], [17.5, 17.9]])
    caja(p[0], p[1], 0.3, G, ZF - 0.05, 1.42, 'concreto', 0x9b958d);
  ventana('frente', 6.35, 11.8, 0.55, 3.25, ZF + 0.05, {vidrio: 0x414b4c, marco: 0x8f8d87, nx: 2, ny: 1});
  ventana('frente', 12.2, 17.5, 0.55, 3.25, ZF + 0.05, {vidrio: 0x6c7c7d, marco: 0x8f8d87, nx: 2, ny: 1});

  // double glazed door
  caja(17.9, 20, 0, 0.42, ZF - 0.1, 1.42, 'concreto', ZOC);
  caja(17.9, 20, 0, 0.2, ZF - 0.4, ZF, 'concreto', ZOC);
  ventana('frente', 17.9, 20, 3.0, 3.4, ZF + 0.05, {vidrio: 0x3f4547, marco: 0xa5a29b});
  ventana('frente', 17.9, 18.95, 0.42, 3.0, ZF + 0.05, {vidrio: 0x7e9092, marco: 0xb2afa8, grosor: 0.13});
  ventana('frente', 18.95, 20, 0.42, 3.0, ZF + 0.05, {vidrio: 0x7e9092, marco: 0xb2afa8, grosor: 0.13});
  caja(18.84, 18.88, 1.3, 1.8, ZF - 0.07, ZF + 0.05, 'metal', 0xc8c8c4);
  caja(19.02, 19.06, 1.3, 1.8, ZF - 0.07, ZF + 0.05, 'metal', 0xc8c8c4);

  // brick wall with murals
  caja(20, 23.6, 0, G, ZF, 1.42, 'ladrillo', LAD2);
  caja(20, 23.6, 0, 0.45, ZF - 0.06, 1.42, 'concreto', ZOC);

  // recessed entrance porch
  caja(23.6, 27.7, 0, 0.5, 1.7, 4, 'concreto', 0x837b70);
  caja(23.3, 27.9, 0, 0.17, 0.85, 1.7, 'concreto', ZOC);
  caja(23.6, 27.7, 0.17, 0.34, 1.3, 1.7, 'concreto', 0x8d867b);
  pano('frente', 23.6, 27.7, 0.5, 3.4, 3.98, 'ladrillo', 0x57342b);
  pano('der', 1.42, 4, 0.5, 3.4, 23.62, 'ladrillo', 0x67392c);
  pano('izq', 1.42, 4, 0.5, 3.4, 27.68, 'ladrillo', 0x4a2d27);
  caja(23.75, 25.7, 0.5, 3.2, 3.88, 4, 'metal', 0xb9482b);
  rejilla(23.85, 25.6, 0.65, 3.1, 2, 4, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 3.87, {vidrio: 0x3b6880, marco: 0xc4512f, grosor: 0.05, saliente: 0.03});
  }, {margenX: 0.06, margenY: 0.04});
  caja(25.8, 26.9, 0.5, 3.2, 3.9, 4, 'metal', 0x2b4a68);
  ventana('frente', 25.9, 26.8, 1.5, 3.05, 3.89, {vidrio: 0x34505f, marco: 0x2b4a68, nx: 2, ny: 2, saliente: 0.03});

  // rendered mural panels
  caja(27.7, 38, 0, G, ZF, 1.42, 'ladrillo', LAD2);
  caja(27.9, 33, 0.85, 3.35, ZF - 0.03, ZF, 'concreto', 0xb09c74);
  caja(33.3, 37.1, 0.85, 3.35, ZF - 0.03, ZF, 'concreto', 0xb09c74);
  caja(27.7, 32, 0, 0.22, ZF - 0.3, ZF, 'concreto', ZOC);

  // gate bay
  caja(38, R, 0, 7, ZF, 1.42, 'ladrillo', LAD2);
  caja(38.5, 42.8, 0.05, 6, ZF - 0.05, 1.4, 'metal', 0x8b8d8b);
  for (let k = 0; k <= 16; k++){
    const x = 38.5 + k * 0.266;
    caja(x, x + 0.045, 0.05, 6, ZF - 0.09, ZF, 'metal', k % 8 === 0 ? 0x5f6260 : 0x9da09d);
  }
  caja(38.9, 41, 2.5, 2.56, ZF - 0.1, ZF, 'metal', 0x656866);

  // ---------- graffiti ----------
  function poli(pts, z, col){
    for (let k = 1; k + 2 < pts.length; k += 2){
      const q = [pts[0], pts[k], pts[k + 1], pts[k + 2]].map(p => [p[0], p[1], z]);
      cuad(q[0], q[1], q[2], q[3], 'liso', col);
    }
  }
  // green alien
  poli([[21.35, 0.55], [21.75, 1.0], [22.1, 1.9], [21.95, 2.5], [21.4, 2.75], [20.8, 2.55], [20.5, 2.0], [20.95, 1.0]], ZF - 0.03, 0x8fb08c);
  poli([[20.7, 1.95], [21.2, 1.75], [21.25, 1.9], [20.75, 2.2]], ZF - 0.05, 0x3d4366);
  poli([[21.4, 1.75], [21.95, 2.0], [21.9, 2.25], [21.4, 1.92]], ZF - 0.05, 0x3d4366);
  // purple wolf
  poli([[22.6, 0.65], [23.45, 0.7], [23.55, 1.5], [23.4, 2.3], [22.9, 2.45], [22.4, 2.3], [22.2, 1.7], [22.3, 1.1]], ZF - 0.035, 0x92739c);
  poli([[22.3, 2.1], [22.7, 2.4], [22.35, 2.95], [22.15, 2.9]], ZF - 0.03, 0x80628c);
  poli([[23.1, 2.35], [23.5, 2.2], [23.55, 2.95], [23.4, 2.95]], ZF - 0.03, 0x80628c);
  poli([[22.65, 1.8], [22.95, 1.75], [22.95, 2.0], [22.7, 2.05]], ZF - 0.055, 0xe3dcb4);
  poli([[23.1, 1.75], [23.4, 1.8], [23.35, 2.05], [23.1, 2.0]], ZF - 0.055, 0xe3dcb4);
  poli([[22.8, 0.8], [23.4, 0.85], [23.4, 1.2], [22.9, 1.05]], ZF - 0.055, 0xe8e6dc);
  // throw-ups painted over the shop glass
  function bomba(x0, x1, y0, y1, borde, relleno, n){
    const d = (x1 - x0) / n;
    for (let k = 0; k < n; k++){
      const a = x0 + k * d, s = k % 2 ? 0.14 : 0, e = 0.05;
      const f = g => [[a + g, y0 + s + g], [a + d * 0.9 - g, y0 + 0.1 + g], [a + d - g, y1 - s - g], [a + d * 0.15 + g, y1 - 0.1 - g]];
      poli(f(0), ZF - 0.03, borde);
      poli(f(e), ZF - 0.045, relleno);
    }
  }
  bomba(6.7, 8.6, 0.75, 1.95, 0x1f2022, 0x9a9b98, 4);
  bomba(8.8, 11.5, 0.7, 2.1, 0xc9ccd6, 0x23252b, 5);
  bomba(12.5, 16.2, 0.9, 2.2, 0x4c3a78, 0xc9bfd6, 5);
  poli([[16.7, 0.8], [17.3, 0.95], [17.4, 1.6], [16.9, 2.0], [16.4, 1.7], [16.35, 1.1]], ZF - 0.03, 0x7a6a2c);
  bomba(18.1, 18.75, 0.75, 2.0, 0x2a2b2d, 0xc6c9c9, 2);
  bomba(19.15, 19.8, 0.85, 2.0, 0xe2e4e4, 0x1e2024, 2);
  // the two large mural pieces
  const c1 = [0x3a3546, 0x5f8a5c, 0x40364e, 0x6e5a8a, 0x35313c, 0xa8775a];
  const c2 = [0x26302f, 0x3f6656, 0x2b3035, 0x4a7560, 0x27292e, 0x45604f];
  for (let k = 0; k < 6; k++){
    const a = 28.3 + k * 0.7, b = 33.6 + k * 0.52, s = k % 2 ? 0.35 : 0;
    poli([[a, 1.0 + s], [a + 0.5, 0.95], [a + 0.85, 2.3 - s], [a + 0.2, 2.65 - s]], ZF - 0.05 - (k % 2) * 0.012, c1[k]);
    poli([[b, 1.05], [b + 0.45, 1.0 + s], [b + 0.62, 2.7 - s], [b + 0.05, 2.45]], ZF - 0.05 - (k % 2) * 0.012, c2[k]);
  }
  // white bird
  poli([[37.35, 0.8], [38.0, 0.8], [38.1, 1.6], [37.95, 2.3], [37.6, 2.4], [37.35, 2.1]], ZF - 0.03, 0xd9d8cf);
  poli([[37.05, 1.55], [37.45, 1.6], [37.5, 1.85], [37.35, 1.85]], ZF - 0.045, 0xd9a53a);
  aviso('frente', 38.75, 40.6, 0.5, 2.2, ZF - 0.11, '1HAD', {fondo: 0x8b8d8b, tinta: 0xf0f0ec});
  bomba(38.8, 41.4, 2.7, 3.8, 0x23261f, 0x6d7a45, 5);
  bomba(41.1, 42.6, 0.6, 2.2, 0x6d5a94, 0xb7b3c4, 3);

  // ---------- main roof, gabled front to back ----------
  inclinado(0, R, 11.2, 0.5, 12.9, 7, 'metal', 0x77746c);
  inclinado(0, R, 12.9, 7, 11.6, 14, 'metal', 0x706d66);
  for (const x of [0.01, R])
    cuad([x, 11.15, 0.5], [x, 12.98, 7], [x, 11.7, 14], [x, 11.15, 14], 'concreto', CON);
  pano('fondo', 0, R, 11.15, 11.65, 14, 'concreto', CON);
  for (let k = 0; k < 7; k++){
    const x = 3 + k * 5.8;
    inclinado(x, x + 1, 11.93, 3, 12.72, 6, 'liso', 0xb9bcb2);
  }
  // tall metal flue
  caja(12.3, 12.75, 11.2, 20.8, 8.8, 9.25, 'metal', 0xa9abab);
  caja(12.15, 12.9, 20.8, 21, 8.65, 9.4, 'metal', 0x8b8d8d);
  for (const y of [14.5, 17.6]) caja(12.26, 12.79, y, y + 0.08, 8.76, 9.29, 'metal', 0x858787);

  // ---------- right party wall: painted mural ----------
  pano('der', 1.6, 14, 0.3, 4.1, 43.14, 'liso', 0x5f7f9e);
  pano('der', 1.6, 14, 4.1, 4.75, 43.14, 'liso', 0x24221f);
  aviso('der', 2.6, 8.4, 4.95, 6.7, 43.15, 'JAGUARES', {fondo: CON, tinta: 0xeeeeea});
  aviso('der', 9.2, 12.8, 4.95, 6.3, 43.15, 'CWS', {fondo: CON, tinta: 0xeeeeea});
  for (let k = 0; k < 9; k++){
    const z = 2 + k * 1.3, s = k % 2 ? 0.5 : 0;
    cuad([43.16, 0.9 + s, z], [43.16, 0.8, z + 1], [43.16, 3.3 - s, z + 1.2], [43.16, 3.7 - s, z + 0.2],
      'liso', k % 3 === 0 ? 0xb4713e : (k % 3 === 1 ? 0x25262e : 0x39404f));
  }

  // ---------- middle shed, open to the right above a low wall ----------
  caja(0, 39.5, 0, 8.6, 14, 22, 'concreto', 0x4a4741);
  caja(39.5, R, 0, 5.2, 14, 22, 'concreto', CON);
  baranda('der', 14, 22, 5.2, 43.05, {alto: 0.7, color: 0x3a3835, cada: 0.5});
  inclinado(0, R, 8.8, 14, 10.2, 18, 'metal', 0x6e6a62);
  inclinado(0, R, 10.2, 18, 8.8, 22, 'metal', 0x67635c);
  for (const x of [0.01, 39.5])
    cuad([x, 8.55, 14], [x, 10.18, 18], [x, 8.78, 22], [x, 8.55, 22], 'metal', 0x5b5852);
  // roof truss on the open side
  cuad([43.05, 8.5, 14], [43.05, 9.9, 18], [43.05, 10.18, 18], [43.05, 8.78, 14], 'metal', 0x4c4944);
  cuad([43.05, 9.9, 18], [43.05, 8.5, 22], [43.05, 8.78, 22], [43.05, 10.18, 18], 'metal', 0x4c4944);
  caja(42.85, 43.08, 5.2, 8.8, 14, 14.25, 'metal', 0x4c4944);
  caja(42.85, 43.08, 5.2, 8.8, 21.75, 22, 'metal', 0x4c4944);
  for (let k = 0; k < 7; k++){
    const x = 2.5 + k * 5.8;
    inclinado(x, x + 1.1, 9.19, 15, 10.07, 17.5, 'liso', 0xc2c3b8);
  }

  // ---------- rear volume ----------
  const B = 30.8;
  caja(0, R, 0, 9.5, 22, B, 'concreto', CON);
  inclinado(0, R, 9.6, 22, 10.9, 27, 'metal', 0x78746b);
  inclinado(0, R, 10.9, 27, 9.5, B, 'metal', 0x706c64);
  for (const x of [0.01, R])
    cuad([x, 9.45, 22], [x, 9.6, 22], [x, 10.9, 27], [x, 9.45, B], 'concreto', CON);
  pano('frente', 0, R, 9.45, 9.6, 22, 'concreto', CON);
  pano('der', 27, B, 0, 8.2, 43.15, 'ladrillo', 0x94543d);
  pano('der', 27, B, 8.2, 9.45, 43.15, 'metal', 0x8f918d);
  // plausible industrial rear elevation
  rejilla(1, 42, 5.8, 7.8, 8, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, B, {vidrio: 0x55605f, marco: 0x6d6c67, nx: 4, ny: 2, saliente: 0.05});
  }, {margenX: 0.7, margenY: 0});
  caja(18, 22, 0, 4.2, B - 0.1, B + 0.06, 'metal', 0x7d807e);
  caja(27, 28.1, 0, 2.3, B - 0.1, B + 0.06, 'metal', 0x5e6260);
}
