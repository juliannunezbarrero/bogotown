export const medidas = { ancho: 40, fondo: 18.7, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c1f, BLANCO = 0xd9d8d3, CREMA = 0xcfc6b4, LAD = 0xa8744f, GRANATE = 0x5e2620;
  const rnd = (a, b) => { const v = (a * 37 + b * 61 + a * b * 13 + 17) % 101; return v / 101; };

  // ---------- CORNER BUILDING: volumes ----------
  const X0 = 0.7, Z0 = 0.6, XS = 12.15, Z1 = 3.6, XG = 22.4;
  caja(X0, XS, 0, 6.95, Z0, 10.05, 'liso', BLANCO);
  caja(XS, XG, 0, 6.95, Z1, 10.1, 'liso', CREMA);
  // rear low body
  caja(6.05, 25.6, 0, 6.6, 10.1, 18.65, 'concreto', 0x8f8b84);
  techo(6.05, 25.6, 10.1, 18.65, 6.63, 'concreto', 0x6f6d69);

  // rolled black roof edge, swept along the outline
  const perfil = [[0, 5.45], [0.3, 5.5], [0.33, 5.8], [0.5, 5.95], [0.6, 6.2], [0.58, 6.5], [0.42, 6.75], [0.22, 6.82], [0.2, 7.15], [0, 7.2]];
  const ruta = o => [[X0 - o, 10.05], [X0 - o, Z0 - o], [XS + o, Z0 - o], [XS + o, Z1 - o], [XG, Z1 - o]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const [oa, ya] = perfil[i], [ob, yb] = perfil[i + 1];
    const a = ruta(oa), b = ruta(ob);
    const col = i === 4 ? 0x2b2b2e : (i % 2 ? 0x1d1d20 : 0x232326);
    for (let k = 0; k < 4; k++) {
      cuad([a[k][0], ya, a[k][1]], [a[k + 1][0], ya, a[k + 1][1]], [b[k + 1][0], yb, b[k + 1][1]], [b[k][0], yb, b[k][1]], 'liso', col);
    }
    cuad([XG, ya, Z1], [XG, ya, Z1 - oa], [XG, yb, Z1 - ob], [XG, yb, Z1], 'liso', 0x4b4742);
    cuad([X0, ya, 10.05], [X0 - oa, ya, 10.05], [X0 - ob, yb, 10.05], [X0, yb, 10.05], 'liso', NEGRO);
  }
  caja(X0, XS, 6.9, 7.2, Z0, 10.05, 'liso', 0x2a2a2c);
  caja(XS, XG, 6.9, 7.2, Z1, 10.1, 'liso', 0x2a2a2c);

  // arch on a front wall
  const arco = (cx, w, y0, ys, p, mat, color) => {
    const r = w / 2, n = 10;
    pano('frente', cx - r, cx + r, y0, ys, p, mat, color);
    for (let i = 0; i < n; i += 2) {
      const q = t => [cx - r * Math.cos(Math.PI * t / n), ys + r * Math.sin(Math.PI * t / n), p];
      cuad([cx, ys, p], q(i), q(i + 1), q(i + 2), mat, color);
    }
  };
  const pilar = (xa, xb, z) => {
    caja(xa, xb, 0, 5.5, z - 0.28, z, 'ladrillo', LAD);
    caja(xa - 0.06, xb + 0.06, 2.85, 3.05, z - 0.34, z, 'ladrillo', 0x8d5d40);
    caja(xa - 0.06, xb + 0.06, 5.2, 5.48, z - 0.34, z, 'ladrillo', 0x8d5d40);
  };
  const cartel = (a, b, y0, y1, p, k) => {
    pano('frente', a, b, y0, y1, p, 'liso', [0xd5d5d2, 0xb9b9b8, 0xc8c7c3][k % 3]);
    const w = b - a, h = y1 - y0;
    pano('frente', a + w * 0.3, b - w * 0.3, y0 + h * 0.45, y1 - h * 0.16, p - 0.01, 'liso', 0x77777a);
    pano('frente', a + w * 0.16, b - w * 0.16, y0 + h * 0.14, y0 + h * 0.45, p - 0.01, 'liso', 0x3c3c40);
  };

  // ---------- CORNER BUILDING: street front ----------
  // bay 0: bricked-up window
  const B = [[1.4, 4.5], [5.2, 8.0], [8.7, 11.45]];
  pano('frente', 1.4, 4.5, 0, 5.45, Z0 - 0.02, 'liso', GRANATE);
  pano('frente', 1.4, 4.5, 3.1, 5.45, Z0 - 0.03, 'liso', CREMA);
  pano('frente', 1.7, 4.2, 3.15, 5.2, Z0 - 0.05, 'ladrillo', 0x9b7657);
  caja(1.65, 1.75, 3.1, 5.25, Z0 - 0.1, Z0, 'liso', 0x3a2c25);
  caja(4.15, 4.25, 3.1, 5.25, Z0 - 0.1, Z0, 'liso', 0x3a2c25);
  caja(1.65, 4.25, 5.17, 5.27, Z0 - 0.1, Z0, 'liso', 0x3a2c25);
  pano('frente', 1.6, 4.3, 0.5, 2.6, Z0 - 0.05, 'liso', 0xb9b09c);
  for (let i = 0; i < 3; i++) cartel(2.15 + i * 0.7, 2.75 + i * 0.7, 0.9, 1.95, Z0 - 0.07, i);
  // bays 1 and 2: big arches
  for (let i = 1; i < 3; i++) {
    const [a, b] = B[i], c = (a + b) / 2;
    pano('frente', a, b, 0, 5.45, Z0 - 0.02, 'liso', i === 1 ? GRANATE : CREMA);
    pano('frente', a, b, 3.0, 5.45, Z0 - 0.03, 'liso', BLANCO);
    arco(c, 2.5, 3.05, 4.02, Z0 - 0.05, 'liso', 0x4a332a);
    arco(c, 2.3, 3.05, 4.02, Z0 - 0.07, 'liso', 0x8b705c);
    caja(c - 0.04, c + 0.04, 3.05, 5.15, Z0 - 0.11, Z0, 'liso', 0x5a4236);
    pano('frente', a + 0.15, b - 0.15, 0.3, 2.65, Z0 - 0.05, 'liso', i === 1 ? 0xc3c0b8 : 0xa89c86);
  }
  aviso('frente', 5.5, 7.7, 0.8, 2.2, Z0 - 0.08, 'CJAS', {fondo: 0xc3c0b8, tinta: 0x3f7a62});
  for (let i = 0; i < 8; i++) {
    const t0 = Math.PI * i / 4, t1 = Math.PI * (i + 1) / 4;
    if (i % 2 === 0) {
      const t2 = Math.PI * (i + 2) / 4;
      const q = t => [10.5 + 0.48 * Math.cos(t), 3.95 + 0.48 * Math.sin(t), Z0 - 0.13];
      cuad([10.5, 3.95, Z0 - 0.13], q(t0), q(t1), q(t2), 'liso', 0xa3262a);
    }
  }
  // dark canopy line between floors
  caja(1.4, 11.45, 2.78, 3.0, Z0 - 0.25, Z0, 'liso', 0x2a2523);
  pilar(0.7, 1.4, Z0); pilar(4.5, 5.2, Z0); pilar(8.0, 8.7, Z0); pilar(11.45, 12.15, Z0);
  // return wall at the step
  pano('der', Z0, Z1, 0, 2.9, XS + 0.02, 'liso', 0xa89c86);
  pano('der', Z0, Z1, 2.9, 5.45, XS + 0.02, 'liso', CREMA);

  // bay 3: yellow sale sign and posters
  pano('frente', 12.9, 16.6, 0, 2.8, Z1 - 0.03, 'liso', 0x25231f);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++)
    if (!(i === 2 && j === 0)) cartel(13.05 + i * 0.88, 13.8 + i * 0.88, 0.35 + j * 1.15, 1.42 + j * 1.15, Z1 - 0.05, i + j);
  arco(14.75, 2.6, 3.05, 4.0, Z1 - 0.03, 'liso', 0xb3a48c);
  aviso('frente', 13.85, 15.65, 3.5, 4.5, Z1 - 0.07, 'VENDO 314 307 0643', {fondo: 0xe3d533, tinta: 0x1c1c1c});
  // bay 4: twin blind arches, graffiti below
  for (const c of [18.45, 20.55]) {
    arco(c, 1.96, 3.1, 4.2, Z1 - 0.03, 'liso', 0xe2ddd2);
    arco(c, 1.68, 3.1, 4.2, Z1 - 0.05, 'liso', 0xa39780);
  }
  pano('frente', 17.35, 21.65, 0, 2.4, Z1 - 0.03, 'liso', 0xaaa28d);
  aviso('frente', 17.5, 21.4, 1.5, 2.3, Z1 - 0.05, 'ENDER', {fondo: 0xb5ad99, tinta: 0x34343a});
  aviso('frente', 17.5, 21.4, 0.4, 1.45, Z1 - 0.05, 'DYE', {fondo: 0xb5ad99, tinta: 0x55575c});
  caja(12.85, 21.7, 2.45, 3.0, Z1 - 0.14, Z1, 'liso', 0xd6d1c8);
  pilar(12.16, 12.72, Z1); pilar(16.6, 17.3, Z1); pilar(21.64, 22.34, Z1);

  // ---------- CORNER BUILDING: left side ----------
  const pl = X0;
  pano('izq', 1.2, 3.8, 0, 4.35, pl - 0.02, 'liso', GRANATE);
  pano('izq', 1.3, 3.5, 4.4, 5.3, pl - 0.03, 'liso', 0xc6c5c0);
  caja(pl - 0.28, pl, 0, 5.5, Z0, 1.25, 'ladrillo', LAD);
  caja(pl - 0.34, pl, 2.85, 3.05, Z0, 1.3, 'ladrillo', 0x8d5d40);
  caja(pl - 0.34, pl, 5.2, 5.48, Z0, 1.3, 'ladrillo', 0x8d5d40);
  for (const z of [3.8, 6.95, 9.65]) {
    caja(pl - 0.24, pl, 0, 5.5, z - 0.22, z + 0.36, 'ladrillo', 0xdcdbd6);
    caja(pl - 0.32, pl, 5.25, 5.48, z - 0.3, z + 0.4, 'liso', 0xe2e1dc);
    caja(pl - 0.32, pl, 2.85, 3.05, z - 0.3, z + 0.4, 'liso', 0xe2e1dc);
  }
  caja(pl - 0.08, pl, 2.9, 3.02, 1.25, 9.7, 'liso', 0xcac9c4);
  ventana('izq', 7.85, 9.2, 3.65, 4.8, pl, {vidrio: 0x23262a, marco: 0x1b1b1c});
  ventana('izq', 7.4, 9.4, 0.1, 2.55, pl, {vidrio: 0x40352f, marco: 0x2b211c, nx: 3});
  aviso('izq', 7.55, 9.25, 0.6, 1.95, pl - 0.09, 'UOZ', {fondo: 0x7a706a, tinta: 0xe4e4e6});
  ventana('izq', 4.6, 5.9, 0, 2.7, pl, {vidrio: 0x26282b, marco: 0x1b1b1c, nx: 2});
  aviso('izq', 4.95, 5.85, 3.6, 4.35, pl - 0.04, 'VENDO 314 307 0643', {fondo: 0xe3d533, tinta: 0x1c1c1c});
  pano('izq', 6.0, 6.65, 0.4, 2.0, pl - 0.03, 'liso', 0x6d7577);
  ventana('izq', 1.65, 3.05, 0, 2.75, pl, {vidrio: 0x24272a, marco: 0x1b1b1c, nx: 2});
  aviso('izq', 1.35, 3.5, 0.5, 1.75, pl - 0.09, 'SKOE', {fondo: 0x3a2b27, tinta: 0xd18a3c});

  // ---------- GLASS BUILDING: volumes ----------
  const P = 4.0, W = 1.6, XT = 25.6, H = 12.5, LOW = 7.6;
  caja(XG, XT, 0, LOW, P, 10.1, 'liso', 0x25272b);
  techo(XG, XT, P, 10.1, LOW + 0.02, 'concreto', 0x55565a);
  caja(XT, 40, 0, H, P, 18.6, 'liso', 0x2b2e33);
  techo(XT, 40, P, 18.6, H + 0.02, 'concreto', 0x515256);
  // vaulted roof over the seven central bays
  const XA = XT + W, XB = 40 - W, XM = (XA + XB) / 2, R = (XB - XA) / 2;
  const alt = x => H + 0.95 * (1 - Math.pow((x - XM) / R, 2));
  for (let i = 0; i < 14; i++) {
    const a = XA + i * W / 2, b = a + W / 2, ya = alt(a), yb = alt(b);
    cuad([a, ya + 0.06, P - 0.14], [b, yb + 0.06, P - 0.14], [b, yb + 0.06, 18.6], [a, ya + 0.06, 18.6], 'metal', 0x3a3c40);
    cuad([a, H, 18.6], [b, H, 18.6], [b, yb + 0.06, 18.6], [a, ya + 0.06, 18.6], 'liso', 0x2b2e33);
    cuad([a, ya - 0.06, P - 0.14], [b, yb - 0.06, P - 0.14], [b, yb + 0.06, P - 0.14], [a, ya + 0.06, P - 0.14], 'metal', 0x17181b);
    cuad([a, H - 0.02, P - 0.04], [b, H - 0.02, P - 0.04], [b, yb, P - 0.04], [a, ya, P - 0.04], 'vidrio', i % 4 < 2 ? 0x35404f : 0x3d4857);
  }
  caja(XT, XA, H - 0.05, H + 0.07, P - 0.14, P, 'metal', 0x17181b);
  caja(XB, 40, H - 0.05, H + 0.07, P - 0.14, P, 'metal', 0x17181b);

  // ---------- GLASS BUILDING: curtain wall ----------
  const filas = [3.0, 3.4, 4.15, 6.1, 6.5, 7.1, 8.9, 9.3, 11.0, 11.6, 12.5];
  const tonos = [0x3a2926, 0x20242b, 0x1d232c, 0x2a313b, 0x28303c, 0x26334a, 0x333b46, 0x34415a, 0x475059, 0x35404f];
  const MAR = 0x50545a;
  const lamas = (a, b, y0, y1) => {
    pano('frente', a, b, y0, y1, P - 0.05, 'liso', 0x17181a);
    const n = Math.max(2, Math.round((y1 - y0) / 0.28));
    for (let k = 1; k < n; k++) {
      const y = y0 + (y1 - y0) * k / n;
      caja(a, b, y - 0.018, y + 0.018, P - 0.09, P, 'metal', 0x3b3d41);
    }
  };
  for (let c = 0; c < 9; c++) {
    const a = XT + c * W, b = a + W;
    for (let r = 0; r < 10; r++) {
      if (c === 0 && r === 7) { lamas(a, b, filas[r], filas[r + 1]); continue; }
      let t = tonos[r];
      const v = rnd(c + 1, r + 2);
      if (v > 0.6) t += 0x060708; else if (v < 0.25) t -= 0x040404;
      if (r === 8 && c > 4) t = 0x5c666b;
      pano('frente', a, b, filas[r], filas[r + 1], P - 0.04, 'vidrio', t);
    }
  }
  const lowF = [3.0, 3.4, 4.15, 6.1, 6.5, 7.1, LOW];
  for (let c = 0; c < 2; c++) for (let r = 0; r < 6; r++) {
    const a = XG + c * W, b = a + W;
    if ((c === 1 && r >= 4) || (c === 0 && r === 2) || (c === 1 && r === 1)) lamas(a, b, lowF[r], lowF[r + 1]);
    else pano('frente', a, b, lowF[r], lowF[r + 1], P - 0.04, 'vidrio', tonos[r] + (c ? 0x040404 : 0));
  }
  // peeling panel on the lower left
  for (let k = 0; k < 12; k++) {
    const x = XG + 0.2 + rnd(k, 3) * 0.95, y = 4.25 + k * 0.15;
    pano('frente', x, x + 0.18 + rnd(k, 8) * 0.22, y, y + 0.1, P - 0.1, 'liso', 0xb7b5ac);
  }
  for (let k = 0; k < 4; k++) pano('frente', XG + 0.15 + k * 0.35, XG + 0.4 + k * 0.35, 3.5 + rnd(k, 5) * 0.2, 3.85 + rnd(k, 7) * 0.2, P - 0.06, 'liso', 0x77766c);
  pano('frente', 38.75, 39.7, 3.5, 3.85, P - 0.06, 'liso', 0x6e7064);

  // mullions
  for (let c = 0; c <= 9; c++) {
    const x = Math.min(XT + c * W, 39.97), top = c > 0 && c < 9 ? alt(XT + c * W) : H;
    caja(x - 0.03, x + 0.03, 3.0, top, P - 0.1, P, 'metal', MAR);
  }
  for (let r = 0; r < 10; r++) caja(XT, 40, filas[r] - 0.025, filas[r] + 0.025, P - 0.1, P, 'metal', r === 0 ? 0x6a6d70 : MAR);
  for (let c = 0; c < 2; c++) caja(XG + c * W, XG + c * W + 0.06, 3.0, LOW, P - 0.1, P, 'metal', MAR);
  for (let r = 0; r < 7; r++) caja(XG, XT, lowF[r] - 0.025, lowF[r] + 0.025, P - 0.1, P, 'metal', MAR);

  // projecting awning windows
  const abierta = (c, y0, y1, claro) => {
    const a = XT + c * W + 0.04, b = a + W - 0.08, zf = P - 0.5, yf = y1 - 0.2;
    pano('frente', a, b, y0 + 0.03, y1 - 0.03, P - 0.06, 'liso', 0x0f0f10);
    cuad([a, y1, P - 0.08], [b, y1, P - 0.08], [b, yf, zf], [a, yf, zf], 'vidrio', claro ? 0x8b9896 : 0x4a525a);
    caja(a, b, yf - 0.03, yf + 0.03, zf - 0.03, zf + 0.03, 'metal', 0xa9adae);
    for (const x of [a, b - 0.04])
      cuad([x, y1, P - 0.08], [x, y1 - 0.07, P - 0.08], [x, yf - 0.05, zf], [x, yf + 0.02, zf], 'metal', 0xa9adae);
    caja(a, b, y0, y0 + 0.05, P - 0.12, P, 'metal', 0xa9adae);
  };
  for (const c of [1, 3, 4, 7]) abierta(c, 8.9, 9.3, false);
  abierta(7, 6.1, 6.5, true);
  ventana('frente', XT + W + 0.04, XT + 2 * W - 0.04, 6.12, 6.48, P - 0.04, {vidrio: 0x17130f, marco: 0xa9adae, grosor: 0.05});

  // sale banner
  caja(29.95, 32.6, 4.25, 5.4, P - 0.16, P, 'liso', 0xd8d694);
  aviso('frente', 29.95, 32.6, 4.82, 5.4, P - 0.18, 'VENDO', {fondo: 0xe0dea0, tinta: 0x25251f});
  aviso('frente', 29.95, 32.6, 4.25, 4.82, P - 0.18, '314 307 0643', {fondo: 0xe0dea0, tinta: 0x25251f});

  // ---------- GLASS BUILDING: ground floor ----------
  pano('frente', XG, XT, 0, 3.0, P - 0.02, 'liso', 0x6f6654);
  pano('frente', XG + 0.1, XG + 1.5, 0, 2.4, P - 0.04, 'liso', 0x8c8168);
  pano('frente', XT, 40, 0, 3.0, P - 0.02, 'liso', 0x17171a);
  // pasted posters over five bays
  for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) {
    const a = XT + 0.03 + i * 0.795, y = 0.3 + j * 0.86;
    if (i === 4 || i === 5 && j === 0) {
      for (let k = 0; k < 4; k++) {
        const x = a + rnd(k + j, 4) * 0.4, yy = y + k * 0.2;
        pano('frente', x, x + 0.33, yy, yy + 0.16, P - 0.05, 'liso', 0xd3d3d0);
      }
    } else cartel(a, a + 0.77, y, y + 0.84, P - 0.04, i + j * 2);
  }
  for (let i = 0; i < 5; i++) if (i !== 2)
    aviso('frente', XT + 0.05 + i * 1.59, XT + 1.5 + i * 1.59, 2.5, 2.88, P - 0.07, 'NATALIA, ¿ESTÁS BIEN?', {fondo: 0xdededb, tinta: 0x1a1a1a});
  for (const x of [29.95, 30.7, 31.45]) {
    pano('frente', x, x + 0.32, 1.85, 2.32, P - 0.07, 'liso', 0xc9482f);
    pano('frente', x + 0.06, x + 0.26, 1.98, 2.2, P - 0.08, 'liso', 0xe8e4e0);
  }
  pano('frente', 31.1, 32.3, 0.35, 1.25, P - 0.07, 'liso', 0x6a5a38);
  // brick infill
  pano('frente', 33.65, 35.15, 0, 2.95, P - 0.05, 'ladrillo', 0xb0603f);
  for (let k = 1; k < 10; k++) pano('frente', 33.65, 35.15, k * 0.29, k * 0.29 + 0.03, P - 0.06, 'liso', 0x94796a);
  // black bays with QR posters
  const qr = (a, b, y0, y1) => {
    pano('frente', a, b, y0, y1, P - 0.05, 'liso', 0xd6d6d4);
    aviso('frente', a + 0.03, b - 0.03, y1 - 0.42, y1 - 0.05, P - 0.07, 'NATALIA, ¿ESTÁS BIEN?', {fondo: 0xd6d6d4, tinta: 0x161616});
    const c = (a + b) / 2, y = y1 - 0.88;
    rejilla(c - 0.2, c + 0.2, y, y + 0.4, 5, 5, (u0, u1, v0, v1, i, j) => {
      if ((i + j) % 2 === 0) pano('frente', u0, u1, v0, v1, P - 0.07, 'liso', 0x242426);
    });
  };
  qr(35.4, 36.45, 1.6, 2.9); qr(35.5, 36.4, 0.15, 1.45);
  qr(36.95, 37.85, 1.6, 2.9); qr(37.0, 37.85, 0.25, 1.5);
  aviso('frente', 37.6, 38.3, 0.05, 0.25, P - 0.05, 'BENT', {fondo: 0x17171a, tinta: 0x9a9a50});
  for (const x of [33.6, 35.2, 36.8]) caja(x - 0.04, x + 0.04, 0, 3.0, P - 0.1, P, 'metal', 0x222326);
  // grey metal door with paint patches
  caja(38.45, 39.95, 0, 3.0, P - 0.12, P, 'metal', 0x9b9b9a);
  for (let k = 0; k < 16; k++) {
    const x = 38.6 + rnd(k, 2) * 0.95, y = 0.4 + rnd(k, 9) * 1.8;
    pano('frente', x, x + 0.28, y, y + 0.12, P - 0.14 - k * 0.001, 'liso', [0x6f93c4, 0xb9c3cc, 0x86a7cf, 0x8a7a70][k % 4]);
  }

  // ---------- SIDES, BACK, ROOF DETAILS ----------
  // panel joints on the blank left wall above the low volumes
  for (let k = 0; k < 5; k++) caja(XT - 0.04, XT, 7.65, H, 4.0 + k * 3.6, 4.06 + k * 3.6, 'metal', 0x44474c);
  for (const y of [9.1, 10.8]) caja(XT - 0.04, XT, y, y + 0.05, P, 18.6, 'metal', 0x44474c);
  // back of the glass building
  rejilla(XT + 0.4, 39.6, 3.2, 12.3, 6, 3, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0 + 0.5, y1 - 0.4, 18.6, {vidrio: 0x2b3642, marco: 0x4a4d52, nx: 2});
  }, {margenX: 0.25, margenY: 0.1});
  pano('fondo', 31.5, 34, 0, 2.6, 18.63, 'metal', 0x5b5d60);
  // back of the low body
  rejilla(6.6, 25.2, 0.4, 6.3, 6, 2, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0 + 0.6, y1 - 0.5, 18.65, {vidrio: 0x2d343b, marco: 0x55575a, nx: 2});
  }, {margenX: 0.5, margenY: 0.1});
  // roof equipment
  caja(9, 11, 6.6, 7.5, 13, 15, 'metal', 0x85878a);
  caja(15, 17.5, 6.6, 7.9, 14, 16.5, 'concreto', 0x8a8781);
  caja(20.6, 20.68, 7.1, 8.1, 5, 5.08, 'metal', 0x77797c);
}
