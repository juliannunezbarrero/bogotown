export const medidas = { ancho: 46.0, fondo: 20.1, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b887b, BASE = 0x74766c, CREMA = 0xd0c5a6, LAD = 0xb56f58,
        LOSA = 0x85847a, VID = 0x8fa3b0, MARCO = 0xdcdcd6, MET = 0xa9adae,
        ROOF = 0x6d6c67, INT = 0x7c7a6f;
  const W = 1.0, F = 0.6, IN = 2.0;      // wall plane, brick frame plane, recessed plane
  const H = 16.7, P = 17.2, T = 18.4;    // roof slab, parapet, top of brick frames
  const N = 5, S = 2.55, Y0 = 3.45;      // apartment floors, storey height, first floor level

  // ---------- main volumes ----------
  const bloque = (x0, x1, z0, z1, y0, y1, col) => {
    caja(x0, x1, y0, y1, z0, z1, 'concreto', col);
    techo(x0, x1, z0, z1, y1 + 0.01, 'concreto', ROOF);
  };
  bloque(5.75, 36, IN, 19.3, 0, H, GRIS);
  bloque(1.4, 5.75, IN, 7.5, 0, H, GRIS);
  bloque(1.4, 5.75, 12.6, 19.3, 0, H, GRIS);
  bloque(0.65, 1.4, 4.2, 7.5, 0, P, GRIS);
  bloque(0.8, 1.4, 12.6, 16, 0, P, GRIS);
  bloque(36, 39.6, 3.9, 16.3, 0, H, GRIS);
  // right-hand grey tower and its slightly recessed base
  caja(39.6, 45.0, 0, 3.0, 7.1, 16.4, 'concreto', BASE);
  bloque(39.6, 45.4, 6.9, 12.3, 3.0, H, GRIS);
  bloque(39.6, 43.7, 12.3, 16.6, 3.0, H, GRIS);

  // parapets
  const par = (x0, x1, z0, z1) => caja(x0, x1, H, P, z0, z1, 'concreto', GRIS);
  par(1.4, 36, 19.1, 19.3);
  par(1.4, 1.6, 3, 7.5);
  par(1.4, 5.75, 7.3, 7.5);
  par(5.75, 5.95, 7.5, 12.6);
  par(1.4, 5.75, 12.6, 12.8);
  par(1.4, 1.6, 12.8, 19.1);
  par(35.8, 36, 16.3, 19.1);
  par(36, 39.6, 16.1, 16.3);
  par(39.4, 39.6, 5.2, 6.9);
  par(39.6, 45.4, 6.9, 7.1);
  par(45.2, 45.4, 7.1, 12.3);
  par(39.6, 43.7, 16.4, 16.6);

  // front base wall
  caja(1.4, 36.5, 0, 3.55, W, IN, 'concreto', BASE);
  pano('frente', 1.4, 36.5, 2.94, 2.99, W - 0.015, 'liso', 0x5f6158);

  // ---------- horizontal-tube railings ----------
  const tubos = (x0, x1, y, z) => {
    for (let r = 0; r < 4; r++) {
      const yy = y + 0.25 + r * 0.24;
      caja(x0, x1, yy, yy + 0.04, z, z + 0.04, 'metal', MET);
    }
    const n = Math.max(2, Math.round((x1 - x0) / 0.95));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.04) * i / n;
      caja(x, x + 0.04, y - 0.05, y + 1.02, z, z + 0.05, 'metal', MET);
    }
  };

  // ---------- facade modules: windows / pier / recess / pier / windows ----------
  const modulo = (x) => {
    const tramos = [[0, 4.95, 0, 3.65], [7.15, 12.1, 8.45, 12.1]];
    for (const [a, b, c0, c1] of tramos) {
      caja(x + a, x + b, 3.5, P, W, IN, 'concreto', GRIS);
      techo(x + a, x + b, W, IN, P + 0.01, 'concreto', ROOF);
      pano('frente', x + a, x + b, 3.0, 4.35, W - 0.01, 'concreto', BASE);
      pano('frente', x + c0, x + c1, 4.35, 15.95, W - 0.015, 'liso', CREMA);
      for (let k = 1; k < N; k++)
        pano('frente', x + c0, x + c1, Y0 + k * S - 0.02, Y0 + k * S + 0.02, W - 0.025, 'liso', 0xb3a98e);
    }
    for (let k = 0; k < N; k++) {
      const y = 4.35 + k * S;
      for (const w of [0.95, 2.32, 8.48, 9.85])
        ventana('frente', x + w, x + w + 1.3, y, y + 1.32, W - 0.015,
          {vidrio: (k * 3 + Math.round(w)) % 4 === 0 ? 0xb5bdbd : VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05});
    }
    // recessed central strip
    pano('frente', x + 4.95, x + 7.15, 3.55, 16.4, IN - 0.02, 'liso', 0xb0a88a);
    par(x + 4.95, x + 7.15, IN, IN + 0.2);
    for (let k = 0; k < N; k++) {
      const y = 3.75 + k * S;
      ventana('frente', x + 5.03, x + 6.03, y, y + 1.8, IN - 0.02, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05});
      ventana('frente', x + 6.08, x + 7.08, y, y + 1.8, IN - 0.02, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05});
    }
    // security grille on the lowest opening
    for (const y of [3.55, 4.6, 5.7])
      caja(x + 4.9, x + 7.2, y, y + 0.05, W - 0.08, W, 'metal', 0xc9cac5);
    for (let i = 0; i <= 16; i++) {
      const g = x + 4.92 + i * 0.139;
      caja(g, g + 0.03, 3.55, 5.8, W - 0.07, W - 0.03, 'metal', 0xc9cac5);
    }
  };
  modulo(5.8);
  modulo(24.4);

  // ---------- projecting brick frames with two balcony bays ----------
  const portico = (x0, x1) => {
    const g = 0.35, m = (x0 + x1) / 2;
    caja(x0, x0 + g, 3, T, F, IN, 'ladrillo', LAD);
    caja(x1 - g, x1, 3, T, F, IN, 'ladrillo', LAD);
    caja(x0 + g, x1 - g, 3, Y0, F, IN, 'ladrillo', LAD);
    caja(x0 + g, x1 - g, 17.4, T, F, IN, 'ladrillo', LAD);
    caja(x0, x1, H, T, IN, 3.2, 'ladrillo', LAD);
    techo(x0, x1, F, 3.2, T - 0.005, 'concreto', ROOF);
    caja(m - 0.1, m + 0.1, Y0, 17.4, F + 0.2, IN, 'concreto', LOSA);
    pano('frente', x0 + g, x1 - g, Y0, 17.4, IN - 0.01, 'concreto', INT);
    for (let k = 0; k < N; k++) {
      const y = Y0 + k * S;
      if (k > 0) caja(x0 + g, x1 - g, y - 0.35, y, F + 0.08, IN, 'concreto', LOSA);
      for (const [a, b] of [[x0 + g, m - 0.1], [m + 0.1, x1 - g]]) {
        ventana('frente', a + 0.12, b - 0.12, y + 0.02, y + 2.05, IN - 0.02, {vidrio: VID, marco: MARCO, nx: b - a > 2.3 ? 3 : 2, ny: 1, grosor: 0.06});
        tubos(a, b, y, F + 0.12);
      }
    }
  };
  portico(1.4, 5.8);
  portico(17.9, 24.4);

  // ---------- right corner frame: oblique, open corner balconies ----------
  const ux = 0.9237, uz = 0.3832, ax = 36.5, az = 0.75;
  const pt = (t, y, d) => [ax + ux * t - uz * d, y, az + uz * t + ux * d];
  const ob = (t0, t1, y0, y1, d0, d1, mat, col) => {
    cuad(pt(t0, y0, d0), pt(t1, y0, d0), pt(t1, y1, d0), pt(t0, y1, d0), mat, col);
    cuad(pt(t1, y0, d1), pt(t0, y0, d1), pt(t0, y1, d1), pt(t1, y1, d1), mat, col);
    cuad(pt(t1, y0, d0), pt(t1, y0, d1), pt(t1, y1, d1), pt(t1, y1, d0), mat, col);
    cuad(pt(t0, y0, d1), pt(t0, y0, d0), pt(t0, y1, d0), pt(t0, y1, d1), mat, col);
    cuad(pt(t0, y1, d0), pt(t1, y1, d0), pt(t1, y1, d1), pt(t0, y1, d1), mat, col);
    cuad(pt(t0, y0, d1), pt(t1, y0, d1), pt(t1, y0, d0), pt(t0, y0, d0), mat, col);
  };
  ob(0, 4.5, 0, 3.0, 0.4, 3.2, 'concreto', BASE);
  ob(0, 4.8, 3.0, Y0, 0, 3.0, 'ladrillo', LAD);
  ob(0, 0.5, Y0, 17.4, 0, 3.0, 'ladrillo', LAD);
  ob(3.7, 4.8, Y0, 17.4, 2.6, 3.0, 'ladrillo', LAD);
  ob(0.5, 3.7, Y0, 17.4, 1.4, 3.2, 'ladrillo', LAD);
  ob(0, 4.8, 17.4, T - 0.02, 0, 3.2, 'ladrillo', LAD);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * S;
    if (k > 0) ob(0.5, 4.75, y - 0.35, y, 0.05, 2.6, 'concreto', LOSA);
    // sliding doors: front and side
    const gy0 = y + 0.05, gy1 = y + 2.05;
    cuad(pt(0.75, gy0, 1.37), pt(3.5, gy0, 1.37), pt(3.5, gy1, 1.37), pt(0.75, gy1, 1.37), 'vidrio', VID);
    for (const t of [0.7, 1.62, 2.55, 3.47]) ob(t, t + 0.06, y, gy1, 1.32, 1.42, 'metal', MARCO);
    ob(0.7, 3.53, gy1, gy1 + 0.07, 1.32, 1.42, 'metal', MARCO);
    cuad(pt(3.73, gy0, 1.55), pt(3.73, gy0, 2.35), pt(3.73, gy1, 2.35), pt(3.73, gy1, 1.55), 'vidrio', VID);
    // wrap-around railing
    for (let r = 0; r < 4; r++) {
      const yy = y + 0.25 + r * 0.24;
      ob(0.5, 4.7, yy, yy + 0.04, 0.12, 0.16, 'metal', MET);
      ob(4.66, 4.7, yy, yy + 0.04, 0.12, 2.6, 'metal', MET);
    }
    for (let i = 0; i <= 4; i++) {
      const t = 0.52 + i * 1.035;
      ob(t, t + 0.04, y - 0.05, y + 1.02, 0.12, 0.17, 'metal', MET);
    }
    for (const d of [0.95, 1.75, 2.54]) ob(4.66, 4.7, y - 0.05, y + 1.02, d, d + 0.04, 'metal', MET);
  }

  // ---------- right side ----------
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * S;
    // narrow windows in the gap between corner frame and tower
    ventana('der', 5.7, 6.65, y + 0.5, y + 2.2, 39.6, {vidrio: VID, marco: MARCO, nx: 1, ny: 2, grosor: 0.05});
    // tower strip windows
    ventana('der', 8.2, 11.1, y + 0.85, y + 2.15, 45.4, {vidrio: VID, marco: MARCO, nx: 4, ny: 1, grosor: 0.06});
  }
  // rear brick balcony frame facing the side street
  caja(43.7, 45.1, 3, T - 0.3, 12.3, 12.7, 'ladrillo', LAD);
  caja(43.7, 45.1, 3, T - 0.3, 16.25, 16.6, 'ladrillo', LAD);
  caja(43.7, 45.1, 3, Y0, 12.7, 16.25, 'ladrillo', LAD);
  caja(43.7, 45.1, 17.2, T - 0.3, 12.7, 16.25, 'ladrillo', LAD);
  caja(42.6, 43.7, H, T - 0.3, 12.3, 16.6, 'ladrillo', LAD);
  techo(42.6, 45.1, 12.3, 16.6, T - 0.29, 'concreto', ROOF);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * S;
    if (k > 0) caja(43.7, 45.05, y - 0.35, y, 12.7, 16.25, 'concreto', LOSA);
    ventana('der', 13.0, 15.95, y + 0.02, y + 2.05, 43.7, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    for (let r = 0; r < 4; r++) {
      const yy = y + 0.25 + r * 0.24;
      caja(44.93, 44.97, yy, yy + 0.04, 12.7, 16.25, 'metal', MET);
    }
    for (let i = 0; i <= 4; i++) {
      const z = 12.7 + i * 0.877;
      caja(44.92, 44.97, y - 0.05, y + 1.02, z, z + 0.04, 'metal', MET);
    }
  }

  // ---------- left side, light well and back ----------
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * S + 0.9;
    ventana('izq', 4.6, 7.1, y, y + 1.3, 0.65, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
    ventana('izq', 13.0, 15.6, y, y + 1.3, 0.8, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
    ventana('izq', 8.4, 9.7, y, y + 1.3, 5.75, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 10.4, 11.7, y, y + 1.3, 5.75, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 37, 39, y, y + 1.3, 16.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 40.4, 42.4, y, y + 1.3, 16.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  pano('fondo', 1.4, 36, 0, 3.0, 19.315, 'concreto', BASE);
  for (let b = 0; b < 4; b++) {
    const x = 2.4 + b * 8.5;
    pano('fondo', x - 0.3, x + 3.3, 4.35, 15.95, 19.315, 'liso', CREMA);
    for (let k = 0; k < N; k++) {
      const y = 4.35 + k * S;
      ventana('fondo', x, x + 1.4, y, y + 1.32, 19.315, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      ventana('fondo', x + 1.5, x + 2.9, y, y + 1.32, 19.315, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      ventana('fondo', x + 4.6, x + 6.2, y, y + 1.32, 19.315, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }
  ventana('fondo', 19.6, 21.8, 0, 2.4, 19.315, {vidrio: 0x5f6d75, marco: 0x55585a, nx: 2, ny: 1});

  // ---------- roof: stair and lift housings ----------
  for (const x of [10, 28.6]) {
    caja(x, x + 4, H, T - 0.1, 8.5, 12.5, 'concreto', GRIS);
    techo(x, x + 4, 8.5, 12.5, T - 0.09, 'concreto', ROOF);
    pano('fondo', x + 0.6, x + 1.5, H, T - 0.3, 12.51, 'metal', 0x6d7072);
  }
}
