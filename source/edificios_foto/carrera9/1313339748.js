export const medidas = { ancho: 15, fondo: 19.5, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15, ZB = 19.4;
  const BLANCO = 0xdcdbd7, BLANCO2 = 0xcfcecb, ROJO = 0xd8201f, MARCO = 0xe6e7e8;
  const VID = 0x2b3038, VIDP = 0x343a40, LILA = 0xa4a6b4, GRIS = 0x9a9da0;
  const SOF = 3.7, SPR = 14.5, REC = 0.9;

  // ---------- main volumes ----------
  caja(0, W, SOF, SPR, 0, ZB, 'concreto', BLANCO);
  caja(0, 11.6, 0, SOF, REC, ZB, 'liso', BLANCO);
  caja(13.1, W, 0, SOF, REC, ZB, 'liso', BLANCO);
  caja(11.5, 13.2, 0, SOF, 1.8, ZB, 'liso', 0x55585b);
  // soffit of the overhang
  cuad([0, SOF - 0.01, 0], [W, SOF - 0.01, 0], [W, SOF - 0.01, 1.8], [0, SOF - 0.01, 1.8], 'liso', 0xc3c3c1);
  // wing wall at the right end
  caja(14.76, W, 0, 5.0, -0.7, 1.2, 'liso', BLANCO);

  // ---------- barrel vault roof ----------
  const N = 28, A = 7.5, B = 3.1, cx = 7.5;
  const arco = (t, a, b) => [cx - a * Math.cos(t), SPR + b * Math.sin(t)];
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const p = arco(t0, A, B), q = arco(t1, A, B);
    const r = arco(t0, A - 0.2, B - 0.2), s = arco(t1, A - 0.2, B - 0.2);
    cuad([p[0], p[1], -0.12], [q[0], q[1], -0.12], [q[0], q[1], 19.5], [p[0], p[1], 19.5], 'metal', i % 2 ? 0xb4b8ba : 0xbabebf);
    cuad([p[0], p[1], -0.12], [q[0], q[1], -0.12], [s[0], s[1], -0.12], [r[0], r[1], -0.12], 'metal', 0xd2d5d6);
    cuad([r[0], r[1], -0.12], [s[0], s[1], -0.12], [s[0], s[1], 0.08], [r[0], r[1], 0.08], 'metal', 0xb0b3b5);
    cuad([p[0], p[1], 19.5], [q[0], q[1], 19.5], [s[0], s[1], 19.5], [r[0], r[1], 19.5], 'metal', 0xc4c7c8);
  }
  // corrugated gable cladding, folded plate
  const alt = (x, a, b) => {
    const u = (x - cx) / a;
    return SPR + Math.max(0.04, b * Math.sqrt(Math.max(0, 1 - u * u)));
  };
  const NT = 90;
  for (let i = 0; i < NT; i++) {
    const x0 = 0.06 + 14.88 * i / NT, x1 = 0.06 + 14.88 * (i + 1) / NT;
    const z0 = i % 2 ? 0.08 : 0, z1 = i % 2 ? 0 : 0.08;
    cuad([x0, SPR, z0], [x1, SPR, z1], [x1, alt(x1, 7.44, 3.04), z1], [x0, alt(x0, 7.44, 3.04), z0], 'metal', i % 2 ? 0xa9adaf : 0xc0c4c5);
  }
  const NB = 30;
  for (let i = 0; i < NB; i++) {
    const x0 = 0.06 + 14.88 * i / NB, x1 = 0.06 + 14.88 * (i + 1) / NB;
    cuad([x0, SPR, ZB], [x1, SPR, ZB], [x1, alt(x1, 7.44, 3.04), ZB], [x0, alt(x0, 7.44, 3.04), ZB], 'metal', i % 2 ? 0xa9adaf : 0xb8bcbd);
  }
  caja(0, W, SPR - 0.08, SPR + 0.03, -0.08, 0.02, 'metal', 0xd2d5d6);

  // ---------- upper storeys: nine bays, stepped sills ----------
  const X0 = 0.4, PW = 14.3 / 9;
  const op = { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06 };
  for (let f = 0; f < 3; f++) {
    const sill = 5.5 + 3.5 * f, top = sill + 1.9, low = sill - 0.42;
    for (let i = 0; i < 9; i++) {
      const a = X0 + PW * i, b = a + PW;
      if (i >= 3 && i <= 5) {
        ventana('frente', a, b, sill, top, 0, op);
        ventana('frente', a, b, low, sill, 0, op);
      } else if (i === 0 || i === 8) {
        ventana('frente', a, b, sill + 0.42, top, 0, op);
        if (i === 0 && f === 0) {
          pano('frente', a, b, sill, sill + 0.42, -0.02, 'metal', 0x6d7073);
          for (let k = 0; k < 6; k++) {
            caja(a + 0.04, b - 0.04, sill + 0.03 + k * 0.065, sill + 0.06 + k * 0.065, -0.06, 0, 'metal', 0xc5c8ca);
          }
        } else {
          ventana('frente', a, b, sill, sill + 0.42, 0, op);
        }
      } else {
        ventana('frente', a, b, sill, top, 0, op);
      }
    }
    // sills
    const s1 = X0 + PW * 3, s2 = X0 + PW * 6;
    caja(X0 - 0.05, s1, sill - 0.05, sill, -0.09, 0, 'metal', 0xc4c6c8);
    caja(s2, X0 + PW * 9 + 0.05, sill - 0.05, sill, -0.09, 0, 'metal', 0xc4c6c8);
    caja(s1 - 0.04, s2 + 0.04, low - 0.05, low, -0.09, 0, 'metal', 0xc4c6c8);
  }
  // open awning vent above the logo
  inclinado(X0 + PW * 4 + 0.03, X0 + PW * 5 - 0.03, 5.24, -0.32, 5.48, -0.03, 'vidrio', 0x7b858c);
  caja(X0 + PW * 4 + 0.03, X0 + PW * 5 - 0.03, 5.21, 5.25, -0.34, 0, 'metal', MARCO);
  // letting banner
  aviso('frente', 6.9, 8.5, 11.2, 12.0, -0.04, 'ARRIENDA', { fondo: 0xe3cf3c, tinta: 0xb3261e });

  // ---------- red fascia ----------
  caja(0, 11.6, 3.7, 4.65, -0.12, 0, 'liso', ROJO);
  cuad([0, 3.7, -0.12], [11.6, 3.7, -0.12], [11.6, 3.7, 0], [0, 3.7, 0], 'liso', 0xa81a1a);

  // ---------- D1 logo box ----------
  const lx = 7.8, ly = 4.33;
  caja(lx - 0.85, lx + 0.85, ly - 0.77, ly + 0.77, -0.36, 0, 'metal', 0xc9cbcd);
  cuad([lx - 0.85, ly - 0.77, -0.36], [lx + 0.85, ly - 0.77, -0.36], [lx + 0.85, ly - 0.77, 0], [lx - 0.85, ly - 0.77, 0], 'metal', 0x9c9ea0);
  pano('frente', lx - 0.78, lx + 0.78, ly - 0.7, ly + 0.7, -0.375, 'liso', 0xd4201f);
  const co = Math.cos(0.35), se = Math.sin(0.35);
  const P = (u, v) => [lx - 0.03 + u * co - v * se, ly + 0.04 + u * se + v * co, -0.39];
  cuad(P(-0.5, -0.6), P(-0.2, -0.6), P(-0.2, 0.6), P(-0.5, 0.6), 'liso', 0xf0f0f0);
  for (let i = 0; i < 12; i++) {
    const t0 = -Math.PI / 2 + Math.PI * i / 12, t1 = -Math.PI / 2 + Math.PI * (i + 1) / 12;
    cuad(P(-0.2 + 0.68 * Math.cos(t0), 0.6 * Math.sin(t0)), P(-0.2 + 0.68 * Math.cos(t1), 0.6 * Math.sin(t1)),
         P(-0.2 + 0.34 * Math.cos(t1), 0.3 * Math.sin(t1)), P(-0.2 + 0.34 * Math.cos(t0), 0.3 * Math.sin(t0)), 'liso', 0xf0f0f0);
  }
  const disco = (x, y, r, z, color) => {
    const n = 8;
    for (let k = 0; k < n - 1; k++) {
      const a = (k + 0.5) * Math.PI / n, b = (k + 1.5) * Math.PI / n;
      cuad([x - r * Math.sin(a), y + r * Math.cos(a), z], [x + r * Math.sin(a), y + r * Math.cos(a), z],
           [x + r * Math.sin(b), y + r * Math.cos(b), z], [x - r * Math.sin(b), y + r * Math.cos(b), z], 'liso', color);
    }
  };
  const ox = lx + 0.42, oy = ly + 0.27;
  disco(ox, oy, 0.27, -0.405, 0xf0a023);
  const U = (u, v) => [ox + u * 0.96 - v * 0.28, oy + u * 0.28 + v * 0.96, -0.42];
  const AZ = 0x1f4fa3;
  cuad(U(-0.035, -0.17), U(0.045, -0.17), U(0.045, 0.18), U(-0.035, 0.18), 'liso', AZ);
  cuad(U(-0.11, -0.18), U(0.12, -0.18), U(0.12, -0.11), U(-0.11, -0.11), 'liso', AZ);
  cuad(U(-0.12, 0.06), U(-0.035, 0.1), U(-0.035, 0.18), U(-0.12, 0.13), 'liso', AZ);

  // ---------- ground floor ----------
  // red end piers
  caja(0.1, 1.15, 0, SOF, 0.2, REC, 'liso', ROJO);
  caja(10.75, 11.6, 0, SOF, 0.2, REC, 'liso', ROJO);
  // white columns
  caja(4.7, 5.15, 0, SOF, 0.65, REC, 'liso', BLANCO2);
  caja(9.7, 10.12, 0, SOF, 0.65, REC, 'liso', BLANCO2);

  const os = { vidrio: VIDP, marco: MARCO, grosor: 0.06, saliente: 0.05 };
  const modulo = (a, b, y0) => {
    pano('frente', a, b, 3.12, SOF, REC - 0.03, 'liso', LILA);
    caja(a, a + 0.05, 3.1, SOF, REC - 0.06, REC, 'metal', MARCO);
    caja(b - 0.05, b, 3.1, SOF, REC - 0.06, REC, 'metal', MARCO);
    ventana('frente', a, b, 2.68, 3.12, REC, os);
    if (y0 !== null) ventana('frente', a, b, y0, 2.68, REC, os);
  };
  modulo(1.15, 1.7, 0.8);
  modulo(1.7, 3.2, 0.8);
  modulo(3.2, 4.7, 0.8);
  modulo(5.15, 6.4, 0.06);
  modulo(6.4, 8.45, null);
  modulo(8.45, 9.7, 0.06);
  modulo(10.12, 10.75, 0.7);
  caja(1.15, 4.7, 0.74, 0.8, REC - 0.09, REC, 'metal', MARCO);
  pano('frente', 1.16, 1.68, 0.8, 1.7, REC - 0.06, 'liso', 0xd6d5d2);
  pano('frente', 1.16, 1.68, 1.7, 2.0, REC - 0.06, 'liso', 0x9e1c1c);

  // central sliding entrance
  ventana('frente', 6.4, 8.45, 0.02, 2.55, REC, { vidrio: 0x1d1f21, marco: MARCO, grosor: 0.07, saliente: 0.06 });
  caja(6.4, 8.45, 2.53, 2.7, REC - 0.1, REC, 'metal', MARCO);
  caja(7.25, 7.6, 2.56, 2.64, REC - 0.16, REC - 0.1, 'liso', 0x222426);
  // sliding leaves, stickers and warning strips
  [[5.3, 6.35], [8.5, 9.55]].forEach(([a, b]) => {
    caja(a, a + 0.05, 0.05, 2.45, REC - 0.09, REC, 'metal', 0xc9cccd);
    caja(b - 0.05, b, 0.05, 2.45, REC - 0.09, REC, 'metal', 0xc9cccd);
    caja(a, b, 2.4, 2.47, REC - 0.09, REC, 'metal', 0xc9cccd);
    const m = (a + b) / 2;
    disco(m, 1.68, 0.32, REC - 0.07, 0x63ae35);
    aviso('frente', m - 0.27, m + 0.27, 1.5, 1.65, REC - 0.085, 'ENTRADA', { fondo: 0x63ae35, tinta: 0xd6e86a });
    aviso('frente', a + 0.06, b - 0.06, 1.08, 1.24, REC - 0.07, 'PRECAUCIÓN', { fondo: 0xc42a28, tinta: 0xffffff });
  });
  pano('frente', 8.75, 9.35, 0.5, 0.95, REC - 0.07, 'liso', 0xb9c6c8);
  // shop window posters
  pano('frente', 2.1, 2.85, 1.05, 2.25, REC - 0.07, 'liso', 0xd9dcda);
  rejilla(2.14, 2.81, 1.1, 2.2, 4, 5, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, REC - 0.08, 'liso', (i + j) % 3 === 0 ? 0xb57c74 : (i + j) % 3 === 1 ? 0x8d9dae : 0xc4b98f);
  }, { margenX: 0.03, margenY: 0.04 });
  pano('frente', 3.6, 4.35, 1.05, 2.25, REC - 0.07, 'liso', 0x3f7fb5);
  aviso('frente', 3.64, 4.31, 1.95, 2.15, REC - 0.08, 'EXTRAORDINARIOS', { fondo: 0x24568c, tinta: 0xffffff });
  pano('frente', 3.8, 4.15, 1.2, 1.7, REC - 0.08, 'liso', 0xd9c36a);
  // round safety stickers on the columns
  disco(4.93, 2.3, 0.12, 0.63, 0x2a1a1c);
  disco(9.91, 2.3, 0.12, 0.63, 0x2a1a1c);

  // recessed stair entrance to the upper floors
  caja(11.6, 13.1, 3.05, SOF, REC, 1.8, 'liso', 0x777a7d);
  ventana('frente', 11.62, 13.08, 0.03, 3.05, 1.8, { vidrio: 0x24282b, marco: 0x8b8f92, nx: 2, ny: 2 });
  // downpipes on the right-hand wall
  caja(13.95, 14.04, 0, SOF, REC - 0.09, REC, 'metal', 0xd0d0cd);

  // floodlights below the overhang
  [0.55, 4.9, 10.1, 14.2].forEach(x => {
    caja(x - 0.05, x + 0.05, 3.58, SOF, 0.12, 0.22, 'metal', 0x333537);
    caja(x - 0.2, x + 0.2, 3.46, 3.6, 0.04, 0.28, 'metal', 0x333537);
    pano('frente', x - 0.17, x + 0.17, 3.48, 3.58, 0.03, 'liso', 0xe4e6e2);
  });

  // ---------- sides: blank party walls with slab lines ----------
  for (let f = 0; f < 3; f++) {
    const y = 4.65 + 3.5 * f;
    pano('izq', 0.1, ZB - 0.1, y, y + 0.06, -0.0, 'liso', 0xbdbcb8);
    pano('der', 1.3, ZB - 0.1, y, y + 0.06, W, 'liso', 0xbdbcb8);
  }

  // ---------- rear facade (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const sill = 5.5 + 3.5 * f;
    for (let i = 0; i < 4; i++) {
      const a = 1.2 + i * 3.3;
      ventana('fondo', a, a + 2.7, sill, sill + 1.6, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }
  pano('fondo', 1.5, 3.7, 0, 2.6, ZB + 0.02, 'metal', GRIS);
  ventana('fondo', 5.2, 8.0, 1.6, 2.7, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 9.6, 12.4, 1.6, 2.7, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
}
