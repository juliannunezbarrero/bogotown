export const medidas = { ancho: 15, fondo: 30, alto: 12.3 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15, D = 30, C = 7.5;
  const NEGRO = 0x17181b, MARCO = 0x2b2d32, MARCO2 = 0x3a3d43, VID = 0x20262d, TECHO = 0x2a2c30;
  const EAVE = 7.2, RIDGE = 8.8, BASE = 7.0, BANDA = 6.1;
  const alt = x => EAVE + (RIDGE - EAVE) * (1 - Math.abs(x - C) / C);

  // bar in relief on the front, between two points of the facade plane
  const barra = (xa, ya, xb, yb, w, s, color) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    cuad([xa - nx, ya - ny, -s], [xb - nx, yb - ny, -s], [xb + nx, yb + ny, -s], [xa + nx, ya + ny, -s], 'metal', color);
    cuad([xa + nx, ya + ny, 0], [xb + nx, yb + ny, 0], [xb + nx, yb + ny, -s], [xa + nx, ya + ny, -s], 'metal', color);
    cuad([xa - nx, ya - ny, 0], [xb - nx, yb - ny, 0], [xb - nx, yb - ny, -s], [xa - nx, ya - ny, -s], 'metal', color);
  };
  const arco = (cx, cy, rx, ry, n, w, s, color) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      barra(cx + rx * Math.cos(a), cy + ry * Math.sin(a), cx + rx * Math.cos(b), cy + ry * Math.sin(b), w, s, color);
    }
  };

  // ---------- main volume ----------
  caja(0, W, 0, BASE, 0, D, 'liso', NEGRO);

  // ---------- gables ----------
  for (const [z, mat, col] of [[-0.02, 'vidrio', VID], [D, 'liso', NEGRO]]) {
    cuad([0, BASE, z], [C, BASE, z], [C, RIDGE, z], [0, EAVE, z], mat, col);
    cuad([C, BASE, z], [W, BASE, z], [W, EAVE, z], [C, RIDGE, z], mat, col);
  }
  cuad([0, BASE, 0], [0, BASE, D], [0, EAVE, D], [0, EAVE, 0], 'liso', NEGRO);
  cuad([W, BASE, 0], [W, BASE, D], [W, EAVE, D], [W, EAVE, 0], 'liso', NEGRO);

  // ---------- low pitched roof ----------
  cuad([0, EAVE, -0.12], [C, RIDGE, -0.12], [C, RIDGE, D], [0, EAVE, D], 'metal', TECHO);
  cuad([C, RIDGE, -0.12], [W, EAVE, -0.12], [W, EAVE, D], [C, RIDGE, D], 'metal', TECHO);
  for (let i = 0; i <= 30; i++) {
    const z = Math.min(D - 0.02, i + 0.02);
    cuad([0, EAVE, z], [C, RIDGE, z], [C, RIDGE + 0.07, z], [0, EAVE + 0.07, z], 'metal', MARCO2);
    cuad([C, RIDGE, z], [W, EAVE, z], [W, EAVE + 0.07, z], [C, RIDGE + 0.07, z], 'metal', MARCO2);
  }
  caja(C - 0.15, C + 0.15, RIDGE - 0.08, RIDGE + 0.09, -0.12, D, 'metal', MARCO);
  // glazed roof strips
  for (let k = 0; k < 5; k++) {
    const z0 = 2.1 + k * 5, z1 = z0 + 1.84;
    for (const [xa, xb] of [[1.5, 6], [9, 13.5]]) {
      cuad([xa, alt(xa) + 0.04, z0], [xb, alt(xb) + 0.04, z0], [xb, alt(xb) + 0.04, z1], [xa, alt(xa) + 0.04, z1], 'vidrio', 0x35424d);
    }
  }

  // ---------- glazed upper facade ----------
  pano('frente', 0, W, BANDA, BASE, -0.02, 'vidrio', VID);
  const cols = [0.12, 2.5, 4.9, 10.1, 12.5, 14.88];

  // side bays: arched windows with fan tracery
  for (const b of [0, 1, 3, 4]) {
    const xa = cols[b] + 0.12, xb = cols[b + 1] - 0.12, cx = (xa + xb) / 2, r = (xb - xa) / 2 - 0.06;
    ventana('frente', xa, xb, 3.85, 5.98, 0, { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06 });
    const cy = 4.95;
    arco(cx, cy, r, 0.95, 10, 0.08, 0.1, MARCO2);
    arco(cx, cy, r * 0.45, 0.43, 6, 0.05, 0.08, MARCO2);
    for (let k = 1; k < 6; k++) {
      const a = Math.PI * k / 6;
      barra(cx + r * 0.45 * Math.cos(a), cy + 0.43 * Math.sin(a), cx + r * Math.cos(a), cy + 0.95 * Math.sin(a), 0.045, 0.08, MARCO2);
    }
    barra(xa, cy, xb, cy, 0.07, 0.09, MARCO2);
    barra(xa, 4.4, xb, 4.4, 0.045, 0.08, MARCO2);
    for (let k = 1; k < 4; k++) {
      const x = xa + (xb - xa) * k / 4;
      barra(x, 3.85, x, cy, 0.045, 0.08, MARCO2);
    }
  }

  // central bay: multi-pane windows under the great arch
  rejilla(5.02, 9.98, 3.85, 5.98, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: 0x2a2e2f, marco: MARCO, grosor: 0.07, saliente: 0.07, nx: 3, ny: 4 });
  }, { margenX: 0.04, margenY: 0 });

  // great arch, lit shelves of bottles behind the panes
  const RX = 2.5, RY = 1.95;
  const N = 18;
  for (let i = 0; i < N / 2; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const xa = RX * Math.cos(a), xb = RX * Math.cos(b), ya = BANDA + RY * Math.sin(a), yb = BANDA + RY * Math.sin(b);
    for (const s of [-1, 1]) {
      cuad([C + s * xa, BANDA, -0.035], [C + s * xb, BANDA, -0.035], [C + s * xb, yb, -0.035], [C + s * xa, ya, -0.035], 'vidrio', 0x4d4b3c);
    }
  }
  const botellas = [0x4f7a4a, 0x8a3f38, 0x9a8450, 0x3f6b58, 0xa0633c, 0x6f8a5a];
  for (let f = 0; f < 4; f++) {
    const y0 = 6.24 + f * 0.4, y1 = y0 + 0.17;
    const t = (y1 + 0.06 - BANDA) / RY;
    const m = RX * Math.sqrt(Math.max(0, 1 - t * t)) - 0.12;
    const n = Math.floor(2 * m / 0.27);
    for (let i = 0; i < n; i++) {
      const x = C - m + (i + 0.5) * 2 * m / n;
      pano('frente', x - 0.09, x + 0.09, y0, y1 - ((i * 3 + f) % 4) * 0.02, -0.05, 'liso', botellas[(i * 5 + f * 2) % 6]);
    }
  }
  arco(C, BANDA, RX, RY, N, 0.17, 0.17, MARCO2);
  for (let k = -4; k <= 4; k++) {
    const x = k * 0.5, h = RY * Math.sqrt(1 - (x / RX) * (x / RX));
    barra(C + x, BANDA, C + x, BANDA + h, k % 2 === 0 ? 0.07 : 0.045, 0.1, MARCO);
  }
  for (let f = 1; f < 5; f++) {
    const y = f * 0.4 - 0.02, m = RX * Math.sqrt(1 - (y / RY) * (y / RY));
    barra(C - m, BANDA + y, C + m, BANDA + y, 0.045, 0.09, MARCO);
  }

  // steel structure: columns, rails, raking edge
  for (const x of cols) {
    caja(x - 0.12, x + 0.12, 3.5, BANDA, -0.16, 0, 'metal', MARCO);
    const x1 = Math.max(0.06, Math.min(W - 0.06, x));
    barra(x1, BANDA, x1, alt(x1) - 0.03, 0.11, 0.13, MARCO);
  }
  for (const x of [1.3, 3.7, 11.3, 13.7]) barra(x, BANDA, x, alt(x), 0.06, 0.1, MARCO);
  caja(0, W, 5.98, 6.16, -0.18, 0, 'metal', MARCO2);
  caja(0, W, 3.62, 3.85, -0.16, 0, 'metal', MARCO);
  barra(0.05, 6.95, 5.2, 6.95, 0.07, 0.1, MARCO);
  barra(9.8, 6.95, 14.95, 6.95, 0.07, 0.1, MARCO);
  barra(0.05, EAVE - 0.1, C, RIDGE - 0.1, 0.22, 0.2, MARCO2);
  barra(C, RIDGE - 0.1, W - 0.05, EAVE - 0.1, 0.22, 0.2, MARCO2);

  // ---------- corrugated canopy ----------
  const ondas = 26, seg = 4, total = ondas * seg;
  const onda = i => 0.075 * Math.cos(2 * Math.PI * i / seg + Math.PI / 4);
  for (let i = 0; i < total; i++) {
    const xa = W * i / total, xb = W * (i + 1) / total, ha = onda(i), hb = onda(i + 1);
    cuad([xa, 3.7 + ha, 0], [xb, 3.7 + hb, 0], [xb, 3.32 + hb, -1.2], [xa, 3.32 + ha, -1.2], 'metal', 0x55585d);
    cuad([xa, 3.26 + ha, -1.21], [xb, 3.26 + hb, -1.21], [xb, 3.34 + hb, -1.21], [xa, 3.34 + ha, -1.21], 'metal', 0x9a9c9e);
  }
  caja(0, W, 3.13, 3.25, -1.16, -1.06, 'metal', MARCO);
  for (const x of cols) {
    caja(x - 0.05, x + 0.05, 3.15, 3.27, -1.16, 0, 'metal', MARCO);
    cuad([x, 2.45, 0], [x, 2.57, 0], [x, 3.2, -0.95], [x, 3.08, -0.95], 'metal', MARCO);
  }
  // string of warm bulbs hanging from the canopy beam
  for (let i = 0; i < 20; i++) {
    const x = 0.4 + i * 0.747;
    caja(x - 0.035, x + 0.035, 3.05, 3.14, -1.145, -1.075, 'liso', 0xffdf9a);
  }

  // ---------- black ground floor ----------
  caja(0, W, 0, 0.3, -0.06, 0, 'concreto', 0x2b2b2c);
  for (let i = 0; i <= 12; i++) {
    const x = 0.04 + i * (W - 0.08) / 12;
    if (x > 11.2 && x < 13.6) continue;
    caja(x - 0.035, x + 0.035, 0.3, 3.1, -0.04, 0, 'metal', 0x222429);
  }
  // sign
  caja(5.75, 8.65, 1.75, 2.75, -0.08, 0, 'liso', 0x101113);
  aviso('frente', 5.85, 8.55, 1.82, 2.36, -0.1, 'GLASS BAR', { fondo: 0x101113, tinta: 0xf1f1ec });
  pano('frente', 6.55, 7.85, 2.48, 2.64, -0.1, 'liso', 0xb9b6aa);
  // glazed entrance
  caja(11.2, 13.6, 2.6, 2.75, -0.16, 0, 'metal', MARCO2);
  ventana('frente', 11.3, 12.38, 0.05, 2.6, -0.06, { vidrio: 0x1d2329, marco: MARCO2, grosor: 0.08, nx: 1, ny: 3 });
  ventana('frente', 12.42, 13.5, 0.05, 2.6, -0.06, { vidrio: 0x1d2329, marco: MARCO2, grosor: 0.08, nx: 1, ny: 3 });
  caja(12.28, 12.33, 1.0, 1.5, -0.18, -0.06, 'metal', 0x9a9c9e);
  caja(12.47, 12.52, 1.0, 1.5, -0.18, -0.06, 'metal', 0x9a9c9e);

  // ---------- sides: same steel rhythm, glazed above, blank below ----------
  for (const cara of ['izq', 'der']) {
    const p = cara === 'izq' ? 0 : W;
    rejilla(0.3, D - 0.3, 3.95, 6.6, 10, 1, (a0, a1, y0, y1, i) => {
      if (i < 7) ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, saliente: 0, nx: 3, ny: 3 });
      else pano(cara, a0, a1, y0, y1, cara === 'izq' ? p - 0.004 : p + 0.004, 'metal', 0x24262a);
    }, { margenX: 0.15, margenY: 0 });
  }

  // ---------- back ----------
  rejilla(0.4, W - 0.4, 4.1, 6.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: VID, marco: MARCO, saliente: 0, nx: 3, ny: 2 });
  }, { margenX: 0.25, margenY: 0 });
  pano('fondo', 6.6, 8.4, 0, 2.4, D + 0.004, 'metal', MARCO2);

  // ---------- flagpole and Colombian flag ----------
  caja(C - 0.05, C + 0.05, RIDGE - 0.1, 12.3, 0.1, 0.2, 'metal', 0x25272b);
  const F = 8, LARGO = 2.3, ALTO = 1.35;
  const franjas = [[0, 0.5, 0xf2c21c], [0.5, 0.75, 0x27408f], [0.75, 1, 0xc4283a]];
  const punto = (i, v) => {
    const u = i / F;
    return [C - 0.04 - LARGO * u + 0.12 * v * u,
      12.15 - 0.95 * u - 0.07 * Math.sin(u * 7) - ALTO * v * (1 - 0.15 * u),
      0.15 + 0.17 * Math.sin(u * 8 + v) * u];
  };
  for (let i = 0; i < F; i++) {
    for (const [v0, v1, col] of franjas) {
      cuad(punto(i, v1), punto(i + 1, v1), punto(i + 1, v0), punto(i, v0), 'liso', col);
    }
  }
}
