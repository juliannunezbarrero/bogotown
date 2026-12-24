export const medidas = { ancho: 12.4, fondo: 22.8, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xf0f0ee, W2 = 0xdfe0df, NEG = 0x1d201f, BR = 0x5b4a37, BR2 = 0x4a4034, GRIS = 0x55585a, VERDE = 0x4c5a53;
  const R = 12.35, XI = 0.35, XC = 1.2, ZB = 22.7;

  // ---------- helpers ----------
  const pt = (cara, a, y, p, off) => cara === 'frente' ? [a, y, p - off] : [p - off, y, a];
  const camino = (c, r, y0, ys) => {
    const n = 12, l = [[c - r, y0]];
    for (let i = 0; i <= n; i++) {
      const t = Math.PI - Math.PI * i / n;
      l.push([c + r * Math.cos(t), ys + r * Math.sin(t)]);
    }
    l.push([c + r, y0]);
    return l;
  };
  const hoja = (cara, c, r, y0, ys, p, off, mat, col) => {
    const l = camino(c, r, y0, ys), m = l.length;
    for (let i = 0; i < m / 2 - 1; i++) {
      const q = [l[i], l[i + 1], l[m - 2 - i], l[m - 1 - i]].map(v => pt(cara, v[0], v[1], p, off));
      cuad(q[0], q[1], q[2], q[3], mat, col);
    }
  };
  const aro = (cara, c, r1, r2, y0, ys, p, d, col) => {
    const a = camino(c, r1, y0, ys), b = camino(c, r2, y0, ys);
    for (let i = 0; i < a.length - 1; i++) {
      const P = (v, o) => pt(cara, v[0], v[1], p, o);
      cuad(P(a[i], d), P(a[i + 1], d), P(b[i + 1], d), P(b[i], d), 'liso', col);
      cuad(P(b[i], 0), P(b[i + 1], 0), P(b[i + 1], d), P(b[i], d), 'liso', col);
      cuad(P(a[i], 0), P(a[i + 1], 0), P(a[i + 1], d), P(a[i], d), 'liso', col);
    }
  };
  // box in front of a wall plane, protruding d
  const relieve = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.05, mat, col);
    else caja(p - d, p + 0.05, y0, y1, a0, a1, mat, col);
  };
  const ventArco = (cara, c, r, y0, ys, p) => {
    hoja(cara, c, r, y0, ys, p, 0.02, 'vidrio', 0x2d3231);
    aro(cara, c, r, r + 0.13, y0, ys, p, 0.1, W);
    relieve(cara, c - 0.025, c + 0.025, y0, ys + r, p, 0.05, 'metal', NEG);
    relieve(cara, c - r, c + r, ys - 0.03, ys + 0.03, p, 0.05, 'metal', NEG);
    relieve(cara, c - r - 0.2, c + r + 0.2, y0 - 0.14, y0, p, 0.15, 'liso', W);
  };
  const cruces = (cara, a0, a1, y, h, p, n) => {
    const s = (a1 - a0) / n, g = 0.05;
    for (let i = 0; i < n; i++) {
      const u = a0 + i * s, v = u + s;
      cuad(pt(cara, u, y, p, 0), pt(cara, u, y + g, p, 0), pt(cara, v, y + h, p, 0), pt(cara, v, y + h - g, p, 0), 'metal', NEG);
      cuad(pt(cara, u, y + h, p, 0), pt(cara, u, y + h - g, p, 0), pt(cara, v, y, p, 0), pt(cara, v, y + g, p, 0), 'metal', NEG);
    }
  };

  // ---------- volumes ----------
  caja(XI, R, 0, 7.4, 0, 12, 'liso', W);               // white colonial body
  caja(XC, R, 0, 10.2, 12, ZB, 'liso', W);             // rear body
  caja(XC, R, 7.4, 10.2, 1.4, 12, 'liso', W);          // set-back top floor
  caja(0.1, 7.6, 4.0, 7.4, -0.3, 5.5, 'liso', NEG);    // projecting glazed corner box
  // roof slab and cornice
  caja(0.95, R, 10.2, 10.4, 1.1, 22.75, 'liso', W2);
  caja(0.7, 12.4, 10.4, 10.7, 0.85, 22.8, 'liso', W);
  caja(1.0, 12.1, 10.7, 10.76, 1.15, 22.5, 'concreto', 0x8d8f8e);
  // plinth
  caja(XI - 0.05, 4.4, 0, 0.35, -0.05, 0.1, 'liso', GRIS);
  caja(6.4, R, 0, 0.35, -0.05, 0.1, 'liso', GRIS);
  caja(XI - 0.05, XI + 0.1, 0, 0.35, -0.05, 10.0, 'liso', GRIS);

  // ---------- projecting glass box ----------
  const gv = { vidrio: BR, marco: NEG, grosor: 0.08 };
  ventana('frente', 0.12, 7.58, 4.08, 7.3, -0.3, { ...gv, nx: 4, ny: 4 });
  ventana('izq', -0.28, 5.48, 4.08, 7.3, 0.1, { ...gv, nx: 3, ny: 4 });
  caja(0.03, 7.62, 7.3, 7.42, -0.38, 5.5, 'metal', NEG);
  caja(0.05, 7.62, 3.92, 4.08, -0.36, 5.5, 'liso', W2);
  baranda('frente', 0.12, 7.6, 7.42, -0.25, { alto: 0.85, color: NEG, cada: 1.25 });
  baranda('izq', -0.25, 5.5, 7.42, 0.14, { alto: 0.85, color: NEG, cada: 1.15 });
  cruces('frente', 0.12, 7.6, 7.45, 0.78, -0.25, 6);
  cruces('izq', -0.25, 5.5, 7.45, 0.78, 0.14, 5);

  // ---------- top floor glazing ----------
  ventana('frente', 1.25, 9.6, 7.5, 10.15, 1.4, { ...gv, nx: 7, ny: 2 });
  ventana('frente', 10.1, 12.0, 8.4, 10.0, 1.4, { ...gv, nx: 2, ny: 1 });
  ventana('izq', 1.45, 12, 7.5, 10.15, XC, { ...gv, nx: 9, ny: 2 });

  // ---------- main facade, ground floor ----------
  ventana('frente', 0.85, 3.6, 0.75, 3.8, 0, { vidrio: BR2, marco: NEG, nx: 2, ny: 1 });
  caja(0.32, 0.8, 0.35, 3.95, -0.08, 0.42, 'concreto', 0xcfcfca);  // corner column
  relieve('frente', 0.8, 3.7, 0.6, 0.75, 0, 0.14, 'liso', W);
  // arched door with stepped colonial moulding
  const dc = 5.4;
  hoja('frente', dc, 0.72, 0.12, 2.3, 0, 0.02, 'liso', VERDE);
  aro('frente', dc, 0.72, 0.9, 0.12, 2.3, 0, 0.2, W);
  aro('frente', dc, 0.9, 1.1, 1.75, 2.4, 0, 0.14, W2);
  aro('frente', dc, 1.1, 1.28, 2.1, 2.5, 0, 0.08, W);
  relieve('frente', dc - 1.5, dc - 1.1, 1.95, 2.25, 0, 0.1, 'liso', W2);
  relieve('frente', dc + 1.1, dc + 1.5, 1.95, 2.25, 0, 0.1, 'liso', W2);
  relieve('frente', dc - 1.35, dc - 0.9, 1.6, 1.95, 0, 0.12, 'liso', W);
  relieve('frente', dc + 0.9, dc + 1.35, 1.6, 1.95, 0, 0.12, 'liso', W);
  relieve('frente', dc - 0.3, dc + 0.3, 3.65, 3.88, 0, 0.12, 'liso', W2);
  for (let i = -2; i <= 2; i++) {
    const h = 2.3 + Math.sqrt(0.72 * 0.72 - i * i * 0.0729) - 0.06;
    relieve('frente', dc + i * 0.27 - 0.018, dc + i * 0.27 + 0.018, 0.12, h, 0, 0.06, 'metal', 0x2d3833);
  }
  relieve('frente', dc - 0.72, dc + 0.72, 2.27, 2.33, 0, 0.07, 'metal', 0x2d3833);
  caja(dc - 1.0, dc + 1.0, 0, 0.12, -0.35, 0.05, 'concreto', 0x8b8b88);

  // ---------- main facade, white right-hand section ----------
  caja(7.6, R, 7.4, 8.2, 0, 0.35, 'liso', W);
  caja(7.6, 7.95, 7.4, 8.2, 0.35, 1.4, 'liso', W);
  caja(12.0, R, 7.4, 8.2, 0.35, 1.4, 'liso', W);
  caja(7.62, 12.4, 8.2, 8.35, -0.12, 0.42, 'liso', W2);
  caja(7.65, 8.45, 4.0, 8.6, -0.25, 0.4, 'liso', W);
  caja(7.62, 8.55, 8.6, 8.75, -0.33, 0.46, 'liso', W2);
  caja(7.62, 8.55, 6.7, 6.85, -0.32, 0.1, 'liso', W2);
  caja(7.75, 8.35, 3.75, 4.0, -0.15, 0.1, 'liso', W2);
  for (const c of [9.55, 11.35]) {
    ventArco('frente', c, 0.42, 1.1, 2.4, 0);
    ventArco('frente', c, 0.38, 4.9, 6.1, 0);
    relieve('frente', c - 0.65, c + 0.65, 4.2, 4.4, 0, 0.28, 'liso', W);
    relieve('frente', c - 0.45, c + 0.45, 4.0, 4.2, 0, 0.16, 'liso', W2);
  }

  // ---------- left side, below the glass box ----------
  ventana('izq', 0.45, 3.2, 0.75, 3.8, XI, { vidrio: BR2, marco: NEG, nx: 2, ny: 1 });
  relieve('izq', 0.42, 3.3, 0.6, 0.75, XI, 0.14, 'liso', W);
  ventana('izq', 3.95, 4.65, 1.35, 3.1, XI, { vidrio: 0x2d3231, marco: NEG, nx: 1, ny: 2 });
  relieve('izq', 3.85, 4.75, 1.2, 1.35, XI, 0.13, 'liso', W);

  // ---------- left side, white colonial section ----------
  caja(XI, 0.7, 7.4, 7.8, 5.5, 12, 'liso', W);
  caja(XI, 0.7, 7.8, 8.15, 6.4, 11.1, 'liso', W);
  caja(XI, 0.7, 8.15, 8.5, 7.3, 10.2, 'liso', W);
  caja(0.27, 0.76, 7.8, 7.9, 5.5, 6.4, 'liso', W2);
  caja(0.27, 0.76, 7.8, 7.9, 11.1, 12, 'liso', W2);
  caja(0.27, 0.76, 8.15, 8.25, 6.35, 7.3, 'liso', W2);
  caja(0.27, 0.76, 8.15, 8.25, 10.2, 11.15, 'liso', W2);
  caja(0.27, 0.76, 8.5, 8.6, 7.25, 10.25, 'liso', W2);
  // niche and stepped relief
  hoja('izq', 8.75, 0.24, 6.85, 7.35, XI, 0.02, 'liso', 0x6c6f70);
  aro('izq', 8.75, 0.24, 0.38, 6.85, 7.35, XI, 0.1, W2);
  relieve('izq', 8.25, 9.25, 6.7, 6.85, XI, 0.13, 'liso', W2);
  for (const s of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      const c = 8.75 + s * (0.85 + k * 0.6);
      relieve('izq', c - 0.3, c + 0.3, 7.55 - k * 0.22, 7.7 - k * 0.22, XI, 0.09, 'liso', W2);
    }
  }
  // upper windows
  for (const c of [7.1, 10.4]) {
    ventana('izq', c - 0.42, c + 0.42, 4.9, 6.45, XI, { vidrio: 0x2d3231, marco: NEG, nx: 2, ny: 2 });
    relieve('izq', c - 0.55, c + 0.55, 4.75, 4.9, XI, 0.14, 'liso', W);
  }
  // small vents
  for (let i = 0; i < 3; i++) {
    const c = 8.35 + i * 0.4;
    hoja('izq', c, 0.1, 4.2, 4.42, XI, 0.02, 'liso', 0x4b4e4f);
  }
  // ground arches
  ventArco('izq', 6.8, 0.46, 1.1, 2.45, XI);
  ventArco('izq', 8.5, 0.46, 1.1, 2.45, XI);
  hoja('izq', 10.7, 0.62, 0.15, 2.5, XI, 0.02, 'liso', 0x3b403e);
  aro('izq', 10.7, 0.62, 0.8, 0.15, 2.5, XI, 0.13, W);
  relieve('izq', 10.68, 10.72, 0.15, 3.1, XI, 0.05, 'metal', NEG);
  caja(0.08, XI + 0.05, 0, 0.15, 9.9, 11.5, 'concreto', 0x8b8b88);

  // ---------- left side, bronze curtain wall, terrace and stairs ----------
  ventana('izq', 12.05, 22.6, 1.55, 7.4, XC, { ...gv, nx: 9, ny: 6 });
  ventana('izq', 12.05, 22.6, 7.5, 10.15, XC, { ...gv, nx: 9, ny: 2 });
  caja(0.1, XC + 0.05, 0, 1.5, 14.1, ZB, 'liso', W);
  caja(0.05, XC, 1.4, 1.55, 14.1, ZB, 'liso', W2);
  for (let i = 0; i < 7; i++) {
    caja(0.12, XC + 0.02, 0, 0.21 * (i + 1), 12 + i * 0.3, 12.3 + i * 0.3, 'concreto', i % 2 ? 0x777977 : 0x8b8d8b);
  }
  baranda('izq', 14.1, ZB - 0.05, 1.55, 0.15, { alto: 1.0, color: NEG, cada: 0.95 });
  cruces('izq', 14.1, ZB - 0.05, 1.58, 0.92, 0.15, 9);

  // ---------- back ----------
  for (const [a, b] of [[1.7, 3.9], [5.0, 7.2], [8.3, 10.5]]) {
    ventana('fondo', a, b, 1.2, 2.9, ZB, { vidrio: BR2, marco: NEG, nx: 3 });
    ventana('fondo', a, b, 4.7, 6.4, ZB, { vidrio: BR2, marco: NEG, nx: 3 });
    ventana('fondo', a, b, 7.9, 9.6, ZB, { vidrio: BR2, marco: NEG, nx: 3 });
  }
  // right side: blank party wall with floor lines
  caja(R - 0.05, 12.39, 3.9, 4.05, 0.1, ZB, 'liso', W2);
  caja(R - 0.05, 12.39, 7.3, 7.45, 0.1, ZB, 'liso', W2);
}
