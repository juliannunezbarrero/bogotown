export const medidas = { ancho: 7.5, fondo: 14.0, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa56d4f, BR2 = 0x8a5840, BRD = 0x7c4c38;
  const MARCO = 0x2e2c28, NEGRO = 0x1d1e22, BLANCO = 0xd6d5d2, AZUL = 0x1f2f6e, ROJO = 0xc42a30;
  const L = 0.4, R = 7.44, B = 13.94;      // wall planes
  const DX0 = 0.83, DX1 = 4.05, DH = 2.62; // shop opening
  const REC = 0.9;                         // shop recess
  const ROOF = 6.2, PAR = 6.62, TOP = 6.8;

  // ---------- massing ----------
  caja(L, R, 0, DH, REC, B, 'ladrillo', BR);
  caja(L, DX0, 0, DH, 0, REC, 'ladrillo', BR);
  caja(DX1, R, 0, DH, 0, REC, 'ladrillo', BR);
  caja(L, R, DH, ROOF, 0, B, 'ladrillo', BR);

  // parapets
  const t = 0.2;
  caja(L, R, ROOF, PAR, 0, t, 'ladrillo', BR);
  caja(L, R, ROOF, PAR, B - t, B, 'ladrillo', BR);
  caja(L, L + t, ROOF, PAR, t, B - t, 'ladrillo', BR);
  caja(R - t, R, ROOF, PAR, t, B - t, 'ladrillo', BR);
  // projecting brick coping
  const c = 0.05;
  caja(L - c, R + c, PAR, TOP, -c, t + c, 'ladrillo', BRD);
  caja(L - c, R + c, PAR, TOP, B - t - c, B + c, 'ladrillo', BRD);
  caja(L - c, L + t + c, PAR, TOP, t + c, B - t - c, 'ladrillo', BRD);
  caja(R - t - c, R + c, PAR, TOP, t + c, B - t - c, 'ladrillo', BRD);
  // roof surface and small rooftop elements
  techo(L + t, R - t, t, B - t, ROOF + 0.02, 'concreto', 0x85827b);
  caja(4.6, 5.8, ROOF, ROOF + 0.35, 8, 9.2, 'concreto', 0x9a968c);
  techo(4.7, 5.7, 8.1, 9.1, ROOF + 0.37, 'vidrio', 0x52646a);

  // polygonal disc on a plane x = p
  const disco = (p, cy, cz, r, mat, col) => {
    const N = 16;
    const q = (i) => [p, cy + r * Math.sin(i * 2 * Math.PI / N), cz + r * Math.cos(i * 2 * Math.PI / N)];
    for (let i = 0; i < N; i += 2) cuad([p, cy, cz], q(i), q(i + 1), q(i + 2), mat, col);
  };

  // satellite dish
  caja(0.68, 0.73, ROOF, 6.85, 3.48, 3.53, 'metal', 0x55585c);
  disco(0.675, 6.8, 3.5, 0.33, 'liso', 0x2f5f86);

  // ---------- shopfront ----------
  pano('frente', DX0, DX1, 0, DH, REC - 0.01, 'liso', 0x24262a);
  techo(DX0, DX1, 0, REC, 0.03, 'concreto', 0xa9a59b);
  ventana('frente', 1.72, 3.15, 0.05, 2.5, REC - 0.02, {vidrio: 0x2b3438, marco: MARCO, nx: 2, ny: 1});
  // steel frame of the opening
  caja(DX0, DX0 + 0.07, 0, DH, -0.03, 0.06, 'metal', MARCO);
  caja(DX1 - 0.07, DX1, 0, DH, -0.03, 0.06, 'metal', MARCO);
  caja(DX0, DX1, DH - 0.1, DH, -0.03, 0.06, 'metal', MARCO);

  // diamond lattice leaf on plane z
  const hoja = (x0, x1, y0, y1, z) => {
    const g = 0.05, w = x1 - x0, h = y1 - y0, e = 0.013, step = 0.2;
    caja(x0, x0 + g, y0, y1, z, z + 0.04, 'metal', NEGRO);
    caja(x1 - g, x1, y0, y1, z, z + 0.04, 'metal', NEGRO);
    caja(x0, x1, y0, y0 + g, z, z + 0.04, 'metal', NEGRO);
    caja(x0, x1, y1 - g, y1, z, z + 0.04, 'metal', NEGRO);
    caja(x0, x1, y0 + h * 0.48, y0 + h * 0.48 + g, z, z + 0.04, 'metal', NEGRO);
    const n = Math.floor((w + h) / step);
    for (let i = 1; i <= n; i++) {
      const k = -w + i * step;
      const u0 = Math.max(0, -k), u1 = Math.min(w, h - k);
      if (u1 - u0 < 0.04) continue;
      const v0 = y0 + u0 + k, v1 = y0 + u1 + k;
      cuad([x0 + u0, v0 - e, z], [x0 + u1, v1 - e, z], [x0 + u1, v1 + e, z], [x0 + u0, v0 + e, z], 'metal', 0x2a2723);
      cuad([x1 - u0, v0 - e, z], [x1 - u1, v1 - e, z], [x1 - u1, v1 + e, z], [x1 - u0, v0 + e, z], 'metal', 0x2a2723);
    }
  };
  // left leaf: ochre shutter with green posters behind the lattice
  caja(DX0 + 0.05, 1.7, 0.03, 2.53, 0.03, 0.09, 'liso', 0x9b8350);
  pano('frente', 0.98, 1.3, 0.65, 1.35, 0.02, 'liso', 0x2f5a48);
  pano('frente', 1.34, 1.62, 0.65, 1.35, 0.02, 'liso', 0x2c5344);
  aviso('frente', 0.98, 1.6, 2.0, 2.3, 0.02, 'OPEN 24h', {fondo: 0x6f7470, tinta: 0xe0e0dc});
  hoja(DX0 + 0.04, 1.72, 0.04, 2.53, -0.02);
  // right leaf: dark glass with lattice and the yellow offer poster
  caja(3.17, DX1 - 0.05, 0.03, 2.53, 0.03, 0.09, 'vidrio', 0x30383a);
  hoja(3.17, DX1 - 0.04, 0.04, 2.53, -0.02);
  caja(3.27, 3.98, 0.82, 2.18, -0.05, -0.02, 'liso', 0xe8d23a);
  aviso('frente', 3.3, 3.95, 1.83, 2.13, -0.06, 'ECONOMÍA', {fondo: 0xe8d23a, tinta: ROJO});
  aviso('frente', 3.3, 3.95, 1.25, 1.8, -0.06, '20%', {fondo: 0xe8d23a, tinta: 0x26409a});
  pano('frente', 3.27, 3.98, 0.82, 1.12, -0.06, 'liso', 0x2a3a94);

  // ---------- main facade windows ----------
  ventana('frente', 0.85, 3.98, 3.52, 4.92, 0, {vidrio: 0x3a464e, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 5.42, 6.72, 3.45, 4.98, 0, {vidrio: 0x3f5650, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 5.42, 6.72, 0.8, 2.0, 0, {vidrio: 0x2f6f6c, marco: MARCO, nx: 2, ny: 1});
  aviso('frente', 5.52, 6.62, 1.65, 1.92, -0.065, 'X-RAY', {fondo: 0x1d4a4a, tinta: 0xe6ece8});
  pano('frente', 5.55, 6.0, 0.95, 1.35, -0.05, 'liso', 0x6fae9f);
  // brick sills
  caja(5.35, 6.79, 3.37, 3.45, -0.05, 0, 'ladrillo', BR2);
  caja(5.35, 6.79, 0.72, 0.8, -0.05, 0, 'ladrillo', BR2);
  // yellow sticker
  pano('frente', 5.5, 5.68, 3.55, 3.73, -0.05, 'liso', 0xd9c53a);

  // hairdresser sign
  caja(0.48, 3.75, 4.98, 5.72, -0.1, 0, 'liso', NEGRO);
  aviso('frente', 0.95, 3.6, 5.2, 5.68, -0.11, 'PELUQUERIA', {fondo: NEGRO, tinta: 0xe2e2de});
  aviso('frente', 1.6, 2.95, 5.02, 5.19, -0.11, 'JELMER LOPEZ', {fondo: NEGRO, tinta: 0xc4c4c0});

  // ---------- wrap-around pharmacy sign ----------
  const S = 0.15, ZF = -0.25, SX1 = 4.95, SZ1 = 9.4;
  caja(S, SX1, 2.95, 3.55, ZF, 0, 'liso', BLANCO);
  caja(S, SX1, 2.6, 2.95, ZF, 0, 'liso', AZUL);
  caja(S, L, 2.95, 3.55, 0, SZ1, 'liso', BLANCO);
  caja(S, L, 2.6, 2.95, 0, SZ1, 'liso', AZUL);
  const pf = ZF - 0.01, pi = S - 0.01;
  aviso('frente', 1.2, 4.25, 3.0, 3.5, pf, 'La Economía', {fondo: BLANCO, tinta: ROJO});
  aviso('frente', 0.35, 1.65, 2.66, 2.9, pf, '605 3699090', {fondo: AZUL, tinta: 0xf0f0ee});
  aviso('frente', 2.1, 3.35, 2.63, 2.93, pf, 'Droguería', {fondo: AZUL, tinta: 0xf0e6b0});
  aviso('frente', 3.8, 4.85, 2.66, 2.9, pf, '601 6150955', {fondo: AZUL, tinta: 0xf0f0ee});
  aviso('izq', 1.8, 7.4, 3.0, 3.5, pi, 'La Economía', {fondo: BLANCO, tinta: ROJO});
  aviso('izq', 0.2, 2.0, 2.66, 2.9, pi, '601 6150955', {fondo: AZUL, tinta: 0xf0f0ee});
  aviso('izq', 3.3, 5.2, 2.63, 2.93, pi, 'Droguería', {fondo: AZUL, tinta: 0xf0e6b0});
  aviso('izq', 7.2, 9.1, 2.66, 2.9, pi, '605 3699090', {fondo: AZUL, tinta: 0xf0f0ee});
  // small camera on the sign corner
  caja(0.18, 0.3, 3.55, 3.67, -0.2, -0.05, 'liso', 0xc9c9c6);

  // ---------- left side facade ----------
  ventana('izq', 2.9, 5.9, 3.5, 5.1, L, {vidrio: 0x3c544f, marco: MARCO, nx: 2, ny: 1});
  aviso('izq', 3.1, 4.3, 4.25, 4.5, L - 0.05, 'PELUQUERIA', {fondo: 0x3c544f, tinta: 0x16211f});
  // lower window with the blue landscape poster
  ventana('izq', 3.1, 6.1, 0.75, 2.1, L, {vidrio: 0x4a7fa6, marco: MARCO, nx: 2, ny: 1});
  pano('izq', 3.2, 4.5, 0.85, 1.12, L - 0.05, 'liso', 0x2f6b4d);
  pano('izq', 3.45, 3.75, 1.12, 1.45, L - 0.05, 'liso', 0x285b45);
  pano('izq', 3.95, 4.3, 1.12, 1.55, L - 0.05, 'liso', 0x2d6448);
  pano('izq', 3.2, 4.5, 1.8, 1.92, L - 0.05, 'liso', 0xb9d6e4);
  caja(L - 0.05, L, 0.67, 0.75, 3.0, 6.2, 'ladrillo', BR2);
  // small barred window near the corner
  ventana('izq', 0.55, 1.6, 1.1, 1.78, L, {vidrio: 0x9a9c98, marco: MARCO, nx: 4, ny: 2});
  for (let i = 0; i < 6; i++) {
    const z = 0.65 + i * 0.165;
    caja(L - 0.09, L, 1.1, 1.78, z, z + 0.02, 'metal', 0x3a3632);
  }
  // small high and low windows towards the back
  ventana('izq', 9.7, 10.7, 5.15, 5.58, L, {vidrio: 0x39434a, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 9.75, 10.75, 1.8, 2.25, L, {vidrio: 0x2e363a, marco: MARCO, nx: 2, ny: 1});

  // JL round logo by the corner
  caja(L - 0.06, L, 5.2, 5.64, 0.35, 0.79, 'liso', NEGRO);
  disco(L - 0.065, 5.42, 0.57, 0.35, 'liso', NEGRO);
  aviso('izq', 0.38, 0.76, 5.22, 5.62, L - 0.075, 'JL', {fondo: NEGRO, tinta: 0xe6e6e2});

  // conduits
  caja(L - 0.03, L, 3.55, 5.5, 2.3, 2.33, 'metal', 0x4a3a32);
  caja(L - 0.03, L, 5.47, 5.5, 1.9, 2.33, 'metal', 0x4a3a32);
  caja(L - 0.03, L, 2.15, 2.6, 2.6, 2.63, 'metal', 0x2c2724);

  // hairdresser entrance at the far end of the side street
  caja(L - 0.05, L, 0, 2.3, 11.7, 11.8, 'metal', NEGRO);
  caja(L - 0.05, L, 0, 2.3, 12.95, 13.05, 'metal', NEGRO);
  caja(L - 0.05, L, 2.2, 2.3, 11.7, 13.05, 'metal', NEGRO);
  pano('izq', 11.8, 12.95, 0, 2.2, L - 0.01, 'liso', 0x33241e);
  caja(L - 0.04, L, 0.1, 2.1, 12.35, 12.39, 'metal', 0x1c1614);
  caja(L - 0.08, L - 0.01, 1.0, 1.15, 12.25, 12.3, 'metal', 0xa8a49a);
  // awning
  const AX = 0.04, A0 = 10.95, A1 = 13.75;
  cuad([L, 2.75, A0], [L, 2.75, A1], [AX, 2.52, A1], [AX, 2.52, A0], 'liso', 0xb9b6ae);
  cuad([L, 2.75, A0], [AX, 2.52, A0], [AX, 2.36, A0], [L, 2.36, A0], 'liso', NEGRO);
  cuad([L, 2.75, A1], [AX, 2.52, A1], [AX, 2.36, A1], [L, 2.36, A1], 'liso', NEGRO);
  caja(AX, AX + 0.02, 2.36, 2.52, A0, A1, 'liso', NEGRO);
  aviso('izq', A0 + 0.2, A1 - 0.2, 2.37, 2.51, AX - 0.01, 'JL PELUQUERIA', {fondo: NEGRO, tinta: 0xdcdcd8});
  // sign and small logo above the entrance
  caja(L - 0.08, L, 2.85, 3.4, 11.2, 13.4, 'liso', NEGRO);
  aviso('izq', 11.3, 13.3, 2.9, 3.2, L - 0.09, 'PELUQUERIA', {fondo: NEGRO, tinta: 0xe2e2de});
  aviso('izq', 11.8, 12.8, 3.22, 3.37, L - 0.09, 'JELMER LOPEZ', {fondo: NEGRO, tinta: 0xc4c4c0});
  caja(L - 0.05, L, 3.65, 3.95, 12.15, 12.45, 'liso', NEGRO);
  disco(L - 0.055, 3.8, 12.3, 0.25, 'liso', NEGRO);
  aviso('izq', 12.16, 12.44, 3.66, 3.94, L - 0.065, 'JL', {fondo: NEGRO, tinta: 0xe2e2de});

  // ---------- graffiti on the right part of the ground floor ----------
  const trazo = (x0, y0, x1, y1, w, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2, z = -0.012;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const zigzag = (x, y, w, h, n, g, col) => {
    for (let i = 0; i < n; i++) {
      const a = i % 2;
      trazo(x + i * w / n, y + (a ? h : 0), x + (i + 1) * w / n, y + (a ? 0 : h), g, col);
    }
  };
  zigzag(4.68, 0.28, 1.2, 0.32, 8, 0.15, 0x23301f);
  zigzag(4.7, 0.3, 1.16, 0.28, 8, 0.08, 0x5f9a35);
  zigzag(4.2, 1.72, 0.85, 0.25, 7, 0.03, 0x3a302c);
  zigzag(4.25, 1.3, 0.8, 0.25, 7, 0.03, 0xb5aaa2);
  zigzag(4.35, 0.75, 0.5, 0.3, 5, 0.025, 0xa89a92);
  zigzag(6.9, 1.2, 0.4, 0.4, 4, 0.035, 0x2a2624);
  zigzag(6.88, 0.6, 0.45, 0.35, 5, 0.035, 0x33485a);
  zigzag(6.45, 0.35, 0.7, 0.18, 6, 0.025, 0x5a5f9a);

  // ---------- back (inferred: plain brick wall with two small windows) ----------
  ventana('fondo', 1.6, 2.8, 3.9, 4.9, B, {vidrio: 0x3f4a4e, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
  ventana('fondo', 4.8, 6.0, 3.9, 4.9, B, {vidrio: 0x3f4a4e, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
  // right side is a blank brick party wall
}
