export const medidas = { ancho: 15.3, fondo: 24.6, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x26262c, NEGRO2 = 0x17181c, LAD = 0x8a6450, LAD2 = 0x7d5a49;
  const GRIS = 0x85837d, OXIDO = 0x5b3225, ROJO = 0xa5301f, ORO = 0xb99a4a;
  const VID = 0x46525a, CONC = 0x9b978c, BLANCO = 0xe4e4e6;
  const ZB = 8.1;   // brick facade plane
  const H = 8.0;    // roof slab of the brick volume
  const HT = 4.6;   // terrace level
  const HP = 5.05;  // top of the shop parapet

  // ---------- helpers for the slightly oblique shop walls ----------
  const F = (a, o) => [a, 0.5 - a * 0.5 / 7.2 - o];
  const S = (a, o) => [7.17 - a * 0.2 / 7.8 + o, a];
  const muro = (P, a0, a1, y0, y1, o, mat, col) => {
    const p = P(a0, o), q = P(a1, o);
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  };
  const plano = (P, a0, a1, y, o0, o1, mat, col) => {
    const a = P(a0, o0), b = P(a1, o0), c = P(a1, o1), d = P(a0, o1);
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
  };
  const canto = (P, a, y0, y1, o0, o1, mat, col) => {
    const p = P(a, o0), q = P(a, o1);
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  };
  const marco = (P, a0, a1, y0, y1, o, g, col) => {
    muro(P, a0, a1, y0, y0 + g, o, 'metal', col);
    muro(P, a0, a1, y1 - g, y1, o, 'metal', col);
    muro(P, a0, a0 + g, y0 + g, y1 - g, o, 'metal', col);
    muro(P, a1 - g, a1, y0 + g, y1 - g, o, 'metal', col);
  };
  // disc facing the street
  const disco = (cx, cy, z, r, mat, col) => {
    const n = 12, pt = [];
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) * Math.PI * 2 / n;
      pt.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]);
    }
    for (let i = 0; i < n / 2 - 1; i++) {
      cuad(pt[i], pt[i + 1], pt[n - 2 - i], pt[n - 1 - i], mat, col);
    }
  };
  const aro = (cx, cy, z0, z1, r, col) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) * Math.PI * 2 / n, u = (i + 1.5) * Math.PI * 2 / n;
      const x0 = cx + r * Math.cos(t), y0 = cy + r * Math.sin(t);
      const x1 = cx + r * Math.cos(u), y1 = cy + r * Math.sin(u);
      cuad([x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1], 'metal', col);
    }
  };

  // ---------- THE WINE STORE: single-storey black volume ----------
  caja(0, 6.9, 0, HT, 0.75, ZB, 'liso', NEGRO);
  const V = [[1.4, 4.9], [5.2, 6.95]], vy0 = 0.42, vy1 = 2.98;
  muro(F, 0, 7.17, 0, vy0, 0, 'liso', NEGRO);
  muro(F, 0, 7.17, vy1, HP, 0, 'liso', NEGRO);
  muro(F, 0, V[0][0], vy0, vy1, 0, 'liso', NEGRO);
  muro(F, V[0][1], V[1][0], vy0, vy1, 0, 'liso', NEGRO);
  muro(F, V[1][1], 7.17, vy0, vy1, 0, 'liso', NEGRO);
  V.forEach(v => {
    muro(F, v[0], v[1], vy0, vy1, -0.2, 'vidrio', VID);
    plano(F, v[0], v[1], vy0, 0, -0.2, 'liso', NEGRO2);
    plano(F, v[0], v[1], vy1, 0, -0.2, 'liso', NEGRO2);
    canto(F, v[0], vy0, vy1, 0, -0.2, 'liso', NEGRO2);
    canto(F, v[1], vy0, vy1, 0, -0.2, 'liso', NEGRO2);
    marco(F, v[0], v[1], vy0, vy1, 0.025, 0.07, NEGRO2);
  });
  muro(F, 0, 7.17, 0, 0.16, 0.02, 'liso', NEGRO2);
  // left party wall closing piece and its parapet
  pano('izq', 0.5, ZB, 0, HP, 0, 'liso', NEGRO);
  caja(0, 0.2, HT, HP, 0.75, ZB, 'liso', NEGRO);
  // right side wall
  muro(S, 0, 7.8, 0, HP, 0, 'liso', NEGRO);
  muro(S, 0, 7.8, 0, 0.16, 0.015, 'liso', NEGRO2);
  [[0.6, 2.6], [3.1, 4.6]].forEach(v => {
    muro(S, v[0], v[1], vy0, vy1, 0.012, 'vidrio', VID);
    marco(S, v[0], v[1], vy0, vy1, 0.028, 0.08, NEGRO2);
  });
  // terrace floor, parapet thickness and coping
  cuad([0, HT, 0.5], [7.17, HT, 0.01], [6.97, HT, 7.8], [0, HT, 7.8], 'concreto', 0x8c8378);
  muro(F, 0, 7.0, HT, HP, -0.22, 'liso', NEGRO);
  plano(F, 0, 7.17, HP, 0, -0.22, 'liso', NEGRO2);
  muro(S, 0, 7.8, HT, HP, -0.22, 'liso', NEGRO);
  plano(S, 0, 7.8, HP, 0, -0.22, 'liso', NEGRO2);
  // concrete planter along the side of the terrace
  caja(6.5, 6.94, HT, 5.32, 1.6, 7.8, 'concreto', CONC);
  muro(S, 1.6, 7.8, 4.72, 5.32, 0.02, 'concreto', CONC);
  plano(S, 1.6, 7.8, 5.32, 0.02, -0.25, 'concreto', 0x5a5140);
  canto(S, 1.6, 4.72, 5.32, 0.02, -0.25, 'concreto', CONC);
  // glass balustrade
  const nb = 5;
  for (let i = 0; i < nb; i++) {
    const a0 = 0.06 + i * 7.0 / nb, a1 = 0.06 + (i + 1) * 7.0 / nb;
    muro(F, a0 + 0.03, a1 - 0.03, HP, 6.1, -0.1, 'vidrio', 0x9fb0b0);
  }
  for (let i = 0; i <= nb; i++) {
    const c = F(0.06 + i * 7.0 / nb, -0.1);
    caja(c[0] - 0.025, c[0] + 0.025, HP - 0.05, 6.14, c[1] - 0.025, c[1] + 0.025, 'metal', 0x55585a);
  }
  muro(S, 0.12, 1.55, HP, 6.1, -0.1, 'vidrio', 0x9fb0b0);
  baranda('izq', 0.6, 7.8, HP, 0.1, {alto: 1.05, color: 0x55585a, vidrio: 0x9fb0b0});

  // shop lettering, one panel per word following the oblique wall
  [['THE', 0.85, 1.97, 3.16, 3.78], ['WINE', 2.17, 3.67, 3.16, 3.78],
   ['STORE', 3.82, 5.76, 3.16, 3.78], ['11-41', 6.2, 7.05, 3.2, 3.55]].forEach(t => {
    const zf = F(t[2], 0)[1] - 0.02;
    caja(t[1], t[2], t[3], t[4], zf, 0.6, 'liso', NEGRO);
    aviso('frente', t[1], t[2], t[3], t[4], zf - 0.012, t[0], {fondo: NEGRO, tinta: BLANCO});
  });
  // pyramid of six golden barrels
  for (let f = 0; f < 3; f++) {
    for (let i = 0; i < 3 - f; i++) {
      const cx = 3.09 + f * 0.225 + i * 0.45, cy = 4.13 + f * 0.36;
      const zw = F(cx, 0)[1];
      aro(cx, cy, zw - 0.09, zw + 0.03, 0.215, ORO);
      disco(cx, cy, zw - 0.09, 0.215, 'metal', ORO);
      disco(cx, cy, zw - 0.1, 0.155, 'liso', 0x3a311c);
      disco(cx, cy, zw - 0.11, 0.115, 'metal', 0xcbb060);
      disco(cx, cy, zw - 0.12, 0.05, 'liso', 0x2a2418);
    }
  }

  // ---------- THE WINE BAR: two-storey brick volume ----------
  const X1 = 15.2, Z1 = 18.2;
  caja(0, 7.2, 0, H, ZB, Z1, 'ladrillo', LAD);
  caja(7.2, 8.6, 0, H, 9.6, Z1, 'ladrillo', LAD);
  caja(7.2, 8.6, 4.2, H, ZB, 9.6, 'ladrillo', LAD);
  caja(8.6, 12.3, 0, H, ZB, Z1, 'ladrillo', LAD);
  caja(12.3, 14.9, 0, H, 8.4, Z1, 'ladrillo', LAD);
  caja(12.3, 14.9, 3.05, H, ZB, 8.4, 'ladrillo', LAD);
  caja(14.9, X1, 0, H, ZB, Z1, 'ladrillo', LAD);
  // roof and black coping
  techo(0.2, X1 - 0.2, ZB + 0.2, Z1 - 0.2, H + 0.02, 'concreto', 0x77746e);
  caja(0, X1, H - 0.05, 8.4, 7.96, 8.3, 'metal', NEGRO2);
  caja(0, X1, H - 0.12, H - 0.05, 8.02, 8.12, 'metal', 0x2e2f34);
  caja(0, 0.22, H, 8.4, 8.3, Z1, 'metal', NEGRO2);
  caja(X1 - 0.22, X1, H, 8.4, 8.3, Z1, 'metal', NEGRO2);
  caja(0.22, X1 - 0.22, H, 8.4, Z1 - 0.22, Z1, 'metal', NEGRO2);
  // black vertical edge at the right end
  caja(14.93, X1, 0, 8.5, 7.88, 8.12, 'metal', NEGRO2);

  // recessed entrance
  caja(7.2, 8.6, 0, 0.5, 8.35, 9.6, 'concreto', CONC);
  caja(7.2, 8.6, 0, 0.33, 8.1, 8.35, 'concreto', CONC);
  caja(7.2, 8.6, 0, 0.17, 7.85, 8.1, 'concreto', CONC);
  pano('der', ZB, 9.6, 0.5, 4.2, 7.215, 'liso', 0x211d1d);
  pano('izq', ZB, 9.6, 0.5, 4.2, 8.585, 'liso', 0x3a1c18);
  pano('frente', 7.2, 8.6, 0.5, 4.2, 9.585, 'liso', 0x1b1818);
  ventana('frente', 7.35, 8.45, 0.52, 2.9, 9.57, {vidrio: 0x2a2e31, marco: 0x4a211a, nx: 2, ny: 1});
  caja(8.45, 8.72, 0, 4.2, 7.9, ZB, 'metal', ROJO);
  caja(7.2, 8.72, 4.0, 4.24, 7.9, ZB + 0.05, 'metal', ROJO);

  // grey panels on both sides of the bottle wall
  caja(7.2, 8.8, 4.24, 6.72, 7.98, ZB, 'concreto', GRIS);
  caja(11.45, 12.28, 0, 6.72, 7.96, ZB, 'concreto', GRIS);

  // bottle wall: rusty frame with woven racks of bottles
  const bx0 = 8.8, bx1 = 11.45, by0 = 0.35, by1 = 7.05;
  caja(bx0, bx1, 0, by0, 7.9, ZB, 'concreto', CONC);
  caja(bx0, bx1, by0, by1, 7.97, ZB, 'metal', 0x25231f);
  const verdes = [0x59604f, 0x6b6c60, 0x474d42];
  rejilla(bx0, bx1, by0, by1, 4, 10, (a0, a1, y0, y1, i, j) => {
    const m = 0.05, w = a1 - a0 - 2 * m, h = y1 - y0 - 2 * m, n = 5;
    // skip the racks completely covered by the big bottle
    if ((i === 1 || i === 2) && j < 5) {
      if (i === 1) pano('frente', a0 + m, 9.32, y0 + m, y1 - m, 7.95, 'liso', verdes[j % 3]);
      else pano('frente', 10.63, a1 - m, y0 + m, y1 - m, 7.95, 'liso', verdes[j % 3]);
      return;
    }
    for (let k = 0; k < n; k++) {
      const col = verdes[(i + j * 2 + k) % 3];
      if ((i + j) % 2) {
        const s = w / n;
        caja(a0 + m + k * s + 0.02, a0 + m + (k + 1) * s - 0.02, y0 + m, y1 - m, 7.93, 7.98, 'liso', col);
      } else {
        const s = h / n;
        caja(a0 + m, a1 - m, y0 + m + k * s + 0.02, y0 + m + (k + 1) * s - 0.02, 7.93, 7.98, 'liso', col);
      }
    }
  });
  for (let i = 0; i <= 4; i++) {
    const x = bx0 + 0.03 + i * (bx1 - bx0 - 0.06) / 4;
    caja(x - 0.03, x + 0.03, by0, by1, 7.91, 7.98, 'metal', OXIDO);
  }
  for (let j = 0; j <= 10; j += 2) {
    const y = by0 + 0.03 + j * (by1 - by0 - 0.06) / 10;
    caja(bx0, bx1, y - 0.03, y + 0.03, 7.915, 7.98, 'metal', OXIDO);
  }
  // big steel bottle
  const bc = 9.97, bw = 0.66, bn = 0.23, zb = 7.86;
  caja(bc - bw, bc + bw, by0, 3.95, zb, 7.98, 'metal', 0x693a2a);
  let wa = bw, ya = 3.95;
  for (let k = 1; k <= 6; k++) {
    const t = k / 6 * Math.PI / 2;
    const wb = bn + (bw - bn) * Math.cos(t), yb = 3.95 + 0.55 * Math.sin(t);
    cuad([bc - wa, ya, zb], [bc + wa, ya, zb], [bc + wb, yb, zb], [bc - wb, yb, zb], 'metal', 0x693a2a);
    cuad([bc - wa, ya, zb], [bc - wb, yb, zb], [bc - wb, yb, 7.98], [bc - wa, ya, 7.98], 'metal', OXIDO);
    cuad([bc + wa, ya, zb], [bc + wb, yb, zb], [bc + wb, yb, 7.98], [bc + wa, ya, 7.98], 'metal', OXIDO);
    wa = wb; ya = yb;
  }
  caja(bc - bn, bc + bn, 4.48, 5.35, zb, 7.98, 'metal', 0x693a2a);
  caja(bc - bn - 0.03, bc + bn + 0.03, 5.15, 5.27, zb - 0.02, 7.98, 'metal', OXIDO);
  // Wine Bar logo
  aviso('frente', bc - 0.58, bc + 0.58, 2.66, 3.0, zb - 0.015, 'WINE BAR', {fondo: 0x693a2a, tinta: 0xf0ece4});
  aviso('frente', bc - 0.17, bc + 0.17, 3.02, 3.16, zb - 0.015, 'THE', {fondo: 0x693a2a, tinta: 0xf0ece4});
  caja(bc - 0.6, bc + 0.6, 2.6, 2.63, zb - 0.02, zb, 'liso', 0xf0ece4);
  caja(bc - 0.6, bc - 0.2, 3.06, 3.09, zb - 0.02, zb, 'liso', 0xf0ece4);
  caja(bc + 0.2, bc + 0.6, 3.06, 3.09, zb - 0.02, zb, 'liso', 0xf0ece4);
  for (let f = 0; f < 3; f++) {
    for (let i = 0; i < 3 - f; i++) {
      disco(bc - 0.13 + f * 0.065 + i * 0.13, 3.25 + f * 0.11, zb - 0.02, 0.062, 'metal', 0xd6b45a);
    }
  }

  // red garage door
  pano('frente', 12.3, 14.9, 0, 3.05, 8.38, 'metal', ROJO);
  for (let k = 1; k < 6; k++) {
    caja(12.32, 14.88, k * 0.47 - 0.015, k * 0.47 + 0.015, 8.35, 8.4, 'metal', 0x7c2217);
  }
  caja(12.3, 14.92, 2.82, 3.1, 8.02, 8.4, 'metal', 0xb23a26);
  caja(12.3, 12.4, 0, 2.82, 8.05, 8.4, 'metal', ROJO);
  caja(14.8, 14.9, 0, 2.82, 8.05, 8.4, 'metal', ROJO);
  aviso('frente', 13.35, 13.77, 1.72, 2.26, 8.335, 'P', {fondo: 0xe8e8e8, tinta: 0x1a1a1a});
  // small upper window with a heavy black frame
  ventana('frente', 13.7, 14.62, 6.3, 7.2, ZB, {vidrio: 0x5d6b78, marco: NEGRO2, grosor: 0.12, saliente: 0.12});
  // wall lamp
  caja(14.68, 14.82, 7.42, 7.52, 7.92, ZB, 'metal', NEGRO2);

  // terrace: glazed doors and striped awning against the brick wall
  ventana('frente', 1.4, 5.8, HT + 0.03, 6.55, ZB, {vidrio: VID, marco: NEGRO2, nx: 5, ny: 1});
  const ns = 16, tx0 = 1.0, tx1 = 6.2;
  for (let i = 0; i < ns; i++) {
    const a = tx0 + i * (tx1 - tx0) / ns, b = tx0 + (i + 1) * (tx1 - tx0) / ns;
    const col = i % 2 ? 0xe3d8d0 : 0xb5685c;
    inclinado(a, b, 6.2, 5.4, 6.8, ZB, 'liso', col);
    pano('frente', a, b, 5.98, 6.2, 5.4, 'liso', col);
  }
  caja(tx0, tx1, 6.14, 6.2, 5.4, 5.46, 'metal', 0xd8d8d8);
  caja(tx0, tx0 + 0.07, HT, 6.2, 5.4, 5.47, 'metal', 0xc9c9c9);
  caja(tx1 - 0.07, tx1, HT, 6.2, 5.4, 5.47, 'metal', 0xc9c9c9);

  // ---------- rear wings following the stepped lot ----------
  const HR = 6.4;
  caja(0, 5.6, 0, HR, Z1, 21.8, 'ladrillo', LAD2);
  caja(0, 2.3, 0, HR, 21.8, 24.6, 'ladrillo', LAD2);
  caja(0, 5.6, HR, HR + 0.2, Z1, 21.8, 'concreto', 0x6f6c67);
  caja(0, 2.3, HR, HR + 0.2, 21.8, 24.6, 'concreto', 0x6f6c67);
  ventana('fondo', 0.6, 1.7, 4.0, 5.3, 24.6, {vidrio: VID, marco: NEGRO2});
  ventana('fondo', 3.2, 4.7, 4.0, 5.3, 21.8, {vidrio: VID, marco: NEGRO2, nx: 2});
  ventana('fondo', 3.4, 4.4, 0.02, 2.3, 21.8, {vidrio: 0x394147, marco: NEGRO2});
  rejilla(6.2, 14.6, 0.9, 7.4, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.4, a1 - 0.4, y0 + 0.5, y1 - 0.9, Z1, {vidrio: VID, marco: NEGRO2, nx: 2});
  }, {margenX: 0, margenY: 0});

  // The right side is a brick party wall against the tall neighbour: left blank.

  // ---------- rooftop: black water tanks and hatch ----------
  const tanque = (cx, cz, r, y1) => {
    const n = 12, yb = H + 0.25, yt = y1 - 0.2, r2 = r * 0.55;
    caja(cx - r, cx + r, H, yb, cz - r, cz + r, 'concreto', 0x6d6a65);
    for (let i = 0; i < n; i++) {
      const t = i * Math.PI * 2 / n, u = (i + 1) * Math.PI * 2 / n;
      const c0 = Math.cos(t), s0 = Math.sin(t), c1 = Math.cos(u), s1 = Math.sin(u);
      cuad([cx + r * c0, yb, cz + r * s0], [cx + r * c1, yb, cz + r * s1],
           [cx + r * c1, yt, cz + r * s1], [cx + r * c0, yt, cz + r * s0], 'liso', 0x1d1e21);
      cuad([cx + r * c0, yt, cz + r * s0], [cx + r * c1, yt, cz + r * s1],
           [cx + r2 * c1, y1 - 0.06, cz + r2 * s1], [cx + r2 * c0, y1 - 0.06, cz + r2 * s0], 'liso', 0x26272b);
    }
    const q = r2 * 0.95;
    caja(cx - q, cx + q, y1 - 0.2, y1, cz - q, cz + q, 'liso', 0x1d1e21);
  };
  tanque(8.3, 10.2, 0.62, 9.6);
  tanque(6.8, 10.6, 0.5, 9.2);
  caja(11.2, 12.6, H, 8.7, 13.5, 14.9, 'concreto', 0x85817a);
  caja(2.5, 5.0, H, 8.35, 12.5, 14.5, 'metal', 0x5a5e62);
}
