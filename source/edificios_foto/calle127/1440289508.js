export const medidas = { ancho: 10.0, fondo: 17.9, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4df, W2 = 0xd6d6d0, VERDE = 0x7d8c4b, BLANCO = 0xf0f0ec, GRIS = 0x9a9a94;
  const VID = 0x8f9a98, CORT = 0xb4bab2, OSC = 0x59635f, ALU = 0xc9ccca;
  const X0 = 0.08, X1 = 9.92, ZB = 17.8;
  const ZU = -0.6;   // upper floor plane, cantilevered over the sidewalk
  const GP = 0.2;    // recessed ground floor glass plane
  const UP = -0.42;  // recessed upper floor glass plane

  // ---------- main volumes ----------
  caja(X0, X1, 0, 3.15, GP, ZB, 'liso', W);
  caja(X0, X1, 3.15, 6.12, UP, ZB, 'liso', W);

  // ---------- ground floor front wall, with real openings ----------
  const gy0 = 0.55, gy1 = 2.65;
  caja(X0, X1, gy1, 3.15, 0, GP, 'liso', W2);
  caja(X0, 0.4, 0, gy1, 0, GP, 'liso', W);
  caja(0.4, 3.7, 0, gy0, 0, GP, 'liso', W);
  caja(3.7, 4.05, 0, gy1, 0, GP, 'liso', W);
  caja(6.75, 7.85, 0, gy1, 0, GP, 'liso', W);
  caja(7.85, 9.6, 0, gy0, 0, GP, 'liso', W);
  caja(9.6, X1, 0, gy1, 0, GP, 'liso', W);

  ventana('frente', 0.4, 3.7, gy0, gy1, GP, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 7.85, 9.6, gy0, gy1, GP, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});

  // white security grilles
  const reja = (a, b, nx, ny) => {
    for (let i = 0; i <= nx; i++) {
      const x = a + 0.012 + (b - a - 0.024) * i / nx;
      caja(x - 0.011, x + 0.011, gy0, gy1, 0.03, 0.055, 'metal', BLANCO);
    }
    for (let j = 0; j <= ny; j++) {
      const y = gy0 + 0.012 + (gy1 - gy0 - 0.024) * j / ny;
      caja(a, b, y - 0.011, y + 0.011, 0.025, 0.05, 'metal', BLANCO);
    }
  };
  reja(0.4, 3.7, 18, 11);
  caja(2.0, 2.08, gy0, gy1, 0.01, 0.07, 'metal', BLANCO);
  reja(7.85, 9.6, 10, 11);

  // ---------- white ribbed metal gate ----------
  const d0 = 4.05, d1 = 6.75;
  caja(d0, d1, 0, gy1, 0.1, GP, 'metal', 0xdededa);
  caja(d0, d0 + 0.06, 0, gy1, 0.04, 0.1, 'metal', BLANCO);
  caja(d1 - 0.06, d1, 0, gy1, 0.04, 0.1, 'metal', BLANCO);
  caja(d0 + 0.06, d1 - 0.06, gy1 - 0.06, gy1, 0.04, 0.1, 'metal', BLANCO);
  for (let i = 1; i < 20; i++) {
    const x = d0 + (d1 - d0) * i / 20;
    caja(x - 0.016, x + 0.016, 0.04, gy1 - 0.06, 0.08, 0.1, 'metal', 0xcfcfca);
  }
  // leaf joints and wicket door
  for (const x of [4.93, 5.87]) {
    caja(x - 0.012, x + 0.012, 0.02, gy1 - 0.06, 0.072, 0.1, 'metal', 0x8d8f8c);
  }
  caja(4.93, 5.87, 1.98, 2.01, 0.072, 0.1, 'metal', 0xa5a7a3);
  // notices stuck on the gate, and lock
  caja(5.02, 5.42, 1.42, 1.68, 0.066, 0.1, 'liso', 0xf6f6f2);
  caja(5.45, 5.8, 1.44, 1.68, 0.066, 0.1, 'liso', 0xeeeeea);
  for (let k = 0; k < 3; k++) {
    pano('frente', 5.07, 5.37, 1.48 + k * 0.06, 1.5 + k * 0.06, 0.06, 'liso', 0x8b8f92);
    pano('frente', 5.5, 5.75, 1.49 + k * 0.06, 1.51 + k * 0.06, 0.06, 'liso', 0x8b8f92);
  }
  caja(5.74, 5.82, 1.05, 1.18, 0.05, 0.1, 'metal', 0x55585a);

  // ---------- upper floor front wall ----------
  const uy0 = 3.75, uy1 = 5.5;
  caja(X0, X1, 3.15, uy0, ZU, UP, 'liso', W);
  caja(X0, X1, uy1, 6.32, ZU, UP, 'liso', W);
  caja(X0, 0.4, uy0, uy1, ZU, UP, 'liso', W);
  caja(7.05, 7.3, uy0, uy1, ZU, UP, 'liso', W);
  caja(9.72, X1, uy0, uy1, ZU, UP, 'liso', W);
  // projecting sill and slab edge shadow line
  caja(0.36, 9.76, uy0 - 0.06, uy0, ZU - 0.04, ZU, 'liso', W2);
  caja(X0, X1, 3.13, 3.19, ZU - 0.015, ZU, 'liso', GRIS);

  // curtain-lined window bands with upper transom
  const ty = 5.13;
  const xs = [0.4, 1.5, 2.6, 3.7, 4.82, 5.94, 7.05];
  for (let i = 0; i < 6; i++) {
    const c = i === 0 ? OSC : (i === 1 ? 0x7e8883 : CORT);
    ventana('frente', xs[i], xs[i + 1], uy0, ty, UP, {vidrio: c, marco: ALU, grosor: 0.035, saliente: 0.05});
  }
  for (let i = 0; i < 3; i++) {
    ventana('frente', xs[i * 2], xs[i * 2 + 2], ty, uy1, UP, {vidrio: i === 0 ? 0x7e8883 : CORT, marco: ALU, grosor: 0.035, saliente: 0.05});
  }
  ventana('frente', 7.3, 9.72, uy0, ty, UP, {vidrio: CORT, marco: ALU, grosor: 0.035, saliente: 0.05, nx: 2, ny: 1});
  ventana('frente', 7.3, 9.72, ty, uy1, UP, {vidrio: CORT, marco: ALU, grosor: 0.035, saliente: 0.05});

  // small green address plaque on the slab edge
  caja(5.7, 5.92, 3.27, 3.41, ZU - 0.02, ZU, 'liso', 0x2f7d63);

  // ---------- round signs ----------
  const disco = (cx, cy, r, z, color) => {
    const n = 28;
    const P = k => {
      const t = 2 * Math.PI * k / n;
      return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    };
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], P(k), P(k + 1), P(k + 2), 'liso', color);
  };
  const hoja = (cx, cy, z, ang, l, w, color) => {
    const s = Math.sin(ang), c = Math.cos(ang), m = l * 0.5;
    cuad([cx, cy, z],
         [cx + s * m + c * w, cy + c * m - s * w, z],
         [cx + s * l, cy + c * l, z],
         [cx + s * m - c * w, cy + c * m + s * w, z], 'liso', color);
  };
  const corazon = (cx, cy, z, e, color) => {
    const n = 28;
    const H = (k, f) => {
      const t = 2 * Math.PI * k / n, s = Math.sin(t);
      const x = 16 * s * s * s;
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      return [cx + x * e * f, cy + y * e * f, z];
    };
    for (let k = 0; k < n; k++) cuad(H(k, 1), H(k + 1, 1), H(k + 1, 0.82), H(k, 0.82), 'liso', color);
  };

  // CANNAMED sign
  const sx = 8.6, sy = 4.56;
  caja(sx - 0.45, sx + 0.45, sy - 0.45, sy + 0.45, -0.51, UP, 'liso', BLANCO);
  disco(sx, sy, 0.76, -0.515, BLANCO);
  disco(sx, sy, 0.73, -0.527, 0x2d8058);
  disco(sx, sy, 0.51, -0.539, 0xf3f3ee);
  corazon(sx, sy + 0.02, -0.551, 0.0265, 0xb93a3c);
  for (let i = -3; i <= 3; i++) {
    const l = 0.38 - Math.abs(i) * 0.05;
    hoja(sx, sy - 0.12, -0.563, i * 0.5, l, 0.042, 0x4c9b45);
  }
  caja(sx - 0.012, sx + 0.012, sy - 0.27, sy - 0.1, -0.563, -0.54, 'liso', 0x4c9b45);
  aviso('frente', sx - 0.33, sx + 0.33, sy + 0.51, sy + 0.64, -0.551, 'CANNAMED', {fondo: 0x2d8058, tinta: 0xffffff});
  aviso('frente', sx - 0.38, sx + 0.38, sy - 0.62, sy - 0.51, -0.551, 'MEDICINA CON PASIÓN', {fondo: 0x2d8058, tinta: 0xffffff});

  // two smaller round signs
  for (const cx of [4.45, 6.35]) {
    const cy = 4.68;
    caja(cx - 0.2, cx + 0.2, cy - 0.2, cy + 0.2, -0.51, UP, 'liso', BLANCO);
    disco(cx, cy, 0.39, -0.515, 0xb5574a);
    disco(cx, cy, 0.365, -0.527, 0xe9e2c4);
    disco(cx, cy, 0.25, -0.539, 0xf4f3ec);
    aviso('frente', cx - 0.22, cx + 0.22, cy - 0.05, cy + 0.07, -0.551, 'CANNAMED', {fondo: 0xf4f3ec, tinta: 0x2d8058});
    hoja(cx, cy + 0.09, -0.551, 0, 0.12, 0.025, 0x4c9b45);
    hoja(cx, cy + 0.09, -0.551, 0.8, 0.1, 0.022, 0x4c9b45);
    hoja(cx, cy + 0.09, -0.551, -0.8, 0.1, 0.022, 0x4c9b45);
    caja(cx - 0.17, cx + 0.17, cy - 0.15, cy - 0.12, -0.55, -0.53, 'liso', 0xb5574a);
  }

  // ---------- lower roof, parapets and green coping ----------
  techo(X0 + 0.15, X1 - 0.15, UP, ZB - 0.15, 6.135, 'concreto', 0x9b9a93);
  caja(X0, X0 + 0.15, 6.12, 6.32, UP, ZB, 'liso', W);
  caja(X1 - 0.15, X1, 6.12, 6.32, UP, ZB, 'liso', W);
  caja(X0 + 0.15, X1 - 0.15, 6.12, 6.32, ZB - 0.15, ZB, 'liso', W);
  caja(0, 10, 6.32, 6.45, ZU - 0.08, UP + 0.02, 'liso', VERDE);
  caja(0, 0.25, 6.32, 6.45, UP + 0.02, ZB, 'liso', VERDE);
  caja(9.75, 10, 6.32, 6.45, UP + 0.02, ZB, 'liso', VERDE);
  caja(0.25, 9.75, 6.32, 6.45, ZB - 0.2, ZB, 'liso', VERDE);

  // ---------- set-back upper volume ----------
  const ax0 = 1.5, ax1 = 9.72, az0 = 2.4, az1 = 11.5;
  caja(ax0, ax1, 6.12, 8.1, az0, az1, 'liso', W);
  techo(ax0 + 0.15, ax1 - 0.15, az0 + 0.15, az1 - 0.15, 8.115, 'concreto', 0x9b9a93);
  caja(ax0, ax1, 8.1, 8.32, az0, az0 + 0.15, 'liso', W);
  caja(ax0, ax1, 8.1, 8.32, az1 - 0.15, az1, 'liso', W);
  caja(ax0, ax0 + 0.15, 8.1, 8.32, az0 + 0.15, az1 - 0.15, 'liso', W);
  caja(ax1 - 0.15, ax1, 8.1, 8.32, az0 + 0.15, az1 - 0.15, 'liso', W);
  caja(ax0 - 0.07, ax1 + 0.07, 8.32, 8.45, az0 - 0.07, az0 + 0.18, 'liso', VERDE);
  caja(ax0 - 0.07, ax1 + 0.07, 8.32, 8.45, az1 - 0.18, az1 + 0.07, 'liso', VERDE);
  caja(ax0 - 0.07, ax0 + 0.18, 8.32, 8.45, az0 + 0.18, az1 - 0.18, 'liso', VERDE);
  caja(ax1 - 0.18, ax1 + 0.07, 8.32, 8.45, az0 + 0.18, az1 - 0.18, 'liso', VERDE);
  // terrace openings at the rear and left of the set-back volume
  ventana('izq', 5.0, 6.6, 6.95, 7.75, ax0, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('izq', 8.2, 9.8, 6.95, 7.75, ax0, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('fondo', 3.0, 5.0, 6.95, 7.75, az1, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  caja(6.6, 7.5, 6.12, 7.95, az1, az1 + 0.05, 'metal', 0xb9bcb8);

  // ---------- left side: blank near the street, windows further back ----------
  rejilla(4.2, 17.0, 4.0, 5.35, 5, 1, (a, b, y0, y1) => {
    ventana('izq', a, b, y0, y1, X0, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
    caja(0.01, X0, y0 - 0.07, y0, a - 0.05, b + 0.05, 'liso', W2);
  }, {margenX: 0.45, margenY: 0});
  rejilla(4.2, 17.0, 1.15, 2.35, 5, 1, (a, b, y0, y1, i) => {
    if (i === 2) {
      caja(0.03, X0, 0, 2.35, a + 0.3, a + 1.3, 'metal', 0xb9bcb8);
    } else {
      ventana('izq', a, b, y0, y1, X0, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
    }
  }, {margenX: 0.45, margenY: 0});
  caja(0.05, X0, 3.12, 3.2, 0, ZB, 'liso', W2);

  // ---------- right side: blank party wall with floor joint ----------
  caja(X1, 9.95, 3.12, 3.2, 0, ZB, 'liso', W2);

  // ---------- back facade ----------
  rejilla(0.6, 9.4, 4.0, 5.35, 3, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, ZB, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  ventana('fondo', 1.0, 3.1, 1.1, 2.4, ZB, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('fondo', 6.87, 9.0, 1.1, 2.4, ZB, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  caja(4.45, 5.45, 0, 2.3, ZB, ZB + 0.05, 'metal', 0xb9bcb8);
}
