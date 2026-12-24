export const medidas = { ancho: 55.5, fondo: 37.5, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb06a4c, GREEN = 0x7fd02c, GREEN2 = 0x6cb822, DARK = 0x33343a;
  const GLASS = 0x5f7f80, GLASSD = 0x2f3d42, ROOF = 0x8b8a85, BROWN = 0x4b382b, SEAM = 0x2b201a;
  const WHITE = 0xe9e9e4, METAL = 0xc3c8cc;

  // ---------- oblique main facade: u = metres along it, o = offset outwards ----------
  const L = 21.9;
  const P = (u, y, o) => [28.2 + 0.9797 * u + 0.2005 * o, y, 5.1 + 0.2005 * u - 0.9797 * o];
  const Q = (F, u0, u1, y0, y1, o, mat, col) =>
    cuad(F(u0, y0, o), F(u1, y0, o), F(u1, y1, o), F(u0, y1, o), mat, col);

  // rotated ellipse built from strips
  const ell = (F, cu, cy, ru, ry, ang, o, col, n = 5) => {
    const c = Math.cos(ang), s = Math.sin(ang);
    const pt = (a, sg) => {
      const x = -ru * Math.cos(a), y = sg * ry * Math.sin(a);
      return F(cu + x * c - y * s, cy + x * s + y * c, o);
    };
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (i + 0.04) / (n + 0.08), b = Math.PI * (i + 1.04) / (n + 0.08);
      cuad(pt(a, -1), pt(b, -1), pt(b, 1), pt(a, 1), 'liso', col);
    }
  };
  // thick line
  const seg = (F, u0, y0, u1, y1, th, o, col) => {
    const dx = u1 - u0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const ex = dx / l * th * 0.3, ey = dy / l * th * 0.3;
    const nx = -dy / l * th / 2, ny = dx / l * th / 2;
    cuad(F(u0 - ex - nx, y0 - ey - ny, o), F(u1 + ex - nx, y1 + ey - ny, o),
         F(u1 + ex + nx, y1 + ey + ny, o), F(u0 - ex + nx, y0 - ey + ny, o), 'liso', col);
  };
  // stroke font: [width, polylines]
  const FONT = {
    J: [0.5, [[[.5,1],[.5,.17],[.36,0],[.14,0],[0,.2]]]],
    C: [0.65, [[[.65,.82],[.48,1],[.2,1],[0,.75],[0,.25],[.2,0],[.48,0],[.65,.18]]]],
    F: [0.5, [[[0,0],[0,1],[.5,1]], [[0,.52],[.4,.52]]]],
    M: [0.7, [[[0,0],[0,1],[.35,.35],[.7,1],[.7,0]]]],
    u: [0.5, [[[0,.7],[0,.15],[.13,0],[.35,0],[.5,.15]], [[.5,.7],[.5,0]]]],
    n: [0.5, [[[0,0],[0,.7]], [[0,.55],[.15,.7],[.37,.7],[.5,.55],[.5,0]]]],
    h: [0.5, [[[0,0],[0,1]], [[0,.55],[.15,.7],[.37,.7],[.5,.55],[.5,0]]]],
    t: [0.4, [[[.15,.95],[.15,.1],[.26,0],[.4,0]], [[0,.68],[.4,.68]]]],
    o: [0.5, [[[.14,0],[0,.18],[0,.52],[.14,.7],[.36,.7],[.5,.52],[.5,.18],[.36,0],[.14,0]]]],
    s: [0.48, [[[.48,.6],[.35,.7],[.12,.7],[.02,.54],[.12,.39],[.38,.32],[.48,.17],[.37,0],[.1,0],[0,.1]]]],
    c: [0.48, [[[.48,.58],[.35,.7],[.13,.7],[0,.52],[0,.18],[.13,0],[.35,0],[.48,.12]]]],
    e: [0.5, [[[0,.37],[.5,.37],[.5,.52],[.36,.7],[.14,.7],[0,.52],[0,.18],[.14,0],[.38,0],[.48,.1]]]],
    r: [0.32, [[[0,0],[0,.7]], [[0,.5],[.15,.68],[.32,.7]]]],
    i: [0.02, [[[0,0],[0,.7]], [[0,.88],[0,1]]]],
    I: [0.12, [[[0,0],[0,.7]], [[0,.86],[.14,1.06]]]],
    l: [0.02, [[[0,0],[0,1]]]],
    k: [0.45, [[[0,0],[0,1]], [[.42,.7],[.02,.32]], [[.14,.42],[.45,0]]]],
    m: [0.76, [[[0,0],[0,.7]], [[0,.55],[.12,.7],[.27,.7],[.38,.55],[.38,0]], [[.38,.55],[.5,.7],[.65,.7],[.76,.55],[.76,0]]]],
    p: [0.5, [[[0,-.28],[0,.7]], [[0,.56],[.15,.7],[.37,.7],[.5,.52],[.5,.18],[.37,0],[.15,0],[0,.14]]]],
    a: [0.47, [[[.03,.6],[.15,.7],[.35,.7],[.47,.57],[.47,0]], [[.47,.42],[.12,.4],[0,.2],[.12,0],[.3,0],[.47,.14]]]]
  };
  const letras = (F, txt, u, y, size, th, gap, o, col) => {
    for (const ch of txt) {
      const g = FONT[ch];
      if (!g) { u += 0.4 * size; continue; }
      for (const pl of g[1])
        for (let k = 0; k + 1 < pl.length; k++)
          seg(F, u + pl[k][0] * size, y + pl[k][1] * size, u + pl[k + 1][0] * size, y + pl[k + 1][1] * size, th, o, col);
      u += (g[0] + gap) * size;
    }
  };

  // ================= MASSING =================
  // left wing, terrace-height front part and taller set-back part
  caja(7.2, 19.8, 0, 6.15, 0.25, 7.0, 'ladrillo', BRICK);
  caja(7.2, 19.8, 0, 8.9, 7.0, 37.2, 'ladrillo', BRICK);
  // parking block
  caja(0.2, 7.2, 0, 8.9, 16.3, 37.2, 'metal', METAL);
  // centre behind the entrance and sales hall
  caja(19.8, 28.2, 0, 8.9, 10.4, 37.2, 'ladrillo', BRICK);
  caja(28.2, 49.6, 0, 8.9, 10.0, 37.2, 'ladrillo', BRICK);
  caja(49.6, 55.1, 0, 8.9, 17.0, 34.3, 'ladrillo', BRICK);
  caja(49.6, 52.1, 0, 8.9, 34.3, 37.2, 'ladrillo', BRICK);
  // wedge up to the oblique facade
  Q(P, 0, L, 0, 8.9, 0, 'liso', 0x2b382c);
  cuad([28.2, 0, 5.1], [28.2, 0, 10.4], [28.2, 8.9, 10.4], [28.2, 8.9, 5.1], 'ladrillo', BRICK);
  cuad(P(L, 0, 0), [49.66, 0, 10.1], [49.66, 8.9, 10.1], P(L, 8.9, 0), 'ladrillo', BRICK);
  cuad(P(0, 8.92, 0), P(L, 8.92, 0), [49.66, 8.92, 10.05], [28.2, 8.92, 10.05], 'concreto', ROOF);

  // roofs
  techo(0.3, 7.2, 16.5, 37.1, 8.93, 'concreto', ROOF);
  techo(7.3, 19.8, 7.2, 37.1, 8.93, 'concreto', ROOF);
  techo(19.8, 49.6, 10.4, 37.1, 8.93, 'concreto', ROOF);
  techo(49.6, 55.0, 17.0, 34.2, 8.93, 'concreto', ROOF);
  techo(49.6, 52.0, 34.2, 37.1, 8.93, 'concreto', ROOF);
  techo(7.3, 19.7, 0.35, 6.95, 6.17, 'concreto', 0xa39a8c);

  // ================= GREEN FASCIA / PARAPET =================
  const fy0 = 8.4, fy1 = 9.5;
  const fo = 0.22;
  Q(P, 0, L, fy0, fy1, fo, 'liso', GREEN);
  Q(P, 0, L, 8.9, fy1, -0.1, 'liso', GREEN2);
  cuad(P(0, fy1, fo), P(L, fy1, fo), P(L, fy1, -0.1), P(0, fy1, -0.1), 'liso', GREEN);
  cuad(P(0, fy0, fo), P(L, fy0, fo), P(L, fy0, 0), P(0, fy0, 0), 'liso', GREEN2);
  cuad(P(0, fy0, fo), P(0, fy0, -0.1), P(0, fy1, -0.1), P(0, fy1, fo), 'liso', GREEN);
  cuad(P(L, fy0, fo), P(L, fy0, -0.1), P(L, fy1, -0.1), P(L, fy1, fo), 'liso', GREEN);
  for (let i = 1; i < 12; i++) Q(P, i * L / 12 - 0.015, i * L / 12 + 0.015, fy0, fy1, fo + 0.015, 'liso', GREEN2);
  // over the entrance recess
  caja(19.8, 28.2, 8.3, 8.9, 6.9, 10.4, 'liso', 0xd8d8d0);
  caja(19.8, 28.2, fy0, fy1, 6.65, 6.95, 'liso', GREEN);
  caja(28.1, 28.35, fy0, fy1, 5.2, 6.95, 'liso', GREEN);
  // set-back upper storey
  caja(7.12, 18.95, fy0, fy1, 6.65, 7.2, 'liso', GREEN);
  caja(7.12, 7.35, fy0, fy1, 7.2, 16.3, 'liso', GREEN);
  // parking block, back and right side
  caja(0.1, 7.35, fy0, fy1, 16.1, 16.5, 'liso', GREEN);
  caja(0.1, 0.35, fy0, fy1, 16.5, 37.3, 'liso', GREEN);
  caja(0.35, 52.2, fy0, fy1, 37.05, 37.3, 'liso', GREEN);
  caja(54.95, 55.2, fy0, fy1, 17.0, 34.4, 'liso', GREEN);
  caja(51.95, 55.0, fy0, fy1, 34.15, 34.4, 'liso', GREEN);
  caja(51.95, 52.2, fy0, fy1, 34.4, 37.1, 'liso', GREEN);

  // floodlights on the fascia
  for (const u of [8.5, 16.5]) {
    const q = P(u, 0, 0);
    caja(q[0] - 0.03, q[0] + 0.03, 9.4, 10.0, q[2] - 0.08, q[2] - 0.02, 'metal', DARK);
    caja(q[0] - 0.18, q[0] + 0.18, 9.9, 10.2, q[2] - 0.2, q[2] + 0.05, 'metal', DARK);
  }

  // ================= LEFT WING =================
  caja(7.14, 19.85, 6.0, 6.2, 0.17, 0.45, 'concreto', 0x7d6a5e);
  // long shop window with heavy dark frame
  ventana('frente', 9.2, 19.5, 1.3, 4.35, 0.25, {vidrio: GLASSD, marco: DARK, grosor: 0.2, saliente: 0.12, nx: 6, ny: 1});
  // merchandise shelves / posters applied to the glazing
  pano('frente', 9.42, 10.72, 1.52, 4.13, 0.17, 'liso', 0xd8322c);
  aviso('frente', 9.47, 10.67, 3.25, 3.95, 0.15, 'HELLO MINISO', {fondo: 0xd8322c, tinta: 0xffffff});
  const W = (u, y, o) => [u, y, 0.25 - o];
  const smile = [[9.65, 2.35], [9.8, 2.05], [10.07, 1.92], [10.34, 2.05], [10.49, 2.35]];
  for (let k = 0; k < 4; k++) seg(W, smile[k][0], smile[k][1], smile[k + 1][0], smile[k + 1][1], 0.11, 0.11, 0xffffff);
  ell(W, 9.82, 2.8, 0.09, 0.09, 0, 0.11, 0xffffff, 3);
  ell(W, 10.32, 2.8, 0.09, 0.09, 0, 0.11, 0xffffff, 3);
  pano('frente', 12.72, 13.05, 1.5, 4.15, 0.16, 'liso', 0xc9c9c4);
  pano('frente', 17.9, 18.15, 1.5, 4.15, 0.16, 'liso', 0xc9c9c4);
  // street name plate
  pano('frente', 7.45, 8.0, 3.55, 3.85, 0.22, 'liso', 0x4c7672);
  // return towards the stairs
  ventana('der', 0.7, 4.2, 1.5, 4.35, 19.8, {vidrio: GLASSD, marco: DARK, grosor: 0.12, saliente: 0.06, nx: 3, ny: 1});
  // terrace glass balustrade
  baranda('frente', 7.3, 18.9, 6.17, 0.4, {alto: 1.1, color: WHITE, vidrio: 0xa9c4c4, cada: 1.15});
  baranda('izq', 0.4, 6.9, 6.17, 7.3, {alto: 1.1, color: WHITE, vidrio: 0xa9c4c4, cada: 1.15});
  baranda('der', 0.4, 4.5, 6.17, 19.7, {alto: 1.1, color: WHITE, vidrio: 0xa9c4c4, cada: 1.15});
  // glazed set-back storey
  ventana('frente', 7.6, 18.7, 6.25, 8.35, 7.0, {vidrio: GLASS, marco: 0xb9bdbb, grosor: 0.08, nx: 9, ny: 2});
  // tall brick pier beside the entrance
  caja(18.9, 19.84, 0, 9.7, 4.5, 10.45, 'ladrillo', 0xa86248);
  caja(18.87, 19.86, 9.7, 9.78, 4.47, 10.45, 'concreto', 0x8a7466);

  // ================= PARKING FRONT =================
  for (let i = 0; i < 14; i++) pano('frente', 0.2, 7.2, 4.15 + i * 0.3, 4.18 + i * 0.3, 16.28, 'metal', 0x9da3a8);
  pano('frente', 0.7, 6.8, 0, 2.6, 16.27, 'liso', 0x1d1e20);
  caja(0.45, 0.7, 0, 2.7, 16.15, 16.3, 'liso', 0xe0a52a);
  caja(6.8, 7.05, 0, 2.7, 16.15, 16.3, 'liso', 0xe0a52a);
  pano('frente', 0.3, 7.1, 2.65, 3.05, 16.22, 'liso', 0xa4cf55);
  aviso('frente', 0.3, 7.1, 3.05, 4.0, 16.22, 'Compra y Recoge', {fondo: 0x2f8fc4, tinta: 0xffffff});
  pano('frente', 1.2, 6.4, 1.1, 1.2, 16.24, 'liso', 0xd04030);

  // ================= ENTRANCE =================
  caja(19.8, 28.2, 0, 1.3, 8.6, 10.4, 'concreto', 0x99938a);
  for (let i = 1; i <= 7; i++)
    caja(19.8, 28.2, 0, 1.3 - 0.1625 * i, 8.6 - 0.25 * i, 8.6 - 0.25 * (i - 1), 'concreto', i % 2 ? 0x8b857c : 0x9b958b);
  const E = (u, y, o) => [u, y, 10.4 - o];
  ventana('frente', 21.2, 27.0, 1.3, 4.35, 10.4, {vidrio: GLASSD, marco: 0xd5d8d6, grosor: 0.1, nx: 5, ny: 1});
  pano('frente', 20.0, 21.0, 1.3, 4.1, 10.36, 'liso', 0x2d78a8);
  pano('frente', 27.2, 28.0, 1.3, 4.1, 10.36, 'liso', 0x23577f);
  aviso('frente', 23.6, 24.6, 1.6, 3.7, 10.3, 'OFERTAS', {fondo: 0xd63a55, tinta: 0xffffff});
  caja(19.84, 28.2, 4.4, 4.62, 10.1, 10.4, 'metal', 0xc8c8c4);
  // bakery mural
  pano('frente', 19.86, 28.18, 4.62, 8.3, 10.37, 'liso', 0x3a281e);
  const pan = [0xa8713c, 0x8a5730, 0xc08a4c, 0x74492a];
  for (let i = 0; i < 12; i++)
    ell(E, 20.8 + (i % 6) * 1.15, 5.5 + Math.floor(i / 6) * 1.6 + (i % 2) * 0.3, 0.62, 0.34, 0.5 - (i % 3) * 0.4, 0.06 + (i % 2) * 0.02, pan[i % 4], 4);
  cuad(E(25.4, 8.2, 0.12), E(27.4, 8.2, 0.12), E(27.4, 6.3, 0.12), E(25.4, 6.3, 0.12), 'liso', 0x5d9a2f);
  cuad(E(25.4, 6.3, 0.12), E(27.4, 6.3, 0.12), E(26.45, 5.2, 0.12), E(26.35, 5.2, 0.12), 'liso', 0x5d9a2f);

  // ================= OBLIQUE FACADE =================
  Q(P, 0, L, 0, 2.3, 0.08, 'ladrillo', BRICK);
  Q(P, 0, L, 2.27, 2.38, 0.12, 'concreto', 0xa08c80);
  cuad(P(0, 2.38, 0), P(L, 2.38, 0), P(L, 2.38, 0.12), P(0, 2.38, 0.12), 'concreto', 0xa08c80);
  Q(P, 0, 0.6, 2.3, fy0, 0.08, 'ladrillo', BRICK);
  // access ramp parapet and handrail against the wall
  cuad(P(0.1, 0, 0.3), P(17, 0, 0.3), P(17, 0.55, 0.3), P(0.1, 1.45, 0.3), 'ladrillo', 0xa9634a);
  cuad(P(0.1, 1.45, 0.3), P(17, 0.55, 0.3), P(17, 0.55, 0.08), P(0.1, 1.45, 0.08), 'concreto', 0xa08c80);
  cuad(P(17, 0, 0.3), P(17, 0, 0.08), P(17, 0.55, 0.08), P(17, 0.55, 0.3), 'ladrillo', BRICK);
  seg(P, 0.1, 1.85, 17, 0.95, 0.06, 0.2, 0xb8bab8);
  for (let i = 0; i <= 8; i++) {
    const u = 0.2 + i * 2.09, yb = 1.45 - 0.9 * (u - 0.1) / 16.9;
    Q(P, u - 0.02, u + 0.02, yb - 0.05, yb + 0.4, 0.2, 'metal', 0xb8bab8);
  }
  // large glazed bay, 3 x 6
  const gu0 = 0.6, gu1 = 5.6, gy0 = 2.38, gy1 = 8.4;
  for (let j = 0; j < 6; j++) for (let i = 0; i < 3; i++) {
    const du = (gu1 - gu0) / 3, dy = (gy1 - gy0) / 6;
    Q(P, gu0 + i * du, gu0 + (i + 1) * du, gy0 + j * dy, gy0 + (j + 1) * dy, 0.03, 'vidrio', j < 2 ? 0x3b4c4e : GLASS);
  }
  for (let i = 0; i <= 3; i++) {
    const u = gu0 + i * (gu1 - gu0) / 3;
    Q(P, u - 0.04, u + 0.04, gy0, gy1, 0.08, 'metal', 0x59605f);
  }
  for (let j = 0; j <= 6; j++) {
    const y = gy0 + j * (gy1 - gy0) / 6;
    Q(P, gu0, gu1, y - 0.05, Math.min(y + 0.05, 8.4), 0.1, 'metal', 0xc9d0cc);
  }

  // ---- fruit mural ----
  const verdes = [0x5f8a4a, 0x86a565, 0x3f6b45, 0xa3b878, 0x4d7d63];
  for (let i = 0; i < 40; i++) {
    const c = i % 10, r = Math.floor(i / 10);
    const u = 6.75 + c * 1.55 + (r % 2) * 0.35, y = 3.35 + r * 1.35;
    ell(P, u, y, 0.85, 0.24, ((i * 7) % 11) * 0.29, 0.03 + (i % 3) * 0.012, verdes[(i * 3) % 5], 4);
  }
  // palm fronds
  const fronda = (u, y, ang, n, len, col) => {
    for (let k = 0; k < n; k++) {
      const a = ang + (k - (n - 1) / 2) * 0.36;
      ell(P, u + Math.cos(a) * len / 2, y + Math.sin(a) * len / 2, len / 2, 0.11, a, 0.075, col, 3);
    }
  };
  fronda(6.9, 7.0, 0.9, 7, 1.3, 0x9dbb62);
  fronda(12.2, 7.0, 1.4, 7, 1.3, 0x7d9a5c);
  fronda(16.2, 2.7, 1.5, 9, 1.6, 0xc9cf80);
  fronda(18.7, 6.9, 1.3, 7, 1.4, 0x7fa85a);
  fronda(12.9, 2.6, 1.6, 7, 1.1, 0x89a86a);
  // pale monstera, bottom left
  for (let k = 0; k < 9; k++) {
    const a = 0.25 + k * 0.62;
    ell(P, 7.0 + Math.cos(a) * 0.6, 3.75 + Math.sin(a) * 0.6, 0.62, 0.24, a, 0.09, 0xb5c9ae, 4);
  }
  // figs
  ell(P, 6.6, 6.05, 0.55, 0.62, 0, 0.1, 0x69475e);
  ell(P, 7.35, 5.45, 0.55, 0.48, 0, 0.12, 0xe3c4b0);
  ell(P, 7.35, 5.45, 0.4, 0.34, 0, 0.14, 0xb9545a);
  // papaya
  ell(P, 9.7, 7.35, 1.6, 0.68, 0.32, 0.1, 0xe39335);
  ell(P, 9.8, 7.4, 1.2, 0.45, 0.32, 0.12, 0xf0b45c);
  ell(P, 9.9, 7.4, 0.75, 0.24, 0.32, 0.14, 0x2e2a20);
  // coconut
  ell(P, 13.5, 7.65, 0.78, 0.6, 0, 0.1, 0x5b4634);
  ell(P, 13.65, 7.68, 0.6, 0.45, 0, 0.12, 0xecebe2);
  // small fig, right of the coconut
  ell(P, 15.2, 7.3, 0.42, 0.38, 0, 0.1, 0x8c4a58);
  ell(P, 15.2, 7.3, 0.27, 0.24, 0, 0.12, 0xd98a80);
  // watermelon
  ell(P, 16.8, 6.3, 1.45, 0.72, 0.3, 0.1, 0x6f9a4c);
  ell(P, 16.8, 6.4, 1.3, 0.58, 0.3, 0.12, 0xc9484a);
  for (let k = 0; k < 5; k++) ell(P, 16.0 + k * 0.4, 6.2 + k * 0.12, 0.07, 0.04, 1, 0.135, 0x2b1a1a, 3);
  // pineapple
  fronda(19.2, 5.0, 1.57, 6, 1.1, 0x6f9a50);
  ell(P, 19.2, 4.3, 0.62, 0.95, 0, 0.1, 0xc99a3a);
  for (let k = 0; k < 4; k++) {
    seg(P, 18.75, 3.8 + k * 0.32, 19.65, 4.05 + k * 0.32, 0.04, 0.12, 0x8a6424);
    seg(P, 18.75, 4.05 + k * 0.32, 19.65, 3.8 + k * 0.32, 0.04, 0.125, 0x8a6424);
  }
  // yellow fruit and flowers
  ell(P, 20.9, 6.3, 0.85, 0.34, 1.2, 0.1, 0xe6cb50);
  ell(P, 20.7, 3.4, 0.9, 0.42, 0.7, 0.1, 0xdfc558);
  ell(P, 10.3, 2.85, 1.3, 0.36, 0.05, 0.1, 0xd9bd4a);
  ell(P, 9.6, 3.35, 1.2, 0.36, -0.2, 0.09, 0xb5506a);
  // grapes
  for (let k = 0; k < 9; k++) ell(P, 14.3 + (k % 3) * 0.32, 2.85 + Math.floor(k / 3) * 0.3, 0.19, 0.19, 0, 0.1, k % 2 ? 0x6d3b4c : 0x84495a, 3);
  for (const f of [[17.6, 2.95], [21.3, 4.7]])
    for (let k = 0; k < 5; k++) ell(P, f[0] + Math.cos(k * 1.257) * 0.22, f[1] + Math.sin(k * 1.257) * 0.22, 0.24, 0.11, k * 1.257, 0.12, 0xf0e29a, 3);
  // location pin
  ell(P, 8.75, 6.0, 1.05, 1.05, 0, 0.17, 0xdcdcd8, 8);
  cuad(P(7.79, 5.6, 0.165), P(9.71, 5.6, 0.165), P(8.79, 3.2, 0.165), P(8.71, 3.2, 0.165), 'liso', 0xdcdcd8);
  ell(P, 8.75, 6.05, 0.66, 0.66, 0, 0.185, 0xe0b040, 7);
  cuad(P(8.8, 5.45, 0.19), P(9.2, 5.57, 0.19), P(9.4, 5.95, 0.19), P(8.9, 5.95, 0.19), 'liso', 0x3f6fae);
  ell(P, 8.75, 6.05, 0.42, 0.42, 0, 0.2, 0xdcdcd8, 6);
  // lettering, with a soft shadow layer
  const lineas = [['Juntos', 6.05], ['construimos', 4.88], ['paIs', 3.7]];
  for (const l of lineas) {
    letras(P, l[0], 10.35, l[1] - 0.05, 0.98, 0.2, 0.24, 0.16, 0x4b5248);
    letras(P, l[0], 10.3, l[1], 0.98, 0.19, 0.24, 0.2, 0xf1f1ec);
  }
  // panel joints
  for (let i = 1; i < 6; i++) Q(P, 5.6 + i * 2.71, 5.615 + i * 2.71, 2.38, 8.4, 0.15, 'liso', 0x3a463a);
  Q(P, 5.56, 5.68, 2.38, 8.4, 0.12, 'metal', DARK);
  Q(P, L - 0.1, L, 2.38, 8.4, 0.12, 'metal', DARK);

  // ================= SIGN TOWER =================
  const tx0 = 48.4, tx1 = 55.3, tz0 = 10.1, tz1 = 17.1;
  caja(tx0, tx1, 0, 2.3, tz0, tz1, 'ladrillo', BRICK);
  caja(tx0, tx1, 2.3, 15.5, tz0, tz1, 'liso', SEAM);
  caja(tx0, tx1, 15.5, 15.6, tz0, tz1, 'metal', 0x3a2b22);
  const tonos = [BROWN, 0x503c2e, 0x463428];
  const paneles = (cara, a0, a1, y0, p, nx, ny) =>
    rejilla(a0, a1, y0, 15.5, nx, ny, (b0, b1, c0, c1, i, j) =>
      pano(cara, b0 + 0.03, b1 - 0.03, c0 + 0.03, c1 - 0.03, p, 'liso', tonos[(i * 2 + j) % 3]), {margenX: 0, margenY: 0});
  paneles('frente', tx0, tx1, 2.35, tz0 - 0.03, 3, 8);
  paneles('der', tz0, tz1, 2.35, tx1 + 0.03, 3, 8);
  paneles('izq', tz0, tz1, 8.93, tx0 - 0.03, 3, 4);
  paneles('fondo', tx0, tx1, 8.93, tz1 + 0.03, 3, 4);
  const T = (u, y, o) => [u, y, tz0 - o];
  ell(T, 52.3, 12.7, 2.32, 1.32, 0, 0.06, 0xd9efc0, 12);
  ell(T, 52.3, 12.7, 2.2, 1.2, 0, 0.09, 0x4fae35, 12);
  letras(T, 'Carulla', 50.62, 12.3, 0.95, 0.15, 0.22, 0.12, 0xffffff);
  letras(T, 'FreshMarket', 49.75, 10.5, 0.7, 0.13, 0.22, 0.08, 0x62c04a);

  // ================= SIDES AND BACK =================
  for (let i = 0; i < 5; i++) {
    const z = 18 + i * 3.8;
    ventana('izq', z, z + 2.4, 6.2, 7.6, 0.2, {vidrio: GLASSD, marco: 0x8d9296, nx: 3, ny: 1, saliente: 0.05});
  }
  for (let i = 0; i < 4; i++) {
    const z = 18.4 + i * 4;
    ventana('der', z, z + 2.6, 6.2, 7.6, 55.1, {vidrio: GLASSD, marco: DARK, nx: 3, ny: 1, saliente: 0.05});
  }
  for (let i = 0; i < 9; i++) {
    const x = 2.2 + i * 5.5;
    ventana('fondo', x, x + 3, 6.0, 7.6, 37.2, {vidrio: GLASSD, marco: DARK, nx: 3, ny: 1, saliente: 0.06});
  }
  pano('fondo', 30, 34, 0, 3.6, 37.23, 'metal', 0x8f9498);
  for (let k = 1; k < 8; k++) pano('fondo', 30, 34, k * 0.45, k * 0.45 + 0.04, 37.25, 'metal', 0x666b6f);
  pano('fondo', 36, 37.1, 0, 2.2, 37.23, 'metal', 0x55595c);

  // ================= ROOF EQUIPMENT =================
  for (let i = 0; i < 4; i++) {
    const x = 23 + i * 6;
    caja(x, x + 3.6, 8.9, 9.2, 17, 25, 'metal', 0xb4b6b4);
    techo(x + 0.15, x + 3.45, 17.15, 24.85, 9.23, 'vidrio', 0x9fb4b8);
  }
  caja(10, 13, 8.9, 10.3, 26, 29, 'metal', 0xa9adae);
  caja(14.5, 17, 8.9, 10.1, 26, 29, 'metal', 0xb5b8b8);
  caja(40, 44, 8.9, 10.4, 29, 32, 'metal', 0xa9adae);
  caja(2, 5.4, 8.9, 10.2, 28, 32, 'concreto', 0xa39d93);
}
