export const medidas = { ancho: 15.0, fondo: 20.6, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeceef0, AZUL = 0x1658b8, AZUL2 = 0x12479c, GRIS = 0x9b9fa6, CLARO = 0xd3d6d9;
  const JUNTA = 0x7fa6de, VID = 0x33424a, MARCO = 0x6d7276, PIEDRA = 0x33363a, CROMO = 0xe4e8ec, ORO = 0xd19a2e;
  const S = Math.SQRT1_2;
  const XI = 1.9, ZF = 2.0, XD = 14.9, ZB = 20.5;
  const AX = 1.9, AZ = 6.6, BX = 6.5, CX = 7.5, FZ = 7.6;
  const W = 4.6 / S;

  // ---------- Wings ----------
  const cuerpos = [[CX, XD, ZF, ZB], [XI, CX, FZ, ZB]];
  for (const [x0, x1, z0, z1] of cuerpos) {
    caja(x0, x1, 0, 5.3, z0, z1, 'liso', BLANCO);
    caja(x0, x1, 5.3, 6.9, z0, z1, 'liso', GRIS);
    techo(x0, x1, z0, z1, 6.92, 'concreto', 0x8b8d8c);
  }
  // parapets
  caja(CX, XD, 6.9, 7.3, ZF, ZF + 0.2, 'liso', GRIS);
  caja(XI, XI + 0.2, 6.9, 7.3, FZ, ZB, 'liso', GRIS);
  caja(XD - 0.2, XD, 6.9, 7.3, ZF + 0.2, ZB, 'concreto', GRIS);
  caja(XI + 0.2, XD - 0.2, 6.9, 7.3, ZB - 0.2, ZB, 'concreto', GRIS);
  // blue stripe
  caja(CX, XD, 5.25, 5.48, ZF - 0.06, ZF + 0.02, 'liso', AZUL);
  caja(XI - 0.06, XI + 0.02, 5.25, 5.48, FZ, ZB, 'liso', AZUL);
  // fascia panel joints
  pano('frente', CX, XD, 6.36, 6.38, ZF - 0.012, 'liso', 0x7f838a);
  pano('izq', FZ, ZB, 6.36, 6.38, XI - 0.012, 'liso', 0x7f838a);
  for (let x = 9.35; x < 14.5; x += 1.85) pano('frente', x, x + 0.02, 5.48, 7.3, ZF - 0.012, 'liso', 0x7f838a);
  for (let z = 9.8; z < 20; z += 2.15) pano('izq', z, z + 0.02, 5.48, 7.3, XI - 0.012, 'liso', 0x7f838a);
  // white wall joints
  for (let y = 1.2; y < 5; y += 0.8) pano('frente', CX, 9.2, y, y + 0.015, ZF - 0.012, 'liso', 0xc9ccd0);

  // ---------- Right wing showroom (main street) ----------
  const bf = [[9.3, 11.05], [11.35, 13.1], [13.4, 14.8]];
  bf.forEach(([a, b], i) => {
    ventana('frente', a, b, 0.55, 5.2, ZF, {vidrio: VID, marco: MARCO, nx: i === 1 ? 2 : 1, ny: 1, grosor: 0.06});
    if (i < 2) caja(b, b + 0.3, 0.55, 5.25, ZF - 0.08, ZF + 0.02, 'concreto', 0x9a9890);
  });
  caja(9.2, XD, 0.43, 0.55, ZF - 0.08, ZF + 0.02, 'liso', CLARO);
  for (const [a, b] of [[9.75, 10.75], [13.65, 14.6]]) {
    const p = ZF - 0.045, m = (a + b) / 2;
    pano('frente', a, b, 1.95, 5.1, p, 'liso', 0x1d3f9e);
    cuad([a, 1.95, p], [m, 1.6, p], [b, 1.95, p], [m, 1.96, p], 'liso', 0x1d3f9e);
    pano('frente', a, b, 4.75, 5.1, p - 0.008, 'liso', 0x14182c);
    aviso('frente', a + 0.05, b - 0.05, 3.95, 4.25, p - 0.012, 'COMPRA TU', {fondo: 0x1d3f9e, tinta: 0xf08a3c});
    aviso('frente', a + 0.05, b - 0.05, 3.65, 3.95, p - 0.012, 'CHEVROLET', {fondo: 0x1d3f9e, tinta: 0xf08a3c});
    aviso('frente', a + 0.05, b - 0.05, 3.1, 3.35, p - 0.012, 'ESTÉREO PICNIC', {fondo: 0x1d3f9e, tinta: 0xffffff});
    aviso('frente', a + 0.05, b - 0.05, 2.4, 2.65, p - 0.012, '¡VIVE LA GRAN', {fondo: 0x1d3f9e, tinta: 0xffffff});
    aviso('frente', a + 0.05, b - 0.05, 2.15, 2.4, p - 0.012, 'EXPERIENCIA!', {fondo: 0x1d3f9e, tinta: 0xffffff});
  }
  aviso('frente', 11.4, 14.6, 5.75, 6.3, ZF - 0.03, 'CONTINAUTOS', {fondo: GRIS, tinta: 0x1b4fa8});

  // ---------- Left wing showroom ----------
  for (let i = 0; i < 4; i++) {
    const a = 7.85 + i * 2.2;
    ventana('izq', a, a + 1.92, 0.55, 5.2, XI, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.06});
    caja(XI - 0.08, XI + 0.02, 0.55, 5.25, a + 1.92, a + 2.2, 'concreto', 0x9a9890);
  }
  caja(XI - 0.08, XI + 0.02, 0.43, 0.55, FZ, 16.65, 'liso', CLARO);
  aviso('izq', 8.1, 11.7, 5.75, 6.3, XI - 0.03, 'CONTINAUTOS', {fondo: GRIS, tinta: 0x1b4fa8});
  // dark stone end
  caja(XI - 0.05, XI + 0.02, 0, 5.25, 16.65, ZB, 'concreto', PIEDRA);
  for (let y = 0.6; y < 5.2; y += 0.6) pano('izq', 16.65, ZB, y, y + 0.02, XI - 0.06, 'liso', 0x202225);
  ventana('izq', 18.4, 19.4, 0.05, 2.5, XI - 0.05, {vidrio: 0x2a3338, marco: 0x4b4f52, saliente: 0.03});

  // ---------- Right party wall and back ----------
  pano('der', ZF + 0.1, ZB, 0, 6.9, XD + 0.015, 'concreto', 0xb4b3ae);
  pano('fondo', XI, XD, 0, 6.9, ZB + 0.015, 'concreto', 0xb9b8b2);
  for (let i = 0; i < 4; i++) {
    const a = 3 + i * 3;
    ventana('fondo', a, a + 1.6, 3.6, 4.7, ZB + 0.015, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  }
  pano('fondo', 6.2, 7.3, 0, 2.3, ZB + 0.03, 'metal', 0x6d7276);

  // ---------- Diagonal corner portal ----------
  // t: left to right along the portal, o: distance in front of its plane
  const P = (t, y, o) => [AX + (t - o) * S, y, AZ - (t + o) * S];
  const dq = (t0, t1, y0, y1, o, m, c) => cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
  // extruded quadrilateral given by 4 [t, y] points
  const prisma = (q, o0, o1, m, c) => {
    const f = q.map(k => P(k[0], k[1], o1)), g = q.map(k => P(k[0], k[1], o0));
    cuad(f[0], f[1], f[2], f[3], m, c);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; cuad(g[i], g[j], f[j], f[i], m, c); }
  };
  const bd = (t0, t1, y0, y1, o0, o1, m, c) => prisma([[t0, y0], [t1, y0], [t1, y1], [t0, y1]], o0, o1, m, c);

  const r0 = 1.05, r1 = 5.25, rt = 4.55, rec = -0.6;
  const bandas = [[0, 0.5, BLANCO], [0.5, 6.8, AZUL], [6.8, 7.5, GRIS], [7.5, 8.0, CLARO]];
  for (const [y0, y1, c] of bandas) {
    pano('frente', BX, CX, y0, y1, ZF, 'liso', c);
    pano('izq', AZ, FZ, y0, y1, XI, 'liso', c);
    if (y1 <= 6.8) {
      dq(0, r0, y0, y1, 0, 'liso', c);
      dq(r1, W, y0, y1, 0, 'liso', c);
    } else dq(0, W, y0, y1, 0, 'liso', c);
  }
  dq(r0, r1, rt, 6.8, 0, 'liso', AZUL);
  // backs above the wing roofs
  pano('der', ZF, FZ, 5.3, 8, CX, 'liso', CLARO);
  pano('fondo', XI, CX, 5.3, 8, FZ, 'liso', CLARO);
  // roof
  cuad([AX, 8, AZ], [BX, 8, ZF], [CX, 8, ZF], [CX, 8, FZ], 'concreto', 0xa9abab);
  cuad([AX, 8, AZ], [(AX + CX) / 2, 8, (AZ + FZ) / 2], [CX, 8, FZ], [AX, 8, FZ], 'concreto', 0xa9abab);

  // blue cladding joints
  for (let y = 1.7; y < 6.7; y += 1.2) {
    pano('frente', BX + 0.02, CX, y, y + 0.025, ZF - 0.012, 'liso', JUNTA);
    pano('izq', AZ + 0.02, FZ, y, y + 0.025, XI - 0.012, 'liso', JUNTA);
    if (y < rt) {
      dq(0.03, r0, y, y + 0.025, 0.012, 'liso', JUNTA);
      dq(r1, W - 0.03, y, y + 0.025, 0.012, 'liso', JUNTA);
    } else dq(0.03, W - 0.03, y, y + 0.025, 0.012, 'liso', JUNTA);
  }
  for (const t of [1.05, 2.45, 3.85, 5.25]) dq(t, t + 0.025, rt, 6.8, 0.012, 'liso', JUNTA);

  // recessed entrance
  dq(r0, r1, 0, rt, rec, 'liso', BLANCO);
  for (const t of [r0, r1]) cuad(P(t, 0, 0), P(t, 0, rec), P(t, rt, rec), P(t, rt, 0), 'liso', BLANCO);
  cuad(P(r0, rt, 0), P(r1, rt, 0), P(r1, rt, rec), P(r0, rt, rec), 'liso', BLANCO);
  // grey surround
  bd(r0 - 0.05, r0 + 0.3, 0.3, rt + 0.05, 0, 0.16, 'metal', 0xb3b7bb);
  bd(r1 - 0.3, r1 + 0.05, 0.3, rt + 0.05, 0, 0.16, 'metal', 0xb3b7bb);
  bd(r0 + 0.3, r1 - 0.3, rt - 0.3, rt + 0.05, 0, 0.16, 'metal', 0xb3b7bb);
  // canopy
  bd(r0 + 0.3, r1 - 0.3, 3.35, 3.62, rec, 1.1, 'liso', AZUL);
  bd(r0 + 0.34, r1 - 0.34, 3.27, 3.35, rec, 1.05, 'liso', BLANCO);
  // glazed doors
  const g0 = 2.0, g1 = 4.3;
  dq(g0, g1, 0.3, 3.1, rec + 0.03, 'vidrio', 0x3b4c50);
  for (let i = 0; i <= 4; i++) {
    const t = g0 + (g1 - g0) * i / 4;
    bd(t - 0.03, t + 0.03, 0.3, 3.1, rec, rec + 0.08, 'metal', 0x9aa0a4);
  }
  for (const y of [0.3, 2.45, 3.05]) bd(g0, g1, y, y + 0.06, rec, rec + 0.08, 'metal', 0x9aa0a4);

  // Chevrolet bow tie
  const lx = 0.82, ly = 5.72;
  const corbata = (e, o1, c) => {
    prisma([[lx - 0.55 - e, ly - 0.12 - e], [lx + 0.47 + e, ly - 0.12 - e], [lx + 0.55 + e, ly + 0.12 + e], [lx - 0.47 - e, ly + 0.12 + e]], 0, o1, 'metal', c);
    prisma([[lx - 0.27 - e, ly - 0.23 - e], [lx + 0.19 + e, ly - 0.23 - e], [lx + 0.27 + e, ly + 0.23 + e], [lx - 0.19 - e, ly + 0.23 + e]], 0, o1 + 0.01, 'metal', c);
  };
  corbata(0.04, 0.1, CROMO);
  corbata(0, 0.14, ORO);

  // raised letters: strokes [u0, v0, u1, v1] in a unit cell
  const L = {
    C: [[0, 0, 0, 1], [0, 0, 1, 0], [0, 1, 1, 1]],
    H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0.5, 1, 0.5]],
    E: [[0, 0, 0, 1], [0, 0, 1, 0], [0, 0.5, 0.9, 0.5], [0, 1, 1, 1]],
    V: [[0, 1, 0.5, 0], [0.5, 0, 1, 1]],
    R: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 0.5, 1, 1], [0, 0.5, 1, 0.5], [0.45, 0.5, 1, 0]],
    O: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0, 1, 0], [0, 1, 1, 1]],
    L: [[0, 0, 0, 1], [0, 0, 1, 0]],
    T: [[0.5, 0, 0.5, 1], [0, 1, 1, 1]]
  };
  const palabra = 'CHEVROLET', lw = 0.33, lh = 0.42, paso = 0.51, g = 0.05;
  for (let i = 0; i < palabra.length; i++) {
    const t0 = 1.68 + i * paso, y0 = 5.51;
    for (const [u0, v0, u1, v1] of L[palabra[i]]) {
      const a = t0 + u0 * lw, b = t0 + u1 * lw, c = y0 + v0 * lh, d = y0 + v1 * lh;
      if (v0 === v1) bd(a - g, b + g, c - g, c + g, 0, 0.13, 'metal', CROMO);
      else prisma([[a - g, c - g], [a + g, c - g], [b + g, d + g], [b - g, d + g]].map(k => k), 0, 0.125, 'metal', CROMO);
    }
  }

  // ---------- Entrance landing following the corner outline ----------
  const H = 0.3;
  const borde = [[AX, AZ], [1.9, 3.7], [0.02, 1.8], [1.9, 0.02], [3.7, 2.0], [BX, ZF]];
  const v = (i, y) => [borde[i][0], y, borde[i][1]];
  for (let i = 0; i < 5; i++) cuad(v(i, 0), v(i + 1, 0), v(i + 1, H), v(i, H), 'liso', 0xe2e3e2);
  cuad(v(1, H), v(2, H), v(3, H), v(4, H), 'concreto', 0xb5b1a8);
  cuad(v(0, H), v(1, H), v(4, H), v(5, H), 'concreto', 0xb5b1a8);
  cuad(P(r0, H, 0), P(r1, H, 0), P(r1, H, rec), P(r0, H, rec), 'concreto', 0xb5b1a8);

  // blue totem beside the entrance
  bd(4.0, 4.16, H, 3.2, 1.4, 2.15, 'liso', AZUL2);
  for (const y of [1.0, 1.7, 2.4]) bd(3.99, 4.17, y, y + 0.03, 1.39, 2.16, 'liso', JUNTA);
  bd(3.97, 4.19, 2.72, 2.86, 1.52, 2.03, 'metal', ORO);
  bd(3.96, 4.2, 2.66, 2.92, 1.68, 1.87, 'metal', CROMO);

  // security camera on the blue return
  caja(7.0, 7.1, 4.0, 4.12, ZF - 0.09, ZF + 0.02, 'liso', 0xf2f2f2);

  // ---------- Roof equipment ----------
  const cx = 9.0, cy = 8.55, cz = 4.0, r = 0.62;
  caja(cx - 0.05, cx + 0.05, 6.9, cy, cz, cz + 0.1, 'metal', 0x55585b);
  caja(cx - 0.3, cx + 0.3, 6.9, 7.05, cz - 0.25, cz + 0.35, 'concreto', 0x8b8d8c);
  const dp = k => {
    const a = k * Math.PI / 6;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), cz - 0.14 + 0.25 * r * Math.sin(a)];
  };
  for (let k = 0; k < 12; k += 2) cuad([cx, cy, cz], dp(k), dp(k + 1), dp(k + 2), 'metal', 0x4a4e52);
  caja(5.0, 6.6, 6.9, 7.8, 13, 14.2, 'metal', 0xb8bbbb);
  caja(9.6, 11.0, 6.9, 7.7, 15, 16.2, 'metal', 0xb8bbbb);
  for (let i = 0; i < 3; i++) {
    const z = 9 + i * 1.9;
    caja(9.5, 12.5, 6.9, 7.1, z, z + 1.1, 'metal', 0x9ba0a3);
    techo(9.6, 12.4, z + 0.1, z + 1.0, 7.12, 'vidrio', 0x6f8790);
  }
}
