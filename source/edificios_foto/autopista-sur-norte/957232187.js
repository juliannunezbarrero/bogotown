export const medidas = { ancho: 44.1, fondo: 32.9, alto: 13.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5a43, LADO = 0x84493a, LADC = 0xa8664c, CON = 0x8b8a83, CONO = 0x77766f;
  const NEG = 0x1e1d20, VID = 0x4a4448, VIDO = 0x2b2e33, MAR = 0x242326, BEI = 0xa39a7c, BLA = 0xe4e6e8, ROOF = 0x77736d;

  // front wall with real openings: holes = [x0,x1,y0,y1]
  function muro(x0, x1, y0, y1, zf, zb, holes, color){
    const ys = [y0, y1];
    holes.forEach(h => { ys.push(h[2], h[3]); });
    const yy = ys.filter(v => v >= y0 && v <= y1).sort((a, b) => a - b).filter((v, i, a) => i === 0 || v - a[i - 1] > 0.001);
    for (let i = 0; i < yy.length - 1; i++){
      const m = (yy[i] + yy[i + 1]) / 2;
      const hs = holes.filter(h => h[2] < m && h[3] > m).sort((a, b) => a[0] - b[0]);
      let x = x0;
      hs.forEach(h => {
        if (h[0] - x > 0.01) caja(x, h[0], yy[i], yy[i + 1], zf, zb, 'ladrillo', color);
        x = h[1];
      });
      if (x1 - x > 0.01) caja(x, x1, yy[i], yy[i + 1], zf, zb, 'ladrillo', color);
    }
  }
  function disco(cx, cy, r, z, n, color){
    for (let i = 0; i < n; i += 2){
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  }
  function anillo(cx, cy, r0, r1, z, n, color){
    for (let i = 0; i < n; i++){
      const p = (r, k) => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad(p(r0, i), p(r1, i), p(r1, i + 1), p(r0, i + 1), 'liso', color);
    }
  }
  function logo(cx, cy, z){
    cuad([cx - 0.42, cy + 0.12, z], [cx, cy + 0.5, z], [cx + 0.42, cy + 0.3, z], [cx + 0.3, cy - 0.45, z], 'liso', 0x3a3232);
    cuad([cx - 0.42, cy + 0.12, z], [cx + 0.3, cy - 0.45, z], [cx, cy - 0.47, z], [cx - 0.32, cy - 0.45, z], 'liso', 0x3a3232);
    anillo(cx + 0.03, cy, 0.2, 0.28, z - 0.01, 12, BLA);
    disco(cx + 0.03, cy, 0.13, z - 0.01, 8, 0x15151a);
  }

  // ===================== LOW TWO-STOREY WING =====================
  const zf = 0.8, zb = 1.15;
  caja(0.2, 22.2, 0, 6.5, zb, 18, 'ladrillo', LAD);
  caja(0.2, 22.2, 0, 6.0, 18, 29.4, 'ladrillo', LADO);
  caja(0.2, 5.1, 0, 6.0, 29.4, 32.85, 'ladrillo', LADO);
  caja(8.0, 22.2, 0, 6.0, 29.4, 32.85, 'ladrillo', LADO);
  techo(0.4, 22.2, 1.15, 17.8, 6.52, 'concreto', ROOF);
  techo(0.2, 22.2, 18, 29.4, 6.02, 'concreto', ROOF);
  techo(0.2, 5.1, 29.4, 32.85, 6.02, 'concreto', ROOF);
  techo(8.0, 22.2, 29.4, 32.85, 6.02, 'concreto', ROOF);
  caja(0.2, 0.42, 6.5, 6.9, zb, 18, 'ladrillo', LAD);
  caja(0.42, 22.2, 6.5, 6.9, 17.78, 18, 'ladrillo', LAD);

  const altas = [
    [2.7, 3.3, 4.45, 5.1, 1, 1], [4.7, 5.95, 4.4, 5.8, 2, 1], [7.1, 8.35, 4.4, 5.8, 2, 1],
    [9.9, 11.8, 4.0, 5.8, 3, 1], [16.75, 17.3, 4.4, 4.85, 2, 1], [19.4, 20.7, 3.95, 5.4, 4, 4],
    [10.75, 11.0, 6.1, 6.4, 1, 1]
  ];
  const bajas = [
    [1.3, 2.2, 0.85, 2.6, 1, 1], [6.6, 9.0, 0.65, 2.6, 1, 1],
    [12.6, 13.4, 1.25, 2.05, 3, 1], [14.8, 15.35, 1.5, 2.05, 2, 1],
    [15.9, 16.45, 1.5, 2.05, 2, 1], [16.95, 17.5, 1.5, 2.05, 2, 1]
  ];
  const puertas = [[3.2, 5.8, 0, 2.6], [9.75, 12.05, 0, 2.6], [18.4, 21.7, 0, 2.5]];
  muro(0.2, 22.2, 0, 6.9, zf, zb, altas.concat(bajas, puertas), LAD);
  altas.forEach(w => ventana('frente', w[0], w[1], w[2], w[3], zb, {vidrio: 0x59636b, marco: MAR, grosor: 0.05, nx: w[4], ny: w[5]}));
  bajas.forEach(w => ventana('frente', w[0], w[1], w[2], w[3], zb, {vidrio: VIDO, marco: w[0] < 2 ? BEI : MAR, grosor: 0.05, nx: w[4], ny: w[5]}));
  // sills and brick lintels
  altas.slice(0, 6).forEach(w => {
    caja(w[0] - 0.08, w[1] + 0.08, w[2] - 0.09, w[2], zf - 0.05, zf + 0.1, 'ladrillo', LADO);
    pano('frente', w[0] - 0.12, w[1] + 0.12, w[3], w[3] + 0.22, zf - 0.012, 'ladrillo', LADO);
  });
  // soldier course and coping
  pano('frente', 0.2, 22.2, 6.52, 6.84, zf - 0.015, 'ladrillo', LADO);
  caja(0.2, 22.2, 6.84, 6.92, zf - 0.04, zb, 'ladrillo', 0x74443a);
  // brick pilaster strips around the upper windows
  caja(8.95, 9.1, 3.65, 6.5, zf - 0.05, zf, 'ladrillo', LADC);
  caja(18.6, 18.75, 3.95, 6.1, zf - 0.05, zf, 'ladrillo', LADC);
  caja(18.6, 21.6, 6.0, 6.12, zf - 0.05, zf, 'ladrillo', LADC);
  // long concrete band
  caja(0.2, 9.2, 3.25, 3.65, zf - 0.3, zf, 'concreto', CONO);
  pano('frente', 0.2, 9.2, 2.95, 3.25, zf - 0.012, 'ladrillo', LADO);
  // white lattice over the ground window
  for (let i = 0; i <= 10; i++){
    const x = 6.63 + i * 0.234;
    pano('frente', x - 0.015, x + 0.015, 0.65, 2.6, zb - 0.09, 'metal', 0xd8d8d2);
    if (i < 10) for (let j = 0; j < 4; j++){
      const y = 0.9 + j * 0.45 + (i % 2) * 0.2;
      pano('frente', x, x + 0.234, y - 0.015, y + 0.015, zb - 0.09, 'metal', 0xd8d8d2);
    }
  }
  // beige shopfront: glazing over metal panels
  pano('frente', 3.2, 5.8, 0, 0.95, zb - 0.03, 'metal', BEI);
  ventana('frente', 3.2, 4.85, 0.95, 2.6, zb, {vidrio: VIDO, marco: BEI, nx: 2});
  ventana('frente', 4.9, 5.8, 0.95, 2.6, zb, {vidrio: VIDO, marco: BEI});
  caja(4.82, 4.93, 0, 2.6, zb - 0.1, zb, 'metal', BEI);
  // concrete entrance portal
  caja(9.2, 9.8, 0, 2.95, zf - 0.3, zf + 0.05, 'concreto', CON);
  caja(12.0, 12.5, 0, 2.95, zf - 0.3, zf + 0.05, 'concreto', CON);
  caja(9.8, 12.0, 2.58, 2.95, zf - 0.3, zf + 0.05, 'concreto', CON);
  ventana('frente', 9.8, 12.0, 0.03, 2.55, zb, {vidrio: 0x23272b, marco: 0x8c8d8c, nx: 4});
  pano('frente', 9.8, 12.0, 2.13, 2.19, zb - 0.08, 'metal', 0x8c8d8c);
  aviso('frente', 10.45, 11.25, 2.66, 2.86, zf - 0.32, '95-39', {fondo: CON, tinta: 0x2a2a2a});
  aviso('frente', 11.5, 11.85, 1.4, 2.2, zb - 0.1, 'OJOS', {fondo: 0xd9d4e4, tinta: 0x6d3b86});
  pano('frente', 10.7, 11.0, 3.15, 3.75, zf - 0.015, 'ladrillo', 0x4d2c26);
  // roller shutter
  pano('frente', 18.4, 21.7, 0, 2.5, zb - 0.02, 'metal', 0x55564c);
  for (let i = 0; i < 16; i++) pano('frente', 18.45, 21.65, 0.1 + i * 0.15, 0.135 + i * 0.15, zb - 0.035, 'metal', 0x3c3d36);
  caja(18.4, 18.5, 0, 2.5, zb - 0.12, zb, 'metal', 0x3a3a36);
  caja(21.6, 21.7, 0, 2.5, zb - 0.12, zb, 'metal', 0x3a3a36);
  // large sign
  caja(12.5, 22.18, 2.55, 3.9, zf - 0.25, zf, 'liso', BLA);
  aviso('frente', 14.2, 20.3, 2.65, 3.8, zf - 0.265, 'Clínica de Ojos', {fondo: BLA, tinta: 0x33333a});
  logo(13.35, 3.22, zf - 0.275);
  logo(21.2, 3.22, zf - 0.275);
  // blue water tanks
  [[11.3, 5.0], [13.6, 7.0]].forEach(t => {
    const n = 12, r = 0.72;
    for (let i = 0; i < n; i++){
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const q = (rr, k, y) => [t[0] + rr * Math.cos(k), y, t[1] + rr * Math.sin(k)];
      cuad(q(r, a, 6.5), q(r, b, 6.5), q(r, b, 7.7), q(r, a, 7.7), 'liso', 0x1f56b4);
      cuad(q(r, a, 7.7), q(r, b, 7.7), q(0.2, b, 7.98), q(0.2, a, 7.98), 'liso', 0x2a63c2);
    }
    caja(t[0] - 0.2, t[0] + 0.2, 7.6, 8.03, t[1] - 0.2, t[1] + 0.2, 'liso', 0x1b4a9c);
  });
  // inferred left side and back
  for (let i = 0; i < 4; i++) ventana('izq', 4 + i * 3.6, 5.2 + i * 3.6, 4.3, 5.6, 0.2, {vidrio: VIDO, marco: MAR, nx: 2, saliente: 0.04});
  [[1.2, 4.1], [9, 11], [12.5, 14.5], [16, 18], [19.3, 21.3]].forEach(w => {
    ventana('fondo', w[0], w[1], 3.9, 5.2, 32.85, {vidrio: VIDO, marco: MAR, nx: 2, saliente: 0.04});
    ventana('fondo', w[0], w[1], 1.0, 2.3, 32.85, {vidrio: VIDO, marco: MAR, nx: 2, saliente: 0.04});
  });

  // ===================== FOUR-STOREY BLOCK =====================
  const H = 12.4, R = 12.0;
  // rear masses
  caja(22.2, 29.0, 0, R, zb, 17, 'ladrillo', LAD);
  caja(29.0, 29.8, 0, R, 2.2, 17, 'ladrillo', LAD);
  caja(29.8, 32.2, 0, 11.6, 3.2, 17, 'ladrillo', LAD);
  caja(32.2, 34.4, 0, R, 1.9, 17, 'ladrillo', LAD);
  caja(34.4, 39.2, 0, R, 1.4, 17, 'ladrillo', LAD);
  caja(39.2, 43.8, 0, R, 1.0, 17, 'ladrillo', LAD);
  techo(22.2, 29.8, 2.2, 17, R + 0.02, 'concreto', ROOF);
  techo(32.2, 43.8, 1.9, 17, R + 0.02, 'concreto', ROOF);
  techo(29.8, 32.2, 3.2, 9, 11.62, 'vidrio', 0x59646b);
  techo(29.8, 32.2, 9, 17, 11.62, 'concreto', ROOF);
  // parapets
  caja(22.2, 22.42, R, H, zb, 17, 'concreto', 0x5b5f67);
  caja(22.42, 29.8, R, H, 16.8, 17, 'ladrillo', LAD);
  caja(32.2, 43.8, R, H, 16.8, 17, 'ladrillo', LAD);
  caja(29.6, 29.8, R, H, 2.2, 16.8, 'ladrillo', LAD);
  caja(32.2, 32.4, R, H, 5, 16.8, 'ladrillo', LAD);
  // exposed side walls
  pano('izq', 1.15, 17, 6.0, H, 22.18, 'concreto', 0x505661);
  caja(43.8, 44.02, 0, H, 0.6, 17, 'concreto', 0x96948c);
  for (let i = 1; i < 7; i++) pano('der', 0.6 + i * 2.34, 0.65 + i * 2.34, 0, H, 44.03, 'concreto', 0x7b7972);
  for (let i = 1; i < 4; i++) pano('der', 0.6, 17, i * 3.05, i * 3.05 + 0.05, 44.03, 'concreto', 0x7b7972);

  // left pier plus ground floor under the bay
  muro(22.2, 29.0, 0, H, zf, zb, [[23.9, 27.2, 0.6, 2.45], [27.9, 28.8, 0.1, 2.45]], LAD);
  ventana('frente', 23.9, 27.2, 0.6, 2.45, zb, {vidrio: VIDO, marco: MAR, nx: 4});
  for (let i = 1; i < 22; i++) pano('frente', 23.9 + i * 0.15, 23.925 + i * 0.15, 0.6, 2.45, zb - 0.1, 'metal', 0x6f6a5c);
  ventana('frente', 27.9, 28.8, 0.1, 2.45, zb, {vidrio: VIDO, marco: MAR, nx: 2});
  // oblique return of the pier
  cuad([29.0, 0, 0.8], [29.8, 0, 2.2], [29.8, H, 2.2], [29.0, H, 0.8], 'ladrillo', LADO);
  cuad([29.0, H, 0.8], [29.8, H, 2.2], [29.0, H, 2.2], [29.0, H, 1.5], 'ladrillo', LADO);

  const filas = [[3.55, 6.1], [6.6, 8.95], [9.4, 11.6]];
  // left glass bay
  const b0 = 23.8, b1 = 28.0, bz = 0.15;
  caja(b0, b1, 2.6, 3.5, bz, zf, 'ladrillo', LAD);
  caja(b0, b1, 3.5, 11.65, bz, zf, 'metal', NEG);
  caja(b0, b1, 11.65, H, bz, zf, 'ladrillo', LAD);
  pano('frente', b0, b1, 2.62, 2.9, bz - 0.012, 'ladrillo', LADO);
  caja(b0 - 0.05, b1 + 0.05, H, H + 0.09, bz - 0.05, zb, 'concreto', 0x9b9e98);
  filas.forEach(f => {
    const y0 = f[0], y1 = f[1];
    ventana('frente', 23.85, 25.2, y0, y1, bz, {vidrio: VID, marco: MAR, grosor: 0.05});
    ventana('frente', 25.2, 25.42, y0, y1, bz, {vidrio: VIDO, marco: MAR, grosor: 0.04, ny: 2});
    ventana('frente', 25.42, 26.48, y0, y1, bz, {vidrio: VID, marco: MAR, grosor: 0.05});
    ventana('frente', 26.48, 26.7, y0, y1, bz, {vidrio: VIDO, marco: MAR, grosor: 0.04, ny: 2});
    ventana('frente', 26.7, 27.95, y0, y1, bz, {vidrio: VID, marco: MAR, grosor: 0.05});
    pano('frente', 23.9, 27.9, y0 + 0.72, y0 + 0.76, bz - 0.05, 'metal', MAR);
    ventana('izq', bz + 0.05, zf - 0.03, y0, y1, b0, {vidrio: VIDO, marco: MAR, grosor: 0.05});
    ventana('der', bz + 0.05, zf - 0.03, y0, y1, b1, {vidrio: VIDO, marco: MAR, grosor: 0.05});
  });

  // recessed glazed stair hall and entrance
  ventana('frente', 29.8, 32.2, 3.4, 5.9, 3.2, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 29.8, 32.2, 5.9, 8.8, 3.2, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 29.8, 32.2, 8.8, 11.55, 3.2, {vidrio: 0x5d6468, marco: MAR, nx: 2});
  pano('frente', 29.8, 32.2, 8.3, 8.36, 3.12, 'metal', MAR);
  pano('frente', 29.8, 32.2, 5.35, 5.41, 3.12, 'metal', MAR);
  ventana('frente', 29.8, 32.2, 0.03, 2.7, 3.2, {vidrio: 0x17191c, marco: MAR, nx: 3});
  pano('frente', 29.8, 32.2, 2.7, 3.4, 3.17, 'metal', NEG);
  // truss canopy
  caja(28.5, 32.6, 3.3, 3.38, -0.3, 3.2, 'metal', 0x4c4f50);
  caja(29.0, 32.4, 2.78, 2.84, -0.25, -0.19, 'metal', NEG);
  for (let i = 0; i < 8; i++){
    const xa = 28.8 + i * 0.45, up = i % 2 === 0;
    const ya = up ? 3.32 : 2.8, yb = up ? 2.8 : 3.32;
    cuad([xa, ya, -0.22], [xa + 0.05, ya, -0.22], [xa + 0.5, yb, -0.22], [xa + 0.45, yb, -0.22], 'metal', NEG);
  }
  [29.9, 32.1].forEach(x => {
    cuad([x, 2.78, -0.22], [x, 2.84, -0.22], [x, 2.84, 3.2], [x, 2.78, 3.2], 'metal', NEG);
  });

  // tall brick tower with chamfered corner
  const HT = 13.0;
  caja(33.2, 34.4, 0, HT, 0.6, 1.9, 'ladrillo', LADC);
  caja(32.2, 34.4, R, HT, 1.9, 5, 'ladrillo', LAD);
  cuad([32.2, 0, 1.9], [33.2, 0, 0.6], [33.2, HT, 0.6], [32.2, HT, 1.9], 'ladrillo', LADO);
  cuad([32.2, HT, 1.9], [33.2, HT, 0.6], [33.2, HT, 1.9], [32.7, HT, 1.9], 'ladrillo', LADO);
  techo(32.2, 34.4, 1.9, 5, HT + 0.01, 'concreto', ROOF);
  for (let i = 0; i < 40; i++) pano('frente', 34.22, 34.32, 0.2 + i * 0.31, 0.32 + i * 0.31, 0.585, 'liso', 0x3e2620);
  // wrap-around porter's window
  ventana('frente', 33.2, 33.65, 1.05, 2.4, 0.6, {vidrio: 0x1b1d20, marco: 0xb9b4a6, grosor: 0.05});
  cuad([32.72, 1.05, 1.194], [33.18, 1.05, 0.596], [33.18, 2.4, 0.596], [32.72, 2.4, 1.194], 'vidrio', 0x1b1d20);
  // security camera
  caja(33.7, 33.76, HT, 13.6, 0.8, 0.86, 'metal', 0x9a9c9c);
  caja(33.7, 34.0, 13.5, 13.6, 0.76, 0.9, 'metal', 0x9a9c9c);
  caja(33.92, 34.1, 13.3, 13.55, 0.74, 0.92, 'metal', 0x25262a);

  // middle section
  const mz = 1.0, mb = 1.4;
  muro(34.4, 39.2, 0, H, mz, mb, [[34.5, 39.1, 6.75, 11.45], [34.6, 39.1, 3.9, 5.5], [35.8, 39.0, 0, 2.6]], LAD);
  pano('frente', 34.5, 39.1, 6.75, 11.45, mb - 0.02, 'metal', NEG);
  [[6.8, 8.85], [9.35, 11.4]].forEach(f => {
    ventana('frente', 34.5, 34.78, f[0], f[1], mb - 0.03, {vidrio: VIDO, marco: MAR, grosor: 0.05, ny: 2});
    ventana('frente', 34.78, 36.8, f[0], f[1], mb - 0.03, {vidrio: VID, marco: MAR, grosor: 0.05});
    ventana('frente', 36.8, 38.82, f[0], f[1], mb - 0.03, {vidrio: VID, marco: MAR, grosor: 0.05});
    ventana('frente', 38.82, 39.1, f[0], f[1], mb - 0.03, {vidrio: VIDO, marco: MAR, grosor: 0.05, ny: 2});
  });
  ventana('frente', 34.6, 39.1, 3.9, 5.5, mb, {vidrio: 0x7b8488, marco: MAR, nx: 2});
  caja(34.4, 39.2, 5.5, 5.62, mz - 0.06, mz + 0.05, 'concreto', CONO);
  pano('frente', 34.4, 39.2, 6.45, 6.75, mz - 0.012, 'ladrillo', LADO);
  caja(34.4, 39.2, H, H + 0.08, mz - 0.05, mb, 'concreto', CONO);
  // sign over the garage, with its blank yellowish end
  caja(34.4, 39.2, 2.6, 3.65, 0.42, mz, 'liso', 0xd9dbdc);
  caja(33.2, 34.4, 2.6, 3.65, 0.42, 0.6, 'liso', 0xcfcba2);
  pano('frente', 33.78, 33.81, 2.6, 3.65, 0.41, 'metal', 0x8d8a70);
  aviso('frente', 34.6, 39.0, 2.68, 3.57, 0.405, 'Clínica de Ojos', {fondo: 0xd9dbdc, tinta: 0x2b2c33});
  // garage door with diagonal boards and no-parking marks
  pano('frente', 35.8, 39.0, 0, 2.6, mb - 0.03, 'metal', BEI);
  for (let i = 0; i < 9; i++){
    const y = 0.05 + i * 0.2;
    cuad([35.85, y + 0.7, mb - 0.04], [37.37, y, mb - 0.04], [37.37, y + 0.025, mb - 0.04], [35.85, y + 0.725, mb - 0.04], 'metal', 0x857d62);
    cuad([38.95, y + 0.7, mb - 0.04], [37.43, y, mb - 0.04], [37.43, y + 0.025, mb - 0.04], [38.95, y + 0.725, mb - 0.04], 'metal', 0x857d62);
  }
  caja(37.37, 37.43, 0, 2.6, mb - 0.07, mb, 'metal', 0x7d765e);
  [36.6, 38.2].forEach(cx => {
    aviso('frente', cx - 0.27, cx + 0.27, 1.27, 1.87, mb - 0.055, 'P', {fondo: BEI, tinta: 0x6b2f22});
    anillo(cx, 1.57, 0.42, 0.52, mb - 0.065, 16, 0xd0913a);
    cuad([cx - 0.35, 1.87, mb - 0.07], [cx - 0.29, 1.93, mb - 0.07], [cx + 0.35, 1.27, mb - 0.07], [cx + 0.29, 1.21, mb - 0.07], 'liso', 0xd0913a);
  });
  for (let i = 0; i < 8; i++) pano('frente', 35.2, 35.3, 0.15 + i * 0.31, 0.27 + i * 0.31, mz - 0.012, 'liso', 0x3e2620);

  // right glass bay, framed in brick
  const rz = 0.25;
  caja(39.2, 44.02, 2.5, 3.5, rz, 1.0, 'ladrillo', LAD);
  pano('frente', 39.2, 44.02, 2.52, 2.8, rz - 0.012, 'ladrillo', LADO);
  caja(39.2, 43.62, 3.5, 11.75, rz, 1.0, 'metal', NEG);
  caja(43.62, 44.02, 3.5, 11.75, rz - 0.05, 1.0, 'ladrillo', LAD);
  caja(39.2, 44.02, 11.75, H, rz, 1.0, 'ladrillo', LAD);
  caja(39.15, 44.05, H, H + 0.09, rz - 0.05, 1.2, 'concreto', 0x8b8f86);
  filas.forEach(f => {
    const t = f[0] + 0.82;
    [[39.25, 41.4], [41.4, 43.6]].forEach(c => {
      ventana('frente', c[0], c[1], t, f[1] + 0.05, rz, {vidrio: 0x5a4f50, marco: MAR, grosor: 0.05});
      ventana('frente', c[0], c[1], f[0], t, rz, {vidrio: 0x5a4f50, marco: MAR, grosor: 0.05});
    });
    ventana('izq', rz + 0.05, 0.98, f[0], f[1], 39.2, {vidrio: VIDO, marco: MAR, grosor: 0.05});
  });
  for (let i = 0; i < 8; i++) pano('frente', 39.7, 39.8, 0.15 + i * 0.3, 0.27 + i * 0.3, 0.985, 'liso', 0x3e2620);

  // ===================== REAR WING (partly inferred) =====================
  const HB = 9.6;
  caja(22.2, 39.5, 0, HB, 17, 24, 'ladrillo', LADO);
  caja(22.2, 43.9, 0, HB, 24, 32.85, 'ladrillo', LADO);
  techo(22.4, 39.3, 17, 24, HB + 0.02, 'concreto', ROOF);
  techo(22.4, 43.7, 24, 32.65, HB + 0.02, 'concreto', ROOF);
  caja(22.2, 22.4, HB, HB + 0.4, 17, 32.85, 'ladrillo', LADO);
  caja(39.3, 39.5, HB, HB + 0.4, 17, 24, 'ladrillo', LADO);
  caja(39.3, 43.9, HB, HB + 0.4, 24, 24.2, 'ladrillo', LADO);
  caja(43.7, 43.9, HB, HB + 0.4, 24.2, 32.85, 'ladrillo', LADO);
  caja(22.4, 43.7, HB, HB + 0.4, 32.65, 32.85, 'ladrillo', LADO);
  pano('der', 24.1, 32.8, 0, HB + 0.4, 43.92, 'concreto', 0x8a7263);
  for (let j = 0; j < 3; j++){
    const y = 1.0 + j * 3.1;
    ventana('frente', 40.4, 42.8, y, y + 1.6, 24, {vidrio: VIDO, marco: MAR, nx: 2});
    ventana('der', 18.2, 20.0, y, y + 1.6, 39.5, {vidrio: VIDO, marco: MAR, nx: 2});
    ventana('der', 21.2, 23.0, y, y + 1.6, 39.5, {vidrio: VIDO, marco: MAR, nx: 2});
  }
  rejilla(22.8, 43.4, 0.6, 9.3, 6, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.85, {vidrio: VIDO, marco: MAR, nx: 2, saliente: 0.04});
  }, {margenX: 0.6, margenY: 0.6});
}
