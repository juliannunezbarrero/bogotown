export const medidas = { ancho: 13.0, fondo: 14.0, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a4f3c, CON = 0xa89f8c, BANDA = 0xb9aa8c, PURP = 0x3f3672, AMAR = 0xe3a01f,
        VERDE = 0x12694a, BLAN = 0xdedde0, MARCO = 0xb4b4ae, VID = 0x46525a, NEGRO = 0x1d1e22;
  const X0 = 2.9, X1 = 9.5, XR = 12.85, H = 10.6, HM = 4.2, HW = 9.4;

  // ---------- volumes ----------
  caja(X0, X1, 0, H, 0.15, 14, 'ladrillo', LAD);
  caja(0.1, X0, 0, HW, 7.05, 14, 'ladrillo', LAD);
  caja(X1, XR, 0, HM, 0.15, 14, 'concreto', CON);
  caja(X1, XR, HM, 5.1, 0.15, 0.35, 'liso', PURP);
  caja(X0, X1, HM, H + 0.1, 0.05, 0.2, 'liso', PURP);

  // ---------- roofs and copings ----------
  techo(X0, X1, 0.2, 14, H + 0.02, 'concreto', 0x77736b);
  caja(X0, X0 + 0.2, H, H + 0.1, 0.2, 14, 'concreto', 0x6f6a63);
  caja(X1 - 0.2, X1, H, H + 0.1, 0.2, 14, 'concreto', 0x6f6a63);
  caja(X0 + 0.2, X1 - 0.2, H, H + 0.1, 13.8, 14, 'concreto', 0x6f6a63);
  techo(0.1, X0, 7.05, 14, HW + 0.02, 'concreto', 0x77736b);
  caja(0.1, X0, HW, HW + 0.12, 7.05, 7.25, 'concreto', 0x6f6a63);
  caja(0.1, 0.3, HW, HW + 0.12, 7.25, 14, 'concreto', 0x6f6a63);

  // black water tanks
  function tanque(cx, cz, y0, h, r) {
    const b = [], t = [], n = 8;
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) * Math.PI * 2 / n;
      b.push([cx + Math.cos(a) * r * 0.82, y0, cz + Math.sin(a) * r * 0.82]);
      t.push([cx + Math.cos(a) * r, y0 + h, cz + Math.sin(a) * r]);
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      cuad(b[i], b[j], t[j], t[i], 'liso', NEGRO);
    }
    cuad(t[0], t[1], t[2], t[3], 'liso', 0x2a2b30);
    cuad(t[0], t[3], t[4], t[7], 'liso', 0x2a2b30);
    cuad(t[4], t[5], t[6], t[7], 'liso', 0x2a2b30);
  }
  caja(7.4, 9.2, H, H + 0.45, 10.6, 13.4, 'concreto', CON);
  tanque(8.3, 11.4, H + 0.45, 1.1, 0.62);
  caja(7.8, 9.0, H + 0.45, H + 0.95, 12.3, 13.3, 'concreto', 0x8d877b);
  tanque(0.85, 8.6, HW, 0.95, 0.42);
  tanque(1.75, 8.6, HW, 0.95, 0.42);
  tanque(1.75, 9.6, HW, 0.95, 0.42);

  // ---------- right side: bands and strip windows ----------
  const pisos = [[6.05, 7.1], [8.45, 9.45]];
  for (const [y0, y1] of pisos) {
    caja(X1, X1 + 0.04, y1 + 0.05, y1 + 0.4, 0.2, 14, 'concreto', BANDA);
    ventana('der', 3.3, 9.6, y0, y1, X1, {vidrio: VID, marco: MARCO, nx: 5, ny: 1});
    ventana('der', 11.3, 13.5, y0, y1, X1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- left side, in front of the rear wing ----------
  for (const [y0, y1] of [[5.3, 7.1], [7.75, 9.45]]) {
    caja(X0 - 0.04, X0, y1 + 0.05, y1 + 0.4, 0.2, 7.05, 'concreto', 0xc9c1b0);
    ventana('izq', 2.7, 6.5, y0, y1, X0, {vidrio: 0x2b3136, marco: 0x8b8a84, nx: 4, ny: 2});
  }

  // ---------- rear wing, street-facing ----------
  for (const [y0, y1] of [[1.2, 3.1], [4.1, 5.8], [6.55, 8.4]]) {
    caja(0.1, X0, y1 + 0.05, y1 + 0.4, 7.01, 7.05, 'concreto', BANDA);
    ventana('frente', 0.45, 2.6, y0, y1, 7.05, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  }

  // ---------- back ----------
  for (const [y0, y1] of [[1.2, 2.6], [5.6, 7.1], [8.0, 9.45]]) {
    pano('fondo', X0, X1, y1 + 0.08, y1 + 0.4, 13.995, 'concreto', BANDA);
    for (let i = 0; i < 3; i++) {
      const a = 3.3 + i * 2.05;
      ventana('fondo', a, a + 1.6, y0, y1, 13.93, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }

  // ---------- mural (blank wall painted with a large face) ----------
  const MW = X1 - X0, MB = HM + 0.05, MH = H + 0.1 - MB;
  const mp = (u, v, z) => [X0 + u * MW, MB + v * MH, z];
  // stacked trapezoids: rows of [v, uLeft, uRight]
  function franjas(rows, z, col) {
    for (let i = 0; i < rows.length - 1; i++) {
      const a = rows[i], b = rows[i + 1];
      cuad(mp(a[1], a[0], z), mp(a[2], a[0], z), mp(b[2], b[0], z), mp(b[1], b[0], z), 'liso', col);
    }
  }
  const Z1 = 0.03, Z2 = 0.01, Z3 = -0.01, Z4 = -0.03, Z5 = -0.05;
  // blue / teal haze
  franjas([[0.99, 0.35, 0.9], [0.86, 0.22, 0.97], [0.7, 0.72, 0.98]], Z1, 0x37527f);
  franjas([[0.72, 0.03, 0.17], [0.5, 0.05, 0.2], [0.3, 0.02, 0.24]], Z1, 0x3b5688);
  franjas([[0.56, 0.86, 0.98], [0.3, 0.8, 0.99]], Z1, 0x54407f);
  // hair
  franjas([[0.83, 0.42, 0.68], [0.79, 0.3, 0.8], [0.7, 0.23, 0.87], [0.58, 0.2, 0.89],
    [0.46, 0.18, 0.88], [0.4, 0.24, 0.84]], Z2, 0x1b1d26);
  // face
  franjas([[0.7, 0.42, 0.72], [0.63, 0.32, 0.8], [0.5, 0.29, 0.82], [0.38, 0.32, 0.8],
    [0.25, 0.4, 0.71], [0.14, 0.48, 0.63]], Z3, 0x8b8e9b);
  // light planes
  franjas([[0.68, 0.46, 0.66], [0.6, 0.4, 0.72]], Z4, 0xb2b4bd);
  franjas([[0.56, 0.53, 0.59], [0.42, 0.52, 0.61], [0.36, 0.48, 0.65], [0.33, 0.51, 0.62]], Z4, 0xc9cad0);
  franjas([[0.43, 0.34, 0.47], [0.33, 0.39, 0.48]], Z4, 0xa7a9b3);
  franjas([[0.43, 0.66, 0.78], [0.33, 0.65, 0.73]], Z4, 0x6b6e7c);
  // brows, eyes
  cuad(mp(0.33, 0.555, Z4), mp(0.5, 0.545, Z4), mp(0.49, 0.58, Z4), mp(0.36, 0.595, Z4), 'liso', 0x1f2029);
  cuad(mp(0.62, 0.545, Z4), mp(0.8, 0.565, Z4), mp(0.76, 0.605, Z4), mp(0.63, 0.58, Z4), 'liso', 0x1f2029);
  for (const c of [0.42, 0.7]) {
    franjas([[0.525, c - 0.04, c + 0.04], [0.5, c - 0.075, c + 0.075], [0.47, c - 0.04, c + 0.04]], Z4, 0x30323d);
    franjas([[0.518, c - 0.03, c + 0.03], [0.5, c - 0.055, c + 0.055], [0.478, c - 0.03, c + 0.03]], Z5, 0x9fc9c2);
    franjas([[0.514, c - 0.013, c + 0.013], [0.482, c - 0.013, c + 0.013]], Z5 - 0.015, 0x15161c);
  }
  // mouth
  franjas([[0.31, 0.51, 0.62], [0.285, 0.47, 0.66], [0.25, 0.52, 0.61]], Z5, 0x17171d);
  // grey-violet lower lettering and teal lettering
  for (let i = 0; i < 6; i++) {
    const u = 0.14 + i * 0.12, d = (i % 2) * 0.025;
    cuad(mp(u, 0.03 + d, Z4), mp(u + 0.1, 0.02 + d, Z4), mp(u + 0.13, 0.16, Z4), mp(u + 0.01, 0.16, Z4),
      'liso', i % 2 ? 0x6f7193 : 0x5b5d82);
  }
  cuad(mp(0.03, 0.09, Z5), mp(0.92, 0.12, Z5), mp(0.97, 0.18, Z5), mp(0.08, 0.15, Z5), 'liso', 0x5fa7a4);
  for (let i = 0; i < 6; i++) {
    const u = 0.1 + i * 0.142, d = (i % 2) * 0.02;
    cuad(mp(u, 0.11 + d, Z5 - 0.02), mp(u + 0.11, 0.1 + d, Z5 - 0.02),
      mp(u + 0.135, 0.25 + d, Z5 - 0.02), mp(u + 0.02, 0.24 + d, Z5 - 0.02), 'liso', i % 2 ? 0x74bdb5 : 0x86cbc1);
    cuad(mp(u + 0.05, 0.15 + d, Z5 - 0.035), mp(u + 0.075, 0.15 + d, Z5 - 0.035),
      mp(u + 0.085, 0.2 + d, Z5 - 0.035), mp(u + 0.06, 0.2 + d, Z5 - 0.035), 'liso', 0x3f6f80);
  }
  // small tags
  aviso('frente', X0 + 0.35, X0 + 1.45, 9.85, 10.3, 0.03, 'BRIZ', {fondo: PURP, tinta: 0xd9d6ea});
  franjas([[0.42, 0.89, 0.905], [0.33, 0.89, 0.905]], Z2, 0xb9b3dc);
  franjas([[0.383, 0.85, 0.945], [0.367, 0.85, 0.945]], Z3, 0xb9b3dc);
  // block courses
  for (let i = 1; i < 6; i++) {
    const y = MB + MH * i / 6;
    pano('frente', X0, X0 + 0.16 * MW, y, y + 0.02, 0.02, 'liso', 0x2f2959);
    pano('frente', X1 - 0.1 * MW, X1, y, y + 0.02, 0.02, 'liso', 0x2f2959);
  }

  // ---------- low purple wall over the yard, with graffiti and razor wire ----------
  aviso('frente', 9.75, 11.05, 4.35, 5.0, 0.13, 'VCS', {fondo: PURP, tinta: 0xe9b93a});
  aviso('frente', 11.2, 12.0, 4.5, 4.95, 0.13, 'RIC', {fondo: PURP, tinta: 0x9d93c9});
  cuad([12.0, 4.25, 0.13], [12.8, 4.25, 0.13], [12.8, 4.85, 0.13], [12.3, 4.6, 0.13], 'liso', 0x4f9a98);
  baranda('frente', X1 + 0.05, XR - 0.05, 5.1, 0.25, {alto: 0.35, color: 0x77716c, cada: 0.16});

  // ---------- street wall: concrete beam, white columns, painted panels ----------
  const YP = 3.75;
  caja(X0, XR, YP, HM, 0.03, 0.15, 'concreto', 0x99917f);
  for (const [a, b] of [[2.9, 3.15], [6.1, 6.45], [9.42, 9.76], [9.81, 10.15], [12.6, 12.85]]) {
    caja(a, b, 0, YP, -0.06, 0.15, 'liso', BLAN);
    caja(a, b, YP, HM + 0.15, -0.09, 0.15, 'concreto', 0x7f786b);
  }

  const L = {u0: 0.13, u1: 0.87, v0: 0.2, v1: 0.85};
  function panel(a, b, blanco) {
    const W = b - a, X = u => a + u * W, Y = v => v * YP;
    pano('frente', a, b, 0, YP, 0.14, 'liso', AMAR);
    pano('frente', a, a + 0.09, 0, YP, 0.12, 'liso', VERDE);
    pano('frente', b - 0.09, b, 0, YP, 0.12, 'liso', VERDE);
    // openwork blocks: dark openings behind a staggered lattice
    pano('frente', X(L.u0), X(L.u1), Y(L.v0), Y(L.v1), 0.11, 'vidrio', 0x2a2217);
    const nx = 20, ny = 24, du = (L.u1 - L.u0) / nx, dv = (L.v1 - L.v0) / ny;
    for (let j = 0; j < ny; j++) for (let i = j % 2; i < nx; i += 2) {
      const u = L.u0 + (i + 0.5) * du, v = L.v0 + (j + 0.5) * dv;
      const ua = Math.max(L.u0, u - du * 0.72), ub = Math.min(L.u1, u + du * 0.72);
      pano('frente', X(ua), X(ub), Y(v - dv * 0.46), Y(v + dv * 0.46), 0.09, 'liso',
        blanco(u, v) ? 0xd2cfd6 : AMAR);
    }
    return {
      linea(u0, v0, u1, v1) {
        const xa = X(u0), ya = Y(v0), xb = X(u1), yb = Y(v1);
        const d = Math.hypot(xb - xa, yb - ya), t = 0.05;
        const nxx = -(yb - ya) / d * t, nyy = (xb - xa) / d * t;
        cuad([xa + nxx, ya + nyy, 0.07], [xb + nxx, yb + nyy, 0.07],
          [xb - nxx, yb - nyy, 0.07], [xa - nxx, ya - nyy, 0.07], 'liso', VERDE);
      },
      trap(v0, l0, r0, v1, l1, r1) {
        cuad([X(l0), Y(v0), 0.1], [X(r0), Y(v0), 0.1], [X(r1), Y(v1), 0.1], [X(l1), Y(v1), 0.1], 'liso', BLAN);
      }
    };
  }

  // letter E
  const e = panel(3.15, 6.1, (u, v) => u > 0.24 && v > 0.3 && v < 0.68 && !(u < 0.6 && v > 0.42 && v < 0.57));
  e.trap(0.3, L.u1, 0.965, 0.68, L.u1, 0.965);
  e.linea(0.24, 0.68, 0.97, 0.68);
  e.linea(0.24, 0.3, 0.97, 0.3);
  e.linea(0.24, 0.57, 0.6, 0.57);
  e.linea(0.24, 0.42, 0.6, 0.42);
  e.linea(0.6, 0.42, 0.6, 0.57);
  e.linea(0.24, 0.57, 0.24, 0.68);
  e.linea(0.24, 0.3, 0.24, 0.42);

  // letter N
  const n = panel(6.45, 9.42, (u, v) =>
    (u < 0.68 && u > 0.27 + (1 - v) / 0.31 * 0.41) || (u > 0.27 && u < 0.27 + (0.42 - v) / 0.42 * 0.41));
  n.trap(0.85, 0.468, 0.68, 0.995, 0.277, 0.68);
  n.trap(0.005, 0.27, 0.675, 0.2, 0.27, 0.485);
  n.linea(0.28, 0.985, 0.68, 0.69);
  n.linea(0.68, 0.69, 0.68, 0.995);
  n.linea(0.27, 0.42, 0.67, 0.015);
  n.linea(0.27, 0.005, 0.27, 0.42);

  // letter O
  const o = panel(10.15, 12.6, (u, v) => u > 0.28 && u < 0.72 && v > 0.34 && v < 0.71);
  o.linea(0.26, 0.33, 0.74, 0.33);
  o.linea(0.26, 0.72, 0.74, 0.72);
  o.linea(0.27, 0.33, 0.27, 0.72);
  o.linea(0.73, 0.33, 0.73, 0.72);
}
