export const medidas = { ancho: 10.0, fondo: 5.9, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const XL = 0.08, XR = 9.9, ZB = 5.8;
  const BRICK = 0x7d6048, ORANGE = 0xa3593c, YEL = 0xcdb068, GREY = 0x9b958a;
  const CONC = 0x8f8a80, WHITE = 0xd6d6d0, GLASS = 0x5b6a72, DARK = 0x2b2a2a;

  // ---------- massing ----------
  caja(XL, 9.65, 0, 8.9, 0, ZB, 'ladrillo', BRICK);
  caja(9.6, XR, 0, 3.0, 0, ZB, 'concreto', GREY);
  caja(9.6, XR, 3.0, 9.0, 0, ZB, 'liso', YEL);
  caja(XL, 5.2, 8.9, 10.95, 0, ZB, 'ladrillo', BRICK);
  caja(XL + 0.04, 5.2, 10.95, 12.5, 0.04, ZB, 'ladrillo', ORANGE);
  caja(5.2, 9.6, 8.9, 10.9, 0, ZB, 'ladrillo', BRICK);
  caja(9.6, XR, 9.0, 10.95, 0, ZB, 'liso', 0xb9ac86);
  // wedge under the sloping roof
  cuad([5.2, 10.9, 0], [XR, 10.9, 0], [XR, 11.0, 0], [5.2, 12.03, 0], 'ladrillo', BRICK);
  cuad([5.2, 10.9, ZB], [XR, 10.9, ZB], [XR, 11.0, ZB], [5.2, 12.03, ZB], 'ladrillo', BRICK);
  cuad([XR, 10.9, 0], [XR, 10.9, ZB], [XR, 11.02, ZB], [XR, 11.02, 0], 'liso', DARK);

  // ---------- roofs ----------
  caja(0, 5.35, 12.5, 12.6, -0.2, 5.9, 'metal', 0x5a544e);
  for (let i = 0; i < 13; i++) {
    const x = 0.15 + i * 0.4;
    caja(x, x + 0.1, 12.6, 12.65, -0.2, 5.9, 'metal', 0x6b645c);
  }
  const ry = x => 12.06 - (x - 5.2) * 0.215;
  cuad([5.2, ry(5.2), -0.15], [10, ry(10), -0.15], [10, ry(10), 5.9], [5.2, ry(5.2), 5.9], 'metal', 0x625c56);
  cuad([5.2, ry(5.2) - 0.1, -0.15], [10, ry(10) - 0.1, -0.15], [10, ry(10), -0.15], [5.2, ry(5.2), -0.15], 'metal', 0x3a3431);
  cuad([5.2, ry(5.2) - 0.1, -0.15], [10, ry(10) - 0.1, -0.15], [10, ry(10) - 0.1, 0], [5.2, ry(5.2) - 0.1, 0], 'metal', 0x3a3431);
  cuad([10, ry(10) - 0.12, -0.15], [10, ry(10) - 0.12, 5.9], [10, ry(10), 5.9], [10, ry(10), -0.15], 'metal', 0x3a3431);
  // satellite dish
  caja(4.9, 4.96, 12.55, 13.1, 0.5, 0.56, 'metal', 0x8a8a88);
  cuad([4.7, 12.9, 0.48], [5.1, 12.8, 0.48], [5.2, 13.2, 0.55], [4.8, 13.28, 0.55], 'metal', 0xb5b5b0);

  // ---------- mural background ----------
  const mix = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t);
  const hex = c => (Math.round(c[0]) << 16) | (Math.round(c[1]) << 8) | Math.round(c[2]);
  const tri = (a, b, c, x) => x < 5.5 ? mix(a, b, x / 5.5) : mix(b, c, Math.min(1, (x - 5.5) / 3.5));
  const col = (x, y) => {
    if (y < 3.9) {
      const c = tri([29, 31, 52], [30, 22, 32], [20, 21, 25], x);
      const m = Math.max(0, 1 - Math.abs(x - 3.0) / 1.0) * 0.6;
      return hex(mix(c, [78, 26, 28], m));
    }
    const t = Math.min(1, Math.max(0, (y - 3.9) / 5));
    const lo = tri([58, 24, 33], [58, 22, 22], [42, 40, 21], x);
    const hi = tri([138, 41, 46], [160, 66, 40], [122, 110, 34], x);
    return hex(mix(lo, hi, t * t * 0.75 + t * 0.25));
  };
  const nx = 24, ny = 15, W = XR - XL;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const a = XL + W * i / nx, b = XL + W * (i + 1) / nx;
    const y0 = j < 6 ? j * 0.65 : 3.9 + (j - 6) * 5 / 9;
    const y1 = j < 6 ? (j + 1) * 0.65 : 3.9 + (j - 5) * 5 / 9;
    pano('frente', a, b, y0, y1, -0.012, 'liso', col((a + b) / 2, (y0 + y1) / 2));
  }
  for (let i = 0; i < 4; i++) {
    const a = 8.3 + i * 0.4;
    pano('frente', a, a + 0.4, 8.9, 9.55, -0.012, 'liso', [0x87602c, 0x85702a, 0x827a28, 0x787529][i]);
  }
  // paint drips
  for (let i = 0; i < 60; i++) {
    const x = 0.2 + i * 0.16, h = (i * 37) % 11, top = x > 8.3 ? 9.4 : 8.8;
    const c = x > 7.8 ? (h % 2 ? 0x8f8a2c : 0x35351c) : (h % 3 ? 0x40181c : 0x8c3a2a);
    pano('frente', x, x + 0.03, top - 1.6 - h * 0.28, top, -0.017, 'liso', c);
    if (h % 2) pano('frente', x, x + 0.025, 0.7 + h * 0.12, 3.9, -0.017, 'liso', x > 7.8 ? 0x4a4a22 : 0x43202a);
  }
  // orange glow along the horizontal seam
  pano('frente', 1.9, 4.6, 3.84, 3.9, -0.018, 'liso', 0x9a4a30);

  // ---------- calligraphy ring ----------
  const R = Math.PI / 180, lerp = (a, b, t) => a + (b - a) * t;
  const P = (u, v, z) => {
    const ao = lerp(157.5, -120, u) * R, ai = lerp(179, -149, u) * R;
    return [lerp(5.4 + 1.9 * Math.cos(ai), 5.5 + 3.93 * Math.cos(ao), v),
            lerp(4.8 + 1.9 * Math.sin(ai), 4.67 + 3.93 * Math.sin(ao), v), z];
  };
  const NR = 56;
  for (let k = 0; k < NR; k++)
    cuad(P(k / NR, 0, -0.025), P((k + 1) / NR, 0, -0.025), P((k + 1) / NR, 1, -0.025), P(k / NR, 1, -0.025), 'liso', 0xc6c5c1);
  const NK = 100;
  for (let k = 0; k < NK; k++) for (let b = 0; b < 7; b++) {
    const h = (k * 37 + b * 61 + k * b * 7) % 23;
    const u = (k + 0.15 + (h % 5) * 0.08) / NK, w = 0.0028 + (h % 3) * 0.0007;
    const v0 = (b + 0.08 + (h % 4) * 0.05) / 7, v1 = (b + 0.72 + (h % 3) * 0.1) / 7;
    const s = ((h % 7) - 3) * 0.0016;
    const u1 = Math.min(0.998, Math.max(0.001, u + s));
    const c = h === 4 || h === 15 ? 0xd9c04a : h === 9 ? 0xb5523a : 0x35292b;
    cuad(P(u, v0, -0.034), P(Math.min(1, u + w), v0, -0.034), P(Math.min(1, u1 + w), v1, -0.034), P(u1, v1, -0.034), 'liso', c);
  }

  // ---------- golden "D" ----------
  const dw = y => 0.95 + 1.45 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 2.72) / 2.18, 2)));
  for (let j = 0; j < 20; j++) {
    const y0 = 0.54 + j * 0.218, y1 = y0 + 0.218;
    const l = j < 1 || j > 18 ? 0.1 : 0.27;
    cuad([l, y0, -0.025], [dw(y0), y0, -0.025], [dw(y1), y1, -0.025], [l, y1, -0.025], 'liso', 0xb0924a);
  }
  for (let j = 0; j < 11; j++) for (let i = 0; i < 15; i++) {
    const h = (i * 29 + j * 47 + i * j * 5) % 13;
    const y = 0.62 + j * 0.385, x = 0.33 + i * 0.138 + (h % 3) * 0.015;
    if (x + 0.12 > Math.min(dw(y), dw(y + 0.32))) continue;
    const s = ((h % 5) - 2) * 0.025;
    cuad([x, y, -0.034], [x + 0.045, y, -0.034], [x + 0.045 + s, y + 0.23 + (h % 4) * 0.025, -0.034], [x + s, y + 0.23 + (h % 4) * 0.025, -0.034], 'liso', 0x2e2830);
  }

  // ---------- other graffiti ----------
  const seg = (x0, y0, x1, y1, w, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const ox = -dy / l * w / 2, oy = dx / l * w / 2;
    cuad([x0 + ox, y0 + oy, -0.036], [x1 + ox, y1 + oy, -0.036], [x1 - ox, y1 - oy, -0.036], [x0 - ox, y0 - oy, -0.036], 'liso', c);
  };
  const RED = 0xc23a2c;
  [[8.05, 0.95, 8.55, 0.85, 0.09], [8.4, 0.85, 9.2, 1.05, 0.28], [9.1, 1.05, 9.15, 1.5, 0.17],
   [9.15, 1.45, 8.92, 1.95, 0.1], [8.8, 1.93, 9.08, 2.05, 0.13], [8.92, 2.0, 8.85, 2.3, 0.04],
   [9.0, 2.0, 9.12, 2.28, 0.04], [8.5, 0.8, 8.3, 0.45, 0.08], [8.3, 0.45, 8.5, 0.12, 0.07],
   [8.62, 0.8, 8.8, 0.45, 0.08], [8.8, 0.45, 8.65, 0.12, 0.07], [9.1, 0.95, 9.3, 0.5, 0.08],
   [9.3, 0.5, 9.15, 0.12, 0.07], [9.15, 0.12, 9.42, 0.14, 0.06], [8.5, 0.12, 8.28, 0.14, 0.06]
  ].forEach(s => seg(s[0], s[1], s[2], s[3], s[4], RED));
  aviso('frente', 5.6, 7.2, 0.2, 0.68, -0.022, 'PACHECO', { fondo: col(6.4, 0.4), tinta: 0xd0d2d8 });
  aviso('frente', 0.35, 1.85, 7.3, 7.75, -0.022, 'Said Dokins', { fondo: col(1.0, 7.5), tinta: 0xdedad6 });
  aviso('frente', 0.4, 1.15, 6.75, 7.05, -0.022, 'Alegria', { fondo: col(0.8, 6.9), tinta: 0xc9c2c0 });
  for (let i = 0; i < 7; i++) seg(2.5 + i * 0.12, 1.35, 2.57 + i * 0.12, 1.62 - (i % 3) * 0.05, 0.04, 0xcfcfd2);
  seg(2.42, 1.42, 3.4, 1.5, 0.035, 0xcfcfd2);

  // ---------- main facade openings ----------
  caja(3.4, 5.35, 7.65, 8.42, -0.05, 0.02, 'liso', 0x3a302e);
  ventana('frente', 3.4, 5.35, 7.65, 8.42, -0.05, { vidrio: 0x575c59, marco: 0x4a4541, grosor: 0.05, saliente: 0.04, nx: 5, ny: 1 });
  caja(3.4, 5.4, 4.87, 6.32, -0.05, 0.02, 'liso', 0x3a302e);
  ventana('frente', 3.4, 5.4, 4.87, 6.32, -0.05, { vidrio: 0x66695f, marco: 0x45403c, grosor: 0.05, saliente: 0.04, nx: 8, ny: 5 });
  pano('frente', 0.3, 0.88, 5.42, 5.76, -0.022, 'liso', 0x1d1518);
  // brick crown: ledge, columns and windows
  caja(0.03, 5.2, 10.9, 10.98, -0.06, 0.1, 'ladrillo', 0x8a5a42);
  ventana('frente', 1.35, 2.2, 11.3, 12.05, 0.04, { vidrio: GLASS, marco: WHITE, nx: 2, ny: 1 });
  caja(3.2, 3.5, 10.95, 12.5, -0.02, 0.1, 'concreto', CONC);
  caja(3.72, 5.24, 10.55, 12.4, -0.03, 0.1, 'liso', 0x4b4742);
  ventana('frente', 3.76, 5.2, 10.6, 11.42, -0.03, { vidrio: 0x8b9496, marco: 0x6b6862, nx: 3, ny: 1 });
  ventana('frente', 3.76, 5.2, 11.45, 12.35, -0.03, { vidrio: 0x3f5058, marco: 0x5a5752, nx: 3, ny: 1 });
  // weathered patches on the old brick
  pano('frente', 3.4, 4.6, 9.2, 10.3, -0.01, 'ladrillo', 0x5e4c3e);
  pano('frente', XL, 3.2, 8.9, 9.35, -0.01, 'ladrillo', 0x8a7052);
  caja(8.28, 8.45, 9.5, 11.2, -0.03, 0.05, 'concreto', 0xa39d92);
  caja(9.74, XR, 9.55, 10.95, -0.03, 0.05, 'concreto', 0xa39d92);
  ventana('frente', 8.45, 9.74, 9.58, 11.0, -0.01, { vidrio: 0x7d8688, marco: 0x8a867e, nx: 2, ny: 2 });

  // ---------- right facade (yellow) ----------
  // top glazed gallery
  caja(9.85, 9.96, 8.95, 9.08, 0, ZB, 'concreto', 0xb7ad94);
  for (let i = 0; i < 8; i++) {
    const a = 0.14 + i * 0.7;
    ventana('der', a, a + 0.62, 9.12, 10.75, XR, { vidrio: 0x55636a, marco: 0xc4c1b8, grosor: 0.06, saliente: 0.05, nx: 1, ny: 2 });
  }
  // two window bays on two storeys
  [[4.35, 5.65], [6.8, 8.1]].forEach(f => {
    [[0.6, 2.4], [3.65, 5.2]].forEach(b => {
      caja(9.85, 9.93, f[0] - 0.12, f[1] + 0.12, b[0] - 0.12, b[1] + 0.12, 'liso', 0xc9c6bc);
      ventana('der', b[0], b[1], f[0], f[1], 9.93, { vidrio: GLASS, marco: 0xe0dfd8, grosor: 0.07, saliente: 0.04, nx: 3, ny: 2 });
      caja(9.85, 9.99, f[0] - 0.19, f[0] - 0.1, b[0] - 0.16, b[1] + 0.16, 'concreto', 0xb5b0a4);
    });
  });
  caja(9.85, 9.94, 2.95, 3.06, 0, ZB, 'concreto', 0xada591);
  // yellow downpipe
  caja(9.88, 9.98, 0.1, 10.9, 5.62, 5.72, 'metal', 0xd0a03c);
  // ground floor doors, meter box, grilled window
  const puerta = (a, b, h) => {
    caja(9.86, 9.93, 0, h + 0.08, a - 0.08, b + 0.08, 'metal', 0xb9b7b0);
    pano('der', a, b, 0.05, h, 9.94, 'metal', 0xdcdcd6);
    pano('der', (a + b) / 2 - 0.012, (a + b) / 2 + 0.012, 0.05, h, 9.946, 'metal', 0x8f8e88);
    caja(9.94, 9.98, 1.05, 1.17, b - 0.14, b - 0.08, 'metal', 0x55534f);
  };
  puerta(0.22, 1.05, 2.4);
  puerta(4.0, 4.85, 2.4);
  caja(9.86, 10, 2.55, 2.65, 0.1, 1.2, 'metal', 0xdededa);
  caja(9.86, 9.97, 1.95, 2.42, 1.35, 1.8, 'metal', 0xcfcfc8);
  ventana('der', 2.15, 3.4, 1.55, 2.7, XR, { vidrio: 0x3f4648, marco: 0xc8c6be, saliente: 0.05, nx: 6, ny: 4 });
  pano('der', 0, ZB, 0, 0.05, 9.905, 'concreto', 0x6e6a62);

  // ---------- left side ----------
  caja(0.03, 0.2, 0, 8.9, 0, 0.28, 'concreto', 0x82776a);
  ventana('izq', 1.0, 1.9, 11.3, 12.1, XL + 0.04, { vidrio: GLASS, marco: 0xb9b5ac, nx: 2, ny: 1 });
  ventana('izq', 1.3, 2.1, 6.8, 7.8, XL, { vidrio: GLASS, marco: 0xc4c1b8, nx: 2, ny: 2 });
  caja(0.03, 0.2, 10.95, 12.5, 2.8, 3.05, 'concreto', CONC);
  pano('izq', 0.28, ZB, 0, 5.6, XL - 0.012, 'concreto', 0x7c756b);

  // ---------- back: rendered party wall with small service windows ----------
  pano('fondo', XL, XR, 0, 8.9, ZB + 0.012, 'concreto', 0x8d877c);
  for (let f = 0; f < 3; f++) {
    const y = 1.6 + f * 2.75;
    ventana('fondo', 2.0, 2.9, y, y + 0.8, ZB + 0.02, { vidrio: GLASS, marco: 0xa8a59d, nx: 2, ny: 1 });
    ventana('fondo', 6.6, 7.5, y, y + 0.8, ZB + 0.02, { vidrio: GLASS, marco: 0xa8a59d, nx: 2, ny: 1 });
  }
}
