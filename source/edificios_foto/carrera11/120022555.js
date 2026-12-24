export const medidas = { ancho: 15.6, fondo: 39.6, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8664b, BRICK2 = 0x9c5c44, MARMOL = 0xd9d3c7, VETA = 0xb99f80, JUNTA = 0xa8a298;
  const MARCO = 0x3a302a, OSC = 0x2b2623, ALERO = 0x8d6d5b, BLANCO = 0xe9ebe8;
  const MAG = 0xb8246a, TEAL = 0x1f8f87, AMA = 0xe0b52e, NAR = 0xe2683a, VERDE = 0x7f9a3c;
  const XI = 3.0, A = 14.8, B = 14.98, C = 15.15, D = 15.3, ZF = 39.5;
  const PISO = 2.85, Y1 = 4.4, HV = 2.0, SOF = 3.4, YT = Y1 + 5 * PISO + HV; // 20.65
  const tonos = [0x9fb2bb, 0x7f95a3, 0xb4c0c2, 0x6f8797, 0xa8b7bb, 0x8a9fab, 0x94a6a8];

  // ---------- Tower ----------
  caja(XI + 0.02, A - 0.2, SOF, YT, 0.2, 1.6, 'liso', OSC);
  caja(XI, XI + 0.08, SOF, YT, 0.08, 1.6, 'ladrillo', BRICK2);
  caja(XI, A, SOF, YT, 1.6, ZF, 'ladrillo', BRICK);
  caja(A - 0.1, B, SOF, YT, 4.5, 10.5, 'ladrillo', BRICK);
  caja(A - 0.1, C, SOF, YT, 10.5, 22.5, 'ladrillo', BRICK2);
  caja(A - 0.1, D, SOF, YT, 22.5, ZF, 'ladrillo', BRICK);

  // marble band, wrapping round the right corner
  caja(XI, A, SOF, Y1, 0, 1.6, 'liso', MARMOL);
  // brick spandrels
  for (let k = 1; k < 6; k++) {
    const y = Y1 + k * PISO;
    caja(XI, A, y - 0.85, y, 0, 1.6, 'ladrillo', BRICK);
    caja(XI, A + 0.03, y - 0.05, y + 0.02, -0.04, 1.6, 'metal', MARCO);
    caja(XI, A + 0.02, y - 0.89, y - 0.83, -0.02, 1.6, 'metal', MARCO);
  }
  caja(XI, A + 0.03, Y1 - 0.05, Y1 + 0.02, -0.04, 1.6, 'metal', MARCO);

  // main facade strip windows: narrow first bay plus three wide ones
  const ejes = [XI + 0.08, 5.4, 8.55, 11.7, A - 0.12];
  for (let k = 0; k < 6; k++) {
    const y = Y1 + k * PISO + 0.02, ym = y + 0.52, yt = y + HV - 0.06;
    for (let b = 0; b < 4; b++) {
      const a0 = ejes[b] + (b ? 0.08 : 0.02), a1 = ejes[b + 1] - 0.08;
      const v = tonos[(k * 3 + b * 2) % 7], v2 = tonos[(k + b * 3 + 1) % 7];
      const o = { vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.07 };
      ventana('frente', a0, a1, y, ym, 0.2, { vidrio: 0x5f7380, marco: MARCO, grosor: 0.06, saliente: 0.09, nx: b ? 2 : 1, ny: 1 });
      if (b === 0) {
        ventana('frente', a0, a1 - 0.42, ym, yt, 0.2, o);
        ventana('frente', a1 - 0.42, a1, ym, yt, 0.2, { vidrio: v2, marco: MARCO, grosor: 0.06, saliente: 0.1 });
      } else {
        ventana('frente', a0, a0 + 0.36, ym, yt, 0.2, { vidrio: v2, marco: MARCO, grosor: 0.06, saliente: 0.1 });
        ventana('frente', a0 + 0.36, a1 - 0.36, ym, yt, 0.2, o);
        ventana('frente', a1 - 0.36, a1, ym, yt, 0.2, { vidrio: v2, marco: MARCO, grosor: 0.06, saliente: 0.1 });
      }
      if (b) caja(ejes[b] - 0.08, ejes[b] + 0.08, y, yt + 0.06, 0.04, 0.22, 'metal', MARCO);
    }
    // glazed corner and its return
    caja(A - 0.22, A - 0.06, y, yt + 0.06, 0.06, 0.24, 'metal', MARCO);
    ventana('der', 0.26, 1.56, y, ym, A - 0.2, { vidrio: 0x5f7380, marco: MARCO, saliente: 0.09 });
    ventana('der', 0.26, 1.1, ym, yt, A - 0.2, { vidrio: tonos[(k * 2 + 1) % 7], marco: MARCO, saliente: 0.07 });
    ventana('der', 1.1, 1.56, ym, yt, A - 0.2, { vidrio: tonos[(k + 3) % 7], marco: MARCO, saliente: 0.1 });
  }

  // marble joints and veins
  for (let i = 1; i < 8; i++) {
    const x = XI + i * 1.475;
    pano('frente', x - 0.01, x + 0.01, SOF, Y1 - 0.06, -0.008, 'liso', JUNTA);
  }
  for (let i = 0; i < 6; i++) {
    const x = XI + 0.15 + i * 1.475, s = i % 2 ? 1 : -1, m = x + 0.55;
    cuad([m - s * 0.5, 3.45, -0.006], [m - s * 0.36, 3.45, -0.006], [m + s * 0.55, 4.3, -0.006], [m + s * 0.47, 4.3, -0.006], 'liso', VETA);
    cuad([m - s * 0.1, 3.45, -0.006], [m - s * 0.05, 3.45, -0.006], [m + s * 0.6, 4.0, -0.006], [m + s * 0.58, 4.04, -0.006], 'liso', 0xc6b49b);
  }
  aviso('frente', 12.5, 14.3, 3.9, 4.27, -0.015, 'SEÑORIAL', { fondo: MARMOL, tinta: 0x3a3a3c });
  aviso('frente', 12.4, 14.4, 3.5, 3.87, -0.015, '93A-24/26', { fondo: MARMOL, tinta: 0x3a3a3c });

  // ---------- Right side windows ----------
  const lado = [
    [5.4, 6.3, 0.55, 1.9, B, 2], [8.1, 9.4, 0.5, 1.85, B, 2],
    [11.5, 15.0, 0.45, 1.9, C, 3], [16.4, 17.3, 0.5, 1.85, C, 1],
    [18.4, 19.2, 1.2, 1.85, C, 1], [20.3, 21.5, 0.5, 1.85, C, 2],
    [23.4, 26.9, 0.45, 1.9, D, 3], [28.4, 29.3, 0.5, 1.85, D, 1],
    [30.6, 31.8, 0.5, 1.85, D, 2], [33.2, 36.2, 0.45, 1.9, D, 3], [37.4, 38.4, 0.5, 1.85, D, 1]
  ];
  for (let k = 0; k < 6; k++) {
    const y = Y1 + k * PISO;
    lado.forEach((w, i) => {
      ventana('der', w[0], w[1], y + w[2], y + w[3], w[4], { vidrio: tonos[(k * 2 + i) % 7], marco: MARCO, nx: w[5] });
      caja(w[4] - 0.02, w[4] + 0.08, y + w[2] - 0.08, y + w[2], w[0] - 0.05, w[1] + 0.05, 'liso', 0x7d4a38);
    });
  }

  // ---------- Left side ----------
  const izq = [[2.0, 2.8, 1], [5.0, 6.2, 2], [9.0, 10.2, 2], [14, 16.8, 3], [19, 20, 1], [23, 25.8, 3], [29, 30, 1], [33, 35.8, 3]];
  for (let k = 0; k < 6; k++) {
    const y = Y1 + k * PISO;
    izq.forEach((w, i) => {
      if (k === 0 && w[0] < 12.5) return;
      ventana('izq', w[0], w[1], y + 0.55, y + 1.9, XI, { vidrio: tonos[(k + i * 2) % 7], marco: MARCO, nx: w[2] });
    });
  }

  // ---------- Back ----------
  for (let k = 0; k < 6; k++) {
    const y = Y1 + k * PISO;
    rejilla(XI + 0.4, 14.9, y + 0.5, y + 1.9, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: tonos[(k + i * 3) % 7], marco: MARCO, nx: i % 2 ? 2 : 3 });
    }, { margenX: 0.35, margenY: 0 });
  }

  // ---------- Roof ----------
  caja(XI, 15.48, YT, YT + 0.18, -0.8, ZF, 'liso', 0x6e5548);
  caja(XI, 15.48, YT + 0.18, YT + 0.62, -0.85, ZF, 'concreto', ALERO);
  caja(2.65, XI, YT, YT + 0.62, 1.0, ZF, 'concreto', ALERO);
  techo(3.3, 15.2, -0.5, 39.2, YT + 0.635, 'concreto', 0x8b8882);
  caja(6.8, 11.2, YT + 0.6, 23.0, 15, 21, 'ladrillo', BRICK2);
  caja(6.65, 11.35, 23.0, 23.2, 14.85, 21.15, 'concreto', ALERO);
  ventana('frente', 8.2, 9.8, 21.7, 22.6, 15, { vidrio: 0x7f95a3, marco: MARCO, nx: 2 });
  caja(8, 10, YT + 0.6, 22.2, 28, 30, 'concreto', 0x99958c);

  // ---------- Main ground floor ----------
  const ZL = 1.0, XS = 13.6;
  caja(XI, 3.4, 0, SOF, 0.55, 6.5, 'liso', MARMOL);
  caja(3.4, 5.0, 0, SOF, 2.2, 6.5, 'liso', 0x4b4642);
  caja(5.0, XS, 0, SOF, ZL, 6.5, 'liso', 0x4b4642);
  caja(XI, 12.7, 0, SOF, 6.5, ZF, 'ladrillo', BRICK2);
  // recessed entrance
  ventana('frente', 3.45, 4.95, 0.05, 2.75, 2.2, { vidrio: 0x55626a, marco: 0x8c8f90, nx: 2 });
  pano('izq', ZL, 2.2, 0.05, 2.75, 4.99, 'vidrio', 0x6f7d84);
  // glazed fronts
  ventana('frente', 5.0, 7.1, 0.1, 2.8, ZL, { vidrio: 0x7d8b8f, marco: 0xb9bcba, nx: 3 });
  ventana('frente', 7.1, 9.4, 0.1, 2.8, ZL, { vidrio: 0x46525a, marco: 0x3f3c3a, nx: 2 });
  caja(9.4, 10.2, 0, SOF, 0.6, ZL + 0.1, 'liso', MARMOL);
  ventana('frente', 10.2, XS, 0.15, 2.8, ZL, { vidrio: 0x7f8c92, marco: 0x55524f, nx: 2 });
  caja(5.0, XS, 0, 0.12, ZL - 0.08, ZL + 0.1, 'concreto', 0x77716a);
  aviso('frente', 9.63, 9.97, 1.75, 2.2, 0.585, 'NO', { fondo: 0xf4f0ee, tinta: 0xc62828 });
  // side return of the shop, then brick
  ventana('der', 1.05, 6.4, 0.15, 3.2, XS, { vidrio: 0x74727c, marco: 0x55524f, nx: 3 });
  const banda = [MAG, AMA, TEAL, MAG, NAR, MAG, AMA];
  for (let i = 0; i < 7; i++) {
    const z = 1.2 + i * 0.73, h = 0.35 * (i % 3);
    pano('der', z, z + 0.73, 0.9 + h * 0.5, 2.0 + h, XS + 0.045, 'liso', banda[i]);
  }

  // discs and domes made of strips
  const disco = (cx, cy, r, p, col, yMin, yMax) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const xa = -r + 2 * r * i / n, xb = -r + 2 * r * (i + 1) / n;
      const ha = Math.sqrt(Math.max(0, r * r - xa * xa)), hb = Math.sqrt(Math.max(0, r * r - xb * xb));
      const f = v => Math.max(yMin, Math.min(yMax, v));
      const a = f(cy - ha), b = f(cy - hb), c = f(cy + hb), d = f(cy + ha);
      if (c - b < 0.005 && d - a < 0.005) continue;
      cuad([cx + xa, a, p], [cx + xb, b, p], [cx + xb, c + 0.002, p], [cx + xa, d + 0.002, p], 'liso', col);
    }
  };
  // coloured vinyls on the glass
  const zv = ZL - 0.07;
  const cols = [MAG, NAR, TEAL, AMA, MAG, VERDE, TEAL];
  pano('frente', 10.25, 13.5, 1.25, 1.75, zv, 'liso', MAG);
  for (let i = 0; i < 6; i++) disco(10.55 + i * 0.53, i % 2 ? 1.25 : 1.75, 0.27, zv - 0.006 - i * 0.001, cols[(i + 1) % 7], 1.0, 1.95);
  pano('frente', 5.05, 9.35, 1.3, 1.75, zv, 'liso', VERDE);
  for (let i = 0; i < 5; i++) disco(6.7 + i * 0.55, i % 2 ? 1.35 : 1.7, 0.25, zv - 0.006 - i * 0.001, cols[(i + 2) % 7], 1.1, 1.9);
  aviso('frente', 5.1, 6.35, 1.32, 1.73, zv - 0.015, 'Paternidad y Genética', { fondo: VERDE, tinta: 0xffffff });
  aviso('frente', 8.1, 9.3, 1.32, 1.73, zv - 0.015, 'Laboratorio Clínico', { fondo: MAG, tinta: 0xffffff });
  aviso('frente', 11.1, 13.2, 2.38, 2.62, zv, 'Un diagnóstico', { fondo: MAG, tinta: 0xffffff });
  aviso('frente', 11.0, 13.3, 2.18, 2.37, zv, 'oportuno hace la', { fondo: 0x7f8c92, tinta: 0xffffff });
  aviso('frente', 10.9, 13.4, 1.98, 2.17, zv, 'diferencia en tu futuro', { fondo: 0x7f8c92, tinta: 0xffffff });

  // Vitalea light box
  const ZS = 0.4;
  caja(3.4, XS + 0.1, 2.75, SOF, ZS, ZL + 0.05, 'liso', BLANCO);
  aviso('frente', 4.1, 6.0, 2.82, 3.33, ZS - 0.012, 'vitălea', { fondo: BLANCO, tinta: 0x2c2c2e });
  aviso('frente', 11.9, 13.5, 3.08, 3.33, ZS - 0.012, 'laboratorio', { fondo: BLANCO, tinta: 0x8a8d8d });
  aviso('frente', 11.9, 13.0, 2.82, 3.07, ZS - 0.012, 'clínico', { fondo: BLANCO, tinta: 0x8a8d8d });
  disco(8.75, 2.75, 1.05, ZS - 0.012, TEAL, 2.76, 3.39);
  disco(8.35, 3.39, 0.55, ZS - 0.02, AMA, 2.76, 3.39);
  disco(8.6, 3.39, 0.35, ZS - 0.028, NAR, 2.76, 3.39);
  disco(7.75, 2.75, 0.3, ZS - 0.028, MAG, 2.76, 3.39);
  disco(3.6, 3.39, 0.18, ZS - 0.012, AMA, 2.76, 3.39);

  // columns under the overhang along the driveway
  [1.0, 6.7, 13, 19.5, 26, 32.5, 38.6].forEach(z => {
    caja(14.2, A - 0.02, 0, SOF + 0.02, z, z + 0.8, 'liso', MARMOL);
  });
  aviso('frente', 14.28, 14.7, 1.7, 2.35, 0.985, 'P', { fondo: 0xf4f4f2, tinta: 0x222222 });
  ventana('der', 9, 10.2, 0.05, 2.3, 12.7, { vidrio: 0x3f474c, marco: MARCO });
  ventana('der', 22, 24.4, 0.05, 2.4, 12.7, { vidrio: 0x3f474c, marco: MARCO, nx: 2 });
  ventana('fondo', 5, 8, 0.8, 2.6, ZF, { vidrio: 0x6f8797, marco: MARCO, nx: 3 });

  // ---------- Low left wing with terrace ----------
  const ZT = 0.95;
  caja(0.05, XI, 0, 7.0, 2.5, 12, 'ladrillo', BRICK2);
  caja(0.05, XI, 0, Y1, 12, ZF, 'ladrillo', BRICK2);
  techo(0.15, XI, 12.1, 39.4, Y1 + 0.015, 'concreto', 0x8b8882);
  techo(0.15, XI, 1.1, 11.9, 7.015, 'concreto', 0x8b8882);
  caja(0.05, XI, 0, SOF, 1.35, 2.5, 'liso', 0x3a3735);
  caja(0.05, 0.4, 0, SOF, ZT, 1.4, 'liso', 0xbdb6aa);
  caja(0.05, XI, SOF, Y1, ZT, 2.5, 'liso', MARMOL);
  caja(0.05, XI, 6.45, 7.0, ZT, 2.5, 'ladrillo', BRICK);
  caja(0.05, XI, 6.36, 6.46, ZT - 0.02, 2.5, 'metal', MARCO);
  caja(0.05, 0.2, Y1, 6.4, ZT, 2.5, 'ladrillo', BRICK2);
  ventana('frente', 0.25, 2.95, Y1 + 0.05, 6.3, 2.5, { vidrio: 0x5c6a70, marco: MARCO, nx: 3 });
  baranda('frente', 0.1, XI, Y1, ZT + 0.06, { alto: 0.9, color: 0x4a3d35, cada: 0.17 });
  caja(0.05, XI, Y1 + 0.84, Y1 + 0.95, ZT, ZT + 0.12, 'metal', 0x4a3d35);
  caja(0.05, XI, Y1, Y1 + 0.1, ZT, ZT + 0.12, 'metal', 0x4a3d35);
  // planter on the terrace
  caja(1.9, 2.8, Y1, Y1 + 0.45, 1.3, 1.75, 'concreto', 0x6b5142);
  caja(1.95, 2.75, Y1 + 0.45, Y1 + 1.15, 1.32, 1.73, 'liso', 0x4c6a35);
  caja(2.25, 2.7, Y1 + 1.15, Y1 + 1.6, 1.38, 1.7, 'liso', 0x5c7c3e);
  for (let i = 1; i < 3; i++) pano('frente', i * 1.0, i * 1.0 + 0.02, SOF, Y1, ZT - 0.008, 'liso', JUNTA);
  cuad([0.2, 4.3, ZT - 0.006], [0.45, 4.35, ZT - 0.006], [1.0, 3.6, ZT - 0.006], [0.9, 3.5, ZT - 0.006], 'liso', VETA);
  cuad([1.7, 3.45, ZT - 0.006], [1.85, 3.45, ZT - 0.006], [2.6, 4.25, ZT - 0.006], [2.4, 4.3, ZT - 0.006], 'liso', VETA);

  // Marjalizo shopfront
  ventana('frente', 0.4, XI - 0.02, 0.12, 3.3, 1.35, { vidrio: 0x353d42, marco: 0x5a5653, nx: 2 });
  const cinta = (pts, g, p, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      const l = Math.hypot(xb - xa, yb - ya) || 1, nx = -(yb - ya) / l * g / 2, ny = (xb - xa) / l * g / 2;
      cuad([xa + nx, ya + ny, p], [xa - nx, ya - ny, p], [xb - nx, yb - ny, p], [xb + nx, yb + ny, p], 'liso', col);
    }
  };
  const zm = 1.27, GRIS = 0xb4b8ba;
  cinta([[0.95, 0.75], [0.7, 1.2], [0.56, 1.65], [0.58, 2.1], [0.72, 2.5], [0.88, 2.8], [1.04, 2.5], [1.15, 2.1], [1.13, 1.65], [0.98, 1.2], [0.75, 0.75]], 0.1, zm, GRIS);
  const lazo = [];
  for (let i = 0; i <= 12; i++) {
    const t = Math.PI * (1.25 - i * 2 / 12);
    lazo.push([1.42 + 0.3 * Math.cos(t), 1.15 + 0.3 * Math.sin(t)]);
  }
  lazo.push([0.98, 0.72]);
  cinta(lazo, 0.09, zm - 0.006, GRIS);
  aviso('frente', 1.05, 2.25, 0.42, 0.68, zm - 0.012, 'MARJALIZO', { fondo: 0x353d42, tinta: 0xe4e6e6 });
  aviso('frente', 1.35, 2.2, 0.26, 0.41, zm - 0.012, 'PROPERTIES', { fondo: 0x353d42, tinta: 0xb9bcbc });
  aviso('frente', 2.05, 2.8, 2.25, 2.45, zm, 'HORARIO', { fondo: 0x353d42, tinta: 0xe4e6e6 });
  aviso('frente', 1.95, 2.88, 2.02, 2.2, zm, 'Lunes a Viernes', { fondo: 0x353d42, tinta: 0xc9cccc });
  aviso('frente', 2.05, 2.8, 1.8, 1.98, zm, 'Sábado', { fondo: 0x353d42, tinta: 0xc9cccc });
  aviso('frente', 2.3, 2.85, 0.42, 0.62, zm, 'LIVINGTS', { fondo: 0x353d42, tinta: 0xc9cccc });
}
