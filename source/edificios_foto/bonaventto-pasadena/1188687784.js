export const medidas = { ancho: 14.0, fondo: 24.8, alto: 4.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e5de, ZOC = 0xc9c7be, FAS = 0x7c6b5a, TEJ = 0x8b857b, SOF = 0xb9b3a6;
  const MAR = 0x4b535c, PTA = 0x474d5b, PTA2 = 0x383d49, REJ = 0xe9e9e4;
  const H = 2.93, G = 0.28;

  // Sloped roof slab with a deep brown fascia (yb = underside heights)
  function losa(x0, x1, z0, y0, z1, y1){
    inclinado(x0, x1, y0 + G, z0, y1 + G, z1, 'concreto', TEJ);
    cuad([x0,y0,z0],[x1,y0,z0],[x1,y1,z1],[x0,y1,z1], 'liso', SOF);
    cuad([x0,y0,z0],[x1,y0,z0],[x1,y0+G,z0],[x0,y0+G,z0], 'liso', FAS);
    cuad([x0,y1,z1],[x1,y1,z1],[x1,y1+G,z1],[x0,y1+G,z1], 'liso', FAS);
    cuad([x0,y0,z0],[x0,y1,z1],[x0,y1+G,z1],[x0,y0+G,z0], 'liso', FAS);
    cuad([x1,y0,z0],[x1,y1,z1],[x1,y1+G,z1],[x1,y0+G,z0], 'liso', FAS);
  }
  // Diamond security grille on the front or right face
  function rombos(cara, a0, a1, y0, y1, p, paso){
    const h = y1 - y0, k = 0.62, w = 0.014;
    const P = (a, y) => cara === 'frente' ? [a, y, p - 0.05] : [p + 0.05, y, a];
    const n = Math.ceil((a1 - a0 + k * h) / paso);
    for (let i = 1; i < n; i++){
      const c = a0 - k * h + i * paso;
      const t0 = Math.max(0, (a0 - c) / k), t1 = Math.min(h, (a1 - c) / k);
      if (t1 - t0 < 0.05) continue;
      const q0 = c + k * t0, q1 = c + k * t1;
      cuad(P(q0 - w, y0 + t0), P(q0 + w, y0 + t0), P(q1 + w, y0 + t1), P(q1 - w, y0 + t1), 'liso', REJ);
      cuad(P(q0 - w, y1 - t0), P(q0 + w, y1 - t0), P(q1 + w, y1 - t1), P(q1 - w, y1 - t1), 'liso', REJ);
    }
  }

  // ---------- Massing ----------
  caja(0, 9.95, 0, H, 0.55, 5.0, 'liso', BL);          // front body, behind the garage recess
  caja(0, 0.25, 0, H, 0.2, 0.55, 'liso', BL);          // left pier
  caja(3.15, 9.95, 0, H, 0.2, 0.55, 'liso', BL);       // main front wall
  caja(0.25, 3.15, 2.68, H, 0.2, 0.55, 'liso', BL);    // garage lintel
  caja(9.95, 12.75, 0, H, 1.3, 5.0, 'liso', BL);       // set-back right corner
  caja(0, 13.2, 0, H, 5.0, 9.4, 'liso', BL);           // middle body
  caja(0, 12.6, 0, H, 9.4, 16.0, 'liso', BL);          // third body
  caja(0, 12.55, 0, 3.1, 16.0, 24.5, 'liso', 0xdfded7); // rear body

  // ---------- Roofs ----------
  losa(0, 10.3, -0.45, 2.88, 5.2, 3.3);
  losa(10.3, 13.1, 0.75, 2.88, 5.2, 3.3);
  losa(0, 13.6, 4.85, 3.3, 9.55, 2.9);
  losa(0, 12.95, 9.4, 2.9, 12.4, 3.2);
  losa(0, 12.95, 12.4, 3.2, 16.1, 2.9);
  caja(0, 12.85, 3.05, 3.3, 16.0, 24.65, 'liso', FAS);
  techo(0.05, 12.8, 16.15, 24.6, 3.31, 'concreto', TEJ);

  // Wall infill under the slopes
  for (const x of [0.01, 12.74])
    cuad([x,H-0.02,1.3],[x,H-0.02,5],[x,3.3,5],[x,2.95,1.3], 'liso', BL);
  for (const x of [0.01, 13.19])
    cuad([x,H-0.03,5],[x,H-0.03,9.4],[x,2.93,9.4],[x,3.3,5], 'liso', BL);
  for (const x of [0.01, 12.59]){
    cuad([x,2.9,9.4],[x,2.9,12.4],[x,3.2,12.4],[x,2.91,9.4], 'liso', BL);
    cuad([x,2.9,12.4],[x,2.9,16],[x,2.91,16],[x,3.2,12.4], 'liso', BL);
  }
  pano('frente', 12.7, 13.2, H - 0.03, 3.31, 5.0, 'liso', BL);

  // ---------- Garage ----------
  caja(0.25, 3.15, 0, 2.68, 0.46, 0.55, 'metal', PTA2);
  ventana('frente', 0.3, 3.1, 2.38, 2.66, 0.46, {vidrio: 0x4d5048, marco: PTA, grosor: 0.05, nx: 6, ny: 1});
  for (let i = 0; i < 4; i++){
    const a = 0.3 + i * 0.7, b = a + 0.68;
    caja(a, b, 0.05, 2.34, 0.41, 0.46, 'metal', PTA);
    for (let j = 1; j < 7; j++){
      const r = a + j * 0.097;
      if (j === 3 || j === 4) continue;
      caja(r - 0.012, r + 0.012, 0.12, 2.28, 0.39, 0.41, 'metal', PTA2);
    }
    if (i !== 2){
      pano('frente', a + 0.27, a + 0.41, 0.3, 2.05, 0.4, 'vidrio', 0x6d6656);
      for (let k = 0; k < 4; k++)
        caja(a + 0.25, a + 0.43, 0.28 + k * 0.58, 0.32 + k * 0.58, 0.385, 0.41, 'metal', PTA2);
    }
  }
  caja(1.72, 1.77, 0.95, 1.2, 0.35, 0.41, 'metal', 0x9a9a98);
  // No-parking plate
  caja(1.13, 1.55, 1.92, 2.34, 0.365, 0.41, 'liso', 0xf2f2f0);
  {
    const n = 12, cx = 1.34, cy = 2.13, r0 = 0.135, r1 = 0.18;
    aviso('frente', 1.23, 1.45, 2.02, 2.24, 0.355, 'P', {fondo: 0xf2f2f0, tinta: 0x161616});
    for (let i = 0; i < n; i++){
      const s = i * 2 * Math.PI / n, t = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0*Math.cos(s), cy + r0*Math.sin(s), 0.35], [cx + r1*Math.cos(s), cy + r1*Math.sin(s), 0.35],
           [cx + r1*Math.cos(t), cy + r1*Math.sin(t), 0.35], [cx + r0*Math.cos(t), cy + r0*Math.sin(t), 0.35], 'liso', 0xc22a2c);
    }
    cuad([cx-0.115,cy+0.085,0.345],[cx-0.085,cy+0.115,0.345],[cx+0.115,cy-0.085,0.345],[cx+0.085,cy-0.115,0.345], 'liso', 0xc22a2c);
  }
  // Twin floodlight above the garage
  caja(1.6, 1.72, 2.74, 2.84, 0.06, 0.2, 'metal', 0x55565a);
  caja(1.8, 1.92, 2.74, 2.84, 0.06, 0.2, 'metal', 0x55565a);

  // ---------- Front windows ----------
  ventana('frente', 3.4, 6.35, 1.12, 2.58, 0.2, {vidrio: 0x23282b, marco: MAR, grosor: 0.08});
  for (const x of [3.98, 5.72]) caja(x, x + 0.06, 1.15, 2.55, 0.13, 0.2, 'metal', MAR);
  for (const x of [3.45, 5.75]) caja(x, x + 0.55, 2.1, 2.14, 0.13, 0.2, 'metal', MAR);
  rombos('frente', 3.48, 6.27, 1.2, 2.5, 0.2, 0.235);
  caja(3.32, 6.45, 1.03, 1.12, 0.08, 0.2, 'liso', 0xd6d4cb);

  ventana('frente', 7.6, 9.75, 1.12, 2.58, 0.2, {vidrio: 0xaab3ac, marco: MAR, grosor: 0.08});
  caja(8.15, 8.2, 1.15, 2.55, 0.13, 0.2, 'metal', MAR);
  caja(7.65, 8.15, 2.1, 2.14, 0.13, 0.2, 'metal', MAR);
  rombos('frente', 7.68, 9.67, 1.2, 2.5, 0.2, 0.26);
  caja(7.5, 9.95, 1.03, 1.12, 0.08, 0.2, 'liso', 0xd6d4cb);

  ventana('frente', 10.45, 12.55, 1.12, 2.58, 1.3, {vidrio: 0xaab3ac, marco: MAR, grosor: 0.08});
  caja(11.0, 11.05, 1.15, 2.55, 1.23, 1.3, 'metal', MAR);
  caja(10.5, 11.0, 2.1, 2.14, 1.23, 1.3, 'metal', MAR);
  rombos('frente', 10.53, 12.47, 1.2, 2.5, 1.3, 0.26);
  caja(10.35, 12.75, 1.03, 1.12, 1.18, 1.3, 'liso', 0xd6d4cb);

  // Small security stickers on the glass
  const pega = (x, y, p) => {
    pano('frente', x, x + 0.2, y, y + 0.24, p - 0.07, 'liso', 0xe0bd3c);
    pano('frente', x + 0.04, x + 0.16, y + 0.06, y + 0.16, p - 0.075, 'liso', 0x2b2b2b);
  };
  pega(3.55, 2.2, 0.2);
  pega(7.8, 1.78, 0.2);
  pega(12.15, 2.2, 1.3);

  // Weathered base strip
  caja(3.15, 9.95, 0, 0.16, 0.17, 0.2, 'concreto', ZOC);
  caja(9.95, 12.75, 0, 0.16, 1.27, 1.3, 'concreto', ZOC);
  caja(12.75, 12.78, 0, 0.16, 1.3, 5.0, 'concreto', ZOC);
  caja(13.2, 13.23, 0, 0.16, 5.0, 9.4, 'concreto', ZOC);
  caja(12.6, 12.63, 0, 0.16, 11.1, 16.0, 'concreto', ZOC);

  // ---------- Right side ----------
  ventana('der', 5.7, 7.9, 1.05, 2.55, 13.2, {vidrio: 0xaab3ac, marco: MAR, grosor: 0.08});
  caja(13.2, 13.27, 1.1, 2.5, 6.25, 6.3, 'metal', MAR);
  caja(13.2, 13.27, 1.1, 2.5, 7.3, 7.35, 'metal', MAR);
  rombos('der', 5.78, 7.82, 1.13, 2.47, 13.2, 0.26);
  caja(13.2, 13.32, 0.96, 1.05, 5.6, 8.0, 'liso', 0xd6d4cb);

  // Side entrance
  caja(12.6, 12.66, 0, 2.4, 9.95, 11.0, 'metal', 0x3f4348);
  caja(12.66, 12.69, 0.08, 2.3, 10.05, 10.9, 'liso', 0x5b4636);
  pano('der', 10.35, 10.6, 0.4, 2.1, 12.7, 'vidrio', 0x59615f);
  caja(12.6, 12.95, 0, 0.12, 9.8, 11.1, 'concreto', 0xa9a59b);

  ventana('der', 11.5, 13.0, 0.75, 2.5, 12.6, {vidrio: 0x7f8f8a, marco: MAR, grosor: 0.08, nx: 2, ny: 1});
  rombos('der', 11.58, 12.92, 0.83, 2.42, 12.6, 0.28);
  ventana('der', 14.0, 15.4, 1.1, 2.5, 12.6, {vidrio: 0x9aa59f, marco: MAR, nx: 2, ny: 1});
  ventana('der', 17.4, 19.2, 1.1, 2.5, 12.55, {vidrio: 0x9aa59f, marco: MAR, nx: 3, ny: 1});
  ventana('der', 21.2, 23.0, 1.1, 2.5, 12.55, {vidrio: 0x9aa59f, marco: MAR, nx: 3, ny: 1});

  // ---------- Back ----------
  ventana('fondo', 2.0, 3.8, 1.1, 2.4, 24.5, {vidrio: 0x87938f, marco: MAR, nx: 2, ny: 1});
  ventana('fondo', 8.6, 10.4, 1.1, 2.4, 24.5, {vidrio: 0x87938f, marco: MAR, nx: 2, ny: 1});
  caja(5.6, 6.5, 0, 2.15, 24.5, 24.56, 'metal', PTA);

  // ---------- Rooftop water tank ----------
  {
    const cx = 9.6, cz = 7.8, r = 0.5, n = 10, y0 = 3.2, y1 = 4.2;
    for (let i = 0; i < n; i++){
      const s = i * 2 * Math.PI / n, t = (i + 1) * 2 * Math.PI / n;
      const ax = cx + r*Math.cos(s), az = cz + r*Math.sin(s), bx = cx + r*Math.cos(t), bz = cz + r*Math.sin(t);
      cuad([ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az], 'liso', 0x4a4d50);
      cuad([ax,y1,az],[bx,y1,bz],[cx+0.15*Math.cos(t),4.36,cz+0.15*Math.sin(t)],[cx+0.15*Math.cos(s),4.36,cz+0.15*Math.sin(s)], 'liso', 0x5c5f62);
    }
    caja(cx - 0.15, cx + 0.15, 4.3, 4.39, cz - 0.15, cz + 0.15, 'liso', 0x3b3e41);
  }
}
