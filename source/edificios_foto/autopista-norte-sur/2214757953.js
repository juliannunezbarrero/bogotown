export const medidas = { ancho: 15.0, fondo: 32.3, alto: 24.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AMA = 0xb4bb5c, AMA2 = 0xa3a53c, JUNTA = 0x858b42, OLIVA = 0x7f7a1e, OLIVA2 = 0x8f8b2c;
  const AZUL = 0x1f2e80, AZUL2 = 0x18245f, GRIS = 0x9a9d9e, POSTE = 0x969ba6, NEGRO = 0x23262b;
  const VID = 0x46545a, BLANCO = 0xd8dad8, ROSA = 0xc42a83, ACERO = 0x6d7278;
  const G = 2.55, H = 8.9, ZA = 18.5, XG = 14.0, XR = 14.4;

  // ---------- ground floor: body, piers and lintel leave recessed openings ----------
  caja(0, XG, 0, G, 0.62, ZA, 'liso', AZUL);
  const vanos = [[0.35, 2.05], [2.45, 5.0], [6.3, 8.75], [9.85, 13.0]];
  let xa = 0;
  for (const v of vanos) {
    caja(xa, v[0], 0, G, 0.36, 0.62, 'liso', AZUL);
    xa = v[1];
  }
  caja(xa, XG, 0, G, 0.36, 0.62, 'liso', AZUL);
  for (const i of [0, 1, 3]) {
    caja(vanos[i][0], vanos[i][1], 0, 0.22, 0.36, 0.62, 'liso', AZUL2);
  }

  // shop windows
  ventana('frente', 0.35, 2.05, 0.22, G, 0.62, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 2.45, 5.0, 0.22, G, 0.62, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 9.85, 13.0, 0.22, G, 0.62, {vidrio: 0x2b3034, marco: BLANCO, nx: 1, ny: 1});

  // pink moving notice
  pano('frente', 10.06, 12.74, 0.3, 2.5, 0.54, 'liso', ROSA);
  aviso('frente', 10.12, 11.55, 1.72, 1.98, 0.525, 'NOS', {fondo: ROSA, tinta: 0x2a1648});
  aviso('frente', 10.12, 11.55, 1.42, 1.72, 0.525, 'TRASLADAMOS!', {fondo: ROSA, tinta: 0x2a1648});
  aviso('frente', 10.12, 11.3, 1.17, 1.38, 0.525, 'Contáctanos', {fondo: ROSA, tinta: 0x2a1648});
  aviso('frente', 10.12, 11.6, 0.9, 1.13, 0.525, '320 612 9098 · 310 456 7213', {fondo: ROSA, tinta: 0xffffff});
  aviso('frente', 11.72, 12.62, 1.38, 1.68, 0.525, 'NOVACASA', {fondo: ROSA, tinta: 0xffffff});
  aviso('frente', 11.75, 12.6, 1.12, 1.32, 0.525, 'PISOS, PAREDES', {fondo: ROSA, tinta: 0xffffff});
  aviso('frente', 11.85, 12.5, 0.92, 1.1, 0.525, 'Y BAÑOS', {fondo: ROSA, tinta: 0xffffff});

  // roller shutter
  pano('frente', 6.3, 8.75, 0, G, 0.59, 'metal', 0xa9abab);
  for (let y = 0.12; y < G; y += 0.15) pano('frente', 6.3, 8.75, y, y + 0.025, 0.58, 'liso', 0x74787a);
  caja(6.3, 6.38, 0, G, 0.48, 0.62, 'metal', GRIS);
  caja(8.67, 8.75, 0, G, 0.48, 0.62, 'metal', GRIS);

  // ---------- stroke drawing on a facade ----------
  const enFrente = z => (u, y) => [u, y, z];
  const enDer = x => (u, y) => [x, y, u];
  function trazo(map, pts, t, color) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
      if (L < 0.0001) continue;
      const ex = dx / L * t * 0.3, ey = dy / L * t * 0.3;
      const nx = -dy / L * t / 2, ny = dx / L * t / 2;
      cuad(map(a[0] - ex + nx, a[1] - ey + ny), map(b[0] + ex + nx, b[1] + ey + ny),
           map(b[0] + ex - nx, b[1] + ey - ny), map(a[0] - ex - nx, a[1] - ey - ny), 'liso', color);
    }
  }
  function arco(cx, cy, rx, ry, g0, g1, n) {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const g = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(g), cy + ry * Math.sin(g)]);
    }
    return r;
  }

  // graffiti on shutter and piers
  const gf = enFrente(0.565), TEAL = 0x23464a;
  trazo(gf, [[6.55, 1.95], [7.05, 2.15], [6.75, 1.4], [6.6, 0.75], [7.15, 0.6], [7.2, 1.5], [7.1, 2.2]], 0.07, TEAL);
  trazo(gf, [[7.2, 0.7], [7.45, 0.6], [7.5, 2.1], [7.8, 2.2], [7.75, 1.5], [7.5, 1.3]], 0.07, TEAL);
  trazo(gf, [[7.75, 1.4], [8.1, 1.9], [8.05, 0.8], [7.7, 0.6], [8.2, 0.5], [8.55, 0.9], [8.3, 1.3], [8.55, 1.9], [8.2, 2.1]], 0.07, TEAL);
  trazo(gf, [[6.7, 0.18], [6.75, 0.38], [6.95, 0.2], [7.15, 0.38], [7.3, 0.18], [7.55, 0.36], [7.75, 0.2]], 0.03, NEGRO);
  const gp = enFrente(0.345);
  trazo(gp, [[5.45, 1.75], [5.25, 1.65], [5.3, 1.42], [5.5, 1.45], [5.55, 1.72], [5.7, 1.6], [5.65, 1.42], [5.85, 1.75], [5.95, 1.42], [6.15, 1.8]], 0.035, 0xc9d2e6);
  trazo(gp, [[8.9, 1.9], [9.05, 2.15], [9.12, 1.9], [9.28, 2.15], [9.34, 1.9], [9.5, 2.15], [9.55, 1.92], [9.75, 2.2]], 0.06, 0xd5dbe6);
  trazo(gp, [[8.95, 1.3], [9.1, 1.65], [9.25, 1.3], [9.4, 1.62], [9.55, 1.3], [9.7, 1.6]], 0.035, 0x10183f);
  trazo(gp, [[2.12, 1.1], [2.2, 1.55], [2.26, 1.05], [2.36, 1.5], [2.38, 0.9]], 0.03, 0x10183f);

  // ---------- upper yellow box ----------
  caja(0, XR, G, 8.35, 0, ZA, 'liso', AMA);
  caja(0, XR, 8.35, H, 0, 0.2, 'liso', AMA);
  caja(0, XR, 8.35, H, ZA - 0.2, ZA, 'liso', AMA);
  caja(0, 0.2, 8.35, H, 0.2, ZA - 0.2, 'liso', AMA);
  caja(XR - 0.2, XR, 8.35, H, 0.2, ZA - 0.2, 'liso', AMA);
  // coping
  caja(0, XR, H, H + 0.05, -0.03, 0.22, 'metal', 0x747a4a);
  caja(0, XR, H, H + 0.05, ZA - 0.22, ZA, 'metal', 0x747a4a);
  caja(0, 0.22, H, H + 0.05, 0.22, ZA - 0.22, 'metal', 0x747a4a);
  caja(XR - 0.22, XR, H, H + 0.05, 0.22, ZA - 0.22, 'metal', 0x747a4a);
  techo(0.2, XR - 0.2, 0.2, ZA - 0.2, 8.37, 'concreto', 0x8b8c88);

  // weathered end of the side facade
  pano('der', 0.02, 3.1, G + 0.01, H - 0.01, XR + 0.006, 'liso', AMA2);

  // cladding joints
  const filas = [G, 3.45, 4.65, 5.7, 6.75, 8.02, H];
  for (let i = 1; i < filas.length - 1; i++) {
    const y = filas[i];
    pano('frente', 0, XR, y - 0.015, y + 0.015, -0.012, 'liso', JUNTA);
    pano('der', 0, ZA, y - 0.015, y + 0.015, XR + 0.012, 'liso', JUNTA);
    pano('izq', 0, ZA, y - 0.015, y + 0.015, -0.012, 'liso', JUNTA);
  }
  for (let i = 0; i < filas.length - 1; i++) {
    const d = (i * 1.1) % 2.6;
    for (let u = 0.7 + d; u < ZA - 0.2; u += 2.6) {
      if (u < XR - 0.2) pano('frente', u, u + 0.015, filas[i], filas[i + 1], -0.01, 'liso', 0x9aa04e);
      pano('der', u, u + 0.015, filas[i], filas[i + 1], XR + 0.01, 'liso', 0x9aa04e);
    }
  }
  // stained lower edge
  pano('frente', 0, XR, G, G + 0.06, -0.014, 'liso', 0x8d9148);
  pano('der', 0, ZA, G, G + 0.06, XR + 0.014, 'liso', 0x8d9148);

  // ---------- NOVACASA Center logo (photo pixel coordinates) ----------
  function logo(map, u0, s, t) {
    const P = pts => pts.map(q => [u0 + (q[0] - 98) * s, (795 - q[1]) / 48.9]);
    const L = (pts, g, c) => trazo(map, P(pts), g, c);
    // house outline
    L([[172, 613], [103, 613], [109, 488], [249, 435], [390, 489]], t * 0.95, OLIVA);
    // N O V A C A S A
    L([[143, 580], [143, 516], [195, 578], [195, 512]], t * 1.1, OLIVA);
    L(arco(248, 543, 33, 34, 0, 360, 16), t * 1.2, OLIVA2);
    L([[289, 505], [316, 577], [341, 505]], t * 1.1, OLIVA);
    const A = (a, b) => {
      const m = (a + b) / 2, w = b - a;
      L([[a + 6, 578], [m, 505], [b - 6, 578]], t * 1.15, OLIVA);
      L([[m - w * 0.24, 558], [m + w * 0.24, 558]], t * 0.85, OLIVA2);
    };
    A(334, 410);
    L(arco(440, 541, 32, 34, -50, -310, 12), t * 1.2, OLIVA2);
    A(464, 540);
    L([[596, 514], [580, 506], [560, 508], [550, 520], [558, 534], [582, 544], [594, 557], [586, 572], [566, 577], [546, 568]], t * 1.15, OLIVA2);
    A(606, 684);
    // Center
    const f = t * 0.36;
    L(arco(591, 600, 11, 14, -50, -310, 9), f, OLIVA);
    L([[606, 604], [623, 604], [621, 596], [614, 593], [607, 598], [606, 607], [612, 614], [622, 612]], f, OLIVA);
    L([[629, 614], [629, 594]], f, OLIVA);
    L([[629, 598], [637, 593], [643, 598], [643, 614]], f, OLIVA);
    L([[652, 586], [652, 611], [658, 614]], f, OLIVA);
    L([[647, 594], [658, 594]], f, OLIVA);
    L([[662, 604], [679, 604], [677, 596], [670, 593], [663, 598], [662, 607], [668, 614], [678, 612]], f, OLIVA);
    L([[684, 614], [684, 594]], f, OLIVA);
    L([[684, 599], [692, 593]], f, OLIVA);
  }
  logo(enFrente(-0.025), 2.5, 0.01398, 0.2);
  logo(enDer(XR + 0.025), 3.5, 0.0205, 0.24);

  // little string of pennants hanging from the parapet
  trazo(enFrente(-0.03), [[7.55, 8.8], [7.62, 8.3], [7.78, 7.75], [7.9, 7.15]], 0.02, 0x55583a);
  const bc = [0x3f6b58, 0xb8b8a8, 0x7a4560, 0x35503c, 0x9c4a5a];
  for (let i = 0; i < 5; i++) {
    const y = 8.5 - i * 0.3, x = 7.58 + i * 0.075;
    cuad([x, y, -0.035], [x + 0.13, y - 0.05, -0.035], [x + 0.05, y - 0.16, -0.035], [x, y - 0.1, -0.035], 'liso', bc[i]);
  }
  // small security cameras near the corner
  caja(13.95, 14.1, 5.55, 5.67, -0.3, 0, 'metal', BLANCO);
  caja(XR, XR + 0.03, 5.5, 5.65, 0.6, 0.8, 'metal', BLANCO);

  // ---------- right side, ground floor ----------
  ventana('der', 1.5, 5.6, 0.22, 2.45, XG, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  for (const z of [6.6, 8.3, 13.0, 15.0]) {
    ventana('der', z, z + 0.95, 1.65, 2.3, XG, {vidrio: 0x39454c, marco: AZUL2, nx: 2, ny: 1});
  }
  pano('der', 10.4, 11.7, 0, 2.3, XG + 0.02, 'metal', 0x1a1e2c);
  for (let i = 0; i <= 7; i++) {
    const z = 10.4 + i * 0.18;
    caja(XG, XG + 0.06, 0, 2.3, z, z + 0.035, 'metal', 0x39415c);
  }
  caja(XG, XG + 0.06, 2.3, 2.38, 10.35, 11.75, 'metal', 0x39415c);

  // ---------- rear blue warehouse ----------
  const ZB = 27.2, HB = 7.0;
  caja(0, XG, 0, HB - 0.35, ZA, ZB, 'liso', AZUL);
  caja(0, XG, HB - 0.35, HB, ZB - 0.2, ZB, 'liso', AZUL);
  caja(0, 0.2, HB - 0.35, HB, ZA, ZB - 0.2, 'liso', AZUL);
  caja(XG - 0.2, XG, HB - 0.35, HB, ZA, ZB - 0.2, 'liso', AZUL);
  techo(0.2, XG - 0.2, ZA, ZB - 0.2, HB - 0.33, 'metal', 0x8a8f92);
  for (let x = 1; x < 13.6; x += 1) caja(x, x + 0.06, HB - 0.35, HB - 0.27, ZA, ZB - 0.2, 'metal', 0x7b8083);
  caja(XG, XG + 0.12, HB - 0.12, HB + 0.04, ZA, ZB, 'liso', AZUL2);
  caja(XG, XG + 0.1, 5.3, 5.42, ZA, ZB, 'liso', AZUL2);
  for (const z of [ZA, 24.6, ZB - 0.35]) caja(XG, XG + 0.14, 0, HB - 0.12, z, z + 0.35, 'liso', AZUL);
  // loading door with canopy
  pano('der', 19.7, 24.0, 0, 3.9, XG + 0.02, 'metal', 0xa7a8a2);
  for (let y = 0.2; y < 3.9; y += 0.25) pano('der', 19.7, 24.0, y, y + 0.03, XG + 0.03, 'liso', 0x7c7e7a);
  caja(XG, XG + 0.08, 0, 3.9, 19.6, 19.72, 'metal', AZUL2);
  caja(XG, XG + 0.08, 0, 3.9, 23.98, 24.1, 'metal', AZUL2);
  caja(XG, XR, 4.15, 4.35, 19.4, 24.3, 'liso', AZUL2);

  // low rear annex
  caja(0, XG, 0, 3.4, ZB, 32.0, 'liso', AZUL);
  techo(0.1, XG - 0.1, ZB, 31.9, 3.42, 'concreto', 0x85878a);
  caja(XG, XG + 0.06, 3.28, 3.44, ZB, 32.0, 'liso', AZUL2);
  // back facade (inferred)
  for (const x of [1.2, 4.2, 8.6, 11.4]) {
    ventana('fondo', x, x + 1.4, 1.7, 2.6, 32.0, {vidrio: 0x39454c, marco: AZUL2, nx: 2});
    ventana('fondo', x, x + 1.4, 4.7, 5.7, ZB, {vidrio: 0x39454c, marco: AZUL2, nx: 2});
  }
  pano('fondo', 6.5, 7.6, 0, 2.2, 32.02, 'metal', 0x4a5060);

  // roof equipment on the main volume
  for (const x of [2.2, 9.8]) for (const z of [9, 13]) {
    caja(x, x + 1.4, 8.35, 8.6, z, z + 2, 'metal', 0xb4b9bb);
    techo(x + 0.08, x + 1.32, z + 0.08, z + 1.92, 8.61, 'vidrio', 0x7d929b);
  }

  // ---------- billboard mast rising through the roof ----------
  const px = 5.8, pz = 5.5, BY = 19.5, TY = 24.1, Z0 = 5.0, Z1 = 16.4;
  function tubo(r, y0, y1, color) {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const ax = px + r * Math.cos(a), az = pz + r * Math.sin(a);
      const bx = px + r * Math.cos(b), bz = pz + r * Math.sin(b);
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], 'metal', color);
    }
  }
  tubo(0.36, 8.3, BY, POSTE);
  tubo(0.44, 14.0, 14.25, 0x7f848e);
  tubo(0.48, 18.6, 18.95, 0x7d7f78);
  techo(px - 0.36, px + 0.36, pz - 0.36, pz + 0.36, 14.24, 'metal', 0x7f848e);
  // service ladder
  caja(px + 0.5, px + 0.54, 8.3, BY, pz - 0.02, pz + 0.02, 'metal', ACERO);
  caja(px + 0.76, px + 0.8, 8.3, BY, pz - 0.02, pz + 0.02, 'metal', ACERO);
  for (let y = 8.8; y < BY; y += 0.6) caja(px + 0.3, px + 0.8, y, y + 0.03, pz - 0.015, pz + 0.015, 'metal', ACERO);

  // V-shaped support frame, opening toward the back
  const semi = z => 0.4 + (z - Z0) / (Z1 - Z0) * 1.5;
  caja(px - 0.2, px + 0.2, BY - 0.45, BY - 0.05, Z0, Z1, 'metal', 0x73777d);
  for (let i = 0; i <= 6; i++) {
    const z = Z0 + (Z1 - Z0 - 0.1) * i / 6, w = semi(z) + 0.1;
    caja(px - w, px + w, BY - 0.12, BY, z, z + 0.1, 'metal', ACERO);
    for (const s of [-1, 1]) {
      const x = px + s * (semi(z) - 0.08);
      caja(x - 0.035, x + 0.035, BY - 0.05, TY, z, z + 0.07, 'metal', ACERO);
    }
    caja(px - semi(z), px + semi(z), TY - 0.12, TY - 0.05, z, z + 0.07, 'metal', ACERO);
  }
  // floodlight arms
  for (const z of [6.4, 10.2, 14.4]) {
    const w = semi(z) + 1.7;
    caja(px - w, px + w, BY - 0.12, BY - 0.05, z, z + 0.07, 'metal', ACERO);
    for (const s of [-1, 1]) {
      const x = px + s * w;
      caja(x - 0.16, x + 0.16, BY - 0.12, BY + 0.2, z - 0.12, z + 0.18, 'metal', NEGRO);
    }
  }
  // weathered panels
  const tonos = [0x8c8f90, 0x77797b, 0xb9bcbc, 0x808385, 0xa9acac, 0x6f7274, 0xc4c6c5, 0x9b9e9f];
  for (const s of [-1, 1]) {
    const pt = (z, y, e) => [px + s * (semi(z) + e), y, z];
    for (let i = 0; i < 8; i++) {
      const a = Z0 + (Z1 - Z0) * i / 8, b = Z0 + (Z1 - Z0) * (i + 1) / 8;
      const ys = [BY, BY + 1.7, BY + 3.0, TY];
      for (let j = 0; j < 3; j++) {
        const c = j === 2 ? (i % 3 ? 0xc3c7c8 : 0xb1b5b6) : j === 1 ? tonos[(i * 3 + 1) % 8] : (i > 4 ? 0xb8bbba : 0x9da0a0);
        cuad(pt(a, ys[j], 0), pt(b, ys[j], 0), pt(b, ys[j + 1], 0), pt(a, ys[j + 1], 0), 'liso', c);
      }
      cuad(pt(a, BY, 0.02), pt(a + 0.04, BY, 0.02), pt(a + 0.04, TY, 0.02), pt(a, TY, 0.02), 'liso', 0x6a6d6f);
    }
    // graffiti band
    const m = (u, y) => pt(u, y, 0.04);
    const cols = [0x64a04a, 0x568f42, 0x79ad52, 0x4f8440, 0x8d6aa0, 0x9a78ad, 0x7f6296, 0x8297ab, 0x94a5b2];
    for (let i = 0; i < 9; i++) {
      const u = Z0 + 0.7 + i * 1.15, d = (i % 2) * 0.15;
      trazo(m, [[u, BY + 0.35 + d], [u + 0.15, BY + 1.55 + d], [u + 0.8, BY + 1.35], [u + 0.3, BY + 0.95], [u + 0.95, BY + 0.7], [u + 0.45, BY + 0.3]], 0.27, cols[i]);
      trazo((q, y) => pt(q, y, 0.055), [[u, BY + 0.3 + d], [u + 0.1, BY + 1.65 + d], [u + 0.85, BY + 1.5]], 0.05, 0x2f3338);
    }
  }
}
