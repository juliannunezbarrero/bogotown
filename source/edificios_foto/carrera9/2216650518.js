export const medidas = { ancho: 12.0, fondo: 12.3, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb06c4c, BRICK2 = 0x9a5a40, CONC = 0xb3a998, TILE = 0x4d3129,
        FRAME = 0xcdc8be, GLASS = 0x4a444a, BEIGE = 0x9c8d66, DARK = 0x1f1c1b,
        ZINC = 0x8d9092, ZINC2 = 0x74787b, RAIL = 0x3c3f42, WHITE = 0xe2e2de;

  // ---- oblique wall planes: P(u, y, d), d = outward offset ----
  const mk = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / L, dz = (z1 - z0) / L;
    const P = (u, y, d) => [x0 + dx * u + dz * d, y, z0 + dz * u - dx * d];
    P.L = L;
    return P;
  };
  const F = mk(0, 0, 11.44, 1.393);
  const S = mk(11.44, 1.393, 11.94, 11.84);
  const B = mk(11.94, 11.84, 0, 12.24);
  const I = mk(0, 12.24, 0, 0);

  const quad = (P, u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const box = (P, u0, u1, y0, y1, d0, d1, m, c) => {
    quad(P, u0, u1, y0, y1, d1, m, c);
    cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, c);
    cuad(P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), m, c);
    cuad(P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), m, c);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
  };
  const prism = (p, y0, y1, m, c) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], m, c);
  };
  const barra = (P, u0, y0, u1, y1, w, d, c) => {
    const l = Math.hypot(u1 - u0, y1 - y0), a = -(y1 - y0) / l * w / 2, b = (u1 - u0) / l * w / 2;
    cuad(P(u0 - a, y0 - b, d), P(u1 - a, y1 - b, d), P(u1 + a, y1 + b, d), P(u0 + a, y0 + b, d), 'metal', c);
  };
  // window: cuts = inner mullion positions (fractions)
  const win = (P, u0, u1, y0, y1, cuts, o = {}) => {
    const d = o.d || 0, g = 0.05, c = o.marco || FRAME;
    quad(P, u0, u1, y0, y1, d + 0.015, 'vidrio', o.vidrio || GLASS);
    box(P, u0, u1, y0, y0 + g, d, d + 0.05, 'metal', c);
    box(P, u0, u1, y1 - g, y1, d, d + 0.05, 'metal', c);
    box(P, u0, u0 + g, y0, y1, d, d + 0.05, 'metal', c);
    box(P, u1 - g, u1, y0, y1, d, d + 0.05, 'metal', c);
    for (const k of cuts) {
      const m = u0 + (u1 - u0) * k;
      box(P, m - 0.02, m + 0.02, y0, y1, d, d + 0.045, 'metal', c);
    }
    if (!o.liso) {
      box(P, u0 - 0.06, u1 + 0.06, y0 - 0.09, y0, d, d + 0.055, 'ladrillo', BRICK2);
      quad(P, u0 - 0.06, u1 + 0.06, y1, y1 + 0.16, d + 0.012, 'ladrillo', BRICK2);
    }
  };
  const sunburst = (P, u0, u1, y0, y1, d) => {
    const n = 7, w = u1 - u0, h = y1 - y0;
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) / n * Math.PI / 2;
      const t = Math.min(w / Math.cos(a), h / Math.sin(a));
      barra(P, u1, y0, u1 - Math.cos(a) * t, y0 + Math.sin(a) * t, 0.025, d, BEIGE);
    }
    for (const r of [0.35, 0.65]) barra(P, u1 - w * r, y0, u1, y0 + h * r, 0.025, d, BEIGE);
  };
  const rail = (P, u0, u1, y0, y1, d) => {
    box(P, u0, u1, y1 - 0.05, y1, d - 0.04, d, 'metal', RAIL);
    box(P, u0, u1, y0 + 0.08, y0 + 0.11, d - 0.03, d, 'metal', RAIL);
    const n = Math.max(2, Math.round((u1 - u0) / 0.14));
    for (let i = 0; i <= n; i++) {
      const u = u0 + 0.012 + (u1 - u0 - 0.024) * i / n;
      quad(P, u - 0.011, u + 0.011, y0, y1, d - 0.015, 'metal', RAIL);
    }
  };
  // sign board following the oblique front; rows = [y0, y1, text, background, ink]
  const sign = (u0, u1, y0, y1, body, rows) => {
    const a = F(u0, 0, 0), b = F(u1, 0, 0), p = a[2] - 0.09;
    caja(a[0], b[0], y0, y1, p + 0.012, b[2] + 0.02, 'liso', body);
    for (const r of rows) aviso('frente', a[0], b[0], r[0], r[1], p, r[2], { fondo: r[3], tinta: r[4] });
  };

  // ---- main massing ----
  caja(0.15, 11.3, 0, 2.7, 2.7, 11.75, 'concreto', 0x6b6259);
  caja(0.05, 11.38, 2.7, 8.3, 1.5, 11.75, 'ladrillo', BRICK);
  quad(F, 0, F.L, 2.7, 8.45, 0, 'ladrillo', BRICK);
  quad(S, 0, S.L, 2.7, 8.45, 0, 'ladrillo', BRICK);
  quad(S, 0, S.L, 0, 2.7, 0, 'liso', TILE);
  quad(B, 0, B.L, 0, 8.45, 0, 'ladrillo', 0xa56a4e);
  quad(I, 0, I.L, 0, 8.45, 0, 'ladrillo', 0xa56a4e);
  cuad([0, 8.4, 0], [11.44, 8.4, 1.393], [11.94, 8.4, 11.84], [0, 8.4, 12.24], 'concreto', 0x9a9388);

  // concrete slab bands on both street fronts
  for (const P of [F, S]) {
    box(P, 0, P.L, 2.68, 2.95, 0, 0.05, 'concreto', CONC);
    box(P, 0, P.L, 5.62, 5.8, 0, 0.04, 'concreto', CONC);
    box(P, 0, P.L, 8.25, 8.45, 0, 0.05, 'concreto', CONC);
  }
  box(B, 0, B.L, 5.62, 5.8, 0, 0.03, 'concreto', CONC);
  box(B, 0, B.L, 2.7, 2.9, 0, 0.03, 'concreto', CONC);

  // ---- main facade windows ----
  win(F, 0.45, 2.27, 6.7, 7.98, [0.36, 0.68], { vidrio: 0x4b4152 });
  win(F, 2.85, 4.88, 6.7, 7.98, [0.33, 0.8], { vidrio: 0x4b4152 });
  win(F, 5.62, 6.76, 6.7, 7.98, [0.32, 0.66], { vidrio: 0x56514f });
  win(F, 7.9, 10.05, 6.7, 7.98, [0.22, 0.76], { vidrio: 0x6a6a6c });
  win(F, 0.43, 2.3, 3.98, 5.15, [0.38, 0.69], { vidrio: 0x574a44 });
  win(F, 2.83, 4.78, 3.98, 5.15, [0.4, 0.64], { vidrio: 0x574a44 });
  win(F, 5.72, 6.9, 3.98, 5.15, [0.36], { vidrio: 0x55565a });
  box(F, 5.76, 6.14, 4.02, 4.08, 0.03, 0.06, 'metal', WHITE);
  box(F, 5.76, 6.14, 5.05, 5.11, 0.03, 0.06, 'metal', WHITE);
  box(F, 5.76, 5.82, 4.02, 5.11, 0.03, 0.06, 'metal', WHITE);
  box(F, 6.08, 6.14, 4.02, 5.11, 0.03, 0.06, 'metal', WHITE);
  win(F, 8.05, 10.2, 3.98, 5.15, [0.2, 0.74], { vidrio: 0x4d3f3d });

  // ---- side street windows ----
  win(S, 0.9, 2.9, 6.7, 7.98, [0.25, 0.75], { vidrio: 0x5d5a5a });
  win(S, 4.2, 5.8, 6.7, 7.98, [0.5]);
  win(S, 7.2, 9.2, 6.7, 7.98, [0.25, 0.75]);
  win(S, 0.9, 2.25, 3.98, 5.15, [0.5], { vidrio: 0x2f2d30 });
  win(S, 3.05, 4.45, 3.98, 5.15, [0.5], { vidrio: 0x6a5a50 });
  win(S, 5.6, 6.95, 3.98, 5.15, [0.5]);
  win(S, 7.9, 9.3, 3.98, 5.15, [0.5]);
  // side ground floor: grilled windows and metal doors
  for (const u of [0.9, 4.5, 7.7]) {
    win(S, u, u + 1.5, 0.95, 2.5, [0.5], { liso: 1, marco: BEIGE, vidrio: 0x2c2a2a });
    sunburst(S, u + 0.05, u + 1.45, 1.0, 2.45, 0.055);
  }
  for (const u of [3.0, 6.5]) {
    box(S, u, u + 0.95, 0, 2.5, 0, 0.04, 'metal', BEIGE);
    quad(S, u + 0.12, u + 0.83, 1.2, 2.35, 0.05, 'vidrio', 0x34302c);
    for (let i = 0; i < 5; i++) barra(S, u + 0.2 + i * 0.14, 1.2, u + 0.2 + i * 0.14, 2.35, 0.02, 0.055, BEIGE);
  }

  // ---- back windows ----
  for (const y of [3.95, 6.7]) for (const u of [1.4, 5.2, 9.0])
    win(B, u, u + 1.5, y, y + 1.2, [0.5]);
  win(B, 5.2, 6.7, 1.1, 2.2, [0.5]);
  box(B, 2, 2.95, 0, 2.2, 0, 0.04, 'metal', 0x6f6656);

  // ---- main ground floor: recessed shops between tiled piers ----
  cuad(F(0.13, 0, -1), F(F.L - 0.02, 0, -1), F(F.L - 0.02, 2.7, -1), F(0.13, 2.7, -1), 'liso', DARK);
  cuad(F(0, 0.03, 0), F(F.L, 0.03, 0), F(F.L, 0.03, -1), F(0.13, 0.03, -1), 'liso', 0xa39d92);
  cuad(F(0, 2.69, 0), F(F.L, 2.69, 0), F(F.L, 2.69, -1), F(0.13, 2.69, -1), 'liso', 0x8b857b);
  for (const [a, b] of [[0.05, 0.38], [2.4, 2.7], [3.5, 3.9], [7.02, 7.5], [10.7, F.L]]) {
    box(F, a, b, 0, 2.7, -0.4, 0, 'liso', TILE);
    for (let y = 0.45; y < 2.6; y += 0.45) quad(F, a, b, y, y + 0.015, 0.004, 'liso', 0x33201b);
  }
  quad(F, 0, 0.05, 0, 2.7, 0, 'liso', TILE);

  // shop 1: grilled side window, dark opening
  quad(F, 0.4, 1.0, 0.9, 2.65, -0.3, 'vidrio', 0x3a3630);
  quad(F, 0.4, 1.0, 0, 0.9, -0.3, 'metal', 0x6d6350);
  sunburst(F, 0.42, 0.98, 0.95, 2.6, -0.28);
  box(F, 0.98, 1.04, 0, 2.7, -0.34, -0.26, 'metal', BEIGE);
  box(F, 0.38, 2.4, 2.5, 2.7, -0.35, -0.1, 'metal', 0x77705f);
  box(F, 0.38, 0.43, 0, 2.7, -0.3, 0.02, 'metal', BEIGE);
  box(F, 2.35, 2.4, 0, 2.7, -0.3, 0.02, 'metal', BEIGE);
  quad(F, 1.15, 1.75, 0.03, 1.55, -0.85, 'liso', 0xa9aaa6);

  // beige metal street door
  quad(F, 2.7, 3.5, 0, 2.7, -0.1, 'metal', BEIGE);
  quad(F, 2.82, 3.38, 0.95, 1.95, -0.085, 'vidrio', 0x3a352c);
  quad(F, 2.78, 3.42, 2.08, 2.6, -0.085, 'vidrio', 0x3a352c);
  sunburst(F, 2.78, 3.42, 2.08, 2.6, -0.07);
  for (let i = 0; i < 5; i++) barra(F, 2.88 + i * 0.11, 0.95, 2.88 + i * 0.11, 1.95, 0.025, -0.07, BEIGE);
  box(F, 3.08, 3.12, 0, 2.05, -0.1, -0.06, 'metal', 0x857650);
  quad(F, 3.55, 3.85, 2.32, 2.52, 0.012, 'liso', 0x1a1a1a);
  quad(F, 3.59, 3.81, 2.36, 2.48, 0.016, 'liso', 0xd8d8d4);

  // Idearte: grilled door with sunburst transom, then wide opening
  quad(F, 3.9, 4.65, 1.95, 2.65, -0.1, 'vidrio', 0x4a4436);
  sunburst(F, 3.92, 4.63, 1.97, 2.63, -0.08);
  quad(F, 3.95, 4.6, 0.1, 1.85, -0.1, 'vidrio', 0x5a5444);
  quad(F, 3.95, 4.6, 0.1, 0.65, -0.09, 'metal', 0x8e8264);
  for (const u of [3.9, 4.58]) box(F, u, u + 0.07, 0, 2.7, -0.12, 0.02, 'metal', BEIGE);
  for (const y of [0.05, 0.98, 1.16, 1.86]) box(F, 3.9, 4.65, y, y + 0.07, -0.12, 0.01, 'metal', BEIGE);
  for (let i = 1; i < 7; i++) barra(F, 3.95 + i * 0.093, 0.1, 3.95 + i * 0.093, 1.86, 0.014, -0.075, BEIGE);
  quad(F, 4.68, 7.0, 0.03, 2.69, -0.95, 'liso', 0xb9b4aa);
  quad(F, 5.35, 6.05, 0.4, 2.6, -0.93, 'metal', 0x8b8e8e);
  for (let i = 0; i < 10; i++) quad(F, 5.35, 6.05, 0.5 + i * 0.21, 0.53 + i * 0.21, -0.92, 'metal', 0x5f6262);
  quad(F, 6.15, 6.95, 0.03, 2.45, -0.93, 'vidrio', 0x8a8172);
  box(F, 4.65, 7.02, 2.55, 2.7, -0.35, -0.05, 'metal', 0x8b8675);
  box(F, 6.95, 7.02, 0, 2.7, -0.4, 0.02, 'metal', BEIGE);
  // display cabinet
  box(F, 4.72, 5.28, 0.03, 2.2, -0.55, -0.15, 'metal', 0xc9c9c4);
  quad(F, 4.77, 5.23, 1.2, 2.1, -0.14, 'vidrio', 0x7f8a80);
  quad(F, 4.77, 5.23, 0.4, 1.12, -0.14, 'vidrio', 0x8a6a62);
  quad(F, 4.77, 5.0, 0.1, 0.34, -0.14, 'liso', 0x2f5f96);
  quad(F, 5.02, 5.23, 0.1, 0.34, -0.14, 'liso', 0xa33a34);
  for (const y of [1.42, 1.65, 1.88, 0.75]) quad(F, 4.77, 5.23, y, y + 0.02, -0.13, 'metal', WHITE);

  // sunburst window beside the motorcycle workshop
  box(F, 7.5, 8.38, 0, 1.0, -0.4, 0, 'liso', TILE);
  win(F, 7.5, 8.38, 1.0, 2.66, [], { liso: 1, marco: BEIGE, vidrio: 0x5c5f4e, d: -0.03 });
  sunburst(F, 7.55, 8.33, 1.05, 2.6, 0.012);
  box(F, 8.38, 8.46, 0, 2.7, -0.4, 0.02, 'metal', BEIGE);

  // workshop opening
  box(F, 8.46, 10.7, 2.5, 2.7, -0.4, -0.05, 'metal', 0x6b6454);
  box(F, 10.63, 10.7, 0, 2.7, -0.35, 0.02, 'metal', BEIGE);
  quad(F, 8.6, 10.55, 1.25, 2.3, -0.97, 'vidrio', 0x35302e);
  for (const y of [0.8, 1.25, 1.75, 2.25]) box(F, 8.5, 10.6, y, y + 0.04, -1, -0.8, 'metal', 0x5a4a40);

  // ---- shop signs ----
  sign(0.04, 1.32, 2.95, 3.86, 0xd6e8f0, [
    [3.55, 3.86, 'SERVICIO', 0xcfe6f2, 0x15181c],
    [3.13, 3.55, 'Reparación de lavadoras', 0xe3eff3, 0x20303c],
    [2.95, 3.13, '3208448876', 0x2456a4, 0xffffff]]);
  sign(1.32, 2.62, 2.95, 3.86, 0xd6e8f0, [
    [3.55, 3.86, 'TÉCNICO', 0xcfe6f2, 0x15181c],
    [3.13, 3.55, 'neveras, secadoras', 0xa9d3c4, 0x20303c],
    [2.95, 3.13, '3209603199', 0x2456a4, 0xffffff]]);
  sign(4.0, 4.62, 2.85, 3.92, 0xc4282c, [
    [3.02, 3.92, 'I', 0xc4282c, 0xffffff],
    [2.85, 3.02, 'Av 9 # 162 A-27', 0xf0f0ee, 0x222222]]);
  sign(4.62, 6.02, 2.85, 3.92, 0xc4282c, [
    [3.44, 3.86, 'IDEARTE', 0xececea, 0x2a2a2c],
    [3.02, 3.44, 'CORTINAS', 0xececea, 0x2a2a2c],
    [2.85, 3.02, '312 320 5315 - 310 286 5596', 0xf0f0ee, 0x222222]]);
  sign(6.02, 7.3, 2.85, 3.92, 0xc4282c, [
    [3.68, 3.88, 'Sheer en screen', 0x232325, 0xf2f2f2],
    [3.46, 3.68, 'Panel japonés', 0x232325, 0xf2f2f2],
    [3.24, 3.46, 'Black outs', 0x232325, 0xf2f2f2],
    [3.02, 3.24, 'Persianas', 0x232325, 0xf2f2f2],
    [2.85, 3.02, 'ideartescortinas', 0xf0f0ee, 0x222222]]);
  sign(7.36, 7.7, 2.8, 3.08, 0x1a1a1a, [[2.8, 3.08, '162A-27', 0x1a1a1a, 0xe8e8e8]]);
  sign(8.6, 9.6, 2.9, 3.86, 0x1f4a3c, [
    [3.56, 3.86, 'TALLER', 0x2d6a58, 0xf0f4ff],
    [2.9, 3.56, 'MOTOS', 0x24503a, 0xc9d63c]]);
  sign(9.6, 10.75, 2.9, 3.86, 0x1f4a3c, [
    [3.48, 3.86, 'CLUTCH', 0x2f7a66, 0x101414],
    [3.06, 3.48, 'Reparación y repuestos', 0x2f7a66, 0xf0f0e0],
    [2.9, 3.06, '310', 0xe4e4d8, 0x1a4030]]);

  // ---- terrace parapet: brick piers and railings ----
  const T = 8.45, H = 9.35;
  const pf = [[0.04, 0.42], [2.12, 2.48], [4.2, 4.54], [6.3, 6.66], [7.55, 7.85], [11.16, F.L]];
  for (const [a, b] of pf) {
    box(F, a, b, T - 0.05, H - 0.05, -0.28, 0, 'ladrillo', BRICK);
  }
  for (let i = 0; i < pf.length - 1; i++) rail(F, pf[i][1], pf[i + 1][0], T, H, -0.08);
  const ps = [[0, 0.32], [2.9, 3.22], [5.8, 6.12], [8.5, 8.82], [10.12, S.L]];
  for (const [a, b] of ps) box(S, a, b, T - 0.05, H - 0.05, -0.28, 0, 'ladrillo', BRICK);
  for (let i = 0; i < ps.length - 1; i++) rail(S, ps[i][1], ps[i + 1][0], T, H, -0.08);
  box(B, 0.02, B.L - 0.02, 8.4, 9.3, -0.15, 0, 'ladrillo', 0xa56a4e);
  box(I, 0.02, 4.4, 8.4, 9.3, -0.15, 0, 'ladrillo', 0xa56a4e);
  box(I, 10.6, 12.1, 8.4, 9.0, -0.15, 0, 'ladrillo', 0xa56a4e);

  // terrace banners
  sign(0.6, 1.78, 8.55, 9.12, 0xd9a860, [[8.55, 9.12, 'BORDADOS', 0xd9a45c, 0xf6f0e4]]);
  sign(7.6, 9.25, 8.47, 9.42, 0xb79a80, [
    [8.86, 9.42, 'RGB', 0xb79a80, 0xf4ece0],
    [8.47, 8.86, 'Confecciones', 0xb79a80, 0xf4ece0]]);
  sign(9.25, 10.95, 8.47, 9.42, 0xb79a80, [
    [9.1, 9.42, 'Confección y Uniformes', 0xb79a80, 0xf4ece0],
    [8.78, 9.1, 'Bordados - Dotaciones', 0xb79a80, 0xf4ece0],
    [8.47, 8.78, '310 287', 0xb79a80, 0xf4ece0]]);

  // ---- set-back top floor rooms ----
  const xz = (u, d) => { const q = F(u, 0, d); return [q[0], q[2]]; };
  prism([xz(0.25, -1.1), xz(3.7, -1.1), [3.6, 8], [0.12, 8]], 8.35, 10.82, 'liso', WHITE);
  prism([xz(3.7, -2.3), xz(5.75, -2.3), [5.5, 8], [3.5, 8]], 8.35, 10.8, 'liso', 0x7d7770);
  prism([xz(5.5, -0.6), xz(7.4, -0.6), [7.3, 8], [5.45, 8]], 8.35, 10.58, 'metal', 0xa9adad);
  for (let i = 0; i < 13; i++) {
    const u = 5.55 + i * 0.145;
    quad(F, u, u + 0.06, 8.4, 10.57, -0.585, 'metal', 0x90959a);
  }
  box(F, 5.18, 5.5, 8.35, 10.7, -0.95, -0.55, 'ladrillo', BRICK2);
  win(F, 0.98, 3.25, 8.6, 10.35, [0.62], { liso: 1, d: -1.1, marco: 0x24262a, vidrio: 0x59636c });
  win(F, 3.85, 5.05, 8.45, 10.2, [0.5], { liso: 1, d: -2.3, marco: 0x4b4a48, vidrio: 0x3e4246 });
  // wooden frame and loose panel leaning on the railing
  for (const u of [2.82, 3.22]) box(F, u, u + 0.06, 8.4, 9.75, -0.18, -0.12, 'liso', 0x9c6238);
  for (const y of [9.05, 9.69]) box(F, 2.82, 3.28, y, y + 0.06, -0.18, -0.12, 'liso', 0x9c6238);
  cuad(F(4.25, 9.5, -0.13), F(5.0, 8.5, -0.13), F(5.45, 9.05, -0.13), F(4.75, 10.05, -0.13), 'liso', 0xcfc7b4);

  // ---- corrugated roofs ----
  const zf = x => x * 0.1218;
  // left roof, over the white room
  const NL = 32;
  for (let i = 0; i < NL; i++) {
    const a = 5.35 * i / NL, b = 5.35 * (i + 1) / NL;
    const r0 = i % 2 ? 0.03 : -0.03, r1 = -r0;
    cuad([a, 10.75 + r0, zf(a) - 0.4], [b, 10.75 + r1, zf(b) - 0.4], [b, 11.02 + r1, 8.2], [a, 11.02 + r0, 8.2],
      'metal', i % 2 ? ZINC : ZINC2);
  }
  for (let i = 0; i < 5; i++) {
    const x = 0.1 + i * 1.27;
    cuad([x, 10.58, zf(x) - 0.3], [x, 10.74, zf(x) - 0.3], [x, 11.0, 8.1], [x, 10.84, 8.1], 'metal', 0x4a3b35);
    cuad([x, 10.6, zf(x) - 0.3], [x + 0.07, 10.6, zf(x + 0.07) - 0.3], [x + 0.07, 10.85, 8.1], [x, 10.85, 8.1], 'metal', 0x4a3b35);
  }
  box(F, 0.06, 5.3, 10.6, 10.68, 0.02, 0.08, 'metal', 0x5a5350);
  for (const u of [0.1, 5.2]) box(F, u, u + 0.06, 8.4, 10.76, -0.08, -0.02, 'metal', 0x6a6866);

  // right roof: open shelter rising toward the street corner
  const NR = 40, yR = t => 10.55 + 1.07 * t;
  for (let i = 0; i < NR; i++) {
    const s = i / NR, t = (i + 1) / NR;
    const a = 5.2 + 6.3 * s, b = 5.2 + 6.3 * t, c = 5.2 + 6.7 * s, e = 5.2 + 6.7 * t;
    const r0 = i % 2 ? 0.03 : -0.03, r1 = -r0;
    cuad([a, yR(s) + r0, zf(a) - 0.3], [b, yR(t) + r1, zf(b) - 0.3], [e, yR(t) + r1, 11.8], [c, yR(s) + r0, 11.8],
      'metal', i % 2 ? 0x7b7674 : 0x625e5d);
  }
  // beams along the slope and posts
  for (const k of [0, 0.25, 0.5, 0.75, 1]) {
    const z0 = zf(5.2) - 0.2 + k * (11.6 - zf(5.2)), z1 = zf(11.4) - 0.2 + k * (11.6 - zf(11.4));
    const xe = 11.4 + 0.4 * k;
    cuad([5.25, 10.42, z0], [xe, 11.45, z1], [xe, 11.59, z1], [5.25, 10.56, z0], 'metal', 0x4a4340);
  }
  const post = (q, c) => {
    const y = yR(Math.min(1, (q[0] - 5.2) / 6.6));
    caja(q[0] - 0.04, q[0] + 0.04, 8.35, y, q[2] - 0.04, q[2] + 0.04, 'metal', c);
  };
  post(F(7.7, 0, -0.14), 0x6d7f8c);
  post(F(11.3, 0, -0.14), 0x8fa6b5);
  post(S(3.06, 0, -0.14), 0x6d7f8c);
  post(S(5.96, 0, -0.14), 0x6d7f8c);
  post(S(10.2, 0, -0.14), 0x6d7f8c);
  post([5.4, 0, 11.6], 0x6d7f8c);
  post([8.6, 0, 11.6], 0x6d7f8c);

  // satellite dish on the left corner pier
  box(F, 0.12, 0.17, 9.25, 9.75, -0.1, -0.05, 'metal', 0x55585a);
  for (let i = 0; i < 6; i++) {
    const a0 = i * Math.PI / 6, a1 = a0 + Math.PI / 6, r = 0.32, u = 0.4, y = 9.8, d = -0.04;
    cuad(F(u + r * Math.cos(a0), y + r * Math.sin(a0), d), F(u + r * Math.cos(a1), y + r * Math.sin(a1), d),
      F(u - r * Math.cos(a0), y - r * Math.sin(a0), d), F(u - r * Math.cos(a1), y - r * Math.sin(a1), d), 'metal', 0x77736f);
  }
}
