export const medidas = { ancho: 21, fondo: 54.7, alto: 35.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9c8468, CONC = 0xa9a69d, FRAME = 0x9da3a5, WHITE = 0xc9cccb;
  const GREEN = 0x6d9f3a, YEL = 0xcbb24c, GREY = 0xb5b9b8, GLASS = 0x3c4a52, DARK = 0x2a2f33;
  const XL = 0.65, XR = 20.4, ZB = 54.6, D = 0.6, H = 3.5, Y0 = 4.8;
  const fy = r => Y0 + H * r;
  const TOP = fy(8);

  // ---------- Main volumes ----------
  caja(0.95, 13.4, 0, 4.4, 0.8, ZB, 'concreto', CONC);
  caja(13.4, XR, 0, 4.4, 0.8, ZB, 'ladrillo', BRICK);
  caja(XL, 13.4, 4.3, fy(4), 0, ZB, 'ladrillo', BRICK);
  caja(13.4, XR, 4.3, fy(3), -0.3, 14, 'ladrillo', BRICK);
  caja(13.4, XR, 4.3, fy(4), 14, ZB, 'ladrillo', BRICK);
  caja(13.4, 18, fy(3), fy(4), 3, 14, 'liso', 0x55534e);
  caja(XL, XR, fy(4), TOP, 0, ZB, 'ladrillo', BRICK);
  // undersides of the overhangs
  cuad([XL, 4.29, 0], [13.4, 4.29, 0], [13.4, 4.29, 0.8], [XL, 4.29, 0.8], 'liso', 0x8b8175);
  cuad([13.4, 4.29, -0.3], [XR, 4.29, -0.3], [XR, 4.29, 0.8], [13.4, 4.29, 0.8], 'liso', 0x8b8175);
  cuad([XL, 4.29, 0.8], [0.95, 4.29, 0.8], [0.95, 4.29, ZB], [XL, 4.29, ZB], 'liso', 0x8b8175);
  cuad([13.4, fy(4) - 0.01, 0], [XR, fy(4) - 0.01, 0], [XR, fy(4) - 0.01, 14], [13.4, fy(4) - 0.01, 14], 'liso', 0x4b4a48);

  // ---------- Coloured triangular lattice ----------
  const P = (f, a, y, d) => f === 'frente' ? [a, y, -d] : f === 'izq' ? [XL - d, y, a] : [XR + d, y, a];
  const B = (f, a0, a1, y0, y1, d0, d1, m, c) => {
    if (f === 'frente') caja(a0, a1, y0, y1, -d1, -d0, m, c);
    else if (f === 'izq') caja(XL - d1, XL - d0, y0, y1, a0, a1, m, c);
    else caja(XR + d0, XR + d1, y0, y1, a0, a1, m, c);
  };
  const tri = (a, b, c, col) => {
    const e = [0, 1, 2].map(i => c[i] + (a[i] - c[i]) * 0.04);
    cuad(a, b, c, e, 'liso', col);
  };
  const lattice = (f, a0, w, n, r, skip) => {
    const yb = fy(r) + 0.15, yt = fy(r) + 3.38, ym = (yb + yt) / 2;
    let start = -1;
    for (let i = 0; i <= n; i++) {
      const on = i < n && !skip(i);
      if (on && start < 0) start = i;
      if (!on && start >= 0) {
        const s = a0 + start * w, e = a0 + i * w;
        for (const y of [yb, ym, yt]) B(f, s, e, y - 0.04, y + 0.04, D - 0.07, D, 'metal', FRAME);
        for (const a of [s, e - 0.07]) {
          B(f, a, a + 0.07, yt - 0.04, yt + 0.04, 0, D, 'metal', FRAME);
          B(f, a, a + 0.07, yb - 0.04, yb + 0.04, 0, D, 'metal', FRAME);
        }
        B(f, e - 0.06, e, yb, yt, D - 0.06, D, 'metal', FRAME);
        start = -1;
      }
      if (!on) continue;
      const s = a0 + i * w, e = s + w, m = s + w / 2;
      B(f, s, s + 0.06, yb, yt, D - 0.06, D, 'metal', FRAME);
      // intermediate bar: solid on the main facade, flat (2 triangles) on the sides
      if (f === 'frente') B(f, m - 0.025, m + 0.025, yb, yt, D - 0.05, D, 'metal', FRAME);
      else cuad(P(f, m - 0.03, yb, D - 0.02), P(f, m + 0.03, yb, D - 0.02), P(f, m + 0.03, yt, D - 0.02), P(f, m - 0.03, yt, D - 0.02), 'metal', FRAME);
      const o = D - 0.03, k = 0.03;
      const c1 = r % 2 ? GREEN : YEL, c2 = r % 2 ? YEL : GREEN;
      tri(P(f, s, yt, o), P(f, m, yt, o), P(f, s, yt - 1.0, k), c2);
      tri(P(f, m, yt, o), P(f, e, yt, o), P(f, e, yt - 1.0, k), c1);
      tri(P(f, s, ym, o), P(f, e, ym, o), P(f, m, ym - 0.75, k), r < 2 ? GREY : (i % 2 ? GREEN : GREY));
      tri(P(f, s, yb, o), P(f, m, yb, o), P(f, s, yb + 0.85, k), (i + r) % 2 ? GREY : c1);
    }
  };

  // ---------- Front: lattice storeys ----------
  for (let r = 0; r < 8; r++) {
    const y = fy(r), up = r >= 4;
    const a0 = (r === 2 || r === 3) ? 0.6 : 0;
    const w = (r === 2 || r === 3) ? 2.0 : 2.1;
    const n = up ? 10 : 6;
    const gap = r < 2 ? -1 : r < 4 ? 3 : r < 6 ? 2 : 4;
    const end = a0 + n * w;
    const g0 = a0 + gap * w, g1 = g0 + w;
    const lim = Math.min(end - 0.1, XR - 0.15);
    if (gap < 0) pano('frente', 0.8, lim, y + 0.45, y + 3.05, -0.02, 'vidrio', GLASS);
    else {
      pano('frente', 0.8, g0 - 0.05, y + 0.45, y + 3.05, -0.02, 'vidrio', GLASS);
      pano('frente', g1 + 0.05, lim, y + 0.45, y + 3.05, -0.02, 'vidrio', GLASS);
      ventana('frente', g0 + 0.05, g1 - 0.05, y + 0.3, y + 3.1, 0, {vidrio: 0x54636c, marco: FRAME, nx: 3, ny: 2});
    }
    if (!up) ventana('frente', 12.68, 13.36, y + 0.3, y + 3.1, 0, {vidrio: 0x54636c, marco: FRAME, nx: 1, ny: 2});
    lattice('frente', a0, w, n, r, i => i === gap);
  }

  // ---------- Left side: lattice along the whole depth ----------
  const NS = 20, WS = 54.6 / NS;
  const boxAt = (r, i) => (r === 4 && (i === 8 || i === 9)) || (r === 6 && (i === 10 || i === 11));
  const gapAt = (r, i) => (r < 3 && i === 2) || (r >= 3 && r < 6 && i === 14);
  for (let r = 0; r < 8; r++) {
    const y = fy(r);
    pano('izq', 0.2, 54.4, y + 0.45, y + 3.05, XL - 0.02, 'vidrio', GLASS);
    lattice('izq', 0, WS, NS, r, i => boxAt(r, i) || gapAt(r, i));
    for (let i = 0; i < NS; i++) if (gapAt(r, i))
      ventana('izq', i * WS + 0.1, (i + 1) * WS - 0.1, y + 0.3, y + 3.1, XL - 0.03, {vidrio: 0x54636c, marco: FRAME, nx: 2, ny: 2});
  }
  // two projecting framed picture windows
  for (const [r, i] of [[4, 8], [6, 10]]) {
    const z0 = i * WS + 0.1, z1 = (i + 2) * WS - 0.1, y = fy(r);
    caja(0.08, XL, y + 0.05, y + 3.45, z0, z1, 'concreto', 0xb3b1aa);
    ventana('izq', z0 + 0.3, z1 - 0.3, y + 0.35, y + 3.15, 0.08, {vidrio: 0x7b8c95, marco: 0xb3b1aa, nx: 2});
  }

  // ---------- Brick volume: louvred windows ----------
  for (let r = 0; r < 3; r++) {
    const y = fy(r);
    pano('frente', 14.5, 20.2, y + 0.55, y + 2.95, -0.32, 'vidrio', GLASS);
    pano('der', 0.2, 13.2, y + 0.55, y + 2.95, XR + 0.02, 'vidrio', GLASS);
    for (let k = 0; k < 7; k++) {
      const yy = y + 0.5 + k * 0.42;
      const xe = r === 1 ? 18.3 : XR;
      caja(14.4, xe, yy, yy + 0.06, -0.52, -0.42, 'metal', 0x8d9191);
      if (r !== 1) caja(XR + 0.14, XR + 0.24, yy, yy + 0.06, -0.3, 13.4, 'metal', 0x8d9191);
    }
  }
  for (let i = 0; i < 8; i++) {
    const x = 14.4 + i * 0.84;
    if (x < 18.2) caja(x, x + 0.06, 5.2, 15.0, -0.58, -0.3, 'metal', WHITE);
    else {
      caja(x, x + 0.06, 5.2, 8.0, -0.58, -0.3, 'metal', WHITE);
      caja(x, x + 0.06, 11.8, 15.0, -0.58, -0.3, 'metal', WHITE);
    }
  }
  for (let i = 0; i < 11; i++) {
    const z = i * 1.33;
    caja(XR, XR + 0.28, 5.2, 8.0, z, z + 0.06, 'metal', WHITE);
    caja(XR, XR + 0.28, 11.8, 15.0, z, z + 0.06, 'metal', WHITE);
  }

  // Projecting concrete balcony wrapping the right corner
  caja(18.3, 21, 7.95, 8.3, -1.4, -0.3, 'concreto', 0xb7b3a9);
  caja(XR, 21, 7.95, 8.3, -0.3, 11, 'concreto', 0xb7b3a9);
  caja(18.3, 21, 11.45, 11.75, -1.4, -0.3, 'concreto', 0xb7b3a9);
  caja(XR, 21, 11.45, 11.75, -0.3, 11, 'concreto', 0xb7b3a9);
  caja(18.3, 18.55, 8.3, 11.45, -1.4, -0.3, 'concreto', 0xb7b3a9);
  caja(XR, 21, 8.3, 11.45, 10.75, 11, 'concreto', 0xb7b3a9);
  for (const y of [7.94, 11.44]) {
    cuad([18.3, y, -1.4], [21, y, -1.4], [21, y, -0.3], [18.3, y, -0.3], 'concreto', 0x9b978e);
    cuad([XR, y, -0.3], [21, y, -0.3], [21, y, 11], [XR, y, 11], 'concreto', 0x9b978e);
  }
  baranda('frente', 18.55, 20.95, 8.3, -1.33, {alto: 1.05, color: WHITE, vidrio: 0xa9c0c2});
  baranda('der', -1.33, 10.75, 8.3, 20.93, {alto: 1.05, color: WHITE, vidrio: 0xa9c0c2});

  // ---------- Terrace, fourth upper floor ----------
  caja(13.4, XR, fy(3), fy(3) + 0.3, -0.3, 0, 'ladrillo', BRICK);
  caja(XR - 0.3, XR, fy(3), fy(3) + 0.3, 0, 14, 'ladrillo', BRICK);
  techo(13.4, XR - 0.3, 0, 14, fy(3) + 0.02, 'concreto', 0x8f8b83);
  baranda('frente', 13.45, XR, fy(3) + 0.3, -0.15, {alto: 1.0, color: WHITE, vidrio: 0xa9c0c2});
  baranda('der', -0.15, 13.95, fy(3) + 0.3, XR - 0.15, {alto: 1.0, color: WHITE, vidrio: 0xa9c0c2});
  ventana('frente', 13.6, 17.8, fy(3) + 0.1, fy(4) - 0.3, 3, {vidrio: DARK, marco: 0x5d6163, nx: 5});
  ventana('der', 3.3, 13.7, fy(3) + 0.1, fy(4) - 0.3, 18, {vidrio: DARK, marco: 0x5d6163, nx: 7});
  caja(19.2, 19.7, fy(3), fy(4), 0.35, 0.85, 'concreto', CONC);
  caja(19.2, 19.7, fy(3), fy(4), 9, 9.5, 'concreto', CONC);

  // ---------- Right side ----------
  for (let r = 4; r < 8; r++) {
    pano('der', 0.2, 13.4, fy(r) + 0.45, fy(r) + 3.05, XR + 0.02, 'vidrio', GLASS);
    lattice('der', 0, 2.7, 5, r, () => false);
  }
  for (let r = 0; r < 8; r++) {
    const y = fy(r);
    pano('der', 14.8, 54.1, y + 0.4, y + 3.1, XR + 0.02, 'vidrio', GLASS);
    for (let k = 0; k < 3; k++)
      caja(XR + 0.1, XR + 0.18, y + 0.8 + k * 0.8, y + 0.87 + k * 0.8, 14.7, 54.2, 'metal', 0x8d9191);
  }
  for (let i = 0; i <= 12; i++) {
    const z = 14.7 + i * 3.28;
    caja(XR, XR + 0.24, 4.9, TOP - 0.2, z, z + 0.09, 'metal', WHITE);
  }
  for (let i = 0; i < 6; i++)
    ventana('der', 16 + i * 6.3, 20.8 + i * 6.3, 0.9, 3.9, XR, {vidrio: GLASS, marco: FRAME, nx: 3});

  // ---------- Back ----------
  for (let r = 0; r < 8; r++) {
    const y = fy(r);
    ventana('fondo', 1.6, 9.8, y + 0.7, y + 2.9, ZB, {vidrio: GLASS, marco: FRAME, nx: 4});
    ventana('fondo', 11.2, 19.4, y + 0.7, y + 2.9, ZB, {vidrio: GLASS, marco: FRAME, nx: 4});
  }
  pano('fondo', 8.5, 12, 0, 3, ZB + 0.03, 'metal', 0x6d7273);

  // ---------- Ground floor, front ----------
  caja(XL, 13.4, 0, 0.9, -0.9, 0.8, 'concreto', 0xb1ada3);
  for (let k = 0; k < 5; k++)
    caja(13.4, 19.2, 0.18 * k, 0.18 * (k + 1), -1.4 + 0.32 * k, 0.8, 'concreto', 0xaaa69c);
  caja(19.2, XR, 0, 0.9, -1.2, 0.8, 'concreto', 0xb1ada3);
  for (const x of [14.6, 18.2]) {
    caja(x, x + 0.05, 0.1, 1.1, -1.3, -1.25, 'metal', WHITE);
    caja(x, x + 0.05, 0.8, 1.9, -0.15, -0.1, 'metal', WHITE);
    cuad([x, 1.05, -1.3], [x, 1.12, -1.3], [x, 1.9, -0.1], [x, 1.83, -0.1], 'metal', WHITE);
  }
  // columns
  for (const x of [0.7, 6.5, 12.9]) caja(x, x + 0.55, 0.9, 4.3, 0.05, 0.8, 'concreto', 0xb0ada5);
  caja(19.1, 19.55, 0.9, 4.3, -0.1, 0.8, 'concreto', 0xb0ada5);
  // glazing with transoms
  for (const [a, b] of [[1.3, 6.45], [7.1, 12.85]]) {
    ventana('frente', a, b, 0.95, 3.45, 0.8, {vidrio: 0x39434b, marco: 0x84898a, nx: 4});
    ventana('frente', a, b, 3.52, 4.22, 0.8, {vidrio: 0x4a555c, marco: 0x84898a, nx: 4});
  }
  // reception, entrance and sign
  pano('frente', 13.5, 15.0, 0.9, 4.28, 0.77, 'liso', 0xc6c3ba);
  ventana('frente', 13.7, 14.9, 1.7, 2.7, 0.76, {vidrio: GLASS, marco: 0x84898a, nx: 2});
  ventana('frente', 15.05, 17.35, 0.92, 3.25, 0.8, {vidrio: DARK, marco: 0x6f7476, nx: 4});
  ventana('frente', 15.05, 17.35, 3.3, 4.2, 0.8, {vidrio: 0x424c52, marco: 0x6f7476, nx: 4});
  aviso('frente', 17.5, 19.0, 2.9, 3.6, 0.77, 'ean', {fondo: BRICK, tinta: 0xf2f2ee});
  // light steel canopy rail
  caja(0.3, 19.9, 4.32, 4.44, -1.0, -0.88, 'metal', WHITE);
  for (let i = 0; i <= 14; i++) {
    const x = 0.7 + i * 1.36;
    caja(x, x + 0.06, 4.35, 4.42, -0.9, 0, 'metal', WHITE);
    cuad([x, 4.4, -0.94], [x + 0.06, 4.4, -0.94], [x + 0.06, 4.75, x > 13.3 ? -0.3 : 0], [x, 4.75, x > 13.3 ? -0.3 : 0], 'metal', WHITE);
  }

  // ---------- Ground floor, left side: glazing behind horizontal louvres ----------
  pano('izq', 1.0, 27, 0.6, 4.1, 0.93, 'vidrio', GLASS);
  for (let k = 0; k < 8; k++)
    caja(0.72, 0.8, 0.7 + k * 0.44, 0.78 + k * 0.44, 0.8, 27, 'metal', FRAME);
  for (let i = 0; i <= 10; i++)
    caja(0.7, 0.95, 0, 4.3, 0.85 + i * 2.6, 0.95 + i * 2.6, 'metal', FRAME);
  for (let i = 0; i < 4; i++)
    ventana('izq', 30 + i * 6, 33.5 + i * 6, 2.2, 3.8, 0.95, {vidrio: GLASS, marco: FRAME, nx: 3});

  // ---------- Roof ----------
  techo(XL + 0.25, XR - 0.25, 0.25, ZB - 0.25, TOP + 0.02, 'concreto', 0x85827b);
  caja(XL, XR, TOP, TOP + 0.4, 0, 0.25, 'liso', 0x8f9493);
  caja(XL, XR, TOP, TOP + 0.4, ZB - 0.25, ZB, 'liso', 0x8f9493);
  caja(XL, XL + 0.25, TOP, TOP + 0.4, 0.25, ZB - 0.25, 'liso', 0x8f9493);
  caja(XR - 0.25, XR, TOP, TOP + 0.4, 0.25, ZB - 0.25, 'liso', 0x8f9493);
  caja(7, 14.5, TOP, 35.2, 20, 31, 'concreto', 0x9b9890);
  pano('frente', 8, 9.1, TOP + 0.05, TOP + 2.1, 19.97, 'metal', 0x6d7273);
  for (let i = 0; i < 3; i++)
    caja(8 + i * 2.2, 9.6 + i * 2.2, TOP, TOP + 1.2, 36, 38.4, 'metal', 0xa7abab);
}
