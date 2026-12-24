export const medidas = { ancho: 7.7, fondo: 35.1, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 0.1, L = 0.1, R = 6.9, ZB = 3.0, ZM = 23.3, ZF = 35.0;
  const LAD = 0xc09a68, BLANCO = 0xe6e5e2, SOFITO = 0xd2d1cf, PIEDRA = 0xc3bfb6,
        NEGRO = 0x17181b, ALU = 0xb4b7b9, VID = 0x23292e, AMAR = 0xe3b93c,
        ZOC = 0x9c9486, GRIS = 0x55534f, BORDE = 0x6b7074;

  // ---------- Main volumes ----------
  caja(L, R, 0, 2.82, 1.3, ZB, 'liso', NEGRO);
  caja(L, 2.55, 0, 2.82, F, 1.3, 'liso', NEGRO);
  caja(3.4, 5.05, 0, 2.82, F, 1.3, 'liso', NEGRO);
  caja(6.0, R, 0, 2.82, F, 1.3, 'liso', NEGRO);
  caja(L, R, 2.82, 8.5, F, ZB, 'ladrillo', LAD);
  caja(L, R, 0, 8.5, ZB, ZM, 'concreto', 0xc9c5bc);
  caja(L, 6.2, 0, 6.8, ZM, ZF, 'concreto', 0xcfccc5);
  caja(L, 6.25, 6.8, 6.95, ZM, ZF + 0.05, 'liso', BORDE);
  techo(L + 0.1, 6.1, ZM + 0.05, ZF - 0.1, 6.97, 'concreto', 0x8d8b86);
  pano('izq', F, ZM, 0, 8.5, 0.09, 'liso', BLANCO);

  // ---------- Flared eave ----------
  const ze = -1.1, xe = 7.7, y0 = 7.6, y1 = 8.5;
  cuad([L, y0, F], [R, y0, F], [xe, y1, ze], [L, y1, ze], 'liso', SOFITO);
  cuad([R, y0, F], [R, y0, ZM], [xe, y1, ZM], [xe, y1, ze], 'liso', 0xc6c5c3);
  cuad([L, y0, F], [L, y1, F], [L, y1, -0.5], [L, y1, ze], 'liso', SOFITO);
  cuad([R, y0, ZM], [R, y1, ZM], [7.3, y1, ZM], [xe, y1, ZM], 'liso', SOFITO);
  caja(L, xe, 8.5, 8.58, ze, ZM, 'liso', BLANCO);
  caja(L, xe, 8.58, 8.7, ze, ZM, 'metal', BORDE);
  techo(L + 0.12, xe - 0.12, ze + 0.12, ZM - 0.12, 8.72, 'concreto', 0x8b8984);
  // white trim at the top of the brickwork
  caja(L, R + 0.08, 7.48, 7.64, F - 0.08, F, 'liso', BLANCO);
  caja(R, R + 0.08, 7.48, 7.64, F, ZB, 'liso', BLANCO);
  // rooftop hatch and equipment
  caja(2.2, 4.4, 8.7, 9.15, 9, 11.4, 'concreto', 0xb5b2aa);
  caja(2.6, 3.8, 8.7, 9.1, 16, 17.2, 'metal', 0x9da1a3);

  // electric fence
  for (let i = 0; i < 7; i++) {
    const x = 0.3 + i * 1.18;
    caja(x, x + 0.035, 8.7, 9.48, -0.95, -0.915, 'metal', 0x565b60);
  }
  for (let i = 1; i < 10; i++) {
    const z = -0.95 + i * 2.6;
    caja(7.38, 7.415, 8.7, 9.48, z, z + 0.035, 'metal', 0x565b60);
  }
  for (let k = 0; k < 4; k++) {
    const y = 8.86 + k * 0.17;
    caja(0.3, 7.415, y, y + 0.01, -0.94, -0.93, 'metal', 0x8b8f92);
    caja(7.39, 7.4, y, y + 0.01, -0.94, 22.48, 'metal', 0x8b8f92);
  }

  // ---------- Blank white sign box and dark sloped panel ----------
  caja(L, 3.35, 3.65, 7.05, -0.42, F, 'liso', 0xeeeeec);
  pano('der', -0.42, F, 3.65, 7.05, 3.36, 'liso', 0xd3d1cd);
  cuad([L, 7.03, F], [3.25, 7.03, F], [3.05, 7.95, -0.55], [L, 7.95, -0.55], 'liso', GRIS);
  cuad([3.25, 7.03, F], [3.05, 7.95, -0.55], [3.05, 8.09, -0.55], [3.25, 7.6, F], 'liso', 0x474541);

  // ---------- Black fascia ----------
  const zs = -0.35, xs = 7.25;
  caja(L, xs, 2.82, 3.5, zs, F, 'liso', NEGRO);
  caja(R, xs, 2.82, 3.5, F, ZB, 'liso', NEGRO);
  caja(L, xs + 0.02, 2.83, 2.88, zs - 0.02, zs, 'liso', AMAR);
  caja(xs, xs + 0.02, 2.83, 2.88, zs, ZB, 'liso', AMAR);
  cuad([L, 3.5, zs], [xs, 3.5, zs], [R, 3.82, F], [L, 3.82, F], 'metal', 0xa3a5a5);
  cuad([xs, 3.5, zs], [xs, 3.5, ZB], [R, 3.82, ZB], [R, 3.82, F], 'liso', 0xd8d3c8);
  aviso('frente', 4.62, 6.0, 2.98, 3.4, zs - 0.012, 'Bancolombia', {fondo: NEGRO, tinta: 0xffffff});
  const logo = (x, y, s) => {
    for (let k = 0; k < 3; k++) {
      const yy = y + k * 0.105 * s, d = k === 1 ? 0.03 * s : 0;
      cuad([x + d, yy, zs - 0.014], [x + d + 0.24 * s, yy + 0.07 * s, zs - 0.014],
           [x + d + 0.26 * s, yy + 0.14 * s, zs - 0.014], [x + d + 0.02 * s, yy + 0.07 * s, zs - 0.014], 'liso', 0xffffff);
    }
  };
  logo(4.33, 3.01, 1);
  logo(0.22, 3.05, 0.8);

  // ---------- Raised street number: CLL.26N 32-61 ----------
  const seg = { C: 'adef', L: 'def', '2': 'abged', '6': 'acdefg', '3': 'abcdg', '1': 'bc', '-': 'g', N: 'bcef', '.': 'p' };
  const txt = 'CLL.26N 32-61', lw = 0.18, lh = 0.25, t = 0.045, cy = 4.12, TI = 0xb9bab8;
  let cx = 3.72;
  for (const ch of txt) {
    const s = seg[ch] || '';
    const b = (xa, xb, ya, yb) => caja(cx + xa, cx + xb, cy + ya, cy + yb, F - 0.045, F, 'metal', TI);
    if (s.includes('a')) b(0, lw, lh - t, lh);
    if (s.includes('g')) b(0, lw, lh / 2 - t / 2, lh / 2 + t / 2);
    if (s.includes('d')) b(0, lw, 0, t);
    if (s.includes('b')) b(lw - t, lw, lh / 2, lh);
    if (s.includes('c')) b(lw - t, lw, 0, lh / 2);
    if (s.includes('f')) b(0, t, lh / 2, lh);
    if (s.includes('e')) b(0, t, 0, lh / 2);
    if (s.includes('p')) b(0, t, 0, t);
    if (ch === 'N') cuad([cx, cy + lh, F - 0.045], [cx + t, cy + lh, F - 0.045],
                         [cx + lw, cy, F - 0.045], [cx + lw - t, cy, F - 0.045], 'metal', TI);
    cx += ch === '.' ? 0.1 : ch === ' ' ? 0.14 : 0.235;
  }

  // ---------- Ground-floor shopfront ----------
  const op = { vidrio: VID, marco: ALU, grosor: 0.05 };
  caja(L, 0.25, 0, 2.82, F - 0.05, F, 'ladrillo', 0xb58a5c);
  caja(0.25, 6.0, 0, 0.08, F - 0.05, F, 'concreto', ZOC);
  ventana('frente', 0.25, 1.1, 0.08, 2.8, F, op);
  ventana('frente', 1.1, 1.4, 0.08, 2.8, F, op);
  ventana('frente', 1.4, 2.55, 0.08, 2.8, F, op);
  ventana('frente', 3.4, 3.55, 0.08, 2.8, F, op);
  ventana('frente', 3.55, 4.25, 1.35, 2.8, F, op);
  ventana('frente', 3.55, 4.25, 0.35, 1.35, F, op);
  caja(3.55, 4.25, 0, 0.35, F - 0.06, F, 'concreto', ZOC);
  caja(3.73, 4.08, 0.42, 1.05, F - 0.06, F, 'metal', 0x85898b);
  ventana('frente', 4.25, 5.05, 0.08, 2.8, F, { vidrio: 0x111316, marco: ALU, grosor: 0.05 });

  // cash machine recess
  caja(2.55, 3.4, 0, 0.08, F, 1.3, 'concreto', 0x9a958b);
  pano('frente', 2.55, 3.4, 0.08, 2.82, 1.28, 'liso', 0xd2a529);
  pano('der', F, 1.3, 0.08, 2.82, 2.565, 'liso', 0xc2951f);
  pano('izq', F, 1.3, 0.08, 2.82, 3.385, 'liso', 0xd2a529);
  caja(2.6, 3.0, 0.08, 1.75, 0.75, 1.28, 'metal', 0x858b90);
  pano('frente', 2.66, 2.94, 1.1, 1.5, 0.74, 'liso', 0x263442);
  caja(3.1, 3.3, 1.2, 1.9, 1.2, 1.28, 'liso', 0x24262a);
  caja(2.55, 2.6, 0.08, 2.82, F - 0.05, F + 0.02, 'metal', ALU);

  // recessed main entrance
  caja(5.05, 6.0, 0, 0.08, F, 1.3, 'concreto', 0x8c7d6c);
  ventana('frente', 5.05, 6.0, 0.08, 2.8, 1.28, { vidrio: 0x2e3433, marco: 0x55595b, nx: 2 });
  caja(5.94, 6.02, 0.08, 2.82, F - 0.06, F + 0.05, 'metal', ALU);

  // glazed corner on a stone plinth
  caja(5.98, 7.1, 0, 0.32, F - 0.17, F, 'concreto', ZOC);
  caja(R, 7.1, 0, 0.32, F, ZB, 'concreto', ZOC);
  ventana('frente', 6.0, R, 0.32, 2.8, F, { vidrio: VID, marco: ALU, grosor: 0.05, ny: 2 });
  pano('frente', 6.42, 6.84, 0.38, 1.52, F - 0.04, 'concreto', 0xb0a994);
  pano('frente', 6.42, 6.84, 1.6, 2.75, F - 0.04, 'concreto', 0xb0a994);
  ventana('der', F, ZB, 0.32, 2.8, R, { vidrio: VID, marco: ALU, grosor: 0.05, ny: 2 });
  caja(R - 0.02, R + 0.06, 0.32, 2.82, F - 0.06, F + 0.02, 'metal', ALU);

  // ---------- Coloured vinyls ----------
  const cinta = (xa, xb, ya, yb, comba, h, col) => {
    const n = 4, z = F - 0.045;
    for (let i = 0; i < n; i++) {
      const u = i / n, v = (i + 1) / n;
      const p = ya + (yb - ya) * u + comba * 4 * u * (1 - u);
      const q = ya + (yb - ya) * v + comba * 4 * v * (1 - v);
      const x = xa + (xb - xa) * u, w = xa + (xb - xa) * v;
      cuad([x, p, z], [w, q, z], [w, q + h, z], [x, p + h, z], 'liso', col);
    }
  };
  const NAR = 0xee7440, MOR = 0x7d56b5, CEL = 0x82c4ea, VER = 0x55b878, ROS = 0xe0a5cc, AMA = 0xe8d04c;
  cinta(0.32, 1.04, 1.78, 2.08, 0.05, 0.12, AMA);
  cinta(1.15, 1.35, 2.09, 2.11, 0, 0.12, AMA);
  cinta(0.6, 1.04, 1.52, 1.68, 0.03, 0.28, NAR);
  cinta(1.15, 1.35, 1.7, 1.7, 0, 0.28, NAR);
  cinta(1.46, 2.2, 1.7, 1.56, 0.02, 0.28, NAR);
  cinta(0.32, 1.04, 1.08, 1.36, 0.04, 0.3, MOR);
  cinta(1.15, 1.35, 1.36, 1.38, 0, 0.26, MOR);
  cinta(1.85, 2.48, 1.3, 1.12, 0.02, 0.34, CEL);
  cinta(3.6, 4.2, 1.82, 1.62, 0.02, 0.2, NAR);
  cinta(3.6, 4.2, 1.62, 1.42, 0.02, 0.18, VER);
  cinta(3.6, 4.2, 1.14, 1.06, 0.02, 0.14, ROS);
  cinta(6.08, 6.4, 1.72, 1.88, 0, 0.14, AMA);
  cinta(6.06, 6.38, 0.94, 1.06, 0.03, 0.36, MOR);
  // notices on the black panel
  aviso('frente', 4.33, 4.85, 2.1, 2.3, F - 0.04, 'Sucursal Centro Distrital', {fondo: 0x111316, tinta: 0xe8e8e8});
  pano('frente', 4.68, 4.92, 1.22, 1.72, F - 0.045, 'liso', 0xdfe3e6);
  pano('frente', 4.42, 4.55, 1.3, 1.7, F - 0.045, 'liso', 0xc8a13c);
  pano('frente', 4.36, 4.78, 0.92, 1.14, F - 0.045, 'liso', 0xc9c6bb);
  // striped vinyl on the door edge
  [CEL, MOR, AMA, VER].forEach((c, i) =>
    pano('frente', 5.0, 5.05, 1.6 - i * 0.24, 1.84 - i * 0.24, F - 0.065, 'liso', c));
  // vinyls on the side glass
  const lado = (za, zb, ya, yb, h, col) => cuad([R + 0.045, ya, za], [R + 0.045, yb, zb],
    [R + 0.045, yb + h, zb], [R + 0.045, ya + h, za], 'liso', col);
  lado(0.35, 0.85, 1.65, 1.62, 0.38, NAR);
  lado(0.7, 1.4, 1.12, 1.02, 0.34, CEL);
  lado(1.0, 1.7, 1.64, 1.76, 0.14, AMA);
  lado(1.4, 2.2, 1.86, 1.68, 0.24, VER);
  lado(1.7, 2.7, 2.02, 1.8, 0.2, NAR);
  lado(1.7, 2.3, 1.2, 1.02, 0.3, ROS);
  lado(2.3, 2.85, 1.05, 1.15, 0.36, VER);

  // ---------- Right side: stone fins with tall glazing ----------
  const n = 7, paso = (ZM - 0.3 - ZB) / n, xf = 7.45;
  for (let i = 0; i <= n; i++) {
    const z = ZB + i * paso;
    caja(R, xf, 0, 8.2, z, z + 0.3, 'concreto', PIEDRA);
    for (let k = 1; k < 17; k++) {
      const y = k * 0.47;
      pano('frente', R, xf, y, y + 0.018, z - 0.006, 'liso', 0x827e76);
      pano('der', z, z + 0.3, y, y + 0.018, xf + 0.006, 'liso', 0x827e76);
    }
    if (i < n) {
      const a = z + 0.3, b = z + paso;
      caja(R, R + 0.18, 0, 0.5, a, b, 'concreto', ZOC);
      ventana('der', a, b, 0.5, 3.3, R, { vidrio: 0x2b3338, marco: 0x74787a, nx: 2, ny: 3 });
      caja(R, R + 0.08, 3.3, 3.75, a, b, 'liso', 0x8d8d89);
      ventana('der', a, b, 3.75, 7.5, R, { vidrio: 0x2b3338, marco: 0x74787a, nx: 2, ny: 4 });
    }
  }

  // ---------- Rear volume (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const z = 24.2 + i * 2.7;
    ventana('der', z, z + 1.7, 1.0, 2.6, 6.2, { vidrio: 0x2b3338, marco: 0x74787a, nx: 2 });
    ventana('der', z, z + 1.7, 4.3, 5.9, 6.2, { vidrio: 0x2b3338, marco: 0x74787a, nx: 2 });
  }
  rejilla(0.5, 5.8, 4.0, 6.2, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, ZF, { vidrio: 0x2b3338, marco: 0x74787a, nx: 2 });
  }, { margenX: 0.25, margenY: 0.2 });
  ventana('fondo', 0.8, 2.6, 1.0, 2.5, ZF, { vidrio: 0x2b3338, marco: 0x74787a, nx: 2 });
  caja(4.2, 5.2, 0, 2.3, ZF, ZF + 0.05, 'metal', 0x6d7275);
}
