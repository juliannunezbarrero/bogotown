export const medidas = { ancho: 47.7, fondo: 63.6, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 10.2, HB = 9.3, HL = 6.6;
  const BASE = 0xa7b5b1, CLARO = 0xd5dedb, OSC = 0x7b8d89, BLANCO = 0xdfe3e2;
  const NEGRO = 0x18191b, JUNTA = 0x303236, PORTAL = 0x26272b, TECHO = 0x85878a;

  // ---- wall frames: u along the wall, y up, o outwards ----
  const marco = (a, b, s) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
    const nx = s * dz, nz = -s * dx;
    return { L: L, P: (u, y, o) => [a[0] + dx * u + nx * o, y, a[1] + dz * u + nz * o] };
  };
  const q = (F, u0, u1, y0, y1, o, m, c) =>
    cuad(F.P(u0, y0, o), F.P(u1, y0, o), F.P(u1, y1, o), F.P(u0, y1, o), m, c);
  // extruded parallelogram: b = left edge at the bottom, t = left edge at the top
  const par = (F, b, t, w, y0, y1, o0, o1, m, c) => {
    const A = F.P(b, y0, o1), B = F.P(b + w, y0, o1), C = F.P(t + w, y1, o1), D = F.P(t, y1, o1);
    const a = F.P(b, y0, o0), e = F.P(b + w, y0, o0), g = F.P(t + w, y1, o0), d = F.P(t, y1, o0);
    cuad(A, B, C, D, m, c);
    cuad(a, A, D, d, m, c);
    cuad(B, e, g, C, m, c);
    cuad(D, C, g, d, m, c);
    cuad(a, e, B, A, m, c);
  };
  const bo = (F, u0, u1, y0, y1, o0, o1, m, c) => par(F, u0, u0, u1 - u0, y0, y1, o0, o1, m, c);
  const seg = (F, u0, y0, u1, y1, w, o, c) => {
    const L = Math.hypot(u1 - u0, y1 - y0), ex = (u1 - u0) / L * w / 2, ey = (y1 - y0) / L * w / 2;
    const a = u0 - ex, b = y0 - ey, d = u1 + ex, e = y1 + ey;
    cuad(F.P(a - ey, b + ex, o), F.P(a + ey, b - ex, o), F.P(d + ey, e - ex, o), F.P(d - ey, e + ex, o), 'liso', c);
  };

  // ---- small stroke font for lettering on the oblique walls ----
  const O = [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]];
  const letras = {
    m: [[0,0,0,1],[0,1,1,1],[0.5,0,0.5,1],[1,0,1,1]],
    e: [[0,0,0,1],[0,1,1,1],[1,1,1,0.5],[0,0.5,1,0.5],[0,0,1,0]],
    r: [[0,0,0,1],[0,1,0.9,1]],
    k: [[1,0,0.1,0.5],[0.1,0.5,1,1]],
    a: [[0,1,1,1],[1,1,1,0],[0,0,1,0],[0,0,0,0.5],[0,0.5,1,0.5]],
    d: O, o: O, O: O,
    C: [[0,0,0,1],[0,1,1,1],[0,0,1,0]],
    l: [[0.5,0,0.5,1.4]],
    s: [[0,0,1,0],[1,0,1,0.5],[0,0.5,1,0.5],[0,0.5,0,1],[0,1,1,1]],
    u: [[0,0,0,1],[0,0,1,0],[1,0,1,1]],
    b: [[0,0,0,1.4],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    D: [[1,0,1,1.4],[0,1,1,1],[0,1,0,0],[1,0,0,0]],
    i: [[0.5,0,0.5,1]], I: [[0.5,0,0.5,1]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,0.5],[0,0.5,1,0.5],[0.4,0.5,1,0]],
    T: [[0,1,1,1],[0.5,0,0.5,1]],
    H: [[0,0,0,1],[1,0,1,1],[0,0.5,1,0.5]],
    P: [[0,0,0,1],[0,1,1,1],[1,1,1,0.5],[0,0.5,1,0.5]]
  };
  const texto = (F, t, u, y, w, h, paso, g, o, c) => {
    for (let i = 0; i < t.length; i++) {
      const L = letras[t[i]];
      if (!L) continue;
      for (const s of L) seg(F, u + i * paso + s[0] * w, y + s[1] * h, u + i * paso + s[2] * w, y + s[3] * h, g, o, c);
    }
  };

  // ---- ribbed U-glass cladding ----
  const muro = (F, u0, u1, y0, y1) => {
    q(F, u0, u1, y0, y1, 0, 'liso', BASE);
    const n = Math.max(1, Math.round((u1 - u0) / 0.29)), s = (u1 - u0) / n;
    for (let i = 0; i < n; i++) {
      const a = u0 + i * s;
      q(F, a + 0.02, a + 0.08 + (i % 3) * 0.02, y0, y1, 0.03, 'liso', i % 4 === 1 ? 0xc3cfcb : CLARO);
      q(F, a + 0.17, a + 0.22 + (i % 2) * 0.02, y0, y1, 0.02, 'liso', i % 5 === 2 ? 0x687a76 : OSC);
    }
  };
  const linea = (F, u0, u1, y) => bo(F, u0, u1, y - 0.045, y + 0.045, 0, 0.08, 'metal', BLANCO);

  // ---- frames of the glazed block ----
  const FR = marco([0, 0], [27.9, 0], 1);
  const IZ = marco([0.15, 0], [0.75, 11.4], -1);
  const DE = marco([27.57, 0], [47.37, 44.9], 1);
  const X0 = 0.15, XP = 14.5, X1 = 27.57, UD = 5.2, LI = IZ.L;

  // main facade cladding
  muro(FR, X0, XP, 0, 5.2);
  muro(FR, X0, 2.0, 5.2, 7.6);
  muro(FR, 6.4, XP, 5.2, 7.6);
  muro(FR, X0, X1, 7.6, H);
  for (const y of [2.97, 4.15, 5.17, 7.65]) linea(FR, X0, XP, y);
  bo(FR, X0, XP, 0, 0.12, 0, 0.06, 'metal', BLANCO);

  // left side cladding, with the car park entrance and the open terrace
  muro(IZ, 0, 5.6, 0, 2.97);
  muro(IZ, 11.1, LI, 0, 2.97);
  muro(IZ, 0, LI, 2.97, 5.2);
  muro(IZ, 0, 1.8, 5.2, 7.6);
  muro(IZ, 9.7, LI, 5.2, 7.6);
  muro(IZ, 0, LI, 7.6, H);
  for (const y of [2.97, 4.15, 5.17, 7.65]) linea(IZ, 0, LI, y);

  // right side glazed return
  muro(DE, 0, UD, 0, H);
  for (const y of [2.97, 4.15, 5.17, 7.65]) linea(DE, 0, UD, y);
  bo(DE, UD - 0.1, UD, 0, H, -0.2, 0.08, 'metal', BLANCO);

  // corner trims and roof coping
  bo(FR, X0, X0 + 0.08, 0, H, 0, 0.07, 'metal', BLANCO);
  bo(DE, 0, 0.08, 0, H, 0, 0.07, 'metal', BLANCO);
  bo(FR, X0, X1, H - 0.1, H + 0.04, -0.25, 0.12, 'metal', BLANCO);
  bo(IZ, 0, LI, H - 0.1, H + 0.04, -0.25, 0.1, 'metal', BLANCO);
  bo(DE, 0, UD, H - 0.1, H + 0.04, -0.25, 0.12, 'metal', BLANCO);

  // back wall and roof of the glazed block
  const A0 = [0.75, 11.4], A1 = DE.P(UD, 0, 0);
  const TR = marco(A0, [A1[0], A1[2]], -1);
  q(TR, 0, TR.L, 0, H, 0, 'liso', 0x8d9896);
  cuad([X0, 9.85, 0], [X1, 9.85, 0], [A1[0], 9.85, A1[2]], [A0[0], 9.85, A0[1]], 'concreto', TECHO);

  // terrace recess (open corner on the upper floor)
  const GR = 0x3a3c41;
  cuad([0.2, 5.2, 0], [7, 5.2, 0], [7, 5.2, 10], [0.7, 5.2, 10], 'concreto', 0x77797b);
  cuad([0.2, 7.6, 0], [7, 7.6, 0], [7, 7.6, 10], [0.7, 7.6, 10], 'liso', 0x55585c);
  caja(3.4, 7, 5.2, 7.6, 2, 10, 'liso', GR);
  cuad([7, 5.2, 0], [7, 5.2, 2], [7, 7.6, 2], [7, 7.6, 0], 'liso', GR);
  cuad([0.7, 5.2, 9.9], [3.4, 5.2, 9.9], [3.4, 7.6, 9.9], [0.7, 7.6, 9.9], 'liso', GR);
  aviso('izq', 2.2, 9.7, 5.75, 6.5, 3.36, 'EXÁMENES MÉDICOS PARA SU PASE', { fondo: 0x1f2f78, tinta: 0xffffff });
  aviso('frente', 3.5, 6.9, 5.65, 6.3, 1.96, 'PARA SU PASE', { fondo: 0x1f2f78, tinta: 0xffffff });
  ventana('izq', 2.3, 9.6, 6.65, 7.5, 3.4, { vidrio: 0x8b9ba3, marco: 0xc9cdce, nx: 6 });
  for (const u of [2.0, 6.32]) bo(FR, u, u + 0.08, 5.2, 7.6, -0.2, 0.07, 'metal', BLANCO);
  for (const u of [1.8, 9.62]) bo(IZ, u, u + 0.08, 5.2, 7.6, -0.2, 0.07, 'metal', BLANCO);

  // car park entrance
  q(IZ, 5.6, 11.1, 0, 2.97, -2.2, 'liso', 0x141517);
  for (const u of [5.6, 11.1]) cuad(IZ.P(u, 0, 0), IZ.P(u, 0, -2.2), IZ.P(u, 2.97, -2.2), IZ.P(u, 2.97, 0), 'liso', 0x232427);
  cuad(IZ.P(5.6, 2.96, 0), IZ.P(11.1, 2.96, 0), IZ.P(11.1, 2.96, -2.2), IZ.P(5.6, 2.96, -2.2), 'liso', 0x232427);
  bo(IZ, 5.6, 11.1, 2.55, 2.93, -0.15, 0.03, 'liso', 0x202124);
  aviso('izq', 7.2, 10.8, 2.6, 2.9, 0.42, 'PARQUEADERO', { fondo: 0x202124, tinta: 0xe2d21f });
  bo(IZ, 5.5, 5.62, 0, 2.97, -0.1, 0.06, 'metal', 0x2a2b2e);

  // ---- NPM / NORTH POINT / MALL lettering ----
  const logo = (F, u, c4, c5) => {
    const W = 0xf4f4f2, a = 5.7, b = 7.55, z = 0.2;
    par(F, u, u, 0.36, a, b, 0, z, 'liso', W);
    par(F, u + 0.76, u + 0.76, 0.36, a, b, 0, z, 'liso', W);
    par(F, u + 0.76, u, 0.36, a, b, 0, z - 0.01, 'liso', W);
    par(F, u + 1.4, u + 1.4, 0.36, a, b, 0, z, 'liso', W);
    bo(F, u + 1.76, u + 2.1, 7.22, b, 0, z, 'liso', W);
    bo(F, u + 1.76, u + 2.1, 6.35, 6.68, 0, z, 'liso', W);
    bo(F, u + 2.08, u + 2.44, 6.35, b, 0, z - 0.01, 'liso', W);
    par(F, u + 2.6, u + 2.6, 0.36, a, b, 0, z - 0.02, 'liso', 0xb8432a);
    par(F, u + 3.12, u + 2.6, 0.36, a, b, 0, z, 'liso', 0xe0592f);
    par(F, u + 3.12, u + 3.64, 0.36, a, b, 0, z - 0.01, 'liso', c4);
    par(F, u + 3.64, u + 3.64, 0.36, a, b, 0, z - 0.03, 'liso', c5);
    texto(F, 'NORTH POINT', u + 0.06, 5.33, 0.17, 0.2, 0.37, 0.045, 0.1, 0x3b4242);
    const c = 4.36, d = 5.04;
    const s = (p, r, w, y0, y1, o) => par(F, u + p, u + r, w, y0, y1, 0, o, 'liso', W);
    s(0, 0, 0.14, c, d, 0.15); s(0.44, 0.44, 0.14, c, d, 0.15);
    s(0.22, 0, 0.14, c + 0.15, d, 0.14); s(0.22, 0.44, 0.14, c + 0.15, d, 0.13);
    s(1.4, 1.59, 0.14, c, d, 0.15); s(1.78, 1.59, 0.14, c, d, 0.14);
    s(1.55, 1.55, 0.24, c + 0.17, c + 0.29, 0.13);
    for (const p of [2.6, 3.62]) {
      s(p, p, 0.14, c, d, 0.15);
      s(p + 0.14, p + 0.14, 0.24, c, c + 0.13, 0.15);
    }
  };
  logo(FR, 8.45, 0x4a3c32, 0x2f5a48);
  logo(DE, 0.6, 0x2e6f78, 0x4b9a9c);

  // service door on the right return
  q(DE, 1.0, 2.5, 0, 2.3, 0.05, 'vidrio', 0x9fb0ae);
  for (const u of [1.0, 1.71, 2.42]) bo(DE, u, u + 0.08, 0, 2.3, 0, 0.1, 'metal', 0xf0f2f1);
  bo(DE, 0.95, 2.55, 2.3, 2.42, 0, 0.1, 'metal', 0xf0f2f1);

  // ---- black portal ----
  const G0 = 15.4, G1 = 26.97, NB = 10, B = (G1 - G0) / NB;
  caja(XP, G0, 0, 8.25, -0.4, 0.4, 'liso', PORTAL);
  caja(G1, X1, 0, 8.25, -0.4, 0.4, 'liso', PORTAL);
  caja(G0, G1, 7.75, 8.25, -0.4, 0.4, 'liso', PORTAL);
  for (const y of [1.6, 3.2, 4.8, 6.4]) {
    pano('frente', XP, G0, y, y + 0.03, -0.41, 'liso', 0x3d3f44);
    pano('frente', G1, X1, y, y + 0.03, -0.41, 'liso', 0x3d3f44);
  }
  for (let i = 1; i < 11; i++) pano('frente', XP + i * 1.19, XP + i * 1.19 + 0.03, 7.75, 8.25, -0.41, 'liso', 0x3d3f44);

  const E0 = G0 + 3 * B, E1 = G0 + 6 * B;
  pano('frente', G0, G1, 3.2, 7.75, 0.2, 'liso', 0x34383b);
  pano('frente', G0, E0, 0, 3.2, 0.2, 'liso', 0x25292b);
  pano('frente', E1, G1, 0, 3.2, 0.2, 'liso', 0x25292b);
  const MA = 0xd4d8d8;
  const marcas = ['NPM', 'VILECAR', 'TRÁMITES', 'VIACOL', 'BMSYSTEM', 'RENOVACIÓN', 'RELX', 'MUNDO', 'COLSUBSIDIO', 'RENAULT'];
  const tintas = [0xffffff, 0xd9c645, 0xe8e8e8, 0xdfe6ea, 0xf0b428, 0xd7dd3a, 0xffffff, 0xd6e234, 0xe8e8e8, 0xf0d070];
  for (let i = 0; i < NB; i++) {
    const a = G0 + i * B, b = a + B;
    ventana('frente', a, b, 5.55, 7.75, 0.1, { vidrio: i % 3 === 1 ? 0xa3b4bc : 0x93a6b0, marco: MA, grosor: 0.05 });
    aviso('frente', a + 0.03, b - 0.03, 3.25, 4.27, 0.06, marcas[i], { fondo: 0x1c1d20, tinta: tintas[i] });
    if (i < 3 || i > 5) {
      ventana('frente', a, b, 1.05, 3.2, 0.1, { vidrio: 0x5f7074, marco: MA, grosor: 0.06 });
      ventana('frente', a, b, 0, 1.05, 0.1, { vidrio: 0x4b585c, marco: MA, grosor: 0.06 });
    }
    caja(b - 0.025, b + 0.025, 3.2, 5.55, 0.02, 0.2, 'metal', MA);
  }
  // louvre band
  pano('frente', G0, G1, 4.3, 5.55, 0.12, 'metal', 0xb4b9ba);
  for (let k = 0; k < 10; k++) caja(G0, G1, 4.36 + k * 0.12, 4.41 + k * 0.12, 0.06, 0.13, 'metal', 0xd2d6d6);
  caja(G0, G1, 4.26, 4.33, 0, 0.2, 'metal', MA);
  caja(G0, G1, 3.17, 3.25, 0, 0.2, 'metal', MA);
  pano('frente', G0, G1, 3.2, 4.3, 0.1, 'liso', 0x1c1d20);

  // recessed entrance with escalator
  pano('frente', E0, E1, 0, 3.2, 2.5, 'liso', 0x3b4043);
  ventana('frente', E0 + 1.8, E1, 0, 2.6, 2.45, { vidrio: 0x7d8d92, marco: MA, nx: 2 });
  for (const x of [E0, E1]) cuad([x, 0, 0.1], [x, 0, 2.5], [x, 3.2, 2.5], [x, 3.2, 0.1], 'vidrio', 0x647478);
  cuad([E0, 3.19, 0.1], [E1, 3.19, 0.1], [E1, 3.19, 2.5], [E0, 3.19, 2.5], 'liso', 0xc4c6c5);
  aviso('frente', E0 + 1.2, E1 - 0.1, 2.68, 3.12, 2.4, 'El Chocolo', { fondo: 0xc0302b, tinta: 0xffffff });
  for (const z of [1.3, 2.2]) {
    cuad([E0, 2.3, z], [E0 + 2.3, 0, z], [E0 + 2.7, 0.55, z], [E0, 3.15, z], 'liso', 0x202326);
    cuad([E0, 3.1, z - 0.02], [E0 + 2.7, 0.5, z - 0.02], [E0 + 2.7, 0.6, z - 0.02], [E0, 3.19, z - 0.02], 'metal', 0x9aa0a2);
  }
  cuad([E0, 2.6, 1.3], [E0 + 2.5, 0.1, 1.3], [E0 + 2.5, 0.1, 2.2], [E0, 2.6, 2.2], 'metal', 0x55595c);
  for (const x of [E0, E1]) caja(x - 0.05, x + 0.05, 0, 3.2, 0.02, 0.2, 'metal', MA);

  // ---- long black tiled wall on the right street ----
  const OB = -0.15, UF = 49;
  q(DE, UD, UF, 0, HB, OB, 'liso', NEGRO);
  const filas = 15, hf = HB / filas, tw = 1.35;
  for (let j = 0; j < filas; j++) {
    if (j) q(DE, UD, UF, j * hf - 0.012, j * hf + 0.012, OB + 0.02, 'liso', JUNTA);
    let k = 0;
    for (let u = UD + (j % 2 ? tw / 2 : tw); u < UF - 0.1; u += tw) {
      q(DE, u - 0.012, u + 0.012, j * hf, (j + 1) * hf, OB + 0.02, 'liso', JUNTA);
      if ((k * 7 + j * 5) % 23 === 0 && u + tw < UF) q(DE, u + 0.02, u + tw - 0.02, j * hf + 0.02, (j + 1) * hf - 0.02, OB + 0.015, 'liso', 0x24262a);
      k++;
    }
  }
  bo(DE, UD, UF, HB - 0.06, HB + 0.06, OB - 0.25, OB + 0.06, 'liso', 0x2b2c30);

  // mercado Colsubsidio sign
  bo(DE, 5.6, 10.1, 4.6, 8.95, OB, 0.1, 'liso', 0x222329);
  texto(DE, 'merkaDO'.replace('D', 'd'), 6.0, 7.0, 0.36, 0.44, 0.54, 0.12, 0.13, 0xffffff);
  texto(DE, 'ColsubsiDio', 7.75, 6.5, 0.11, 0.16, 0.18, 0.045, 0.13, 0xffffff);
  for (const u of [6.2, 7.4, 8.6, 9.7]) bo(DE, u, u + 0.06, 8.95, 9.2, OB, 0.08, 'metal', 0xb8bbbd);

  // ---- rear volumes following the lot ----
  const pts = [[0.8, 11.4], [8.15, 18.2], [10.35, 23.4], [10.95, 27.4], [10.85, 29.9], [8.05, 35.3], [5.55, 38.5], [1.35, 41.5], [1.25, 44.2]];
  const S0 = [18, 7.44], S1 = [28, 58.15];
  const sx = z => S0[0] + (S1[0] - S0[0]) * (z - S0[1]) / (S1[1] - S0[1]);
  const negro = (a, b, h, s) => {
    const F = marco(a, b, s);
    q(F, 0, F.L, 0, h, 0, 'liso', NEGRO);
    const n = Math.round(h / 0.62);
    for (let j = 1; j < n; j++) q(F, 0, F.L, j * h / n - 0.012, j * h / n + 0.012, 0.02, 'liso', JUNTA);
    const m = Math.max(1, Math.round(F.L / 1.35));
    for (let i = 1; i < m; i++) q(F, i * F.L / m - 0.012, i * F.L / m + 0.012, 0, h, 0.02, 'liso', JUNTA);
    bo(F, 0, F.L, h - 0.06, h + 0.06, -0.2, 0.05, 'liso', 0x2b2c30);
    return F;
  };
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], F = negro(a, b, HL, -1);
    cuad([a[0], 6.3, a[1]], [sx(a[1]), 6.3, a[1]], [sx(b[1]), 6.3, b[1]], [b[0], 6.3, b[1]], 'concreto', TECHO);
    if (i === 1) { // side entrance in the curved wall
      q(F, 1.4, 4.2, 0, 2.6, 0.04, 'vidrio', 0x6d7b7c);
      for (const u of [1.4, 2.76, 4.12]) bo(F, u, u + 0.08, 0, 2.6, 0, 0.09, 'metal', 0xb9bdbe);
      bo(F, 1.2, 4.4, 2.6, 2.95, 0, 0.12, 'liso', 0xd8cf9a);
    }
  }
  cuad([A0[0], 6.3, A0[1]], [S0[0], 6.3, S0[1]], [sx(11.4), 6.3, 11.4], [9, 6.3, 11.4], 'concreto', TECHO);
  const U = [1.25, 44.2], K = [37.8, 63.25], R3 = DE.P(UF, 0, OB), RE = [R3[0], R3[2]];
  cuad([U[0], 6.3, U[1]], [sx(44.2), 6.3, 44.2], [S1[0], 6.3, S1[1]], [14.6, 6.3, 51.15], 'concreto', TECHO);
  negro(U, S1, HL, -1);
  negro(S1, K, HB, -1);
  negro(K, RE, HB, -1);
  const FS = marco(S0, S1, -1);
  q(FS, 0, FS.L, 6.2, HB, 0, 'liso', 0x3a3c3f);
  bo(FS, 0, FS.L, HB - 0.06, HB + 0.06, -0.2, 0.04, 'liso', 0x2b2c30);
  const R0 = DE.P(UD, 0, OB);
  cuad([S0[0], 9, S0[1]], [R0[0], 9, R0[2]], [RE[0], 9, RE[1]], [sx(RE[1]), 9, RE[1]], 'concreto', TECHO);
  cuad([sx(RE[1]), 9, RE[1]], [RE[0], 9, RE[1]], [K[0], 9, K[1]], [S1[0], 9, S1[1]], 'concreto', TECHO);

  // ---- roof: white lift tower, grey annex, plant ----
  caja(21, 25.4, 8.9, 14.2, 14, 18.5, 'liso', 0xe9eaea);
  caja(25.4, 27.8, 8.9, 13.1, 14.8, 18.5, 'liso', 0x4b4d52);
  pano('frente', 25.7, 27.5, 9.1, 11.2, 14.77, 'metal', 0x7c8084);
  for (let i = 0; i < 4; i++) {
    const z = 25 + i * 6;
    caja(27 + i * 1.6, 29.6 + i * 1.6, 8.9, 10.1, z, z + 1.8, 'metal', 0xb1b5b6);
    caja(27.5 + i * 1.6, 29.1 + i * 1.6, 10.1, 10.25, z + 0.3, z + 1.5, 'metal', 0x6f7476);
    techo(33 + i * 1.6, 36 + i * 1.6, z, z + 1.6, 9.06, 'vidrio', 0x9fb4bd);
  }
  for (let i = 0; i < 3; i++) caja(14 + i * 2.6, 15.8 + i * 2.6, 6.2, 7.3, 36 + i * 3, 37.6 + i * 3, 'metal', 0xa9adae);
}
