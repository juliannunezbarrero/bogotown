export const medidas = { ancho: 97.9, fondo: 109.5, alto: 5.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 97.9, F = 109.5, H = 3.2;
  const TEAL = 0x86bdb5, GRIS = 0xa3a5a8, NEGRO = 0x2b2d32, VERDE = 0x2f4f40;
  const BLANCO = 0xe4e4e2, MURO = 0xd2cec3, TEJA = 0x8a5a45, LAD = 0x96604a;

  // ---------- helpers on the front plane ----------
  const q = (pts, z, c) => cuad(
    [pts[0][0], pts[0][1], z], [pts[1][0], pts[1][1], z],
    [pts[2][0], pts[2][1], z], [pts[3][0], pts[3][1], z], 'liso', c);
  const disco = (cx, cy, rx, ry, z, c) => {
    const n = 12, P = [];
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n;
      P.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    for (let i = 1; i < n - 2; i += 2) q([P[0], P[i], P[i + 1], P[i + 2]], z, c);
  };
  const linea = (x0, y0, x1, y1, g, z, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    q([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], z, c);
  };
  const trazo = (pts, g, z, c) => {
    for (let i = 0; i < pts.length - 1; i++)
      linea(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], g, z, c);
  };

  // ---------- framed mural bay of the street wall ----------
  const tramo = (x0, x1, marco, fondo, mat) => {
    caja(x0, x1, 0, H, 0, 0.3, mat, fondo);
    caja(x0, x1, H - 0.38, H, -0.12, 0.34, 'concreto', marco);
    caja(x0, x0 + 0.42, 0, H - 0.38, -0.12, 0.34, 'concreto', marco);
    caja(x1 - 0.42, x1, 0, H - 0.38, -0.12, 0.34, 'concreto', marco);
  };
  // ---------- green mesh fence ----------
  const malla = (x0, x1, base) => {
    if (base > 0) caja(x0, x1, 0, base, 0, 0.25, 'ladrillo', LAD);
    caja(x0, x1, H - 0.1, H, 0.08, 0.16, 'metal', VERDE);
    caja(x0, x1, base, base + 0.07, 0.08, 0.16, 'metal', VERDE);
    caja(x0, x0 + 0.09, 0, H, 0.06, 0.18, 'metal', VERDE);
    caja(x1 - 0.09, x1, 0, H, 0.06, 0.18, 'metal', VERDE);
    const h = H - base - 0.1, paso = 0.22;
    for (let s = x0 - h; s < x1; s += paso) {
      const a = Math.max(s, x0), b = Math.min(s + h, x1);
      if (b - a < 0.05) continue;
      linea(a, base + a - s, b, base + b - s, 0.018, 0.12, VERDE);
      linea(a, base + h - (a - s), b, base + h - (b - s), 0.018, 0.13, VERDE);
    }
  };

  // ---------- street wall, left to right ----------
  tramo(0, 12, GRIS, 0xd9d9d6, 'ladrillo');
  tramo(12, 24, TEAL, NEGRO, 'ladrillo');
  tramo(24, 36, GRIS, 0xd9d9d6, 'ladrillo');
  tramo(36, 46.6, 0x4a4c50, NEGRO, 'ladrillo');
  malla(46.6, 51, 0);
  tramo(51, 61, GRIS, 0xe0e0de, 'ladrillo');
  malla(61, 67, 1.05);
  tramo(67, 79, TEAL, NEGRO, 'ladrillo');
  tramo(79, 88.5, TEAL, 0x5a5488, 'ladrillo');
  tramo(88.5, W, GRIS, 0xd9d9d6, 'ladrillo');

  // ---------- white faceted totem in front of the fence ----------
  {
    const c = 50.2;
    caja(c - 0.08, c + 0.12, 0, 1.7, -0.42, 0.1, 'liso', BLANCO);
    const xl = c - 0.42, xr = c + 0.42, zb = -0.2, zf = -0.62;
    // upper blade
    cuad([xl, 3.18, zb], [c, 3.22, zf], [c - 0.06, 4.55, zf + 0.15], [c - 0.28, 4.5, zb], 'liso', 0xd3d4d4);
    cuad([c, 3.22, zf], [xr, 3.32, zb], [c - 0.02, 4.68, zb], [c - 0.06, 4.55, zf + 0.15], 'liso', BLANCO);
    // lower blade
    cuad([xl, 3.18, zb], [c, 3.22, zf], [c - 0.02, 1.45, zf + 0.15], [c - 0.12, 1.45, zb], 'liso', 0xc9cacb);
    cuad([c, 3.22, zf], [xr, 3.32, zb], [c + 0.14, 1.45, zb], [c - 0.02, 1.45, zf + 0.15], 'liso', 0xeeeeec);
    // back
    cuad([xl, 3.18, zb], [xr, 3.32, zb], [c - 0.02, 4.68, zb], [c - 0.28, 4.5, zb], 'liso', BLANCO);
    cuad([xl, 3.18, zb], [xr, 3.32, zb], [c + 0.14, 1.45, zb], [c - 0.12, 1.45, zb], 'liso', BLANCO);
    linea(xl, 3.12, c, 3.14, 0.05, zf - 0.01, 0x9a9c9e);
    linea(c, 3.14, xr, 3.26, 0.05, zf - 0.01, 0x9a9c9e);
    caja(xr - 0.06, xr + 0.02, 3.1, 3.34, -0.26, -0.14, 'liso', 0xb9852f);
    caja(c - 0.05, c + 0.05, 3.0, 3.12, -0.3, 0.1, 'metal', 0x8a8c8e);
  }

  // ---------- hearts and dots panel, graffiti mural ----------
  {
    const z = -0.14;
    pano('frente', 51.08, 51.36, 2.2, 2.98, z, 'liso', 0xe6e7ea);
    for (let i = 0; i < 3; i++) {
      const y = 2.82 - i * 0.24, x = 51.22, r = 0xc23a40;
      q([[x, y - 0.09], [x + 0.1, y + 0.03], [x + 0.05, y + 0.08], [x, y + 0.04]], z - 0.01, i === 2 ? 0x55585c : r);
      q([[x, y - 0.09], [x - 0.1, y + 0.03], [x - 0.05, y + 0.08], [x, y + 0.04]], z - 0.01, r);
    }
    [0xc9474c, 0x9a9fa6, 0x65686d, 0x2a2a2e].forEach((c, i) =>
      disco(51.22, 1.62 - i * 0.29, 0.09, 0.09, z - 0.01, c));
  }
  const graffiti = (x, s) => {
    const z = -0.03, N = 0x1d1e22;
    disco(x + 0.9 * s, 2.5, 0.42 * s, 0.17, z, 0x6d6f74);
    disco(x + 0.9 * s, 2.5, 0.25 * s, 0.08, z - 0.01, 0xe0e0de);
    disco(x + 1.6 * s, 1.35, 1.2 * s, 0.75, z, 0xa7a9ae);
    disco(x + 1.6 * s, 1.5, 1.0 * s, 0.5, z - 0.01, 0xf0f0ef);
    disco(x + 4.6 * s, 1.35, 1.4 * s, 0.9, z, 0x8b8d93);
    disco(x + 4.6 * s, 1.5, 1.1 * s, 0.6, z - 0.01, 0xececec);
    const L = p => trazo(p.map(a => [x + a[0] * s, a[1]]), 0.09, z - 0.02, N);
    L([[0.3, 1.9], [0.8, 2.05], [1.6, 2.25], [2.6, 2.4], [2.9, 1.9], [2.4, 1.65], [0.5, 1.6], [0.3, 1.9]]);
    L([[0.4, 1.5], [0.6, 0.8], [1.4, 0.45], [2.4, 0.6], [2.8, 1.2], [2.9, 1.9]]);
    L([[0.6, 1.2], [1.5, 1.05], [2.5, 1.35]]);
    L([[3.2, 0.5], [3.4, 1.8], [4.2, 2.35], [5.4, 2.3], [6.0, 1.6], [5.7, 0.8], [4.6, 0.4], [3.2, 0.5]]);
    L([[3.8, 1.5], [4.6, 1.2], [5.5, 1.6]]);
  };
  graffiti(52.6, 1.15);
  graffiti(1.8, 1.3);
  graffiti(26, 1.3);
  graffiti(89.6, 1.15);

  // ---------- purple feline mural ----------
  const felino = (cx) => {
    const z = -0.03, M = 0x75609f, LILA = 0xa99bd0, AM = 0xd8ab4b, OSC = 0x33264f;
    q([[cx - 1.55, 2.1], [cx - 1.45, 2.75], [cx - 1.3, 2.75], [cx - 0.7, 2.3]], z, M);
    q([[cx + 1.55, 2.1], [cx + 1.45, 2.75], [cx + 1.3, 2.75], [cx + 0.7, 2.3]], z, M);
    disco(cx, 1.65, 1.65, 0.95, z - 0.01, M);
    [-0.45, 0.45].forEach((d, i) => {
      const x = cx + d;
      pano('frente', x - 0.24, x + 0.24, 0.95, 2.2, z - 0.03, 'liso', i ? 0xb9b0d6 : LILA);
      disco(x, 0.9, 0.38, 0.27, z - 0.04, i ? 0xe5dfe6 : 0xd9c08a);
      disco(x, 1.08, 0.18, 0.08, z - 0.05, i ? 0x8a83a8 : 0x5b9aa0);
      linea(x, 1.02, x, 0.76, 0.03, z - 0.05, OSC);
      q([[x - 0.17, 2.56], [x + 0.17, 2.56], [x + 0.2, 2.78], [x - 0.2, 2.78]], z - 0.02, AM);
    });
    [-1.1, 0, 1.1].forEach(d => {
      disco(cx + d, 1.88, 0.3, 0.14, z - 0.04, OSC);
      disco(cx + d, 1.87, 0.24, 0.09, z - 0.05, 0xe8e6ee);
      disco(cx + d, 1.88, 0.07, 0.08, z - 0.06, 0x3c4f94);
    });
    for (let i = 0; i < 3; i++) {
      const y = 1.6 - i * 0.22, c = i % 2 ? 0x7fc0cc : AM;
      linea(cx - 1.4 + i * 0.12, y, cx - 0.95, y - 0.12, 0.045, z - 0.04, c);
      linea(cx + 1.4 - i * 0.12, y, cx + 0.95, y - 0.12, 0.045, z - 0.04, c);
      linea(cx - 0.6 + i * 0.45, 2.36, cx - 0.3 + i * 0.45, 2.36, 0.05, z - 0.04, c);
    }
  };
  const hojas = (x0, x1) => {
    const cols = [0x4a62b5, 0x6fb6c4, 0x8d84cf, 0x3f7f9c];
    let i = 0;
    for (let x = x0 + 0.5; x < x1 - 0.4; x += 0.85, i++) {
      const h = 0.75 + (i % 3) * 0.22;
      q([[x - 0.42, 0.02], [x + 0.42, 0.02], [x + 0.25, h * 0.7], [x - 0.3, h * 0.75]], -0.09, cols[i % 4]);
      q([[x - 0.3, h * 0.75], [x + 0.25, h * 0.7], [x + 0.08, h], [x, h]], -0.09, cols[i % 4]);
      linea(x, 0.05, x + 0.03, h * 0.9, 0.04, -0.1, 0xc9d3ee);
    }
  };
  const estrella = (x, y, r) => {
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 4 + 0.2;
      linea(x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r, 0.06, -0.03 - k * 0.003, 0xb3bce2);
    }
  };
  felino(71.6);
  felino(75.8);
  hojas(67.5, 78.5);
  aviso('frente', 67.75, 68.85, 2.0, 2.3, -0.03, 'GREIS', { fondo: NEGRO, tinta: 0xf0f0f0 });
  estrella(68.95, 2.55, 0.2);
  estrella(68.3, 1.6, 0.28);
  felino(18);
  hojas(12.5, 23.5);
  estrella(14.2, 2.2, 0.28);
  estrella(21.8, 2.2, 0.28);
  hojas(79.5, 88);
  estrella(81.5, 2.0, 0.35);
  estrella(84, 2.2, 0.28);
  estrella(86.4, 1.9, 0.35);

  // ---------- posts and security wires above the wall ----------
  for (let i = 0; i <= 14; i++) {
    const x = 0.1 + i * (W - 0.26) / 14;
    caja(x, x + 0.06, 0, 4.5, 0.2, 0.26, 'metal', 0x33363a);
  }
  for (let j = 0; j < 5; j++)
    caja(0.1, W - 0.1, 3.42 + j * 0.25, 3.435 + j * 0.25, 0.22, 0.235, 'metal', 0x8d9296);

  // ---------- perimeter walls (L-shaped lot) ----------
  caja(0, 0.25, 0, 2.8, 0.3, 26, 'ladrillo', LAD);
  caja(W - 0.25, W, 0, 2.8, 0.3, F, 'ladrillo', LAD);
  caja(0.25, 82, 0, 2.8, 25.75, 26, 'ladrillo', LAD);
  caja(81.75, 82, 0, 2.8, 26, F, 'ladrillo', LAD);
  caja(82, W - 0.25, 0, 2.8, F - 0.25, F, 'ladrillo', LAD);

  // ---------- low pavilions behind the wall ----------
  const pabellon = (x0, x1, z0, z1, puerta) => {
    const h = 3.6, r = 5.3, zm = (z0 + z1) / 2;
    caja(x0, x1, 0, h, z0, z1, 'liso', MURO);
    caja(x0, x1, 0, 0.7, z0 - 0.06, z0, 'ladrillo', LAD);
    inclinado(x0, x1, h, z0, r, zm, 'liso', TEJA);
    inclinado(x0, x1, r, zm, h, z1, 'liso', TEJA);
    [x0, x1].forEach(x => cuad([x, h, z0], [x, h, z1], [x, r, zm + 0.02], [x, r, zm - 0.02], 'liso', MURO));
    caja(x0, x1, h - 0.15, h, z0 - 0.15, z0, 'metal', 0x6c6f70);
    const n = Math.round((x1 - x0) / 3.4);
    rejilla(x0 + 0.4, x1 - 0.4, 0.95, 3.0, n, 1, (a0, a1, y0, y1, i) => {
      if (i === puerta) {
        ventana('frente', a0, a1, 0.05, y1, z0 - 0.06, { vidrio: 0x4a5a60, marco: VERDE, nx: 2, ny: 1 });
      } else {
        ventana('frente', a0, a1, y0, y1, z0, { vidrio: 0x5b6f78, marco: 0xe2e2de, nx: 3, ny: 2 });
      }
      ventana('fondo', a0, a1, 1.7, y1, z1, { vidrio: 0x5b6f78, marco: 0xe2e2de, nx: 2, ny: 1 });
    }, { margenX: 0.35, margenY: 0 });
  };
  pabellon(0.25, 36, 14, 25, 5);
  pabellon(55, W - 0.25, 13, 25, 3);

  // rear wing, ridge running along the depth of the lot
  {
    const x0 = 86, x1 = W - 0.25, z0 = 25, z1 = 100, h = 3.6, r = 5.3, xm = (x0 + x1) / 2;
    caja(x0, x1, 0, h, z0, z1, 'liso', MURO);
    cuad([x0, h, z0], [x0, h, z1], [xm, r, z1], [xm, r, z0], 'liso', TEJA);
    cuad([x1, h, z0], [x1, h, z1], [xm, r, z1], [xm, r, z0], 'liso', TEJA);
    [z0, z1].forEach(z => cuad([x0, h, z], [x1, h, z], [xm + 0.02, r, z], [xm - 0.02, r, z], 'liso', MURO));
    rejilla(z0 + 1, z1 - 1, 0.95, 3.0, 20, 1, (a0, a1, y0, y1, i) => {
      ventana('izq', a0, a1, i % 5 === 2 ? 0.05 : y0, y1, x0, {
        vidrio: 0x5b6f78, marco: i % 5 === 2 ? VERDE : 0xe2e2de, nx: 2, ny: i % 5 === 2 ? 1 : 2 });
    }, { margenX: 0.4, margenY: 0 });
    rejilla(x0 + 0.5, x1 - 0.5, 1.2, 3.0, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, z1, { vidrio: 0x5b6f78, marco: 0xe2e2de, nx: 2, ny: 1 });
    }, { margenX: 0.4, margenY: 0 });
  }
}
