export const medidas = { ancho: 10.4, fondo: 23.3, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x23252b, RIB = 0x2d3037, OSC = 0x17181c, TECHO = 0x34363b;
  const VID = 0x56677a, CALIDO = 0x8a6048, BLANCO = 0xeeeeec;
  const X0 = 0.1, X1 = 3.75, Z0 = 1.9, Z1 = 20.2, M = (Z1 - Z0) / 3;
  const ry = x => 5.13 + x * 0.27;

  // ---------- Long black container volume, two storeys ----------
  caja(X0, X1, 0, 5.13, Z0, Z1, 'metal', NEGRO);
  // wedge under the single-pitch roof
  for (const z of [Z0, Z1])
    cuad([X0, 5.13, z], [X1, 5.13, z], [X1, ry(X1), z], [X0, ry(X0), z], 'metal', NEGRO);
  pano('der', Z0, Z1, 5.13, ry(X1), X1, 'metal', OSC);
  // roof: high on the right, low on the left, with thin overhanging eaves
  const rx0 = 0.02, rx1 = 3.88, rz0 = 1.46, rz1 = 20.5, g = 0.09;
  const a = ry(rx0), b = ry(rx1);
  cuad([rx0, a + g, rz0], [rx1, b + g, rz0], [rx1, b + g, rz1], [rx0, a + g, rz1], 'metal', TECHO);
  cuad([rx0, a, rz0], [rx1, b, rz0], [rx1, b, rz1], [rx0, a, rz1], 'metal', OSC);
  for (const z of [rz0, rz1])
    cuad([rx0, a, z], [rx1, b, z], [rx1, b + g, z], [rx0, a + g, z], 'metal', OSC);
  cuad([rx0, a, rz0], [rx0, a, rz1], [rx0, a + g, rz1], [rx0, a + g, rz0], 'metal', OSC);
  cuad([rx1, b, rz0], [rx1, b, rz1], [rx1, b + g, rz1], [rx1, b + g, rz0], 'metal', OSC);
  // roof seams
  for (let i = 1; i < 19; i++) {
    const z = rz0 + i;
    cuad([rx0, a + g + 0.012, z], [rx1, b + g + 0.012, z], [rx1, b + g + 0.012, z + 0.05], [rx0, a + g + 0.012, z + 0.05], 'metal', 0x4a4d53);
  }

  // right side: corrugated sheet
  for (let i = 0; i < 60; i++) {
    const z = Z0 + 0.17 + i * 0.303;
    caja(X1 - 0.01, X1 + 0.04, 2.78, 5.0, z, z + 0.13, 'metal', RIB);
  }
  caja(X1 - 0.01, X1 + 0.06, 2.6, 2.78, Z0, Z1, 'metal', OSC);
  caja(X1 - 0.01, X1 + 0.06, 5.0, 5.13, Z0, Z1, 'metal', RIB);
  for (let m = 0; m <= 3; m++) {
    const z = Math.min(Z1 - 0.12, Math.max(Z0, Z0 + m * M - 0.06));
    caja(X1 - 0.01, X1 + 0.06, 0, 6.08, z, z + 0.12, 'metal', OSC);
  }
  // clerestory rhythm per module: glass, louvre, louvre, glass
  for (let m = 0; m < 3; m++) {
    for (let k = 0; k < 4; k++) {
      const w = (M - 0.2) / 4, z = Z0 + m * M + 0.1 + k * w;
      if (k === 0 || k === 3) {
        ventana('der', z + 0.05, z + w - 0.05, 5.17, 6.04, X1, {vidrio: (m + k) % 3 === 2 ? VID : CALIDO, marco: OSC, grosor: 0.06, saliente: 0.05});
      } else {
        for (let s = 0; s < 6; s++)
          caja(X1 - 0.01, X1 + 0.05, 5.2 + s * 0.14, 5.27 + s * 0.14, z + 0.04, z + w - 0.04, 'metal', RIB);
      }
    }
  }
  // courtyard openings at ground level
  for (let m = 1; m < 3; m++) {
    const z = Z0 + m * M;
    ventana('der', z + 0.5, z + 2.8, 0.05, 2.4, X1, {vidrio: VID, marco: OSC, nx: 2});
    ventana('der', z + 3.3, z + 5.6, 0.9, 2.4, X1, {vidrio: VID, marco: OSC, nx: 2});
  }

  // left side: blank corrugated party side
  for (let i = 0; i < 45; i++) {
    const z = Z0 + 0.15 + i * 0.404;
    caja(X0 - 0.04, X0 + 0.01, 0.1, 5.0, z, z + 0.16, 'metal', RIB);
  }

  // container front
  for (let i = 0; i < 9; i++) {
    const x = 1.25 + i * 0.275;
    caja(x, x + 0.12, 2.78, 5.0, Z0 - 0.04, Z0 + 0.01, 'metal', RIB);
  }
  caja(X0, X1, 2.6, 2.78, Z0 - 0.06, Z0 + 0.01, 'metal', OSC);
  caja(X0, X1, 5.0, 5.13, Z0 - 0.06, Z0 + 0.01, 'metal', OSC);
  caja(X1 - 0.12, X1, 0, 6.05, Z0 - 0.06, Z0 + 0.01, 'metal', OSC);
  caja(X0, X0 + 0.1, 0, 5.1, Z0 - 0.06, Z0 + 0.01, 'metal', OSC);
  ventana('frente', 0.24, 1.18, 3.85, 4.95, Z0, {vidrio: VID, marco: OSC, nx: 2});
  for (let s = 0; s < 7; s++)
    caja(0.24, 1.18, 2.86 + s * 0.135, 2.94 + s * 0.135, Z0 - 0.05, Z0 + 0.01, 'metal', 0x5d666b);
  caja(1.4, 2.15, 3.95, 4.8, Z0 - 0.06, Z0 + 0.01, 'liso', BLANCO);
  // sloping glass below the roof
  const zg = Z0 - 0.02;
  for (const [p, q] of [[1.45, 2.45], [2.55, 3.55]])
    cuad([p, 5.17, zg], [q, 5.17, zg], [q, ry(q) - 0.06, zg], [p, ry(p) - 0.06, zg], 'vidrio', VID);

  // ---------- Low volumes behind ----------
  caja(3.7, 5.2, 0, 2.75, 2.35, 6.1, 'ladrillo', 0xb87458);
  caja(3.7, 5.25, 2.75, 2.85, 2.35, 6.15, 'metal', TECHO);
  ventana('fondo', 4.15, 4.95, 0.9, 2.1, 6.1, {vidrio: VID, marco: OSC});
  caja(0.1, 9.9, 0, 2.8, 20.15, 22.7, 'metal', NEGRO);
  caja(6.1, 9.9, 0, 2.8, 14.85, 20.2, 'metal', NEGRO);
  caja(0.08, 9.94, 2.8, 2.92, 20.13, 22.74, 'metal', TECHO);
  caja(6.07, 9.94, 2.8, 2.92, 14.78, 20.13, 'metal', TECHO);
  ventana('frente', 6.5, 7.9, 0.05, 2.35, 14.85, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 8.2, 9.6, 0.9, 2.35, 14.85, {vidrio: VID, marco: OSC, nx: 2});
  for (let i = 0; i < 4; i++)
    ventana('fondo', 0.7 + i * 2.35, 2.1 + i * 2.35, 1.2, 2.3, 22.7, {vidrio: VID, marco: OSC, nx: 2});
  for (let i = 0; i < 18; i++) {
    const z = 15.0 + i * 0.42;
    caja(9.89, 9.94, 0.1, 2.75, z, z + 0.15, 'metal', RIB);
  }

  // ---------- Painted brick street wall, following the oblique lot line ----------
  const P = (s, y, o) => [s * 0.94 - o * 0.342, y, s * 0.342 + o * 0.94];
  const S0 = 0.3, S1 = 5.72, H = 3.0;
  const Q = (s0, s1, y0, y1, o, mat, col) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
  const trazo = (s0, y0, s1, y1, w, o, col, mat = 'liso') => {
    const dx = s1 - s0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3, nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad(P(s0 - ex + nx, y0 - ey + ny, o), P(s0 - ex - nx, y0 - ey - ny, o),
      P(s1 + ex - nx, y1 + ey - ny, o), P(s1 + ex + nx, y1 + ey + ny, o), mat, col);
  };
  const linea = (pts, w, o, col) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, o, col);
  };
  const arco = (cs, cy, rs, r, t0, t1, n) => {
    const v = [];
    for (let i = 0; i <= n; i++) {
      const t = (t0 + (t1 - t0) * i / n) * Math.PI / 180;
      v.push([cs + rs * Math.cos(t), cy + r * Math.sin(t)]);
    }
    return v;
  };
  Q(S0, S1, 0, H, 0.25, 'ladrillo', 0xd9805f);
  Q(S0, S1, 0, H, 0.5, 'ladrillo', 0xb87458);
  for (const s of [S0, S1])
    cuad(P(s, 0, 0.25), P(s, 0, 0.5), P(s, H, 0.5), P(s, H, 0.25), 'ladrillo', 0xc9775a);
  // background colour fields
  Q(S0, 3.0, 2.5, H, 0.238, 'ladrillo', 0xd4757a);
  Q(S0, 4.3, 2.1, 2.5, 0.238, 'ladrillo', 0xa58abf);
  Q(S0, 0.95, 0, 2.1, 0.238, 'ladrillo', 0xdcb596);
  Q(0.95, 3.6, 0, 2.1, 0.238, 'ladrillo', 0xcdb891);
  linea([[0.92, 0.3], [0.92, 2.12], [1.5, 2.2], [1.75, 2.08], [2.1, 2.22], [2.9, 2.2], [2.95, 1.95]], 0.09, 0.226, 0x2a2622);
  linea(arco(3.35, 1.55, 0.5, 0.65, 150, 30, 7), 0.09, 0.226, 0x3a2c2c);
  linea(arco(3.9, 0.5, 0.65, 0.95, 60, -10, 5), 0.13, 0.226, 0x8f78b5);
  // KOES lettering: white outline, black fill
  const letras = [
    [[1.2, 0.35], [1.2, 1.8]], [[1.25, 1.05], [1.62, 1.78]], [[1.3, 1.1], [1.68, 0.35]],
    arco(2.08, 1.05, 0.22, 0.72, 0, 360, 12),
    [[2.62, 0.35], [2.62, 1.8]], [[2.62, 1.76], [2.98, 1.76]], [[2.62, 1.08], [2.92, 1.08]], [[2.62, 0.38], [3.0, 0.38]],
    [[3.72, 1.72], [3.45, 1.76], [3.24, 1.55], [3.24, 1.25], [3.45, 1.08], [3.7, 0.95], [3.8, 0.7], [3.68, 0.42], [3.4, 0.32], [3.18, 0.4]]
  ];
  for (const l of letras) linea(l, 0.36, 0.214, BLANCO);
  for (const l of letras) linea(l, 0.26, 0.202, 0x25262a);
  // light blue question mark
  const preg = arco(4.18, 1.6, 0.26, 0.32, 175, -50, 9).concat([[4.18, 1.1], [4.1, 0.75]]);
  linea(preg, 0.17, 0.19, 0x5aa5c4);
  linea([[4.1, 0.42], [4.1, 0.3]], 0.17, 0.19, 0x5aa5c4);
  // white heart
  cuad(P(4.72, 1.3, 0.21), P(4.95, 1.62, 0.21), P(4.72, 1.74, 0.21), P(4.49, 1.62, 0.21), 'liso', 0xf0dcd6);
  cuad(P(4.49, 1.62, 0.21), P(4.72, 1.66, 0.21), P(4.67, 1.83, 0.21), P(4.54, 1.82, 0.21), 'liso', 0xf0dcd6);
  cuad(P(4.95, 1.62, 0.21), P(4.72, 1.66, 0.21), P(4.77, 1.83, 0.21), P(4.9, 1.82, 0.21), 'liso', 0xf0dcd6);
  // white stencilled pineapples
  for (const s of [0.7, 1.75, 2.75, 3.75, 4.7]) {
    for (let r = 0; r < 4; r++) {
      const w = r === 0 || r === 3 ? 0.05 : 0.09, y = 2.38 + r * 0.075;
      trazo(s - w, y, s + w, y + 0.05, 0.028, 0.22, BLANCO);
      trazo(s - w, y + 0.05, s + w, y, 0.028, 0.22, BLANCO);
    }
    for (const d of [-0.08, 0, 0.08]) trazo(s, 2.68, s + d, 2.84, 0.035, 0.22, BLANCO);
  }
  // small window with rusty grille
  const OX = 0x70452f;
  Q(4.98, 5.5, 0.6, 1.4, 0.225, 'vidrio', 0x4a5055);
  for (const y of [0.6, 0.86, 1.14, 1.4]) trazo(4.96, y, 5.52, y, 0.045, 0.17, OX, 'metal');
  for (let i = 0; i < 5; i++) trazo(4.98 + i * 0.13, 0.58, 4.98 + i * 0.13, 1.42, 0.035, 0.17, OX, 'metal');
  for (const s of [4.96, 5.52])
    cuad(P(s, 0.58, 0.16), P(s, 0.58, 0.26), P(s, 1.42, 0.26), P(s, 1.42, 0.16), 'metal', OX);
  for (const y of [0.57, 1.43])
    cuad(P(4.96, y, 0.16), P(5.52, y, 0.16), P(5.52, y, 0.26), P(4.96, y, 0.26), 'metal', OX);
  // address plaque
  caja(4.82, 5.28, 2.05, 2.42, 2.0, 2.25, 'liso', 0x2c2723);
  aviso('frente', 4.82, 5.28, 2.05, 2.42, 1.99, 'Ak 9 141-59', {fondo: 0x2c2723, tinta: 0xc99a62});

  // clay tile coping
  const teja = [0xb9694a, 0xa65a40, 0xc47a58, 0x94573f, 0xb5735a];
  cuad(P(S0, H, 0.08), P(S1, H, 0.08), P(S1, H, 0.67), P(S0, H, 0.67), 'liso', 0x6b4032);
  cuad(P(S0, H, 0.08), P(S1, H, 0.08), P(S1, 3.2, 0.375), P(S0, 3.2, 0.375), 'liso', 0x7a4736);
  cuad(P(S0, H, 0.67), P(S1, H, 0.67), P(S1, 3.2, 0.375), P(S0, 3.2, 0.375), 'liso', 0x7a4736);
  for (const s of [S0, S1])
    cuad(P(s, H, 0.08), P(s, H, 0.67), P(s, 3.2, 0.375), P(s, 3.2, 0.375), 'liso', 0x7a4736);
  const nT = 24, wT = (S1 - S0) / nT;
  for (let i = 0; i < nT; i++) {
    const s = S0 + i * wT, c = teja[(i * 7 + (i % 3)) % 5];
    const pr = [[0, 0], [0.22, 0.075], [0.62, 0.075], [0.88, 0]];
    for (const o of [0.05, 0.69]) {
      for (let k = 0; k < 3; k++) {
        const sa = s + pr[k][0] * wT, sb = s + pr[k + 1][0] * wT, ha = pr[k][1], hb = pr[k + 1][1];
        cuad(P(sa, 2.99 + ha, o), P(sb, 2.99 + hb, o), P(sb, 3.21 + hb, 0.375), P(sa, 3.21 + ha, 0.375), 'liso', c);
      }
      cuad(P(s, 2.99, o), P(s + 0.88 * wT, 2.99, o), P(s + 0.62 * wT, 3.065, o), P(s + 0.22 * wT, 3.065, o), 'liso', 0x5e3a2e);
    }
  }
}
