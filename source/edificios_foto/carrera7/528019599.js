export const medidas = { ancho: 53.5, fondo: 84.4, alto: 73 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9634c, LAD2 = 0x98543f, PIE = 0xbcae90, PIE2 = 0xa99b7e;
  const VID = 0x71858f, VERDE = 0x35595a, MAR = 0x3b3a38, GRIS = 0x77756f;
  const PASO = 4.1, PISO = 3.5, Y1 = 12.3; // bay, storey, centre of first window row

  // ---- helpers: "o" is the distance outwards from the wall plane ----
  const sg = c => (c === 'frente' || c === 'izq') ? -1 : 1;
  const enX = c => c === 'frente' || c === 'fondo';
  const pt = (c, a, y, p, o) => enX(c) ? [a, y, p + sg(c) * o] : [p + sg(c) * o, y, a];
  const bx = (c, a0, a1, y0, y1, p, o0, o1, m, col) => {
    const q0 = p + sg(c) * o0, q1 = p + sg(c) * o1;
    const lo = Math.min(q0, q1), hi = Math.max(q0, q1);
    if (enX(c)) caja(a0, a1, y0, y1, lo, hi, m, col);
    else caja(lo, hi, y0, y1, a0, a1, m, col);
  };
  const pn = (c, a0, a1, y0, y1, p, o, m, col) => pano(c, a0, a1, y0, y1, p + sg(c) * o, m, col);

  // Typical window: stone frame, side mullions and low transom
  const tipica = (c, a, y, p, det) => {
    const w = 1.3, h = 0.98;
    if (!det) {
      pn(c, a - w, a + w, y - h, y + h, p, 0.04, 'liso', PIE);
      pn(c, a - w + 0.18, a + w - 0.18, y - h + 0.18, y + h - 0.18, p, 0.08, 'vidrio', VID);
      return;
    }
    ventana(c, a - w, a + w, y - h, y + h, p, {vidrio: VID, marco: PIE, grosor: 0.18, saliente: 0.12});
    pn(c, a - w + 0.18, a + w - 0.18, y - 0.44, y - 0.37, p, 0.06, 'liso', MAR);
    pn(c, a - 0.68, a - 0.61, y - h + 0.18, y + h - 0.18, p, 0.06, 'liso', MAR);
    if (det > 1) pn(c, a + 0.61, a + 0.68, y - h + 0.18, y + h - 0.18, p, 0.06, 'liso', MAR);
  };

  // Stone spandrels forming a segmental arch
  const enjuta = (c, a0, a1, yArr, yPico, yTop, p, o, n, col) => {
    const f = t => yArr + (yPico - yArr) * (1 - (2 * t - 1) * (2 * t - 1));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const b0 = a0 + (a1 - a0) * t0, b1 = a0 + (a1 - a0) * t1;
      cuad(pt(c, b0, f(t0), p, o), pt(c, b1, f(t1), p, o), pt(c, b1, yTop, p, o), pt(c, b0, yTop, p, o), 'liso', col);
    }
  };

  // Crown window with arched head
  const coronaV = (c, a, y0, p, det) => {
    const w = 1.15, y1 = y0 + 2.7;
    if (!det) {
      pn(c, a - w, a + w, y0, y1 - 0.15, p, 0.05, 'vidrio', 0x5d6d76);
      return;
    }
    pn(c, a - w, a + w, y0, y1, p, 0.04, 'vidrio', 0x5d6d76);
    for (let k = 1; k < 3; k++) {
      const m = a - w + 2 * w * k / 3;
      pn(c, m - 0.03, m + 0.03, y0, y1, p, 0.06, 'liso', 0xa5a49b);
    }
    for (let k = 1; k < 4; k++) pn(c, a - w, a + w, y0 + k * 0.62, y0 + k * 0.62 + 0.06, p, 0.06, 'liso', 0xa5a49b);
    enjuta(c, a - w, a + w, y1 - 0.45, y1 - 0.03, y1 + 0.05, p, 0.1, 4, PIE);
    bx(c, a - w - 0.15, a + w + 0.15, y0 - 0.2, y0, p, 0, 0.16, 'concreto', PIE2);
  };

  // Pair of tall ground floor arches in a stone surround
  const parArcos = (c, am, yb, p) => {
    const W = 3.45, g = 0.32, top = 10.1, d = 0.32;
    bx(c, am - W, am - W + 0.42, yb, top, p, 0, d, 'concreto', PIE);
    bx(c, am + W - 0.42, am + W, yb, top, p, 0, d, 'concreto', PIE);
    bx(c, am - g, am + g, yb, top, p, 0, d, 'concreto', PIE);
    bx(c, am - W - 0.1, am + W + 0.1, 9.7, top + 0.05, p, 0, d + 0.1, 'concreto', PIE);
    bx(c, am - W - 0.1, am + W + 0.1, yb - 0.25, yb, p, 0, d + 0.1, 'concreto', PIE2);
    for (const s of [-1, 1]) {
      const b0 = s < 0 ? am - W + 0.42 : am + g, b1 = s < 0 ? am - g : am + W - 0.42;
      const m = (b0 + b1) / 2;
      pn(c, b0, b1, yb, 9.7, p, 0.04, 'vidrio', VERDE);
      for (let k = 1; k < 3; k++) {
        const x = b0 + (b1 - b0) * k / 3;
        pn(c, x - 0.03, x + 0.03, yb, 9.7, p, 0.07, 'liso', 0x8fa39c);
      }
      for (let k = 1; k < 5; k++) {
        const y = yb + (9.2 - yb) * k / 5;
        pn(c, b0, b1, y - 0.03, y + 0.03, p, 0.07, 'liso', 0x8fa39c);
      }
      enjuta(c, b0, b1, 8.95, 9.6, 9.75, p, d - 0.04, 6, PIE);
      bx(c, m - 0.45, m + 0.45, 9.65, 10.5, p, 0, d + 0.2, 'concreto', PIE);
    }
  };

  // Shaft with notched corners, stone crown, parapet and roof
  const torre = (x0, x1, z0, z1, yc, yt, n) => {
    caja(x0 + n, x1 - n, 0, yc, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, 0, yc - 0.01, z0 + n, z1 - n, 'ladrillo', LAD);
    caja(x0 - 0.1, x1 + 0.1, yc, yt, z0 - 0.1, z1 + 0.1, 'concreto', PIE);
    caja(x0 - 0.25, x1 + 0.25, yc - 0.12, yc + 0.22, z0 - 0.25, z1 + 0.25, 'concreto', PIE2);
    const q = yt + 0.6, e = 0.45;
    caja(x0 - 0.2, x1 + 0.2, yt - 0.1, q, z0 - 0.2, z0 + e, 'concreto', PIE);
    caja(x0 - 0.2, x1 + 0.2, yt - 0.1, q, z1 - e, z1 + 0.2, 'concreto', PIE);
    caja(x0 - 0.2, x0 + e, yt - 0.1, q, z0 + e, z1 - e, 'concreto', PIE);
    caja(x1 - e, x1 + 0.2, yt - 0.1, q, z0 + e, z1 - e, 'concreto', PIE);
    techo(x0 + e, x1 - e, z0 + e, z1 - e, yt + 0.04, 'concreto', GRIS);
  };
  // Stepped brick corbels inside a notched corner
  const mensulas = (x, z, sx, sz, n, yc, grupos) => {
    for (let g = 0; g < grupos; g++) for (let k = 0; k < 3; k++) {
      const s = n * (1 - k * 0.3), yt = yc - 0.1 - g * 2.6 - k * 0.5;
      const xi = x + sx * n, zi = z + sz * n;
      const xo = xi - sx * s, zo = zi - sz * s;
      caja(Math.min(xi, xo), Math.max(xi, xo), yt - 0.5, yt, Math.min(zi, zo), Math.max(zi, zo), 'ladrillo', LAD2);
    }
  };

  // ================= MAIN BLOCK (8 x 12 bays, 11 rows + crown) =================
  const X0 = 13.5, X1 = 50.5, Z0 = 3, Z1 = 56.4, YC = 49.2, YT = 53;
  torre(X0, X1, Z0, Z1, YC, YT, 1.3);
  mensulas(X0, Z0, 1, 1, 1.3, YC, 3);
  mensulas(X1, Z0, -1, 1, 1.3, YC, 3);
  mensulas(X1, Z1, -1, -1, 1.3, YC, 3);
  const cx = i => X0 + 2.1 + PASO * (i + 0.5);
  const cz = i => Z0 + 2.1 + PASO * (i + 0.5);
  for (let j = 0; j < 11; j++) {
    const y = Y1 + PISO * j;
    for (let i = 0; i < 8; i++) {
      tipica('frente', cx(i), y, Z0, 2);
      tipica('fondo', cx(i), y, Z1, 0);
    }
    for (let i = 0; i < 12; i++) {
      tipica('der', cz(i), y, X1, 1);
      if (cz(i) < 42.5) tipica('izq', cz(i), y, X0, 0);
    }
  }
  for (let i = 0; i < 8; i++) {
    coronaV('frente', cx(i), YC + 0.65, Z0 - 0.1, true);
    coronaV('fondo', cx(i), YC + 0.65, Z1 + 0.1, false);
  }
  for (let i = 0; i < 12; i++) {
    coronaV('der', cz(i), YC + 0.65, X1 + 0.1, true);
    coronaV('izq', cz(i), YC + 0.65, X0 - 0.1, false);
  }

  // Blue logo at the crown corners
  const logo = (c, a, y, p) => {
    const r = 0.85;
    bx(c, a - 0.4, a + 0.4, y - 0.4, y + 0.4, p, 0, 0.12, 'liso', 0x1f5fae);
    cuad(pt(c, a - r, y, p, 0.14), pt(c, a, y - r, p, 0.14), pt(c, a + r, y, p, 0.14), pt(c, a, y + r, p, 0.14), 'liso', 0x2468bd);
    cuad(pt(c, a - 0.32, y, p, 0.17), pt(c, a, y - 0.32, p, 0.17), pt(c, a + 0.32, y, p, 0.17), pt(c, a, y + 0.32, p, 0.17), 'liso', 0x8fb6e0);
  };
  logo('frente', X0 + 1.25, YC + 2.1, Z0 - 0.1);
  logo('der', Z0 + 1.25, YC + 2.1, X1 + 0.1);

  // Ground floor arches: bays 2-3, 4-5, 6-7 on the front
  for (const i of [1, 3, 5]) parArcos('frente', (cx(i) + cx(i + 1)) / 2, 2.7, Z0);
  for (const i of [1, 3, 7, 9]) parArcos('der', (cz(i) + cz(i + 1)) / 2, 3.5, X1);
  // Side central portal
  const zp = (cz(5) + cz(6)) / 2;
  bx('der', zp - 3.2, zp - 2.5, 0, 9.8, X1, 0, 0.5, 'concreto', PIE);
  bx('der', zp + 2.5, zp + 3.2, 0, 9.8, X1, 0, 0.5, 'concreto', PIE);
  bx('der', zp - 3.4, zp + 3.4, 9, 10, X1, 0, 0.6, 'concreto', PIE);
  ventana('der', zp - 2.5, zp + 2.5, 3.2, 9, X1, {vidrio: 0x2c4444, marco: MAR});

  // Roof machine rooms
  caja(24, 38, YT, 55.6, 20, 34, 'ladrillo', LAD2);
  techo(24, 38, 20, 34, 55.63, 'concreto', GRIS);
  caja(27, 31, YT, 54.4, 40, 44, 'metal', 0x8d9190);
  caja(33, 37, YT, 54.4, 40, 44, 'metal', 0x8d9190);

  // ================= REAR LEFT TOWER (16 rows + crown) =================
  const TX0 = 0.5, TX1 = 8.5, TZ0 = 26, TZ1 = 62, TC = 66.7, TT = 70.4;
  torre(TX0, TX1, TZ0, TZ1, TC, TT, 0.9);
  mensulas(TX0, TZ0, 1, 1, 0.9, TC, 3);
  mensulas(TX1, TZ0, -1, 1, 0.9, TC, 3);
  const tz = i => TZ0 + 1.6 + PASO * (i + 0.5);
  for (let j = 0; j < 16; j++) {
    const y = Y1 + PISO * j;
    tipica('frente', 4.5, y, TZ0, 2);
    tipica('fondo', 4.5, y, TZ1, 0);
    for (let i = 0; i < 8; i++) {
      tipica('izq', tz(i), y, TX0, 0);
      if (j >= 11 || tz(i) < 42.6 || tz(i) > 57.4) tipica('der', tz(i), y, TX1, 0);
    }
  }
  coronaV('frente', 4.5, TC + 0.65, TZ0 - 0.1, true);
  coronaV('fondo', 4.5, TC + 0.65, TZ1 + 0.1, false);
  for (let i = 0; i < 8; i++) {
    coronaV('izq', tz(i), TC + 0.65, TX0 - 0.1, false);
    coronaV('der', tz(i), TC + 0.65, TX1 + 0.1, false);
  }
  caja(2.5, 6.5, TT, 73, 38, 48, 'ladrillo', LAD2);

  // Link between both volumes
  caja(8.2, 14, 0, 49, 44, 55, 'ladrillo', LAD);
  techo(8.7, 13.3, 44, 55, 49.03, 'concreto', GRIS);

  // ================= ENTRANCE =================
  caja(8.3, 13.8, 0, 8, 26, 44.2, 'concreto', PIE2);
  techo(8.5, 13.5, 26, 44, 8.03, 'concreto', GRIS);
  caja(8.3, 13.6, 0, 8.6, 25, 26.5, 'concreto', PIE);
  caja(9.3, 12.7, 8.6, 9.2, 25, 26.2, 'concreto', PIE);
  caja(10.1, 11.9, 9.2, 9.7, 25, 26.2, 'concreto', PIE);
  caja(8.2, 13.6, 7.7, 8, 24.8, 25.1, 'concreto', PIE2);
  ventana('frente', 9.7, 12.3, 1.7, 7.2, 25, {vidrio: 0x3a5355, marco: MAR, nx: 2, ny: 3});
  ventana('frente', 8.6, 9.2, 1.7, 7.2, 25, {vidrio: 0x3a5355, marco: MAR});
  ventana('frente', 12.8, 13.4, 1.7, 7.2, 25, {vidrio: 0x3a5355, marco: MAR});
  for (const x of [9.3, 12.4]) caja(x, x + 0.3, 1.7, 7.7, 24.75, 25.1, 'concreto', PIE);

  // Terrace, steps and stepped stone planters
  caja(0.5, 13.6, 0, 1.7, 12, 26.2, 'ladrillo', LAD2);
  for (let k = 0; k < 9; k++) {
    const z = 8.6 + k * 0.38, h = 0.17 * (k + 1);
    caja(6.5, 13.4, 0, h, z, 12.05, 'ladrillo', k % 2 ? 0x855344 : 0x91604f);
    caja(0.5, 2.6, 0, h, z, 12.05, 'ladrillo', k % 2 ? 0x855344 : 0x91604f);
  }
  caja(2.6, 6.5, 0, 0.9, 8.2, 12.05, 'concreto', PIE);
  caja(2.9, 6.5, 0, 1.5, 9.5, 12.5, 'concreto', PIE);
  caja(3.2, 6.5, 0, 2.2, 10.8, 13.4, 'concreto', PIE);
  caja(3.4, 6.3, 2.2, 2.4, 11, 13.2, 'liso', 0x7d8a3c);

  // ================= BRICK PLINTH WITH STONE CAP =================
  caja(13.4, 53.3, 0, 1.6, 0.1, 60, 'ladrillo', LAD);
  inclinado(13.4, 53.3, 1.6, 0.1, 1.85, 0.55, 'ladrillo', 0xb87259);
  caja(13.4, 53, 1.6, 2.2, 0.55, 0.9, 'concreto', PIE);
  caja(13.4, 13.8, 1.6, 2.2, 0.9, 4.4, 'concreto', PIE);
  caja(13.8, 52.6, 1.6, 2.3, 0.9, 2.95, 'liso', 0x46602f);
  // higher plinth along the side street
  caja(50.3, 53.3, 0, 2.6, 5, 58, 'ladrillo', LAD);
  caja(52.8, 53.4, 2.6, 3.1, 5, 58, 'concreto', PIE);
  caja(50.4, 53.4, 2.6, 3.1, 4.9, 5.3, 'concreto', PIE);
  caja(50.4, 52.8, 2.6, 3.15, 5.3, 58, 'liso', 0x46602f);
  for (let k = 0; k < 6; k++) pano('der', 22 + k * 1.3, 22.9 + k * 1.3, 1, 2, 53.34, 'liso', 0x4a2c24);
}
