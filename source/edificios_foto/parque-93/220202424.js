export const medidas = { ancho: 19, fondo: 38.1, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8644a, BR2 = 0x9c5a42, CO = 0xaaa595, CO2 = 0x8b877a, SILL = 0x5f5c55;
  const MB = 0xd9dcdc, DK = 0x2b2c2f, ST = 0xc8b283;
  const XL = 2.6, XR = 16.6, ZB = 37.5;
  const F = [4.9, 8.0, 11.1, 14.2];
  const TOP = 20.2;

  // ---------- main volumes ----------
  caja(XL, XR, 0, 3.9, 1.6, ZB, 'ladrillo', BR);
  // middle floors, with two recessed balcony bays on each side
  const notches = [[10, 12.2], [28, 30.2]];
  caja(XL, XR, 3.9, 17.1, 0.9, 10, 'ladrillo', BR);
  caja(XL, XR, 3.9, 17.1, 12.2, 28, 'ladrillo', BR);
  caja(XL, XR, 3.9, 17.1, 30.2, ZB, 'ladrillo', BR);
  for (const [a, b] of notches) caja(3.7, 15.5, 3.9, 17.1, a, b, 'ladrillo', BR2);
  // top floor, set back behind the front terrace
  caja(XL, XR, 17.1, TOP, 2.8, ZB, 'ladrillo', BR);
  caja(XL, XR, 19.2, TOP, 0.9, 2.8, 'ladrillo', BR);
  caja(9.5, 10.2, 17.1, 19.2, 0.95, 2.8, 'ladrillo', BR2);
  // tall brick blade at the left corner
  caja(2.5, 3.8, 0, 21.45, 0.85, 4.2, 'ladrillo', BR);
  caja(2.45, 3.85, 21.45, 21.6, 0.8, 4.25, 'concreto', SILL);
  // slim brick edge at the right corner
  caja(16.2, 16.66, 0, TOP, 0.15, 2.85, 'ladrillo', BR);
  // raised block on the right side
  caja(15.0, 16.66, 17.1, 21.3, 4.6, 8, 'ladrillo', BR);
  caja(14.95, 16.7, 21.3, 21.42, 4.55, 8.05, 'concreto', SILL);

  // ---------- projecting front bay ----------
  caja(3.85, 14.05, 4.8, 17.1, 0.12, 0.95, 'ladrillo', BR);
  caja(14.0, 16.25, 4.8, 18.0, 0, 0.95, 'concreto', CO);
  caja(3.7, 16.4, 3.9, 4.85, -0.12, 1.65, 'concreto', CO);
  const gl = [0x2a3339, 0xaebcc4, 0x4b484a, 0xa6babf];
  const gr = [0x2c363b, 0xb4c1c8, 0x98a9b1, 0xb3c4ca];
  F.forEach((f, i) => {
    const t = f + 2.3;
    caja(3.8, 14.0, t, i === 3 ? 17.35 : f + 3.1, 0, 0.95, 'ladrillo', BR);
    caja(3.76, 14.0, f - 0.08, f + 0.02, -0.06, 0.93, 'concreto', SILL);
    caja(9.7, 11.0, f + 0.02, t, 0.05, 0.2, i === 0 ? 'ladrillo' : 'concreto', i === 0 ? BR : CO2);
    // large pane plus narrow casement
    ventana('frente', 3.88, 9.2, f + 0.02, t, 0.12, { vidrio: gl[i], marco: i === 0 || i === 2 ? 0x77777a : MB, nx: i === 1 ? 2 : 1, ny: 1, grosor: 0.05 });
    ventana('frente', 9.2, 9.7, f + 0.02, t, 0.12, { vidrio: gl[i], marco: MB, grosor: 0.07 });
    pano('frente', 9.25, 9.65, f + 0.62, f + 0.68, 0.05, 'metal', MB);
    // glass return on the left
    ventana('izq', 0.17, 0.84, f + 0.02, t, 3.85, { vidrio: gl[i], marco: 0x9a9c9b, grosor: 0.05, saliente: 0.03 });
    // second window
    ventana('frente', 11.0, 11.5, f + 0.02, t, 0.12, { vidrio: gr[i], marco: MB, grosor: 0.07 });
    pano('frente', 11.05, 11.45, f + 0.62, f + 0.68, 0.05, 'metal', MB);
    ventana('frente', 11.5, 13.98, f + 0.02, t, 0.12, { vidrio: gr[i], marco: MB, grosor: 0.05 });
    // small window in the concrete strip
    ventana('frente', 15.0, 16.18, f + 1.1, f + 2.1, 0, { vidrio: i === 0 ? 0x39434a : 0x8fa0a8, marco: MB, nx: 2, ny: 1, grosor: 0.05 });
    caja(14.92, 16.24, f + 1.0, f + 1.09, -0.12, 0.05, 'concreto', SILL);
    // slab marks in the concrete
    pano('frente', 14.0, 16.25, f + 2.5, f + 2.82, -0.012, 'concreto', 0x918d80);
    pano('frente', 14.0, 16.25, f + 2.64, f + 2.67, -0.02, 'liso', 0x6c695f);
  });

  // ---------- top terrace ----------
  techo(3.8, 16.2, 0.1, 2.8, 17.12, 'concreto', 0x8d8577);
  baranda('frente', 3.85, 14.0, 17.35, 0.15, { alto: 0.7, color: 0x9a9da0, cada: 0.9 });
  for (let k = 0; k < 3; k++) caja(3.85, 14.0, 17.5 + k * 0.15, 17.53 + k * 0.15, 0.13, 0.17, 'metal', 0x9a9da0);
  baranda('izq', 0.15, 0.85, 17.35, 3.88, { alto: 0.7, color: 0x9a9da0, cada: 0.35 });
  ventana('frente', 4.0, 9.4, 17.15, 19.15, 2.8, { vidrio: 0x303a40, marco: 0x4a4a4a, nx: 4, ny: 1 });
  ventana('frente', 10.3, 16.1, 17.15, 19.15, 2.8, { vidrio: 0x303a40, marco: 0x4a4a4a, nx: 4, ny: 1 });
  for (let k = 0; k < 7; k++) caja(10.6 + k * 0.75, 11.15 + k * 0.75, 17.1, 17.75 + (k % 3) * 0.14, 0.35, 0.75, 'liso', k % 2 ? 0x4e6235 : 0x667443);

  // ---------- ground floor ----------
  caja(9.65, 11.4, 0, 3.9, 0.8, 1.7, 'concreto', 0xaaa292);
  caja(2.55, 16.6, 3.14, 3.28, -0.7, 1.65, 'concreto', 0xb8b4a8);
  // garage
  pano('frente', 3.8, 9.65, 0, 3.14, 1.55, 'metal', DK);
  for (let k = 0; k < 17; k++) caja(3.8, 9.65, 0.06 + k * 0.18, 0.19 + k * 0.18, 1.47, 1.6, 'metal', 0x50515b);
  caja(5.55, 5.61, 0, 3.14, 1.45, 1.6, 'metal', 0x3d3e46);
  pano('frente', 3.8, 9.65, 3.28, 3.9, 1.55, 'liso', 0x3a2f2b);
  // entrance
  caja(11.4, 16.2, 0, 0.14, 0.75, 1.65, 'concreto', 0xb5b1a6);
  ventana('frente', 11.4, 14.9, 0.14, 3.14, 1.5, { vidrio: 0x3c4645, marco: 0x8c9192, nx: 2, ny: 1, grosor: 0.05 });
  ventana('frente', 14.9, 16.2, 0.14, 3.14, 1.5, { vidrio: 0x343d3d, marco: 0x8c9192, grosor: 0.05 });
  ventana('frente', 11.4, 16.2, 3.28, 3.9, 1.5, { vidrio: 0x2c3233, marco: 0x55585a, nx: 2, ny: 1, grosor: 0.05 });
  caja(13.05, 13.09, 0.9, 1.9, 1.36, 1.52, 'metal', 0xd0d2d2);
  caja(13.23, 13.27, 0.9, 1.9, 1.36, 1.52, 'metal', 0xd0d2d2);
  aviso('frente', 9.75, 11.3, 2.25, 2.75, 0.77, '93A41', { fondo: 0xaaa292, tinta: 0x1c1c1c });
  caja(11.1, 11.26, 1.35, 1.65, 0.75, 0.82, 'metal', 0x77797a);
  // wall lamps
  caja(3.0, 3.18, 3.95, 4.2, 0.68, 0.87, 'metal', 0x222222);
  caja(16.42, 16.58, 3.95, 4.2, 0.0, 0.17, 'metal', 0x222222);

  // ---------- side terraces on stone walls ----------
  const stone = (a, b) => {
    caja(a, b, 0, 4.75, 1.2, 36.5, 'concreto', ST);
    const tones = [0xcdb786, 0xbfa672, 0xd8c69b, 0xb99c68, 0xc9b58c];
    for (let r = 0; r < 12; r++) {
      const n = 3 + (r % 2), w = (b - a) / n;
      for (let c = 0; c < n; c++)
        pano('frente', a + c * w + 0.015, a + (c + 1) * w - 0.015, r * 0.385 + 0.02, r * 0.385 + 0.37, 1.18, 'concreto', tones[(r * 3 + c * 2) % 5]);
    }
    caja(a, b, 4.75, 4.85, 1.12, 1.6, 'concreto', SILL);
    techo(a, b, 1.6, 36.5, 4.77, 'ladrillo', 0x94604a);
  };
  stone(0, 2.55);
  stone(16.6, 19);
  caja(0.1, 2.45, 4.8, 5.95, 1.6, 2.2, 'liso', 0x4b6130);
  caja(16.7, 18.9, 4.8, 5.8, 1.6, 2.2, 'liso', 0x3f5530);
  baranda('frente', 0.05, 2.5, 4.85, 1.3, { alto: 0.8, color: 0x60706a, vidrio: 0x7b9488 });
  baranda('frente', 16.68, 18.95, 4.85, 1.3, { alto: 0.8, color: 0x60706a, vidrio: 0x7b9488 });
  // boundary walls
  caja(0, 0.2, 0, 7.0, 6.5, 36.5, 'ladrillo', BR2);
  caja(18.8, 19, 0, 6.6, 6.5, 36.5, 'ladrillo', BR2);
  for (let k = 0; k < 5; k++) caja(0, 0.28, 4.7, 7.05, 6.5 + k * 6, 6.75 + k * 6, 'ladrillo', 0x7d4938);
  // awning over the left terrace
  cuad([2.55, 7.35, 2.3], [2.55, 7.35, 6], [0.25, 6.6, 6], [0.25, 6.6, 2.3], 'liso', 0xb9b09a);
  caja(0.22, 0.3, 4.7, 6.62, 2.35, 2.43, 'metal', 0x55524c);
  caja(0.22, 0.3, 4.7, 6.62, 5.88, 5.96, 'metal', 0x55524c);

  // ---------- side facades ----------
  const G = 0x8fa3ad, all = [...F, 17.3];
  for (const cara of ['izq', 'der']) {
    const L = cara === 'izq', p = L ? XL : XR, s = L ? -1 : 1;
    const box = (d0, d1, y0, y1, z0, z1, m, c) => {
      const u = p + s * d0, v = p + s * d1;
      caja(Math.min(u, v), Math.max(u, v), y0, y1, z0, z1, m, c);
    };
    // vertical window strip behind the corner blade
    const s0 = L ? 4.35 : 8.3, s1 = s0 + 1.35;
    box(-0.05, 0.03, 4.8, 19.6, s0, s1, 'concreto', CO2);
    all.forEach((f, i) => {
      ventana(cara, s0 + 0.03, s1 - 0.03, f + 0.1, f + 2.25, p + s * 0.03, { vidrio: i === 2 ? 0x3a434b : 0xa9bac2, marco: MB, nx: 2, ny: 1, grosor: 0.05 });
      if (!L) ventana(cara, 3.2, 4.4, f + 0.5, f + 2.2, p + (i === 4 ? 0 : 0), { vidrio: G, marco: MB, nx: 2, ny: 1, grosor: 0.05 });
      const rows = i === 4
        ? [[10.4, 11.8, 1], [14, 15.4, 2], [17, 20.5, 4], [22.5, 23.7, 1], [25.3, 27, 2], [31.3, 33, 2], [34.6, 36, 2]]
        : [[13, 16.6, 4], [17.8, 21.4, 4], [22.8, 24, 1], [25, 27.4, 3], [31, 33.4, 3], [34.4, 36.4, 2]];
      rows.forEach(([a, b, n], k) => {
        ventana(cara, a, b, f + 0.85, f + 2.15, p, { vidrio: (i + k) % 3 === 0 ? 0x5a6972 : G, marco: MB, nx: n, ny: 1, grosor: 0.05 });
        box(-0.02, 0.07, f + 0.77, f + 0.85, a - 0.05, b + 0.05, 'concreto', SILL);
        // small wall-mounted units
        if (k % 2 === 0 || i % 2 === 0) box(-0.02, 0.3, f + 0.3, f + 0.58, a + 0.3, a + 0.68, 'metal', 0x7c5c4c);
      });
    });
    // recessed balconies
    for (const [a, b] of notches) {
      const q = L ? 3.7 : 15.5;
      F.forEach(f => {
        box(-1.12, 0.12, f - 0.15, f + 0.02, a, b, 'concreto', CO);
        box(-0.05, 0.12, f, f + 0.55, a, b, 'concreto', CO);
        baranda(cara, a + 0.04, b - 0.04, f + 0.55, p + s * 0.03, { alto: 0.5, color: 0x55585a, cada: 0.45 });
        ventana(cara, a + 0.2, b - 0.2, f + 0.05, f + 2.3, q, { vidrio: 0x37424a, marco: 0xb8bcbc, nx: 2, ny: 1 });
      });
    }
  }

  // ---------- back facade ----------
  all.forEach((f, i) => {
    [[3.6, 6.4, 3], [7.4, 9.2, 2], [10, 11.8, 2], [12.8, 15.6, 3]].forEach(([a, b, n], k) => {
      ventana('fondo', a, b, f + 0.7, f + 2.2, ZB, { vidrio: (i + k) % 3 ? G : 0x5a6972, marco: MB, nx: n, ny: 1, grosor: 0.05 });
      caja(a - 0.05, b + 0.05, f + 0.6, f + 0.7, ZB - 0.02, ZB + 0.08, 'concreto', SILL);
    });
  });
  caja(8.8, 10.2, 0, 2.3, ZB - 0.02, ZB + 0.05, 'metal', 0x55585c);
  ventana('fondo', 4, 7.6, 0.9, 2.4, ZB, { vidrio: 0x4b575e, marco: MB, nx: 3, ny: 1 });
  ventana('fondo', 11.6, 15.2, 0.9, 2.4, ZB, { vidrio: 0x4b575e, marco: MB, nx: 3, ny: 1 });

  // ---------- roof ----------
  techo(2.8, 16.4, 1.1, 37.3, TOP + 0.02, 'concreto', 0x89857c);
  caja(3.8, 16.62, TOP, TOP + 0.12, 0.86, 1.1, 'concreto', SILL);
  caja(2.57, 16.63, TOP, TOP + 0.25, 37.28, 37.54, 'ladrillo', BR2);
  caja(2.57, 2.82, TOP, TOP + 0.25, 4.2, 37.28, 'ladrillo', BR2);
  caja(16.38, 16.63, TOP, TOP + 0.25, 8, 37.28, 'ladrillo', BR2);
  caja(7.6, 11.4, TOP, 21.4, 14, 19, 'ladrillo', BR2);
  techo(7.6, 11.4, 14, 19, 21.42, 'concreto', 0x7f7b73);
  caja(8.9, 9.8, TOP, 21.2, 13.95, 14.05, 'metal', 0x5a5c5e);
  for (let k = 0; k < 4; k++) {
    caja(5.2, 6.2, TOP, 20.9, 10 + k * 6.5, 11.2 + k * 6.5, 'metal', 0xa3a6a6);
    caja(12.6, 13.8, TOP, 20.55, 11 + k * 6.5, 12.6 + k * 6.5, 'vidrio', 0x8ea4ad);
  }
}
