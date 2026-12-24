export const medidas = { ancho: 32.4, fondo: 20.3, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x7d4a36, TAN = 0xab8a5e, TAN2 = 0x977850;
  const NEG = 0x26272a, MARCO = 0x2e2a28, GRIS = 0x7f7c76;
  const VID = [0x55646d, 0x8b999f, 0x6f7e86, 0xa3adb0];
  const ZB = 20.2;
  const fl = (f) => 0.3 + 2.6 * f;
  const vid = (i) => VID[((i % 4) + 4) % 4];

  // ---------- main volumes, stepping back along the oblique front ----------
  const vol = (x0, x1, z0, h, mat, col) => {
    caja(x0, x1, 0, h, z0, ZB, mat, col);
    techo(x0 + 0.15, x1 - 0.15, z0 + 0.25, ZB - 0.2, h + 0.02, 'concreto', GRIS);
    caja(x0, x1, h, h + 0.14, z0, z0 + 0.22, mat, col);
    caja(x0, x1, h, h + 0.14, ZB - 0.18, ZB, mat, col);
  };
  vol(0.35, 5.6, 3.6, 16.1, 'concreto', TAN);      // A
  vol(5.6, 9.6, 5.2, 16.2, 'ladrillo', BR);        // B
  vol(9.6, 11.4, 7.5, 16.1, 'concreto', TAN);      // C
  vol(11.4, 14.4, 7.2, 16.5, 'ladrillo', BR);      // D
  vol(14.4, 16.1, 9.7, 16.3, 'concreto', TAN);     // E
  vol(16.1, 17.0, 9.5, 16.4, 'ladrillo', BR);      // pier
  // F: terrace on the top floor
  caja(17.0, 20.0, 0, 13.4, 9.4, ZB, 'ladrillo', BR);
  caja(17.0, 20.0, 13.4, 16.1, 12.2, ZB, 'ladrillo', BR);
  techo(17.1, 19.9, 12.4, 20.0, 16.12, 'concreto', GRIS);
  techo(17.1, 19.9, 9.6, 12.2, 13.42, 'concreto', GRIS);
  caja(17.0, 20.0, 13.4, 14.3, 9.4, 9.6, 'ladrillo', BR);
  caja(19.8, 20.0, 13.4, 14.3, 9.6, 12.2, 'ladrillo', BR);
  vol(20.0, 21.8, 11.75, 16.2, 'concreto', TAN);   // G
  vol(21.8, 24.6, 11.4, 16.4, 'ladrillo', BR);     // H
  vol(24.6, 27.2, 13.6, 16.3, 'concreto', TAN);    // I
  vol(27.2, 29.9, 14.3, 16.3, 'ladrillo', BR);     // J
  // K: tan end with corner terrace
  caja(29.9, 31.95, 0, 13.4, 15.2, ZB, 'concreto', TAN);
  caja(29.9, 31.95, 13.4, 16.0, 17.2, ZB, 'concreto', TAN);
  techo(30.0, 31.85, 17.3, 20.1, 16.02, 'concreto', GRIS);
  techo(30.0, 31.8, 15.3, 17.2, 13.42, 'concreto', GRIS);
  caja(29.9, 31.95, 13.4, 14.0, 15.2, 15.35, 'concreto', TAN);
  cuad([31.95, 13.4, 15.2], [31.95, 13.4, 17.2], [31.95, 16.0, 17.2], [31.95, 14.0, 15.2], 'concreto', TAN);
  cuad([31.8, 13.4, 15.2], [31.8, 13.4, 17.2], [31.8, 16.0, 17.2], [31.8, 14.0, 15.2], 'concreto', TAN);
  ventana('frente', 30.2, 31.6, 13.6, 15.6, 17.2, {vidrio: VID[0], marco: MARCO, nx: 2});
  // terrace metal frame and glass canopy
  caja(31.7, 31.77, 13.4, 15.9, 15.4, 15.47, 'metal', 0xb9bcbd);
  caja(29.9, 31.77, 15.83, 15.9, 15.4, 15.47, 'metal', 0xb9bcbd);
  caja(31.7, 31.77, 15.83, 15.9, 15.4, 17.2, 'metal', 0xb9bcbd);
  techo(29.9, 31.77, 15.4, 17.2, 15.92, 'vidrio', 0x9fb0b5);
  pano('frente', 29.9, 31.7, 14.0, 14.9, 15.3, 'vidrio', 0xa9b7bb);

  // ---------- window helpers ----------
  const bay = (x0, x1, y0, y1, z, i, lado, nx) => {
    ventana('frente', x0, x1 - 0.06, y0, y1, z, {vidrio: vid(i), marco: MARCO, nx: nx || 2});
    if (lado) ventana('der', z + 0.06, z + lado, y0, y1, x1, {vidrio: vid(i), marco: MARCO});
    const xr = lado ? x1 + 0.14 : x1 + 0.06, zr = lado ? z + lado + 0.12 : z + 0.05;
    caja(x0 - 0.12, xr, y0 - 0.2, y0, z - 0.14, zr, 'ladrillo', BR2);
    caja(x0 - 0.12, xr, y1, y1 + 0.14, z - 0.1, zr, 'ladrillo', BR2);
  };
  const marcoLad = (x0, x1, y0, y1, z, i, nx) => {
    caja(x0 - 0.16, x1 + 0.16, y0 - 0.16, y1 + 0.16, z - 0.06, z + 0.05, 'ladrillo', BR2);
    ventana('frente', x0, x1, y0, y1, z - 0.06, {vidrio: vid(i), marco: MARCO, nx: nx || 2});
  };
  const arco = (x0, x1, y0, ys, z, i) => {
    const c = (x0 + x1) / 2, r = (x1 - x0) / 2, n = 8, R = r + 0.14;
    for (let k = 0; k < n; k++) {
      const a = Math.PI * (1 - k / n), b = Math.PI * (1 - (k + 1) / n);
      const xa = c + r * Math.cos(a), xb = c + r * Math.cos(b);
      const ya = ys + r * Math.sin(a), yb = ys + r * Math.sin(b);
      cuad([xa, y0, z - 0.04], [xb, y0, z - 0.04], [xb, yb, z - 0.04], [xa, ya, z - 0.04], 'vidrio', vid(i));
      cuad([xa, ya, z - 0.07], [xb, yb, z - 0.07],
        [c + R * Math.cos(b), ys + R * Math.sin(b), z - 0.07],
        [c + R * Math.cos(a), ys + R * Math.sin(a), z - 0.07], 'ladrillo', BR2);
    }
    caja(c - 0.03, c + 0.03, y0, ys + r, z - 0.07, z, 'metal', MARCO);
    caja(x0, x1, ys - 0.03, ys + 0.03, z - 0.07, z, 'metal', MARCO);
    caja(x0 - 0.1, x1 + 0.1, y0 - 0.1, y0, z - 0.1, z, 'concreto', TAN2);
  };
  // recessed tan strip topped by an arch; brick over the arch
  const franja = (x0, x1, z, fa, h) => {
    const m = 0.14, r = (x1 - x0) / 2 - m;
    pano('frente', x0, x1, fl(fa) + 1.35, h, z - 0.02, 'ladrillo', BR);
    arco(x0 + m, x1 - m, fl(fa) + 0.5, fl(fa) + 1.4, z, fa);
    for (let f = 1; f < fa; f++) {
      const bajo = f === 4 ? 0.3 : 0;
      ventana('frente', x0 + 0.1, x1 - 0.1, fl(f) + 0.65 + bajo, fl(f) + 2.2, z,
        {vidrio: vid(f + fa + Math.round(x0)), marco: MARCO, nx: 2});
    }
    return r;
  };

  // ---------- A : tan block ----------
  {
    const yb = fl(4) + 0.1;
    caja(0.5, 2.9, yb, 16.1, 2.9, 3.65, 'concreto', TAN);
    bay(0.75, 2.9, fl(4) + 0.7, fl(4) + 2.15, 2.9, 1, 0.5);
    bay(0.75, 2.9, fl(5) + 0.7, fl(5) + 2.15, 2.9, 3, 0.5);
    arco(0.85, 2.55, fl(3) + 0.4, fl(3) + 1.3, 3.6, 0);
    ventana('frente', 0.85, 2.55, fl(2) + 0.6, fl(2) + 2.1, 3.6, {vidrio: VID[1], marco: MARCO, nx: 2});
    ventana('frente', 0.85, 2.55, fl(1) + 0.6, fl(1) + 2.1, 3.6, {vidrio: VID[2], marco: MARCO, nx: 2});
    for (let f = 1; f < 6; f++) marcoLad(3.6, 5.0, fl(f) + 0.75, fl(f) + 2.1, 3.6, f, 2);
  }
  // ---------- B, D, F : brick bays with corner windows ----------
  for (let f = 1; f < 6; f++) {
    ventana('frente', 5.95, 6.5, fl(f) + 0.75, fl(f) + 2.1, 5.2, {vidrio: vid(f), marco: MARCO});
    caja(5.85, 6.6, fl(f) + 0.6, fl(f) + 0.75, 5.1, 5.25, 'ladrillo', BR2);
    bay(7.2, 9.6, fl(f) + 0.7, fl(f) + 2.15, 5.2, f + 1, 0.7);
    bay(11.85, 14.4, fl(f) + (f === 4 ? 1.05 : 0.65), fl(f) + 2.15, 7.2, f + 2, 0.7);
    if (f < 5) bay(17.45, 20.0, fl(f) + 0.65, fl(f) + 2.15, 9.4, f, 0.7);
  }
  ventana('frente', 17.9, 19.4, fl(1) + 0.7, fl(1) + 2.1, 9.33, {vidrio: 0xc9b36a, marco: MARCO, nx: 4, ny: 3});
  caja(13.4, 13.9, fl(3) + 2.5, fl(3) + 2.7, 7.14, 7.25, 'metal', NEG);

  // ---------- strips with arches ----------
  franja(9.6, 11.4, 7.5, 5, 16.1);
  franja(14.4, 16.1, 9.7, 5, 16.3);
  franja(20.0, 21.8, 11.75, 4, 16.2);
  baranda('frente', 20.2, 21.6, fl(4) + 0.5, 11.66, {alto: 0.6, color: NEG, cada: 0.3});
  arco(20.65, 21.2, fl(5) + 1.1, fl(5) + 1.5, 11.75, 0);

  // F terrace pergola
  ventana('frente', 17.4, 19.6, 13.6, 15.6, 12.2, {vidrio: VID[0], marco: MARCO, nx: 3});
  caja(17.05, 17.13, 14.3, 15.4, 9.45, 9.53, 'metal', NEG);
  caja(19.87, 19.95, 14.3, 15.4, 9.45, 9.53, 'metal', NEG);
  caja(17.05, 19.95, 15.36, 15.44, 9.45, 9.53, 'metal', NEG);
  cuad([17.05, 15.45, 9.45], [19.95, 15.45, 9.45], [19.95, 15.95, 12.2], [17.05, 15.95, 12.2], 'metal', 0x8d8a78);
  for (let k = 0; k < 4; k++) {
    const x = 17.05 + k * 0.95;
    cuad([x, 15.3, 9.5], [x, 15.45, 9.5], [x, 15.95, 12.2], [x, 15.8, 12.2], 'metal', NEG);
  }

  // ---------- H ----------
  bay(22.45, 24.6, fl(5) + 0.65, fl(5) + 2.15, 11.4, 0, 0.6);
  bay(22.45, 24.6, fl(4) + 0.65, fl(4) + 2.15, 11.4, 2, 0.6);
  for (let f = 1; f < 4; f++) marcoLad(22.4, 23.75, fl(f) + 0.95, fl(f) + 2.05, 11.4, f + (f === 3 ? 0 : 3), 2);

  // ---------- I : two projecting upper floors ----------
  {
    const yb = fl(4) + 0.1;
    caja(24.6, 27.2, yb, 16.3, 12.8, 13.65, 'concreto', TAN);
    caja(24.6, 27.2, 16.3, 16.44, 12.8, 13.0, 'concreto', TAN);
    techo(24.7, 27.1, 13.0, 13.7, 16.32, 'concreto', GRIS);
    cuad([24.6, yb - 0.05, 12.8], [27.2, yb - 0.05, 12.8], [27.2, yb - 0.6, 13.6], [24.6, yb - 0.6, 13.6], 'concreto', TAN2);
    for (const x of [24.6, 27.2])
      cuad([x, yb, 12.8], [x, yb, 13.6], [x, yb - 0.6, 13.6], [x, yb - 0.05, 12.8], 'concreto', TAN2);
    pano('frente', 24.6, 27.2, yb - 0.05, yb, 12.8, 'concreto', TAN);
    bay(24.95, 27.2, fl(4) + 0.65, fl(4) + 2.1, 12.8, 3, 0.55, 3);
    bay(24.95, 27.2, fl(5) + 0.65, fl(5) + 2.1, 12.8, 1, 0.55, 3);
    marcoLad(25.1, 26.4, fl(3) + 0.95, fl(3) + 2.0, 13.6, 0, 2);
    marcoLad(25.1, 26.4, fl(2) + 0.95, fl(2) + 2.0, 13.6, 2, 2);
  }

  // ---------- J ----------
  marcoLad(27.95, 29.25, fl(5) + 0.4, fl(5) + 2.1, 14.3, 1, 2);
  pano('frente', 27.6, 29.6, fl(2) + 0.4, fl(3) + 1.25, 14.28, 'concreto', TAN);
  arco(27.7, 29.5, fl(3) + 0.5, fl(3) + 1.25, 14.26, 0);
  baranda('frente', 27.75, 29.45, fl(3) + 0.5, 14.17, {alto: 0.6, color: NEG, cada: 0.35});
  ventana('frente', 27.7, 29.5, fl(2) + 0.55, fl(2) + 2.15, 14.28, {vidrio: VID[2], marco: MARCO, nx: 5, ny: 4});
  aviso('frente', 28.6, 29.2, fl(2) + 1.4, fl(2) + 1.95, 14.19, 'SE ARRIENDA', {fondo: 0xf4f2ee, tinta: 0xc02a2a});

  // ---------- right end wall ----------
  for (let f = 1; f < 5; f++) {
    const y = fl(f);
    caja(31.9, 32.01, y + 0.85, y + 1.95, 16.6, 17.7, 'ladrillo', BR2);
    ventana('der', 16.85, 17.45, y + 1.1, y + 1.7, 32.01, {vidrio: VID[0], marco: MARCO});
    ventana('der', 18.6, 20.0, y + 0.65, y + 2.1, 31.95, {vidrio: vid(f), marco: MARCO, nx: 2});
    caja(31.9, 32.17, y + 0.45, y + 0.65, 18.45, 20.15, 'ladrillo', BR2);
    caja(31.9, 32.15, y + 2.1, y + 2.24, 18.45, 20.15, 'ladrillo', BR2);
  }
  ventana('der', 16.0, 17.0, 0.1, 2.3, 31.95, {vidrio: VID[0], marco: MARCO});
  ventana('der', 18.2, 19.8, 0.8, 2.3, 31.95, {vidrio: VID[2], marco: MARCO, nx: 3});

  // ---------- oblique ground-floor bodies along the street line ----------
  const S = 14.5 / 32.1, OFF = 0.2;
  const P = (x, y, o) => [x, y, S * x + o];
  const obl = (x0, x1, y0, y1, o, mat, col) =>
    cuad(P(x0, y0, o), P(x1, y0, o), P(x1, y1, o), P(x0, y1, o), mat, col);
  const cuerpo = (xa, xb, h, zb, mat, col) => {
    obl(xa, xb, 0, h, OFF, mat, col);
    for (const x of [xa, xb]) cuad(P(x, 0, OFF), [x, 0, zb], [x, h, zb], P(x, h, OFF), mat, col);
    cuad(P(xa, h - 0.15, OFF), P(xb, h - 0.15, OFF), [xb, h - 0.15, zb], [xa, h - 0.15, zb], 'concreto', GRIS);
    cuad(P(xa, h, OFF), P(xb, h, OFF), P(xb, h, OFF + 0.2), P(xa, h, OFF + 0.2), mat, col);
    cuad(P(xa, h - 0.15, OFF + 0.2), P(xb, h - 0.15, OFF + 0.2), P(xb, h, OFF + 0.2), P(xa, h, OFF + 0.2), mat, col);
  };
  const ventObl = (x0, x1, y0, y1, nx, ny, col) => {
    obl(x0 - 0.15, x1 + 0.15, y0 - 0.17, y1 + 0.17, 0.16, 'ladrillo', BR2);
    obl(x0, x1, y0, y1, 0.12, 'metal', MARCO);
    const g = 0.045, w = (x1 - x0 - g) / nx, h = (y1 - y0 - g) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++)
      obl(x0 + g + i * w, x0 + (i + 1) * w, y0 + g + j * h, y0 + (j + 1) * h, 0.08, 'vidrio', col);
  };

  // left: brick podium with terrace
  cuerpo(0.35, 7.2, 3.3, 5.3, 'ladrillo', BR);
  obl(0.35, 7.2, 2.55, 3.3, 0.17, 'concreto', TAN);
  cuad(P(7.21, 2.55, 0.17), [7.21, 2.55, 5.2], [7.21, 3.3, 5.2], P(7.21, 3.3, 0.17), 'concreto', TAN);
  obl(0.35, 7.2, 3.72, 3.78, 0.28, 'metal', NEG);
  for (let k = 0; k <= 14; k++) {
    const x = 0.36 + k * 0.486;
    obl(x, x + 0.035, 3.2, 3.75, 0.28, 'metal', NEG);
  }

  // right: single-storey tan part with dark band
  cuerpo(20.0, 24.65, 3.1, 11.85, 'concreto', TAN);
  ventObl(20.75, 22.3, 0.5, 2.15, 4, 3, 0x9aa5a8);
  ventObl(22.65, 24.2, 0.5, 2.15, 4, 3, 0x9aa5a8);
  obl(22.6, 24.65, 2.45, 2.75, 0.13, 'liso', NEG);
  obl(24.4, 24.65, 2.75, 3.5, 0.13, 'liso', NEG);
  obl(20.05, 20.3, 0, 2.7, 0.13, 'liso', NEG);

  // right: two-storey tan part
  cuerpo(24.65, 31.95, 5.4, 15.3, 'concreto', TAN);
  obl(24.65, 31.95, 2.72, 2.78, 0.16, 'concreto', TAN2);
  ventObl(25.7, 26.6, 3.45, 4.65, 2, 1, VID[0]);
  ventObl(27.3, 29.1, 3.45, 4.65, 3, 1, VID[0]);
  ventObl(29.55, 31.4, 3.45, 4.65, 3, 1, VID[0]);
  ventObl(27.3, 29.15, 0.45, 2.2, 5, 4, 0x929da0);
  ventObl(29.6, 31.45, 0.45, 2.2, 3, 3, 0xa3a898);
  obl(31.5, 31.85, 2.95, 3.12, 0.15, 'liso', 0x1f6b5c);

  // ---------- entrance: awning, pillars, gate ----------
  cuad(P(13.0, 2.6, 0.12), P(19.8, 2.6, 0.12), P(19.8, 3.1, 1.5), P(13.0, 3.1, 1.5), 'metal', 0x4a4c4e);
  obl(13.0, 19.8, 2.45, 2.6, 0.12, 'metal', NEG);
  caja(14.4, 17.0, 2.95, 3.1, 8.2, 9.75, 'concreto', 0x4a4c4e);
  for (const x of [13.1, 16.9, 19.35]) {
    const z = S * (x + 0.35) + 0.15;
    caja(x, x + 0.35, 0, 2.62, z, z + 0.35, 'ladrillo', BR2);
  }
  ventana('frente', 17.5, 19.3, 0.05, 2.35, 9.4, {vidrio: 0x39444a, marco: NEG, nx: 3});
  ventana('frente', 14.6, 15.9, 0.6, 2.4, 9.7, {vidrio: 0x4b4038, marco: NEG, nx: 2});
  ventana('frente', 11.9, 14.0, 0.5, 2.4, 7.2, {vidrio: VID[2], marco: MARCO, nx: 3});
  ventana('frente', 9.75, 11.25, 0.5, 2.4, 7.5, {vidrio: VID[1], marco: MARCO, nx: 2});
  ventana('frente', 7.6, 9.3, 0.6, 2.4, 5.2, {vidrio: VID[0], marco: MARCO, nx: 2});
  // fence on low brick wall
  const reja = (xa, xb, y0, y1) => {
    obl(xa, xb, 0, y0, 0.2, 'ladrillo', BR2);
    obl(xa, xb, 0, y0, 0.36, 'ladrillo', BR2);
    cuad(P(xa, y0, 0.2), P(xb, y0, 0.2), P(xb, y0, 0.36), P(xa, y0, 0.36), 'ladrillo', BR2);
    obl(xa, xb, y1 - 0.12, y1 - 0.06, 0.27, 'metal', NEG);
    obl(xa, xb, y0 + 0.1, y0 + 0.16, 0.27, 'metal', NEG);
    const n = Math.round((xb - xa) / 0.2);
    for (let k = 0; k <= n; k++) {
      const x = xa + (xb - xa - 0.035) * k / n;
      obl(x, x + 0.035, y0, y1, 0.27, 'metal', NEG);
    }
  };
  reja(7.2, 13.1, 0.55, 2.3);
  reja(13.45, 16.9, 0.55, 2.45);
  reja(17.25, 19.35, 0.08, 2.45);

  // ---------- black downpipes and flue ----------
  caja(9.6, 9.76, 0, 16.2, 7.32, 7.52, 'metal', NEG);
  caja(11.2, 11.4, 0, 16.4, 7.28, 7.52, 'metal', NEG);
  caja(14.4, 14.6, 0, 16.5, 9.48, 9.72, 'metal', NEG);
  caja(20.0, 20.17, 11.2, 17.1, 11.56, 11.76, 'metal', NEG);
  caja(19.96, 20.22, 17.1, 17.25, 11.52, 11.8, 'metal', NEG);

  // ---------- back facade ----------
  const cols = [[0.9, 2.7], [3.4, 5.1], [6.2, 8.8], [9.9, 11.1], [11.9, 13.9], [14.7, 15.9],
    [17.5, 19.5], [20.3, 21.5], [22.2, 24.2], [25.0, 26.8], [27.7, 29.4], [30.3, 31.6]];
  for (let f = 0; f < 6; f++) for (let c = 0; c < cols.length; c++)
    ventana('fondo', cols[c][0], cols[c][1], fl(f) + 0.75, fl(f) + 2.1, ZB,
      {vidrio: vid(f + c * 3), marco: MARCO, nx: 2});
  for (let f = 1; f < 6; f++)
    pano('fondo', 0.35, 31.95, fl(f) - 0.1, fl(f) + 0.1, ZB + 0.02, 'concreto', TAN2);

  // ---------- roof ----------
  caja(10.2, 13.8, 16.0, 17.6, 14.0, 17.4, 'ladrillo', BR);
  techo(10.3, 13.7, 14.1, 17.3, 17.595, 'concreto', GRIS);
  ventana('frente', 11.4, 12.4, 16.6, 17.4, 14.0, {vidrio: VID[0], marco: MARCO});
  caja(22.4, 25.4, 16.2, 17.4, 16.2, 18.8, 'concreto', TAN);
  caja(6.6, 8.6, 16.1, 16.7, 9.0, 11.5, 'vidrio', 0x90a0a6);
  caja(2.2, 3.2, 16.0, 17.0, 12.0, 13.0, 'ladrillo', BR2);
}
