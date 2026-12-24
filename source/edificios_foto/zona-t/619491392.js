export const medidas = { ancho: 14.7, fondo: 10.9, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x7b7d80, LOSA = 0x66686a, BLANCO = 0xdcdedf, NEGRO = 0x23282b, VERDE = 0x3f8f78;
  const VID = 0x6f8089, VOSC = 0x2c363b, MARCO = 0xb9bdc0, LETRA = 0x9fd0b4, BEIGE = 0xb0a58b;

  // Oblique frames: s along the wall, o outwards from the lot line
  const F = (s, o, y) => [0.9787 * s - 0.2057 * o, y, 2.9 - 0.2057 * s - 0.9787 * o];
  const L = (t, o, y) => [0.0872 * t - 0.9962 * o, y, 2.9 + 0.9962 * t + 0.0872 * o];

  // Footprint with front inset a, left inset b, right limit xr, back limit zb
  const planta = (a, b, xr, zb) => {
    const fl = F((b - 0.1196 * a) / 0.9929, -a, 0);
    const fr = F((xr - 0.2057 * a) / 0.9787, -a, 0);
    const bl = L((zb - 2.9 + 0.0872 * b) / 0.9962, -b, 0);
    return [[fl[0], fl[2]], [fr[0], fr[2]], [xr, zb], [bl[0], bl[2]]];
  };
  const prisma = (q, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const p = q[i], r = q[(i + 1) % 4];
      cuad([p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]], mat, col);
    }
    cuad(...q.map(p => [p[0], y1, p[1]]), mat, col);
    cuad(...q.map(p => [p[0], y0, p[1]]), mat, col);
  };
  const hoja = (P, s0, s1, y0, y1, o, mat, col) =>
    cuad(P(s0, o, y0), P(s1, o, y0), P(s1, o, y1), P(s0, o, y1), mat, col);
  const barra = (P, s0, s1, y0, y1, o0, o1, mat, col) => {
    hoja(P, s0, s1, y0, y1, o1, mat, col);
    cuad(P(s0, o0, y1), P(s1, o0, y1), P(s1, o1, y1), P(s0, o1, y1), mat, col);
    cuad(P(s0, o0, y0), P(s1, o0, y0), P(s1, o1, y0), P(s0, o1, y0), mat, col);
    cuad(P(s0, o0, y0), P(s0, o1, y0), P(s0, o1, y1), P(s0, o0, y1), mat, col);
    cuad(P(s1, o0, y0), P(s1, o1, y0), P(s1, o1, y1), P(s1, o0, y1), mat, col);
  };
  const vent = (P, s0, s1, y0, y1, o, vid, mar, nx, ny) => {
    const g = 0.05, e = o + 0.08;
    hoja(P, s0, s1, y0, y1, o + 0.03, 'vidrio', vid);
    barra(P, s0, s1, y0, y0 + g, o, e, 'metal', mar);
    barra(P, s0, s1, y1 - g, y1, o, e, 'metal', mar);
    barra(P, s0, s0 + g, y0, y1, o, e, 'metal', mar);
    barra(P, s1 - g, s1, y0, y1, o, e, 'metal', mar);
    for (let i = 1; i < (nx || 1); i++) {
      const c = s0 + (s1 - s0) * i / nx;
      hoja(P, c - 0.02, c + 0.02, y0, y1, o + 0.06, 'metal', mar);
    }
    for (let j = 1; j < (ny || 1); j++) {
      const c = y0 + (y1 - y0) * j / ny;
      hoja(P, s0, s1, c - 0.02, c + 0.02, o + 0.06, 'metal', mar);
    }
  };
  // White translucent panel with glass up to height h
  const modulo = (P, s0, s1, y0, y1, o, h, vid, nx, ny) => {
    if (h < y1 - y0 - 0.05) {
      hoja(P, s0, s1, y0 + h, y1, o + 0.04, 'liso', BLANCO);
      barra(P, s0 - 0.015, s0 + 0.015, y0 + h, y1, o, o + 0.07, 'metal', 0x9b9fa2);
    }
    if (h > 0.05) vent(P, s0, s1, y0, Math.min(y1, y0 + h), o, vid, MARCO, nx, ny);
  };

  // ---------- Ground floor ----------
  prisma(planta(0.9, 0.6, 13.6, 10.75), 0, 3.35, 'liso', 0x303436);
  caja(13.55, 14.5, 0, 3.35, 1.95, 10.75, 'ladrillo', BEIGE);
  barra(F, 0.75, 11.5, 0, 0.55, -0.9, -0.8, 'liso', 0x3a3d40);
  for (let i = 0; i < 8; i++) {
    const s0 = 0.75 + i * 1.34;
    vent(F, s0, s0 + 1.32, 0.55, 3.2, -0.9, VOSC, 0x1c2022, 1, 2);
  }
  // low dark planters along the terrace
  for (let i = 0; i < 7; i++) {
    const s0 = 1.2 + i * 1.38;
    barra(F, s0, s0 + 1.34, 0, 0.62, -0.8, -0.35, 'liso', 0x3c3f42);
  }
  // entrance and last shop window
  vent(F, 11.5, 12.6, 0.04, 2.6, -0.9, VOSC, 0x15181a, 2, 1);
  vent(F, 11.5, 12.6, 2.6, 3.2, -0.9, VOSC, 0x15181a, 1, 1);
  vent(F, 12.65, 13.65, 0.4, 3.2, -0.9, VOSC, 0x1c2022, 1, 1);
  hoja(F, 12.85, 13.3, 1.2, 1.95, -0.83, 'liso', 0xd9ddd8);
  // left side shopfront
  for (let i = 0; i < 5; i++) {
    const t0 = 0.95 + i * 1.34;
    const puerta = i === 3;
    vent(L, t0, t0 + 1.3, puerta ? 0.04 : 0.5, 3.2, -0.6, VOSC, 0x1c2022, puerta ? 2 : 1, 2);
  }

  // ---------- Sign fascia ----------
  prisma(planta(0.3, 0.4, 13.68, 10.8), 3.3, 4.25, 'liso', NEGRO);
  caja(13.6, 14.58, 3.3, 4.25, 1.93, 10.8, 'liso', NEGRO);

  // ---------- Green awnings ----------
  const toldo = (P, s0, s1, oi, oe) => {
    cuad(P(s0, oi, 3.42), P(s1, oi, 3.42), P(s1, oe, 2.88), P(s0, oe, 2.88), 'liso', VERDE);
    hoja(P, s0, s1, 2.66, 2.88, oe, 'liso', 0x37806b);
    for (const s of [s0, s1])
      cuad(P(s, oi, 3.42), P(s, oe, 2.88), P(s, oe, 2.66), P(s, oi, 3.3), 'liso', 0x37806b);
  };
  toldo(F, 0.2, 6.95, -0.3, 0.75);
  toldo(F, 7.0, 13.85, -0.3, 0.75);
  toldo(L, 0.15, 7.7, -0.4, -0.02);

  // ---------- Lettering ----------
  const G = {
    S: [[2,4,0,4],[0,4,0,2],[0,2,2,2],[2,2,2,0],[2,0,0,0]],
    T: [[0,4,2,4],[1,4,1,0]],
    A: [[0,0,1,4],[1,4,2,0],[0.5,1.4,1.5,1.4]],
    R: [[0,0,0,4],[0,4,2,4],[2,4,2,2],[2,2,0,2],[0.8,2,2,0]],
    B: [[0,0,0,4],[0,4,1.7,4],[1.7,4,1.7,2],[0,2,2,2],[2,2,2,0],[2,0,0,0]],
    U: [[0,4,0,0],[0,0,2,0],[2,0,2,4]],
    C: [[2,4,0,4],[0,4,0,0],[0,0,2,0]],
    K: [[0,0,0,4],[0,1.8,2,4],[0.6,2.3,2,0]],
    O: [[0,0,0,4],[0,4,2,4],[2,4,2,0],[2,0,0,0]],
    F: [[0,0,0,4],[0,4,2,4],[0,2,1.6,2]],
    E: [[0,0,0,4],[0,4,2,4],[0,2,1.6,2],[0,0,2,0]]
  };
  const trazo = (P, a, b, c, d, w, o, col) => {
    const l = Math.hypot(c - a, d - b), ex = (c - a) / l * w, ey = (d - b) / l * w;
    cuad(P(a - ex - ey, o, b - ey + ex), P(c + ex - ey, o, d + ey + ex),
         P(c + ex + ey, o, d + ey - ex), P(a - ex + ey, o, b - ey - ex), 'liso', col);
  };
  const rotulo = (P, s0, dir, y, paso, alto, o) => {
    const txt = 'STARBUCKS COFFEE', kx = paso * 0.32, ky = alto / 4;
    for (let i = 0; i < txt.length; i++) {
      const g = G[txt[i]];
      if (!g) continue;
      const b = s0 + dir * i * paso;
      for (const q of g)
        trazo(P, b + dir * q[0] * kx, y + q[1] * ky, b + dir * q[2] * kx, y + q[3] * ky, 0.03, o, LETRA);
    }
  };
  rotulo(F, 4.3, 1, 3.63, 0.31, 0.4, -0.27);
  rotulo(L, 6.8, -1, 3.63, 0.31, 0.4, -0.37);

  // ---------- Upper floors: volumes ----------
  const cuerpo = planta(0.45, 0.45, 13.6, 10.75);
  const y2 = 4.25, y2t = 7.2, y3 = 7.48, y3t = 10.3, y4 = 10.58, y4t = 13.3;
  prisma(cuerpo, y2, y2t, 'concreto', GRIS);
  // third floor: left wall turned obliquely, corner drawn back under the slab
  const c3 = F(1.7, -0.45, 0), b3 = L(7.85, -0.12, 0);
  prisma([[c3[0], c3[2]], cuerpo[1], cuerpo[2], [b3[0], b3[2]]], y3, y3t, 'concreto', GRIS);
  prisma(cuerpo, y4, y4t, 'concreto', GRIS);
  caja(13.55, 14.5, 4.25, y4t, 1.98, 10.75, 'concreto', GRIS);
  // projecting slabs
  const losa = planta(0.05, 0.05, 13.7, 10.87);
  for (const y of [y2t, y3t, y4t]) {
    prisma(losa, y, y + 0.28, 'concreto', LOSA);
    caja(13.65, 14.66, y, y + 0.28, 1.93, 10.87, 'concreto', LOSA);
  }

  // ---------- Second floor: front ----------
  const n2 = 8, a2 = 5.8, w2 = (13.7 - a2) / n2;
  for (let i = 0; i < n2; i++) {
    const s0 = a2 + i * w2, lleno = i === 2 || i === 6;
    modulo(F, s0, s0 + w2, y2 + 0.05, y2t - 0.02, -0.45,
      lleno ? 2.6 : 0.65, lleno ? VOSC : VID, lleno ? 2 : 1, lleno ? 3 : 1);
  }
  // left side: tall window group next to the street corner
  modulo(L, 0.55, 1.35, y2 + 0.05, y2t - 0.02, -0.45, 0.65, VID, 1, 1);
  modulo(L, 1.35, 2.35, y2 + 0.05, y2t - 0.02, -0.45, 1.5, VOSC, 2, 2);
  modulo(L, 2.35, 3.3, y2 + 0.05, y2t - 0.02, -0.45, 1.5, VOSC, 2, 2);

  // ---------- Round logo ----------
  const disco = (s, y, r, o, col) => {
    const n = 24, p = k => F(s + r * Math.cos(k * 2 * Math.PI / n), o, y + r * Math.sin(k * 2 * Math.PI / n));
    for (let k = 0; k < n; k += 2) cuad(F(s, o, y), p(k), p(k + 1), p(k + 2), 'liso', col);
  };
  const ls = 3.0, ly = 5.75, LG = 0x12704a;
  disco(ls, ly, 0.84, -0.42, 0xe9eeea);
  disco(ls, ly, 0.79, -0.4, LG);
  disco(ls, ly, 0.55, -0.38, 0xe9eeea);
  for (const m of [-1, 1]) {
    trazo(F, ls + m * 0.16, ly + 0.2, ls + m * 0.24, ly - 0.2, 0.03, -0.36, LG);
    trazo(F, ls + m * 0.27, ly + 0.15, ls + m * 0.36, ly - 0.22, 0.03, -0.36, LG);
    trazo(F, ls + m * 0.42, ly + 0.15, ls + m * 0.42, ly - 0.15, 0.025, -0.36, LG);
    trazo(F, ls + m * 0.06, ly - 0.15, ls + m * 0.16, ly - 0.42, 0.03, -0.36, LG);
    trazo(F, ls + m * 0.17, ly + 0.28, ls + m * 0.2, ly + 0.4, 0.025, -0.36, LG);
    trazo(F, ls + m * 0.05, ly + 0.08, ls + m * 0.1, ly + 0.08, 0.015, -0.36, LG);
  }
  trazo(F, ls - 0.17, ly + 0.27, ls + 0.17, ly + 0.27, 0.025, -0.36, LG);
  trazo(F, ls, ly + 0.3, ls, ly + 0.45, 0.035, -0.36, LG);
  trazo(F, ls - 0.05, ly - 0.06, ls + 0.05, ly - 0.06, 0.015, -0.36, LG);

  // ---------- Third floor: front ----------
  const n3 = 12, a3 = 1.72, w3 = (13.7 - a3) / n3;
  for (let i = 0; i < n3; i++) {
    const s0 = a3 + i * w3;
    let h = 0.8;
    if (i === 0) h = 1.4;
    if (i === 1) h = 0;
    if (i === 4 || i === 9) h = 1.75;
    modulo(F, s0, s0 + w3, y3 + 0.04, y3t - 0.02, -0.45, h, VID, i === 0 ? 2 : 1, h > 1 ? 2 : 1);
  }

  // ---------- Fourth floor: front and glazed corner ----------
  const n4 = 7, a4 = 0.5, w4 = (7.6 - a4) / n4;
  for (let i = 0; i < n4; i++) {
    const s0 = a4 + i * w4;
    const h = i < 3 ? 0 : (i === 3 ? 1.8 : 1.15);
    modulo(F, s0, s0 + w4, y4 + 0.04, y4t - 0.02, -0.45, h, VID, 2, 2);
  }
  vent(F, 7.6, 8.25, y4 + 0.04, y4t - 0.02, -0.45, 0x1f272b, 0x2b2f32, 1, 2);
  vent(F, 9.6, 11.4, y4 + 0.7, y4t - 0.5, -0.45, VID, MARCO, 2, 1);
  modulo(L, 0.5, 1.4, y4 + 0.04, y4t - 0.02, -0.45, 0, VID, 1, 1);
  modulo(L, 1.4, 2.4, y4 + 0.04, y4t - 0.02, -0.45, 0.8, VID, 1, 1);

  // ---------- Right side and back ----------
  for (const y of [y2, y3, y4]) {
    for (let i = 0; i < 3; i++) {
      const z0 = 2.7 + i * 2.6;
      ventana('der', z0, z0 + 1.7, y + 0.8, y + 2.3, 14.5, { vidrio: VID, marco: MARCO, nx: 2 });
    }
    for (let i = 0; i < 4; i++) {
      const x0 = 1.9 + i * 3.1;
      ventana('fondo', x0, x0 + 1.7, y + 0.9, y + 2.3, 10.75, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }
  pano('fondo', 6.4, 7.6, 0, 2.3, 10.77, 'metal', 0x4a4e51);
  ventana('der', 3.2, 5.0, 1.0, 2.5, 14.5, { vidrio: VOSC, marco: 0x1c2022, nx: 2 });

  // ---------- Roof terrace ----------
  const yt = y4t + 0.28;
  techo(1.0, 13.5, 3.2, 10.6, yt + 0.02, 'concreto', 0x8c8d8b);
  // white parapet and glass balustrade
  barra(F, 0.35, 13.85, yt, yt + 0.6, -0.4, -0.2, 'liso', 0xd5d7d7);
  barra(L, 0.25, 2.4, yt, yt + 0.6, -0.4, -0.2, 'liso', 0xd5d7d7);
  hoja(F, 0.35, 13.85, yt + 0.6, yt + 1.15, -0.3, 'vidrio', 0xa9bcc0);
  hoja(L, 0.25, 2.4, yt + 0.6, yt + 1.15, -0.3, 'vidrio', 0xa9bcc0);
  barra(F, 0.35, 13.85, yt + 1.13, yt + 1.18, -0.33, -0.27, 'metal', MARCO);
  barra(L, 0.25, 2.4, yt + 1.13, yt + 1.18, -0.33, -0.27, 'metal', MARCO);
  caja(14.35, 14.5, yt, yt + 0.9, 2.0, 10.75, 'liso', 0xc9cbcb);
  caja(13.5, 14.5, yt, yt + 0.9, 2.0, 2.15, 'liso', 0xc9cbcb);
  caja(12.9, 14.5, yt, yt + 0.9, 10.6, 10.75, 'liso', 0xc9cbcb);

  // glazed room at the left rear
  const e0 = L(2.4, -0.4, 0), e1 = L(7.8, -0.4, 0);
  prisma([[e0[0], e0[2]], [6.6, 5.2], [6.6, 10.7], [e1[0], e1[2]]], yt, 16.0, 'liso', 0xc3c6c6);
  for (let i = 0; i < 4; i++)
    vent(L, 2.65 + i * 1.28, 2.65 + (i + 1) * 1.28, yt + 0.1, 15.7, -0.4, 0x8fa9a3, MARCO, 1, 1);
  barra(L, 2.4, 2.65, yt, 16.05, -0.4, -0.3, 'liso', 0x8a5646);
  // rear enclosed volume
  caja(6.5, 13.0, yt, 16.0, 5.2, 10.7, 'concreto', 0x6b6e70);
  for (let i = 0; i < 4; i++)
    ventana('frente', 6.7 + i * 1.55, 8.2 + i * 1.55, yt + 0.1, 15.7, 5.2, { vidrio: VOSC, marco: 0x2b2f32, nx: 2 });
  ventana('der', 6.2, 8.4, yt + 0.9, 15.4, 13.0, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 8.2, 10.8, yt + 0.9, 15.4, 10.7, { vidrio: VID, marco: MARCO, nx: 3 });

  // dark pergola in front of it
  const g0 = F(2.2, -1.2, 0), g1 = F(12.8, -1.2, 0);
  prisma([[g0[0], g0[2]], [g1[0], g1[2]], [g1[0], 5.6], [g0[0], 5.6]], 16.0, 16.2, 'metal', 0x2d3134);
  for (let i = 0; i < 6; i++) {
    const s = 2.3 + i * 2.06;
    barra(F, s, s + 0.12, yt, 16.02, -1.4, -1.28, 'metal', 0x2d3134);
    cuad(F(s, -1.4, yt), F(s + 0.12, -1.4, yt), F(s + 0.12, -1.4, 16.02), F(s, -1.4, 16.02), 'metal', 0x2d3134);
  }
  // stair / machine room and rooftop units
  caja(2.4, 5.4, 15.98, 17.3, 7.8, 10.6, 'liso', 0xcfd1d1);
  ventana('frente', 3.0, 4.6, 16.3, 17.0, 7.8, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(8.0, 9.4, 15.98, 16.8, 7.6, 8.8, 'metal', 0x9a9d9f);
  caja(10.2, 11.6, 15.98, 16.8, 7.6, 8.8, 'metal', 0x9a9d9f);
}
