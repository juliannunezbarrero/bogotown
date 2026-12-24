export const medidas = { ancho: 35.1, fondo: 16.5, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd3d1ce, W2 = 0xb4b2af, NEGRO = 0x1c1d20, GRIS = 0x8f9297, PISO = 0x6f7375;
  const VID = 0x3b4852, VID2 = 0x4a5862, PERS = 0x77847f;
  const H = 13.8, R = 13.1, XR = 34.2, XL = 4.15, F0 = 5.55, F1 = 32.8;
  const niveles = [[4.1, 5.65], [7.2, 8.75], [10.3, 11.8]];
  const Q = Math.PI / 2;

  // ---------- curved wall helpers ----------
  function pt(c, r, t, y){
    return [c.x + c.sx * r * Math.cos(t), y, c.z + c.sz * r * Math.sin(t)];
  }
  function arco(c, r, y0, y1, mat, col, n, t0, t1){
    for (let i = 0; i < n; i++){
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      cuad(pt(c, r, a, y0), pt(c, r, b, y0), pt(c, r, b, y1), pt(c, r, a, y1), mat, col);
    }
  }
  function tapaArco(c, r, y, col){
    const n = 8;
    for (let i = 0; i < n; i += 2){
      cuad([c.x, y, c.z], pt(c, r, Q * i / n, y), pt(c, r, Q * (i + 1) / n, y), pt(c, r, Q * (i + 2) / n, y), 'concreto', col);
    }
  }
  function esquina(c, r){
    const n = 8;
    arco(c, r, 0, H, 'liso', W, n, 0, Q);
    arco(c, r - 0.2, R, H, 'liso', W2, n, 0, Q);
    for (let i = 0; i < n; i++){
      const a = Q * i / n, b = Q * (i + 1) / n;
      cuad(pt(c, r, a, H), pt(c, r, b, H), pt(c, r - 0.2, b, H), pt(c, r - 0.2, a, H), 'liso', W);
    }
    tapaArco(c, r, R, 0x8b8a86);
  }
  function vidrioCurvo(c, r, y0, y1, col){
    arco(c, r + 0.03, y0, y1, 'vidrio', col, 8, 0, Q);
    arco(c, r + 0.05, y0, y0 + 0.08, 'metal', NEGRO, 8, 0, Q);
    arco(c, r + 0.05, y1 - 0.08, y1, 'metal', NEGRO, 8, 0, Q);
    [0, 0.5, 1].forEach(function(f){
      const m = f * (Q - 0.05);
      arco(c, r + 0.05, y0, y1, 'metal', NEGRO, 1, m, m + 0.05);
    });
  }
  const cIzq = {x: F0, z: 1.4, sx: -1, sz: -1};
  const cDer = {x: F1, z: 1.4, sx: 1, sz: -1};
  const cTras = {x: 33.0, z: 11.3, sx: 1, sz: 1};

  // ---------- massing ----------
  caja(F0, 31.8, 5.7, R, 0, 16.5, 'liso', W);
  caja(31.8, F1, 0, R, 0, 12.5, 'liso', W);
  caja(F1, XR, 0, R, 1.4, 11.3, 'liso', W);
  caja(F1, 33.0, 0, R, 11.3, 12.5, 'liso', W);
  caja(XL, F0, 0, R, 1.4, 14.2, 'liso', W);
  caja(5.05, F0, 0, R, 14.2, 16.5, 'liso', W);
  caja(0, XL, 0, R, 1.4, 14.2, 'liso', W);
  // lower front, left block with recessed ground floor
  caja(F0, 11.9, 0, 3.0, 1.0, 16.5, 'liso', W);
  caja(F0, 11.9, 3.0, 5.7, 0, 16.5, 'liso', W);
  caja(F0, 6.4, 0, 3.0, 0, 1.0, 'liso', W);
  caja(10.4, 11.9, 0, 3.0, 0, 1.0, 'liso', W);
  cuad([6.4, 3.0, 0], [10.4, 3.0, 0], [10.4, 3.0, 1.0], [6.4, 3.0, 1.0], 'liso', W2);
  // entrance block (recessed) and right block
  caja(11.9, 19.1, 0, 5.7, 1.6, 16.5, 'liso', W);
  caja(19.1, 31.8, 0, 5.7, 0, 16.5, 'liso', W);
  // rounded corners
  esquina(cIzq, 1.4);
  esquina(cDer, 1.4);
  esquina(cTras, 1.2);

  // ---------- roof and parapets ----------
  const TE = 0x8b8a86, yT = R + 0.02;
  techo(F0, 31.8, 0.2, 16.3, yT, 'concreto', TE);
  techo(31.8, F1, 0.2, 12.3, yT, 'concreto', TE);
  techo(F1, 34.0, 1.4, 11.3, yT, 'concreto', TE);
  techo(0.2, F0, 1.6, 14.0, yT, 'concreto', TE);
  caja(F0, F1, R, H, 0, 0.2, 'liso', W);
  caja(34.0, XR, R, H, 1.4, 11.3, 'liso', W);
  caja(31.6, 33.0, R, H, 12.3, 12.5, 'liso', W);
  caja(31.6, 31.8, R, H, 12.5, 16.5, 'liso', W);
  caja(5.05, 31.6, R, H, 16.3, 16.5, 'liso', W);
  caja(5.05, 5.25, R, H, 14.2, 16.3, 'liso', W);
  caja(0, 5.25, R, H, 14.0, 14.2, 'liso', W);
  caja(0, 0.2, R, H, 1.4, 14.0, 'liso', W);
  caja(0.2, XL, R, H, 1.4, 1.6, 'liso', W);
  // low rooftop equipment, hidden from the street
  caja(14, 17.5, R, 13.7, 8, 11.5, 'concreto', 0xa9a7a2);
  caja(22, 23.6, R, 13.65, 9, 10.2, 'metal', 0x9a9da0);
  caja(25, 26.6, R, 13.65, 9, 10.2, 'metal', 0x9a9da0);

  // ---------- fine horizontal joints ----------
  [6.45, 9.5, 12.5, 13.35].forEach(function(y){
    pano('frente', F0, F1, y, y + 0.025, -0.012, 'liso', W2);
    pano('der', 1.4, 11.3, y, y + 0.025, XR + 0.012, 'liso', W2);
    arco(cIzq, 1.412, y, y + 0.025, 'liso', W2, 8, 0, Q);
    arco(cDer, 1.412, y, y + 0.025, 'liso', W2, 8, 0, Q);
    arco(cTras, 1.212, y, y + 0.025, 'liso', W2, 8, 0, Q);
    pano('frente', 0, XL, y, y + 0.025, 1.388, 'liso', W2);
    pano('der', 12.5, 16.5, y, y + 0.025, 31.812, 'liso', W2);
  });

  // ---------- main facade ribbon windows ----------
  const m = (F1 - F0) / 13, h = m / 2;
  function v(cara, a0, a1, n, p, col, nx){
    ventana(cara, a0, a1, niveles[n][0], niveles[n][1], p, {vidrio: col, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1});
  }
  // third floor: single pane at each end, pairs between
  v('frente', F0, F0 + h, 1, 0, VID, 1);
  for (let k = 0; k < 12; k++){
    v('frente', F0 + h + k * m, F0 + h + (k + 1) * m, 1, 0, k % 3 === 1 ? VID2 : VID, 2);
  }
  v('frente', F1 - h, F1, 1, 0, 0x8d8c80, 1);
  // top floor: awning sashes on the left part
  for (let i = 0; i < 11; i++){
    const a = F0 + i * h;
    if (i % 2 === 1){
      ventana('frente', a, a + h, 10.3, 11.8, 0, {vidrio: 0x8797a3, marco: NEGRO, grosor: 0.12, saliente: 0.16, nx: 1, ny: 1});
    } else {
      v('frente', a, a + h, 2, 0, VID2, 1);
    }
  }
  for (let k = 5; k < 12; k++){
    v('frente', F0 + h + k * m, F0 + h + (k + 1) * m, 2, 0, k % 2 ? 0x6b7a84 : VID2, 2);
  }
  v('frente', F1 - h, F1, 2, 0, VID2, 1);
  // second floor: two separate ribbons either side of the entrance
  v('frente', F0, F0 + m, 0, 0, 0x7b6b6b, 2);
  v('frente', F0 + m, F0 + 2 * m, 0, 0, 0x5d5355, 2);
  v('frente', F0 + 2 * m, F0 + 2.5 * m, 0, 0, 0x7b6b6b, 1);
  for (let k = 0; k < 6; k++){
    v('frente', F1 - (6 - k) * m, F1 - (5 - k) * m, 0, 0, k < 2 ? VID2 : PERS, 2);
  }
  // curved corner glass
  for (let n = 0; n < 3; n++){
    vidrioCurvo(cIzq, 1.4, niveles[n][0], niveles[n][1], n === 0 ? 0x7b6b6b : VID);
    vidrioCurvo(cDer, 1.4, niveles[n][0], niveles[n][1], n === 0 ? 0x929c9c : 0x71818f);
  }

  // ---------- right side facade ----------
  const md = 9.8 / 5;
  for (let n = 0; n < 3; n++){
    for (let k = 0; k < 5; k++){
      v('der', 1.4 + k * md, 1.4 + (k + 1) * md, n, XR, n === 0 ? PERS : (k % 2 ? 0x5c6b78 : VID2), 2);
    }
    v('der', 12.7, 16.0, n, 31.8, n === 0 ? 0x5e4a48 : 0x59636a, 3);
  }

  // ---------- set-back left wing ----------
  for (let n = 0; n < 3; n++){
    v('frente', 0.8, 4.05, n, 1.4, n === 0 ? 0x9aa3a3 : VID, 4);
  }
  caja(0.65, 4.05, 0, 3.1, 1.34, 1.42, 'metal', NEGRO);
  for (let i = 0; i < 12; i++){
    const x = 0.75 + i * 0.28;
    caja(x, x + 0.05, 0.05, 3.05, 1.31, 1.35, 'metal', 0x303238);
  }

  // ---------- back ----------
  for (let n = 0; n < 3; n++){
    for (let k = 0; k < 6; k++){
      const a = 7 + k * 4;
      v('fondo', a, a + 2.6, n, 16.5, VID2, 3);
    }
  }
  ventana('fondo', 9, 11, 0, 2.4, 16.5, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});

  // ---------- main entrance: curved soffit and rounded jamb ----------
  const nS = 8;
  for (let i = 0; i < nS; i++){
    const a = Q * i / nS, b = Q * (i + 1) / nS;
    const ya = 5.7 - 0.8 * Math.sin(a), za = 1.4 - 1.4 * Math.cos(a);
    const yb = 5.7 - 0.8 * Math.sin(b), zb = 1.4 - 1.4 * Math.cos(b);
    cuad([11.9, ya, za], [19.1, ya, za], [19.1, yb, zb], [11.9, yb, zb], 'liso', W);
  }
  cuad([11.9, 4.9, 1.4], [19.1, 4.9, 1.4], [19.1, 4.9, 1.6], [11.9, 4.9, 1.6], 'liso', W);
  arco({x: 11.9, z: 0.9, sx: 1, sz: -1}, 0.9, 0, 5.7, 'liso', W, 8, 0, Q);
  caja(11.9, 12.8, 0, 5.7, 0.9, 1.6, 'liso', W);
  caja(12.8, 13.3, 0, 4.9, 1.5, 1.6, 'liso', 0x26272a);
  ventana('frente', 13.3, 19.1, 2.9, 4.9, 1.6, {vidrio: 0x2b3236, marco: 0x55595c, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1});
  ventana('frente', 13.3, 19.1, 0, 2.9, 1.6, {vidrio: 0x2b3236, marco: 0x55595c, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1});
  for (let i = 0; i < 3; i++){
    aviso('frente', 13.45 + i * 1.9, 15.2 + i * 1.9, 1.0, 1.22, 1.53, 'EDIFICIO PEGASUS', {fondo: 0x8b9292, tinta: 0x222426});
  }
  caja(15.95, 15.99, 0.8, 1.7, 1.48, 1.58, 'metal', 0xc8cacc);
  caja(16.4, 16.44, 0.8, 1.7, 1.48, 1.58, 'metal', 0xc8cacc);
  aviso('frente', 14.9, 16.9, 5.9, 6.4, -0.02, '93-93', {fondo: W, tinta: 0x4a4038});

  // ---------- ground floor, left block ----------
  ventana('frente', 6.6, 9.6, 0.35, 2.75, 1.0, {vidrio: 0x5a6566, marco: NEGRO, nx: 3, ny: 2});
  caja(6.4, 10.4, 0, 0.35, 0.9, 1.0, 'liso', NEGRO);
  caja(F0, 6.4, 0, 0.8, -0.03, 0, 'liso', NEGRO);
  caja(10.4, 11.9, 0, 0.35, -0.03, 0, 'liso', NEGRO);
  // black pergola with railing
  caja(4.3, 12.0, 0, 0.3, -1.45, -1.25, 'liso', NEGRO);
  caja(4.2, 12.1, 2.95, 3.2, -1.48, -1.33, 'metal', NEGRO);
  caja(4.3, 12.0, 3.1, 3.18, -1.33, 0, 'metal', 0x2a2c30);
  [4.3, 6.8, 9.35, 11.85].forEach(function(x){
    caja(x, x + 0.14, 0, 3.0, -1.45, -1.31, 'metal', NEGRO);
    caja(x, x + 0.1, 2.95, 3.1, -1.33, 0, 'metal', NEGRO);
  });
  baranda('frente', 4.4, 11.9, 0.3, -1.38, {alto: 0.8, color: NEGRO, cada: 0.18});

  // ---------- black glazed shopfront, right block ----------
  const px = [19.0, 22.0, 25.0, 28.0, 31.0, 34.05];
  caja(18.9, XR, 2.9, 3.2, -1.48, -1.3, 'metal', NEGRO);
  caja(18.9, F1, 3.08, 3.18, -1.3, 0, 'metal', 0x2a2c30);
  caja(F1, XR, 3.08, 3.18, -1.3, 1.4, 'metal', 0x2a2c30);
  caja(18.95, 31.1, 0, 0.7, -1.44, -1.3, 'liso', 0x25262a);
  for (let i = 0; i < px.length; i++){
    caja(px[i], px[i] + 0.15, 0, 2.95, -1.47, -1.3, 'metal', NEGRO);
  }
  for (let i = 0; i < 4; i++){
    ventana('frente', px[i] + 0.15, px[i + 1], 0.7, 2.9, -1.38, {vidrio: 0x46504f, marco: NEGRO, grosor: 0.06, saliente: 0.04, nx: i === 3 ? 2 : 1, ny: 1});
  }
  // glazed returns of the enclosure
  caja(18.95, 19.05, 0, 0.7, -1.3, 0, 'liso', 0x25262a);
  pano('izq', -1.3, 0, 0.7, 3.08, 19.0, 'vidrio', 0x46504f);
  pano('der', -1.3, 0, 0, 3.08, 31.12, 'vidrio', 0x46504f);
  caja(31.4, 31.5, 0, 2.95, -1.45, -1.32, 'metal', NEGRO);
  aviso('frente', 24.0, 24.98, 2.3, 2.8, -1.45, 'zero', {fondo: 0x2f3d2b, tinta: 0xf2f2ee});
  aviso('frente', 25.17, 26.9, 2.3, 2.8, -1.45, 'pointed', {fondo: 0x2f3d2b, tinta: 0xf2f2ee});
  // green wall in the open bay
  caja(31.2, F1, 0.1, 2.8, -0.12, 0, 'concreto', 0x3c5230);
  rejilla(31.2, F1, 0.15, 2.75, 5, 7, function(a0, a1, y0, y1, i, j){
    if ((i + j) % 2 === 0) caja(a0, a1, y0, y1, -0.17, -0.12, 'concreto', (i + 2 * j) % 3 ? 0x4a6338 : 0x33472a);
  });

  // ---------- grey glazed gallery along the right side ----------
  const XG = 35.02;
  caja(XR, 35.08, 0, 0.55, 1.4, 16.45, 'concreto', PISO);
  caja(F1, 35.08, 0, 0.55, 0.1, 1.4, 'concreto', PISO);
  caja(31.8, XR, 0, 0.55, 12.5, 16.45, 'concreto', PISO);
  caja(XR, 35.1, 3.05, 3.25, 0.05, 16.5, 'metal', GRIS);
  caja(31.8, XR, 3.05, 3.25, 12.5, 16.5, 'metal', GRIS);
  const nG = 7, pg = 16.3 / nG;
  for (let i = 0; i <= nG; i++){
    const z = 0.1 + i * pg;
    caja(34.96, 35.09, 0, 3.1, z - 0.04, z + 0.08, 'metal', GRIS);
    if (i < nG){
      pano('der', z + 0.08, z + pg - 0.04, 0.55, 3.05, XG, 'vidrio', i === 2 ? 0x2c3133 : 0x4a5354);
      const zm = z + pg / 2;
      caja(XG - 0.02, XG + 0.03, 0.55, 3.05, zm - 0.02, zm + 0.02, 'metal', 0x5b5f63);
    }
  }
  pano('frente', XR, 34.98, 0.55, 3.05, 0.12, 'vidrio', 0x4a5354);
  pano('fondo', 31.8, 34.98, 0.55, 3.05, 16.42, 'vidrio', 0x4a5354);
  aviso('der', 2.3, 4.0, 3.32, 3.72, XR + 0.03, 'ATMOS', {fondo: W, tinta: 0xf7f5ee});
  aviso('der', 0.5, 2.2, 0.75, 1.3, XG + 0.035, 'ATMOS', {fondo: 0x4a5354, tinta: 0xf4f4f2});
  aviso('der', 10.0, 10.8, 1.9, 2.15, XG + 0.035, 'masa', {fondo: 0x3a4142, tinta: 0xf4f4f2});
  // round illuminated sign on a gallery post
  const zc = 0.1 + 3 * pg + 0.02, yc = 2.35, rc = 0.38, xs = 35.095;
  for (let i = 0; i < 12; i += 2){
    const p = function(k){
      const t = Math.PI * 2 * k / 12;
      return [xs, yc + rc * Math.sin(t), zc + rc * Math.cos(t)];
    };
    cuad([xs, yc, zc], p(i), p(i + 1), p(i + 2), 'liso', 0xe6e0c6);
  }
}
