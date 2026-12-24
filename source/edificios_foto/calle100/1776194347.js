export const medidas = { ancho: 26.8, fondo: 97.8, alto: 38 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xb8734f, ROJ = 0x9a4f38, BEI = 0xb79c83, GRI = 0x8b8984, MAR = 0x5d4a45,
        LOSA = 0xa39e97, POD = 0x8d8f91, VID = 0x5f6d76, VOS = 0x39434a, MARCO = 0xd6d2ca,
        CUB = 0x8f8a84, MET = 0x9b9d9e, MURO = 0xa98d78;
  const Y0 = 6, N = 11, HF = 2.6, YT = Y0 + N * HF, YP = YT + 0.6;

  // light window: frame panel + glass panel
  const w = (cara, a0, a1, y0, y1, p) => {
    const s = (cara === 'der' || cara === 'fondo') ? 1 : -1;
    pano(cara, a0 - 0.07, a1 + 0.07, y0 - 0.07, y1 + 0.07, p + s * 0.025, 'liso', MARCO);
    pano(cara, a0, a1, y0, y1, p + s * 0.05, 'vidrio', VID);
  };

  // ---------- PODIUM: Ford dealership ----------
  caja(12.8, 21.6, 0, 4, 1.1, 5.9, 'vidrio', VOS);
  caja(0.2, 25.4, 0, 4, 5.9, 24, 'vidrio', VOS);
  cuad([21.6, 0, 1.1], [25.4, 0, 5.9], [25.4, 4, 5.9], [21.6, 4, 1.1], 'vidrio', VOS);
  caja(12.7, 22, 3.9, Y0, 0.15, 5.3, 'concreto', POD);
  caja(0.1, 26.3, 3.9, Y0, 5.3, 24, 'concreto', POD);
  cuad([22, 3.9, 0.15], [26.3, 3.9, 5.3], [26.3, Y0, 5.3], [22, Y0, 0.15], 'concreto', POD);
  for (const y of [3.9, Y0])
    cuad([22, y, 5.3], [22, y, 0.15], [24.15, y, 2.725], [26.3, y, 5.3], 'concreto', POD);
  // columns and mullions
  for (const x of [12.75, 17, 21.4]) caja(x, x + 0.5, 0, 3.95, 0.25, 0.75, 'concreto', POD);
  for (const x of [0.2, 4.2, 8.3]) caja(x, x + 0.5, 0, 3.95, 5.4, 5.95, 'concreto', POD);
  for (let z = 5.6; z < 24; z += 4.5) caja(25.65, 26.2, 0, 3.95, z, z + 0.55, 'concreto', POD);
  for (let x = 14.2; x < 21.6; x += 1.45) caja(x, x + 0.07, 0, 3.95, 1.03, 1.12, 'metal', MET);
  for (let z = 7.5; z < 24; z += 1.6) caja(25.38, 25.47, 0, 3.95, z, z + 0.07, 'metal', MET);
  for (let i = 1; i < 4; i++) {
    const x = 21.6 + 3.8 * i / 4, z = 1.1 + 4.8 * i / 4;
    caja(x - 0.05, x + 0.05, 0, 3.95, z - 0.05, z + 0.05, 'metal', MET);
  }
  caja(12.8, 21.6, 0, 0.3, 1.0, 1.15, 'concreto', POD);
  caja(25.35, 25.5, 0, 0.3, 6, 24, 'concreto', POD);
  aviso('frente', 17.6, 20.8, 4.35, 5.65, 0.11, 'Ford', {fondo: 0x173a7a, tinta: 0xffffff});
  aviso('der', 7.5, 15.5, 4.45, 5.55, 26.34, 'COLOMAGRO', {fondo: POD, tinta: 0x2f5596});
  aviso('der', 20, 22, 4.5, 5.5, 26.34, 'Ford', {fondo: 0x173a7a, tinta: 0xffffff});

  // rest of the podium
  caja(0.1, 26.3, 0, Y0, 24, 39.7, 'ladrillo', MURO);
  caja(12.8, 26.3, 0, Y0, 39.7, 50, 'ladrillo', MURO);
  caja(0.1, 26.3, 0, Y0, 50, 84.5, 'ladrillo', MURO);
  caja(0.1, 21.5, 0, Y0, 84.5, 89.3, 'ladrillo', MURO);
  caja(0.1, 9.2, 0, Y0, 89.3, 97.5, 'ladrillo', MURO);
  cuad([26.3, 0, 84.5], [21.5, 0, 89.3], [21.5, Y0, 89.3], [26.3, Y0, 84.5], 'ladrillo', MURO);
  cuad([21.5, Y0, 84.5], [26.3, Y0, 84.5], [23.9, Y0, 86.9], [21.5, Y0, 89.3], 'concreto', CUB);
  caja(26.25, 26.38, 4.3, 5.1, 24, 84.3, 'concreto', LOSA);
  for (let z = 26; z < 83; z += 5) w('der', z, z + 2.6, 2.3, 3.4, 26.3);
  pano('der', 43.5, 46.5, 0, 2.7, 26.34, 'vidrio', VOS);
  baranda('der', 24.2, 84.2, Y0, 26.2, {alto: 0.9, color: MET, cada: 2});

  // ---------- TOWER MASSING ----------
  // front beige wing, left wing and tower 1 core
  caja(12.8, 20.5, Y0, YP, 0.7, 7, 'concreto', BEI);
  caja(0.4, 12.8, Y0, YT, 5.6, 7, 'concreto', BEI);
  caja(0.4, 24.1, Y0, YT, 7, 39.5, 'ladrillo', NAR);
  // recessed link between towers
  caja(12.9, 21, Y0, YT, 39.5, 50.2, 'concreto', GRI);
  // tower 2
  caja(0.4, 24.1, Y0, YT, 50.2, 84, 'ladrillo', NAR);
  caja(9, 20.5, Y0, YP, 84, 89, 'concreto', BEI);
  caja(0.4, 9, Y0, YT, 84, 97, 'concreto', BEI);
  // roof surfaces
  techo(0.7, 24, 7, 39.2, YT + 0.03, 'concreto', CUB);
  techo(0.7, 24, 50.5, 84, YT + 0.03, 'concreto', CUB);
  // parapets
  caja(0.4, 0.65, YT, YP, 5.6, 39.5, 'concreto', BEI);
  caja(0.4, 12.8, YT, YP, 5.6, 5.85, 'concreto', BEI);
  caja(0.4, 24.1, YT, YP, 39.25, 39.5, 'ladrillo', NAR);
  caja(0.4, 24.1, YT, YP, 50.2, 50.45, 'ladrillo', NAR);
  caja(0.4, 0.65, YT, YP, 50.2, 97, 'concreto', BEI);
  caja(0.4, 9, YT, YP, 96.75, 97, 'concreto', BEI);
  caja(8.75, 9, YT, YP, 89, 97, 'concreto', BEI);
  caja(20.5, 24.1, YT, YP, 83.75, 84, 'ladrillo', NAR);
  caja(20.75, 21, YT, YP, 39.5, 50.2, 'concreto', GRI);

  // ---------- FRONT: gray panel with its window strip ----------
  caja(13.9, 18.7, Y0, YT - 0.9, 0.58, 0.75, 'concreto', GRI);
  for (let f = 0; f < N - 1; f++) {
    const y = Y0 + f * HF;
    if (f % 3 !== 2) pano('frente', 14.5, 16, y + 0.2, y + HF + 0.2, 0.55, 'liso', MAR);
    ventana('frente', 14.6, 15.9, y + 0.9, y + 2.25, 0.55, {vidrio: VID, marco: MARCO, nx: 2});
  }
  pano('frente', 14.5, 16, YT - 2.1, YT - 1.2, 0.54, 'vidrio', VID);
  // set-back left wing
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * HF;
    for (const x of [1.6, 5.3, 9]) w('frente', x, x + 2.1, y + 0.9, y + 2.25, 5.6);
  }

  // ---------- OBLIQUE NOTCH WITH BALCONIES ----------
  const P = (t, o) => [20.5 + 2.7 * t + 0.828 * o, 3 + 4 * t - 0.559 * o];
  const obl = (t0, t1, y0, y1, o, m, c) => {
    const a = P(t0, o), b = P(t1, o);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  };
  const losaObl = (t0, t1, y0, y1, o) => {
    const a = P(t0, 0), b = P(t1, 0), c = P(t1, o), d = P(t0, o);
    for (const y of [y0, y1])
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'concreto', LOSA);
    obl(t0, t1, y0, y1, o, 'concreto', LOSA);
    cuad([b[0], y0, b[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [b[0], y1, b[1]], 'concreto', LOSA);
    cuad([a[0], y0, a[1]], [d[0], y0, d[1]], [d[0], y1, d[1]], [a[0], y1, a[1]], 'concreto', LOSA);
  };
  obl(0, 1, Y0, YP, 0, 'concreto', BEI);
  cuad([20.5, YT, 7], [20.5, YT, 3], [21.85, YT, 5], [23.2, YT, 7], 'concreto', CUB);
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * HF;
    losaObl(0, 0.64, y, y + 0.4, 1.35);
    obl(0, 0.64, y + 0.4, y + 1.2, 1.32, 'vidrio', 0x8b9599);
    obl(0, 0.64, y + 1.2, y + 1.27, 1.33, 'metal', MET);
    const b = P(0.64, 0), c = P(0.64, 1.32);
    cuad([b[0], y + 0.4, b[1]], [c[0], y + 0.4, c[1]], [c[0], y + 1.2, c[1]], [b[0], y + 1.2, b[1]], 'vidrio', 0x8b9599);
    obl(0.08, 0.58, y + 0.4, y + 2.3, 0.04, 'vidrio', VOS);
    losaObl(0.7, 0.97, y + 0.05, y + 0.35, 0.45);
    obl(0.7, 0.97, y + 0.35, y + 1.15, 0.42, 'vidrio', 0x8b9599);
    obl(0.72, 0.95, y + 0.4, y + 2.3, 0.04, 'vidrio', VID);
  }
  losaObl(0, 0.64, YT - 0.1, YT + 0.3, 1.35);
  // orange corner pier
  caja(23.2, 25.3, Y0, YP, 6.2, 7, 'ladrillo', NAR);

  // ---------- LONG RIGHT FACADE: four blocks ----------
  const XF = 25.3, XB = 24.1;
  const bloque = (z0, z1, espejo, fino) => {
    const L = z1 - z0, k = L / 16.4;
    const seg = (a, b) => espejo ? [z1 - b * k, z1 - a * k] : [z0 + a * k, z0 + b * k];
    const muro = (a, b, m, c, x) => { const s = seg(a, b); caja(XB, x, Y0, YP, s[0], s[1], m, c); };
    muro(0, 4.4, 'ladrillo', NAR, XF);
    muro(7.4, 9.4, 'liso', MAR, XF + 0.15);
    muro(12.2, 16.4, 'ladrillo', NAR, XF);
    // brown vertical strips
    const g = seg(0.9, 3.5), v1 = seg(12.8, 13.9), v2 = seg(14.8, 16), pi = seg(8.05, 8.75);
    pano('der', g[0], g[1], Y0 + 0.2, YT - HF, XF + 0.02, 'liso', MAR);
    pano('der', v1[0], v1[1], Y0 + 0.2, YT - HF, XF + 0.02, 'liso', MAR);
    pano('der', v2[0], v2[1], Y0 + 0.2, YT - HF, XF + 0.02, 'liso', MAR);
    const bal = [seg(4.4, 7.4), seg(9.4, 12.2)];
    for (let f = 0; f < N; f++) {
      const y = Y0 + f * HF, ult = f === N - 1;
      if (ult) {
        const c = (g[0] + g[1]) / 2;
        w('der', c - 0.6, c + 0.6, y + 0.8, y + 2, XF);
      } else {
        ventana('der', g[0] + 0.05, g[1] - 0.05, y + 0.85, y + 2.3, XF + 0.02, {vidrio: VID, marco: MARCO, nx: fino ? 3 : 2});
      }
      for (const v of [v1, v2]) {
        if (fino) ventana('der', v[0] + 0.04, v[1] - 0.04, y + 0.85, y + 2.3, XF + 0.02, {vidrio: VID, marco: MARCO});
        else w('der', v[0] + 0.08, v[1] - 0.08, y + 0.85, y + 2.3, XF + 0.02);
      }
      pano('der', pi[0], pi[1], y + 0.9, y + 2.1, XF + 0.18, 'vidrio', VID);
      for (const b of bal) {
        caja(XB, 25.85, y, y + 0.36, b[0], b[1], 'concreto', LOSA);
        pano('der', b[0], b[1], y + 0.36, y + HF, XB + 0.02, 'concreto', BEI);
        pano('der', b[0] + 0.3, b[1] - 0.3, y + 0.36, y + 2.3, XB + 0.05, 'vidrio', VOS);
        if (fino) baranda('der', b[0], b[1], y + 0.36, 25.78, {alto: 0.85, color: MET, vidrio: 0x8b9599});
        else {
          pano('der', b[0], b[1], y + 0.36, y + 1.16, 25.78, 'vidrio', 0x8b9599);
          caja(25.73, 25.83, y + 1.14, y + 1.22, b[0], b[1], 'metal', MET);
        }
      }
    }
    for (const b of bal) caja(XB, XF, YT - 0.25, YP, b[0], b[1], 'concreto', LOSA);
    // rooftop glazed pergola above the balcony bays
    const r = seg(5.2, 11.4);
    pergola(20.6, 24.7, r[0], r[1], 1.9);
  };
  function pergola(x0, x1, z0, z1, h) {
    const y = YT + h, e = 0.1;
    for (const x of [x0, x1 - e]) for (const z of [z0, (z0 + z1) / 2, z1 - e])
      caja(x, x + e, YT - 0.1, y, z, z + e, 'metal', MET);
    for (const x of [x0, x1 - e]) for (const yy of [y - 0.1, YT + 1.1])
      caja(x, x + e, yy, yy + 0.1, z0, z1, 'metal', MET);
    for (const z of [z0, z1 - e]) caja(x0, x1, y - 0.1, y, z, z + e, 'metal', MET);
    caja(x0, x1, y, y + 0.07, z0, z1, 'vidrio', 0x9aa5a8);
    pano('der', z0, z1, YT + 0.1, YT + 1.1, x1 - 0.04, 'vidrio', 0x9aa5a8);
  }
  bloque(7, 22.6, false, true);
  bloque(23.8, 39.5, true, true);
  bloque(50.2, 66.4, false, false);
  bloque(67.6, 84, true, false);
  // dark-red joints between blocks
  for (const z of [22.6, 66.4]) {
    pano('der', z, z + 1.2, Y0, YT, XB + 0.03, 'ladrillo', ROJ);
    pano('frente', XB, XF, Y0, YP, z + 1.18, 'ladrillo', ROJ);
    caja(23.85, 24.1, YT, YP, z, z + 1.2, 'ladrillo', ROJ);
  }

  // ---------- GRAY RECESSED LINK ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * HF;
    for (const z of [40.4, 45.6]) {
      caja(21, 22.3, y, y + 0.36, z, z + 3.7, 'concreto', LOSA);
      pano('der', z, z + 3.7, y + 0.36, y + 1.2, 22.24, 'vidrio', 0x8b9599);
      pano('der', z + 0.4, z + 3.3, y + 0.36, y + 2.3, 21.04, 'vidrio', VOS);
    }
    w('izq', 41.5, 43.3, y + 0.9, y + 2.2, 12.9);
    w('izq', 46.3, 48.1, y + 0.9, y + 2.2, 12.9);
  }

  // ---------- LEFT SIDE, INNER COURT AND BACK (inferred) ----------
  for (const z of [10, 27, 55, 72, 88])
    pano('izq', z, z + 5.2, Y0, YT, 0.38, 'concreto', GRI);
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * HF, a = y + 0.9, b = y + 2.25;
    for (const z of [7, 11.5, 17.5, 22, 28.5, 35, 52, 56.5, 62.5, 67, 73.5, 80, 89.5])
      w('izq', z, z + 2.1, a, b, 0.36);
    for (const x of [2, 8]) {
      w('fondo', x, x + 2.2, a, b, 39.5);
      w('frente', x, x + 2.2, a, b, 50.2);
    }
    w('fondo', 1.6, 3.7, a, b, 97);
    w('fondo', 5.4, 7.5, a, b, 97);
    w('fondo', 11, 13.1, a, b, 89);
    w('fondo', 16, 18.1, a, b, 89);
    w('der', 91.5, 93.6, a, b, 9);
    w('der', 85.4, 87.4, a, b, 20.5);
    w('fondo', 21.4, 23.2, a, b, 84);
  }

  // ---------- ROOF ----------
  // large glazed terrace at the front corner
  pergola(20.4, 24.9, 7.1, 11.2, 2.4);
  // stair and lift cores, chimneys
  caja(17.2, 20.2, YT - 0.1, 37.2, 7.6, 11.5, 'ladrillo', NAR);
  caja(18.6, 19.5, 37.1, 37.9, 8, 8.9, 'ladrillo', ROJ);
  caja(13.4, 14, YP - 0.1, YP + 1.3, 1.8, 2.4, 'ladrillo', ROJ);
  caja(13.6, 13.8, YP + 1.2, YP + 2, 2, 2.2, 'metal', MET);
  caja(9, 14, YT - 0.1, 37, 20, 26, 'ladrillo', NAR);
  caja(14, 18, YT - 0.1, 37, 42.5, 47.5, 'concreto', GRI);
  caja(9, 14, YT - 0.1, 37, 64, 70, 'ladrillo', NAR);
}
