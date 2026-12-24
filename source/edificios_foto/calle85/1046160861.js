export const medidas = { ancho: 28.0, fondo: 36.9, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x84503f, BR2 = 0x744536, BAND = 0x9c8b6c, FASC = 0x6d6558, COP = 0x87827a;
  const WHITE = 0xd6d6d1, FR = 0x3b2a22, PANEL = 0x5a4334, DARK = 0x2e2723;
  const GL = 0x2b373d, GL2 = 0x3d4c52, GLC = 0xaebcbe;
  const ZB = 28.4, ZE = 31.5;

  // ---- oblique left side ----
  const LEN = Math.sqrt(7.8 * 7.8 + 27.2 * 27.2);
  const ux = -7.8 / LEN, uz = 27.2 / LEN, nx0 = -uz, nz0 = ux;
  const xL = (z, i) => 7.8 - (z - 1.2) * (7.8 / 27.2) + i / uz;
  const P = (s, d, y) => [7.8 + ux * s + nx0 * d, y, 1.2 + uz * s + nz0 * d];
  const panoL = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, d, y0), P(s1, d, y0), P(s1, d, y1), P(s0, d, y1), m, c);
  const cajaL = (s0, s1, y0, y1, d0, d1, m, c) => {
    panoL(s0, s1, y0, y1, d1, m, c);
    panoL(s0, s1, y0, y1, d0, m, c);
    cuad(P(s0, d0, y0), P(s0, d1, y0), P(s0, d1, y1), P(s0, d0, y1), m, c);
    cuad(P(s1, d0, y0), P(s1, d1, y0), P(s1, d1, y1), P(s1, d0, y1), m, c);
    cuad(P(s0, d0, y1), P(s1, d0, y1), P(s1, d1, y1), P(s0, d1, y1), m, c);
    cuad(P(s0, d0, y0), P(s1, d0, y0), P(s1, d1, y0), P(s0, d1, y0), m, c);
  };
  const ventL = (s0, s1, y0, y1, d, n) => {
    panoL(s0, s1, y0, y1, d + 0.03, 'vidrio', GL);
    cajaL(s0, s1, y0, y0 + 0.07, d, d + 0.08, 'metal', FR);
    cajaL(s0, s1, y1 - 0.07, y1, d, d + 0.08, 'metal', FR);
    const w = (s1 - s0) / n;
    for (let i = 0; i <= n; i++) {
      const c = Math.min(s1 - 0.04, Math.max(s0 + 0.04, s0 + i * w));
      cajaL(c - 0.04, c + 0.04, y0 + 0.07, y1 - 0.07, d, d + 0.08, 'metal', FR);
    }
  };

  // ---- volumes following the lot ----
  const quad = (z0, z1, iL, iR, y0, y1, m, c) => {
    const a = xL(z0, iL), b = xL(z1, iL), r = 28 - iR;
    cuad([a, y0, z0], [r, y0, z0], [r, y1, z0], [a, y1, z0], m, c);
    cuad([r, y0, z0], [r, y0, z1], [r, y1, z1], [r, y1, z0], m, c);
    cuad([b, y0, z1], [a, y0, z0], [a, y1, z0], [b, y1, z1], m, c);
    cuad([b, y0, z1], [r, y0, z1], [r, y1, z1], [b, y1, z1], m, c);
    cuad([a, y1, z0], [r, y1, z0], [r, y1, z1], [b, y1, z1], m, c);
    cuad([a, y0, z0], [r, y0, z0], [r, y0, z1], [b, y0, z1], m, c);
  };
  const layer = (y0, y1, iF, iL, iR, m, c) => {
    quad(iF, ZB, iL, iR, y0, y1, m, c);
    caja(2.4, 28 - iR, y0, y1, ZB, ZE, m, c);
  };

  layer(0, 2.7, 2.7, 2.2, 3.0, 'liso', 0x4a3a30);          // recessed ground floor
  layer(2.7, 3.1, 0.7, 0, 0, 'concreto', BAND);            // slab over the ground floor
  layer(3.1, 5.7, 1.2, 1.6, 1.6, 'ladrillo', BR2);         // second floor
  layer(5.7, 8.0, 1.7, 1.6, 1.6, 'concreto', PANEL);       // third floor
  layer(8.0, 8.5, 1.2, 0.8, 0.8, 'concreto', BAND);        // beige band
  layer(8.5, 11.0, 1.6, 1.2, 1.2, 'liso', DARK);           // fourth floor core
  layer(11.0, 11.95, 0.85, 0.4, 0.4, 'concreto', FASC);    // roof fascia

  // ---- rear volumes ----
  caja(1.6, 7.6, 0, 10.9, 28.5, 33.8, 'ladrillo', BR);
  caja(1.55, 7.65, 10.9, 11.2, 28.5, 33.85, 'concreto', FASC);
  caja(17.6, 25.0, 0, 10.9, 31.4, 36.2, 'ladrillo', BR);
  caja(17.55, 25.05, 10.9, 11.2, 31.4, 36.25, 'concreto', FASC);

  // ---- projecting lower brick block on the main street ----
  const xl = xL(0.7, 0), W0 = 13.1, W1 = 21.9;
  quad(1.0, 3.4, 0, 0, 3.1, 6.6, 'ladrillo', BR);
  caja(xl, W0, 3.1, 6.6, 0.7, 1.0, 'ladrillo', BR);
  caja(W1, 28, 3.1, 6.6, 0.7, 1.0, 'ladrillo', BR);
  caja(W0, W1, 3.1, 3.95, 0.7, 1.0, 'ladrillo', BR);
  caja(W0, W1, 5.15, 6.6, 0.7, 1.0, 'ladrillo', BR);
  quad(0.67, 3.4, 0, 0, 6.6, 6.7, 'concreto', COP);
  rejilla(W0, W1, 3.95, 5.15, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.0, { vidrio: i % 2 ? GL2 : GL, marco: FR, nx: 2 });
  }, { margenX: 0, margenY: 0 });

  // ---- main facade, third floor ribbon ----
  const n3 = 16, r0 = 10.2, r1 = 26.2, w3 = (r1 - r0) / n3;
  for (let i = 0; i < n3; i++) {
    const a = r0 + i * w3, b = a + w3;
    if (i === 2 || i === 11) {
      caja(a + 0.03, b - 0.03, 6.75, 7.95, 1.64, 1.7, 'liso', 0x654a3a);
    } else {
      const v = (i === 3 || i === 6 || i === 9 || i === 13 || i === 14) ? GLC : (i % 2 ? GL2 : GL);
      ventana('frente', a, b, 6.75, 7.95, 1.7, { vidrio: v, marco: 0x5b3c2e, grosor: 0.06 });
    }
  }
  aviso('frente', r0 + 0.12, r0 + 0.88, 7.1, 7.55, 1.62, '312 308 7948', { fondo: 0xeeeeea, tinta: 0x222222 });
  pano('frente', r0 + w3 + 0.2, r0 + w3 + 0.8, 7.2, 7.75, 1.62, 'liso', 0xe6e6e2);

  // ---- main facade, fourth floor ----
  const xu = xL(1.3, 0.9);
  caja(xu, 27.1, 8.5, 9.6, 1.3, 1.6, 'ladrillo', BR);
  caja(xu, W0, 9.6, 11.0, 1.3, 1.6, 'ladrillo', BR);
  caja(W1, 27.1, 9.6, 11.0, 1.3, 1.6, 'ladrillo', BR);
  caja(W0, W1, 9.6, 9.66, 1.26, 1.6, 'concreto', COP);
  rejilla(W0, W1, 9.66, 10.95, 7, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.6, { vidrio: i % 3 === 0 ? GL2 : GL, marco: FR, nx: 2 });
  }, { margenX: 0, margenY: 0 });

  // ---- main facade, ground floor ----
  for (let i = 0; i < 6; i++) {
    const a = 10.2 + i * 2.45;
    if (i === 3) {
      ventana('frente', a, a + 2.1, 0.05, 2.5, 2.7, { vidrio: GL, marco: 0x1f1c1a, nx: 2, ny: 1 });
    } else {
      ventana('frente', a, a + 2.1, 0.7, 2.5, 2.7, { vidrio: GL, marco: FR, nx: 3 });
    }
  }
  for (let i = 0; i < 5; i++) {
    const x = 8.7 + i * 4.6;
    caja(x, x + 0.4, 0, 2.7, 1.3, 1.7, 'concreto', 0x7d7365);
  }

  // ---- right side ----
  // fourth floor: brick with recessed window groups
  const gd = [[4.6, 10.7, 8], [11.0, 12.8, 2], [14.5, 17.4, 4], [17.9, 20.5, 3], [22.3, 27.6, 6]];
  caja(26.8, 27.1, 8.5, 9.6, 1.6, ZE, 'ladrillo', BR);
  let q = 1.6;
  gd.forEach((g, k) => {
    caja(26.8, 27.1, 9.6, 11.0, q, g[0], k === 1 ? 'concreto' : 'ladrillo', k === 1 ? PANEL : BR);
    ventana('der', g[0], g[1], 9.62, 10.95, 26.8, { vidrio: k === 1 ? GL2 : GL, marco: FR, nx: g[2] });
    q = g[1];
  });
  caja(26.8, 27.1, 9.6, 11.0, q, ZE, 'ladrillo', BR);

  // third floor: ribbon and long white balcony
  ventana('der', 1.9, 3.9, 6.75, 7.95, 26.4, { vidrio: GLC, marco: FR, nx: 2 });
  for (let i = 0; i < 9; i++) {
    const a = 4.1 + i * 2.8;
    ventana('der', a, a + 2.7, 6.0, 7.95, 26.4, { vidrio: i % 3 === 1 ? GL2 : GL, marco: FR, nx: 3 });
  }
  caja(26.4, 28, 5.65, 5.85, 3.4, 29.4, 'concreto', WHITE);
  caja(27.82, 28, 5.85, 6.75, 3.4, 29.4, 'liso', WHITE);
  caja(26.4, 27.82, 5.85, 6.75, 29.25, 29.4, 'liso', WHITE);

  // second floor: dark ribbon behind a brick planter
  for (let i = 0; i < 9; i++) {
    const a = 3.7 + i * 2.85;
    ventana('der', a, a + 2.7, 3.7, 5.6, 26.4, { vidrio: i % 2 ? GL : GL2, marco: FR, nx: 3 });
  }
  caja(27.3, 28, 3.1, 4.05, 3.4, 29.6, 'ladrillo', BR);
  caja(27.27, 28, 4.05, 4.12, 3.4, 29.6, 'concreto', COP);
  caja(26.4, 28, 3.1, 6.95, 29.6, 31.3, 'ladrillo', BR);

  // ground floor: garages and columns
  for (let i = 0; i < 7; i++) {
    const a = 3.6 + i * 3.9;
    caja(25.0, 25.06, 0, 2.4, a, a + 3.2, 'metal', i % 3 === 2 ? 0x3a302a : 0x2c2522);
    for (let k = 1; k < 4; k++) caja(25.06, 25.09, 0.6 * k, 0.6 * k + 0.04, a, a + 3.2, 'metal', 0x55463c);
    caja(25.0, 27.2, 0, 2.7, a - 0.5, a - 0.2, 'concreto', 0x6b5546);
  }

  // ---- left side (oblique) ----
  const gi = [[3.5, 7.2, 4], [11.6, 15.6, 4], [16.2, 18.6, 2], [19.2, 22.6, 3], [24.0, 26.6, 3]];
  cajaL(-0.15, 28.0, 8.5, 9.6, -1.2, -0.9, 'ladrillo', BR);
  q = -0.15;
  gi.forEach((g) => {
    cajaL(q, g[0], 9.6, 11.0, -1.2, -0.9, 'ladrillo', BR);
    ventL(g[0], g[1], 9.62, 10.95, -1.2, g[2]);
    q = g[1];
  });
  cajaL(q, 28.0, 9.6, 11.0, -1.2, -0.9, 'ladrillo', BR);
  // rental banner in a fourth floor window
  panoL(12.0, 14.0, 9.95, 10.75, -1.1, 'liso', 0xe4e0da);
  panoL(12.0, 14.0, 10.4, 10.75, -1.09, 'liso', 0xa8322c);

  // third floor: tall windows and white balcony
  ventL(0.6, 3.6, 6.72, 7.95, -1.6, 3);
  for (let i = 0; i < 6; i++) ventL(3.8 + i * 3.95, 7.6 + i * 3.95, 5.9, 7.95, -1.6, 5);
  panoL(5.2, 6.0, 6.85, 7.75, -1.5, 'liso', 0xdededa);
  panoL(6.9, 7.8, 6.8, 7.25, -1.5, 'liso', 0x2d5fa0);
  panoL(6.9, 7.8, 7.25, 7.75, -1.5, 'liso', 0xe2c53a);
  cajaL(2.4, 27.6, 5.65, 5.85, -1.6, 0, 'concreto', WHITE);
  cajaL(2.4, 27.6, 5.85, 6.75, -0.18, 0, 'liso', WHITE);
  cajaL(27.45, 27.6, 5.85, 6.75, -1.6, -0.18, 'liso', WHITE);
  cajaL(7.4, 7.6, 5.85, 6.75, -1.6, -0.18, 'liso', WHITE);

  // second floor: windows behind planters
  for (let i = 0; i < 6; i++) ventL(2.9 + i * 4.1, 6.7 + i * 4.1, 3.7, 5.6, -1.6, 5);
  cajaL(2.4, 27.6, 3.1, 3.95, -0.7, 0, 'ladrillo', BR);
  cajaL(2.4, 27.6, 3.95, 4.02, -0.72, 0, 'concreto', COP);

  // ground floor
  for (let i = 0; i < 6; i++) {
    const a = 3.2 + i * 4.0;
    ventL(a, a + 3.0, 0.8, 2.45, -2.2, 3);
    cajaL(a - 0.65, a - 0.3, 0, 2.7, -0.9, -0.5, 'concreto', 0x7d7365);
  }

  // ---- back ----
  const ys = [[0.9, 2.3], [4.0, 5.3], [6.7, 7.9], [9.5, 10.8]];
  ys.forEach((y, j) => {
    rejilla(9.4, 17.0, y[0], y[1], 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZE, { vidrio: GL, marco: FR, nx: 2 });
    }, { margenX: 0.3, margenY: 0 });
    rejilla(18.0, 24.6, y[0], y[1], 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 36.2, { vidrio: GL2, marco: FR, nx: 3 });
    }, { margenX: 0.5, margenY: 0 });
    ventana('fondo', 2.6, 6.6, y[0], y[1], 33.8, { vidrio: GL, marco: FR, nx: 4 });
    ventana('izq', 29.6, 32.8, y[0], y[1], 1.6, { vidrio: GL2, marco: FR, nx: 3 });
    if (j > 0) ventana('der', 32.8, 35.0, y[0], y[1], 25.0, { vidrio: GL, marco: FR, nx: 2 });
  });

  // ---- roof ----
  const xf = xL(0.85, 0.4);
  caja(xf, 27.6, 11.95, 12.1, 0.85, 1.1, 'concreto', FASC);
  caja(27.35, 27.6, 11.95, 12.1, 1.1, ZE, 'concreto', FASC);
  caja(2.4, 27.35, 11.95, 12.1, ZE - 0.25, ZE, 'concreto', FASC);
  cajaL(-0.2, 28.0, 11.95, 12.1, -0.65, -0.4, 'concreto', FASC);
  techo(8.9, 27.3, 1.2, 31.2, 11.98, 'concreto', 0x77736b);
  caja(18.5, 23.0, 11.95, 12.7, 24.5, 28.5, 'ladrillo', BR2);
  caja(18.4, 23.1, 12.7, 12.8, 24.4, 28.6, 'concreto', FASC);
  caja(13.0, 16.0, 11.95, 12.3, 12.0, 18.0, 'metal', 0x6f7474);
  techo(13.1, 15.9, 12.1, 17.9, 12.32, 'vidrio', GL2);
  // TV antenna near the street corner
  caja(11.5, 11.55, 11.95, 13.6, 3.5, 3.55, 'metal', 0x77797a);
  caja(10.8, 12.3, 13.5, 13.54, 3.5, 3.54, 'metal', 0x77797a);
  for (let i = 0; i < 6; i++) {
    const x = 10.85 + i * 0.27;
    caja(x, x + 0.03, 13.5, 13.54, 3.2, 3.84, 'metal', 0x77797a);
  }
}
