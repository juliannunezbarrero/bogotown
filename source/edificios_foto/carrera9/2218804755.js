export const medidas = { ancho: 53.1, fondo: 31.8, alto: 36.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xae6748, LAD2 = 0x9c5a40, CON = 0x918e82, CON2 = 0xa19d90, JUNTA = 0x6d6b62;
  const CREMA = 0xc4ae88, VID = 0xa3b3ba, VID2 = 0x59646a, MAR = 0x55564f, REJ = 0x6b6350, FEN = 0x8d866a;
  const N = 12, P = 2.65, B0 = 2.4, ZB = 13.5;
  const fy = i => B0 + i * P;
  const H = fy(N);

  // light flat window, for secondary faces and balcony doors
  const vp = (c, a0, a1, y0, y1, p, n, col) => {
    const s = (c === 'frente' || c === 'izq') ? -1 : 1;
    pano(c, a0 - 0.07, a1 + 0.07, y0 - 0.07, y1 + 0.07, p + s * 0.02, 'metal', MAR);
    pano(c, a0, a1, y0, y1, p + s * 0.04, 'vidrio', col || VID);
    for (let k = 1; k < n; k++) {
      const m = a0 + (a1 - a0) * k / n;
      pano(c, m - 0.03, m + 0.03, y0, y1, p + s * 0.06, 'metal', MAR);
    }
  };
  const bars = (c, a0, a1, y, h, p, paso, col) => {
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    for (let k = 0; k <= n; k++) {
      const m = a0 + 0.02 + (a1 - a0 - 0.04) * k / n;
      pano(c, m - 0.02, m + 0.02, y, y + h, p, 'metal', col);
    }
  };

  // ---------- podium and brick street wall ----------
  caja(0, 53.1, 0, B0, 0.25, ZB, 'ladrillo', LAD);
  caja(0, 53.1, 0, 3.0, 0.03, 0.25, 'ladrillo', LAD);
  caja(0, 53.1, 3.0, 3.08, 0.02, 0.27, 'ladrillo', LAD2);
  for (let k = 0; k < 15; k++) {
    const x = 1.6 + k * 3.5;
    pano('frente', x, x + 1.3, 1.65, 2.1, 0.02, 'liso', 0x241f1c);
    pano('frente', x, x + 1.3, 1.85, 1.9, 0.01, 'ladrillo', LAD);
    for (let q = 1; q < 6; q++) {
      const m = x + q * 1.3 / 6;
      pano('frente', m - 0.03, m + 0.03, 1.65, 2.1, 0.01, 'ladrillo', LAD);
    }
  }
  // fence on the wall in front of the recessed bays
  for (const [a, b] of [[11.4, 32.7], [37.2, 44.0]]) {
    bars('frente', a, b, 3.08, 1.35, 0.12, 0.24, FEN);
    caja(a, b, 4.3, 4.36, 0.1, 0.16, 'metal', FEN);
    caja(a, b, 3.2, 3.25, 0.1, 0.16, 'metal', FEN);
  }

  // ---------- main volumes ----------
  // left block
  caja(0.15, 11.4, 0, H, 0.6, ZB, 'concreto', CON);
  caja(0.1, 10.9, B0, H - 0.02, 0.5, 2.9, 'ladrillo', LAD);
  caja(5.0, 5.4, 3.0, H, 0.38, 0.6, 'concreto', CON2);
  caja(10.9, 11.4, 3.0, H, 0.38, 0.6, 'concreto', CON2);
  // recessed bays; the top level is set back further
  const bahia = (x0, x1, zb) => {
    caja(x0, x1, 0, fy(11), zb, ZB, 'ladrillo', LAD);
    caja(x0, x1, fy(11), H, zb + 1.2, ZB, 'ladrillo', LAD);
  };
  bahia(11.4, 19.6, 4.4);
  caja(19.6, 20.6, 0, H, 6.2, ZB, 'ladrillo', LAD2);
  bahia(20.6, 26.4, 4.4);
  bahia(37.2, 44.0, 4.8);
  // brick pier
  caja(26.4, 27.5, 0, H + 0.5, 2.0, 6.0, 'ladrillo', LAD);
  caja(26.4, 27.5, 0, H, 6.0, ZB, 'ladrillo', LAD);
  // small window + third window bay, balconies in its top three levels
  caja(27.5, 32.7, 0, fy(9), 2.6, ZB, 'ladrillo', LAD);
  caja(27.5, 32.7, fy(9), fy(11), 4.4, ZB, 'ladrillo', LAD);
  caja(27.5, 32.7, fy(11), H, 5.6, ZB, 'ladrillo', LAD);
  // projecting concrete fin block with one window column
  caja(32.7, 37.2, 0, H + 0.5, 0.9, ZB, 'concreto', CON);
  caja(33.4, 36.7, B0, H, 0.8, 0.9, 'ladrillo', LAD);
  // right block
  caja(44.0, 52.95, 0, H, 0.4, ZB, 'concreto', CON);
  caja(44.5, 53.0, B0, H - 0.02, 0.3, 2.9, 'ladrillo', LAD);
  caja(44.0, 44.5, 3.0, H, 0.18, 0.4, 'concreto', CON2);
  caja(48.9, 49.3, 3.0, H, 0.18, 0.4, 'concreto', CON2);
  // rear wing and its link (notch on the left side)
  caja(4.0, 19.0, 0, H, ZB, 17.0, 'ladrillo', LAD);
  caja(0.1, 19.0, 0, H, 17.0, 31.7, 'ladrillo', LAD);
  pano('izq', 17.0, 20.5, 0, H, 0.07, 'concreto', CON);
  pano('izq', 26.5, 31.7, 0, H, 0.07, 'concreto', CON);
  pano('der', 24.0, 27.0, 0, H, 19.03, 'concreto', CON);

  // ---------- windows, floor by floor ----------
  for (let i = 0; i < N; i++) {
    const y = fy(i), a = y + 0.82, b = y + 2.38;
    const o = { vidrio: VID, marco: MAR, grosor: 0.06, nx: 3 };
    const o2 = { vidrio: VID, marco: MAR, grosor: 0.06, nx: 2 };
    // corner windows wrapping both ends
    ventana('frente', 0.14, 4.95, a, b, 0.5, o);
    ventana('izq', 0.54, 2.75, a, b, 0.1, o2);
    ventana('frente', 49.35, 52.96, a, b, 0.3, o);
    ventana('der', 0.34, 2.75, a, b, 53.0, o2);
    // regular columns
    ventana('frente', 7.75, 10.7, a, b, 0.5, o);
    ventana('frente', 33.65, 36.45, a, b, 0.8, o);
    ventana('frente', 44.7, 47.2, a, b, 0.3, o);
    // small high windows
    vp('frente', 5.6, 7.3, b - 0.55, b, 0.5, 2, VID2);
    vp('frente', 47.55, 48.75, b - 0.55, b, 0.3, 2, VID2);
    if (i < 9) {
      ventana('frente', 29.45, 32.4, a, b, 2.6, o);
      vp('frente', 27.75, 28.95, b - 0.55, b, 2.6, 2, VID2);
    }
    // cream spandrels on the upper corner bays
    if (i >= 9) {
      const c0 = y - 0.2, c1 = a - 0.04;
      pano('frente', 0.1, 5.0, c0, c1, 0.47, 'concreto', CREMA);
      pano('izq', 0.5, 2.9, c0, c1, 0.07, 'concreto', CREMA);
      pano('frente', 49.3, 53.0, c0, c1, 0.27, 'concreto', CREMA);
      pano('der', 0.3, 2.9, c0, c1, 53.03, 'concreto', CREMA);
    }
    // glazed doors behind the balconies
    const d = i === 11 ? 1.2 : 0;
    vp('frente', 12.2, 19.0, y + 0.1, y + 2.25, 4.4 + d, 4, VID2);
    vp('frente', 21.0, 25.6, y + 0.1, y + 2.25, 4.4 + d, 3, VID2);
    vp('frente', 37.9, 43.4, y + 0.1, y + 2.25, 4.8 + d, 4, VID2);
    if (i >= 9) vp('frente', 28.2, 32.2, y + 0.1, y + 2.25, 4.4 + d, 3, VID2);

    // end facades: one window column in the panelled concrete
    vp('izq', 7.2, 8.9, a, b, 0.15, 2);
    vp('der', 7.2, 8.9, a, b, 52.95, 2);
    for (let k = 0; k < 3; k++) {
      const yj = y + k * P / 3;
      for (const [z0, z1] of [[2.9, 7.1], [9.0, ZB]]) {
        pano('izq', z0, z1, yj, yj + 0.035, 0.135, 'liso', JUNTA);
        pano('der', z0, z1, yj, yj + 0.035, 52.965, 'liso', JUNTA);
      }
      // exposed returns of the projecting blocks
      pano('der', 0.65, 4.3, yj, yj + 0.035, 11.415, 'liso', JUNTA);
      pano('izq', 0.95, 2.55, yj, yj + 0.035, 32.685, 'liso', JUNTA);
      pano('der', 0.95, 4.7, yj, yj + 0.035, 37.215, 'liso', JUNTA);
      pano('izq', 0.45, 4.7, yj, yj + 0.035, 43.985, 'liso', JUNTA);
    }
    // notch, rear wing and back
    vp('izq', 14.6, 15.8, a, b, 4.0, 1);
    vp('izq', 21.2, 23.0, a, b, 0.1, 2);
    vp('izq', 24.0, 25.8, a, b, 0.1, 2);
    vp('der', 15.0, 17.0, a, b, 19.0, 2);
    vp('der', 20.0, 22.4, a, b, 19.0, 2);
    vp('der', 28.2, 30.4, a, b, 19.0, 2);
    for (const x of [1.4, 5.6, 10.6, 14.8]) vp('fondo', x, x + 2.6, a, b, 31.7, 2);
    for (const x of [21.4, 28.4, 33.6, 38.6, 45.6, 49.4]) vp('fondo', x, x + 2.4, a, b, ZB, 2);
  }

  // ---------- balconies ----------
  const balcon = (i, x0, x1, zf, zb, ladoIzq, ladoDer) => {
    const y = fy(i);
    caja(x0, x1, y - 0.38, y + 0.04, zf, zb, 'concreto', i >= 9 ? CREMA : CON2);
    if (i >= 9) {
      caja(x0, x1, y + 0.04, y + 0.8, zf, zf + 0.14, 'concreto', CREMA);
      if (ladoIzq) caja(x0, x0 + 0.14, y + 0.04, y + 0.8, zf + 0.14, zb, 'concreto', CREMA);
      if (ladoDer) caja(x1 - 0.14, x1, y + 0.04, y + 0.8, zf + 0.14, zb, 'concreto', CREMA);
    } else {
      bars('frente', x0, x1, y + 0.04, 0.92, zf + 0.06, 0.27, REJ);
      caja(x0, x1, y + 0.94, y + 1.0, zf + 0.03, zf + 0.09, 'metal', REJ);
      if (ladoIzq) {
        bars('izq', zf + 0.05, zb, y + 0.04, 0.92, x0 + 0.05, 0.4, REJ);
        caja(x0 + 0.03, x0 + 0.09, y + 0.94, y + 1.0, zf + 0.09, zb, 'metal', REJ);
      }
      if (ladoDer) {
        bars('der', zf + 0.05, zb, y + 0.04, 0.92, x1 - 0.05, 0.4, REJ);
        caja(x1 - 0.09, x1 - 0.03, y + 0.94, y + 1.0, zf + 0.09, zb, 'metal', REJ);
      }
    }
  };
  for (let i = 1; i < N; i++) {
    balcon(i, 11.4, 19.6, 2.2, 4.45, false, true);
    balcon(i, 20.6, 26.4, 2.4, 4.45, true, false);
    balcon(i, 37.2, 44.0, 2.7, 4.85, false, false);
    if (i >= 9) balcon(i, 27.5, 32.7, 2.4, 4.45, false, false);
    // concrete bridges across the dark slot
    caja(19.6, 20.6, fy(i) - 0.36, fy(i), 2.8, 3.3, 'concreto', CON2);
  }

  // ---------- penthouse pergolas ----------
  const pergola = (x0, x1, zf, zb) => {
    const n = Math.round((x1 - x0) / 1.3);
    caja(x0, x1, H - 0.25, H - 0.05, zf, zf + 0.15, 'metal', MAR);
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0 - 0.1) * k / n;
      caja(x, x + 0.1, H - 0.22, H - 0.04, zf + 0.15, zb, 'metal', MAR);
    }
    caja(x0, x0 + 0.1, fy(11), H - 0.25, zf, zf + 0.1, 'metal', MAR);
    caja(x1 - 0.1, x1, fy(11), H - 0.25, zf, zf + 0.1, 'metal', MAR);
    cuad([x0, H - 0.03, zf], [x1, H - 0.03, zf], [x1, H - 0.03, zb], [x0, H - 0.03, zb], 'vidrio', 0x8b999e);
  };
  pergola(11.4, 19.6, 2.25, 5.65);
  pergola(20.6, 26.4, 2.45, 5.65);
  pergola(27.5, 32.7, 2.45, 5.65);
  pergola(37.2, 44.0, 2.75, 6.05);

  // ---------- roof ----------
  const GRIS = 0x85827a;
  techo(0.2, 11.3, 0.7, 13.4, H + 0.03, 'concreto', GRIS);
  techo(11.4, 26.4, 6.3, 13.4, H + 0.03, 'concreto', GRIS);
  techo(27.5, 32.7, 5.7, 13.4, H + 0.03, 'concreto', GRIS);
  techo(37.2, 44.0, 6.1, 13.4, H + 0.03, 'concreto', GRIS);
  techo(44.1, 52.8, 0.6, 13.4, H + 0.03, 'concreto', GRIS);
  techo(0.3, 18.8, 17.1, 31.5, H + 0.03, 'concreto', GRIS);
  const pret = (x0, x1, z0, z1, col) => caja(x0, x1, H - 0.02, H + 0.6, z0, z1, 'concreto', col || CON);
  // left block parapet
  pret(0.1, 11.4, 0.45, 0.65);
  pret(0.1, 0.3, 0.65, ZB);
  pret(11.2, 11.4, 0.65, 5.6);
  pret(0.3, 4.0, 13.3, ZB);
  // right block parapet
  pret(44.0, 53.0, 0.25, 0.45);
  pret(52.8, 53.0, 0.45, ZB);
  pret(44.0, 44.2, 0.45, 6.0);
  // rear parapets
  pret(19.0, 52.8, 13.3, ZB, LAD);
  pret(0.1, 0.3, 17.0, 31.7, LAD);
  pret(18.8, 19.0, ZB, 31.7, LAD);
  pret(0.3, 18.8, 31.5, 31.7, LAD);
  pret(0.3, 4.0, 17.0, 17.2, LAD);
  pret(4.0, 4.2, ZB, 17.0, LAD);
  // roof terrace railings on the end blocks
  const br = { alto: 0.85, color: 0x9a9c98, cada: 1.2 };
  baranda('frente', 0.2, 11.3, H + 0.6, 0.55, br);
  baranda('izq', 0.6, 13.2, H + 0.6, 0.2, br);
  baranda('frente', 44.1, 52.9, H + 0.6, 0.35, br);
  baranda('der', 0.5, 13.2, H + 0.6, 52.9, br);
  // tilted dark panels
  const panel = (x0, x1, z0, z1) => {
    for (const x of [x0 + 0.2, x1 - 0.3]) {
      caja(x, x + 0.1, H, H + 1.0, z0, z0 + 0.1, 'metal', MAR);
      caja(x, x + 0.1, H, H + 1.8, z1 - 0.1, z1, 'metal', MAR);
    }
    cuad([x0, H + 1.0, z0], [x1, H + 1.0, z0], [x1, H + 1.8, z1], [x0, H + 1.8, z1], 'metal', 0x34383c);
  };
  panel(3.6, 6.3, 1.4, 3.4);
  panel(6.5, 9.2, 1.4, 3.4);
  panel(33.3, 36.6, 1.6, 3.8);
  // lift and stair cores
  caja(21.5, 26.0, H, H + 2.3, 8.0, 12.2, 'ladrillo', LAD);
  caja(21.3, 26.2, H + 2.3, H + 2.5, 7.8, 12.4, 'concreto', CON);
  caja(38.5, 42.5, H, H + 2.1, 8.4, 12.2, 'ladrillo', LAD);
  caja(38.3, 42.7, H + 2.1, H + 2.3, 8.2, 12.4, 'concreto', CON);
  caja(7.0, 12.0, H, H + 2.2, 20.0, 25.0, 'ladrillo', LAD);
  caja(6.8, 12.2, H + 2.2, H + 2.4, 19.8, 25.2, 'concreto', CON);
}
