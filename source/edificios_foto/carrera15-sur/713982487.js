export const medidas = { ancho: 18.5, fondo: 34.2, alto: 10.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 18.5, D = 34.2, C = W / 2;
  const STONE = 0xd8ccb0, TRIM = 0xe6dcc4, JOINT = 0xb9ac90, SIDE = 0xb8ae9b;
  const IRON = 0x27302d, GLASS = 0x9db0a7, RED = 0xcb4f45, ROOF = 0x8b8a84;
  const OA = 5.65, OB = 12.85, REC = 10;

  // ---------- helpers ----------
  // flat annulus sector facing the street; zb: depth its edges return to (null = no edges)
  const arco = (cx, cy, r0, r1, a0, a1, n, z, zb, mat, col) => {
    for (let i = 0; i < n; i++) {
      const s = a0 + (a1 - a0) * i / n, t = a0 + (a1 - a0) * (i + 1) / n;
      const cs = Math.cos(s), ss = Math.sin(s), ct = Math.cos(t), st = Math.sin(t);
      cuad([cx + r0 * cs, cy + r0 * ss, z], [cx + r1 * cs, cy + r1 * ss, z],
           [cx + r1 * ct, cy + r1 * st, z], [cx + r0 * ct, cy + r0 * st, z], mat, col);
      if (zb !== null) {
        cuad([cx + r1 * cs, cy + r1 * ss, z], [cx + r1 * cs, cy + r1 * ss, zb],
             [cx + r1 * ct, cy + r1 * st, zb], [cx + r1 * ct, cy + r1 * st, z], mat, col);
      }
    }
  };
  // straight flat bar between two points at depth z
  const barra = (x0, y0, x1, y1, g, z, mat, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], mat, col);
  };

  // ---------- main volumes ----------
  caja(0, OA, 0, 8, 0.4, D, 'concreto', SIDE);
  caja(OB, W, 0, 8, 0.4, D, 'concreto', SIDE);
  caja(OA, OB, 5.3, 8, 0.4, D, 'concreto', SIDE);
  caja(OA, OB, 0, 5.3, REC, D, 'concreto', SIDE);

  // ---------- gabled roof ----------
  const EY = 8.6, RY = 10.25;
  const ry = x => EY + (RY - EY) * (1 - Math.abs(x - C) / C);
  pano('izq', 0.4, D, 8, EY, 0, 'concreto', SIDE);
  pano('der', 0.4, D, 8, EY, W, 'concreto', SIDE);
  cuad([0, EY, 0.4], [C, RY, 0.4], [C, RY, D], [0, EY, D], 'metal', ROOF);
  cuad([C, RY, 0.4], [W, EY, 0.4], [W, EY, D], [C, RY, D], 'metal', ROOF);
  cuad([0, 8, D], [C, 8, D], [C, RY, D], [0, EY, D], 'concreto', SIDE);
  cuad([C, 8, D], [W, 8, D], [W, EY, D], [C, RY, D], 'concreto', SIDE);
  for (let k = 0; k < 6; k++) {
    const z0 = 3 + k * 5.1;
    for (const [xa, xb] of [[2.5, 7], [11.5, 16]]) {
      cuad([xa, ry(xa) + 0.03, z0], [xb, ry(xb) + 0.03, z0], [xb, ry(xb) + 0.03, z0 + 1.1],
           [xa, ry(xa) + 0.03, z0 + 1.1], 'liso', 0xc5cbc6);
    }
  }
  for (let k = 1; k < 12; k++) {
    const z = 0.4 + k * 2.8;
    cuad([0, EY + 0.02, z], [C, RY + 0.02, z], [C, RY + 0.02, z + 0.08], [0, EY + 0.02, z + 0.08], 'metal', 0x6f6e69);
    cuad([C, RY + 0.02, z], [W, EY + 0.02, z], [W, EY + 0.02, z + 0.08], [C, RY + 0.02, z + 0.08], 'metal', 0x6f6e69);
  }
  caja(C - 0.18, C + 0.18, RY - 0.08, RY + 0.06, 0.4, D, 'metal', 0x77766f);

  // ---------- arched side bays ----------
  const R = 1.8, SP = 4.95;
  const bay = (cx, xa, xb) => {
    const l = cx - R, r = cx + R, N = 18;
    caja(xa, l, 0, 8, 0, 0.4, 'concreto', STONE);
    caja(r, xb, 0, 8, 0, 0.4, 'concreto', STONE);
    for (let i = 0; i < N; i++) {
      const s = Math.PI - Math.PI * i / N, t = Math.PI - Math.PI * (i + 1) / N;
      const x0 = cx + R * Math.cos(s), y0 = SP + R * Math.sin(s);
      const x1 = cx + R * Math.cos(t), y1 = SP + R * Math.sin(t);
      cuad([x0, y0, 0], [x1, y1, 0], [x1, 8, 0], [x0, 8, 0], 'concreto', STONE);
      cuad([x0, y0, 0], [x1, y1, 0], [x1, y1, 0.4], [x0, y0, 0.4], 'concreto', TRIM);
    }
    // archivolt
    arco(cx, SP, R, R + 0.32, 0, Math.PI, N, -0.12, 0, 'liso', TRIM);
    arco(cx, SP, R + 0.13, R + 0.17, 0, Math.PI, N, -0.127, null, 'liso', JOINT);
    // glass behind the ironwork
    caja(l, r, 0, 0.25, 0.02, 0.4, 'concreto', TRIM);
    ventana('frente', l, r, 0.25, SP, 0.36, {vidrio: GLASS, marco: IRON, grosor: 0.06, saliente: 0.05, nx: 4, ny: 2});
    pano('frente', l, r, SP, SP + R + 0.03, 0.36, 'vidrio', GLASS);
    // wrought iron grille
    const n = 20;
    for (let i = 0; i <= n; i++) {
      const x = l + 0.02 + (2 * R - 0.04) * i / n, g = i % 5 === 0 ? 0.03 : 0.013;
      caja(Math.max(l, x - g), Math.min(r, x + g), 0.25, SP, 0.17, 0.2, 'metal', IRON);
    }
    for (const y of [0.3, 0.62, 2.45, 3.75, 4.2, SP - 0.05]) {
      caja(l, r, y, y + 0.05, 0.155, 0.21, 'metal', IRON);
    }
    for (let i = 0; i < 10; i++) {
      const x = l + (i + 0.5) * 2 * R / 10;
      arco(x, 4.02, 0.08, 0.115, 0, Math.PI * 2, 8, 0.15, null, 'metal', IRON);
      arco(x, 0.48, 0.07, 0.1, 0, Math.PI * 2, 8, 0.15, null, 'metal', IRON);
    }
    // fanlight
    arco(cx, SP, 0.3, 0.36, 0, Math.PI, 10, 0.17, null, 'metal', IRON);
    arco(cx, SP, 1.08, 1.13, 0, Math.PI, 16, 0.17, null, 'metal', IRON);
    arco(cx, SP, 1.73, 1.8, 0, Math.PI, 18, 0.17, null, 'metal', IRON);
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI * i / 14, c = Math.cos(a), s = Math.sin(a);
      barra(cx + 0.33 * c, SP + 0.33 * s, cx + 1.1 * c, SP + 1.1 * s, 0.03, 0.175, 'metal', IRON);
    }
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * (i + 0.5) / 9, x = cx + 1.43 * Math.cos(a), y = SP + 1.43 * Math.sin(a);
      arco(x, y, 0.2, 0.245, 0, Math.PI * 2, 10, 0.17, null, 'metal', IRON);
      arco(x, y, 0.07, 0.115, 0, Math.PI * 2, 8, 0.17, null, 'metal', IRON);
      const b = Math.PI * i / 9;
      if (i > 0) barra(cx + 1.1 * Math.cos(b), SP + 1.1 * Math.sin(b), cx + 1.76 * Math.cos(b), SP + 1.76 * Math.sin(b), 0.03, 0.175, 'metal', IRON);
    }
    // stone courses above the arch
    for (const y of [7.25, 7.62]) pano('frente', xa, xb, y, y + 0.02, -0.006, 'liso', JOINT);
  };
  bay(2.8, 0, OA);
  bay(W - 2.8, OB, W);

  // ---------- wall above the entrance ----------
  caja(OA, OB, 5.3, 8, 0, 0.4, 'concreto', STONE);
  for (const y of [5.9, 7.7]) pano('frente', OA, OB, y, y + 0.02, -0.006, 'liso', JOINT);
  caja(4.75, W - 4.75, 5.3, 5.5, -0.34, 0, 'liso', TRIM);
  caja(4.75, W - 4.75, 5.5, 5.62, -0.42, 0, 'liso', TRIM);

  // ---------- fluted pilasters, two orders ----------
  for (const cx of [0.42, 5.2, W - 5.2, W - 0.42]) {
    caja(cx - 0.42, cx + 0.42, 0, 0.5, -0.4, 0, 'concreto', TRIM);
    caja(cx - 0.36, cx + 0.36, 0.5, 0.64, -0.36, 0, 'liso', TRIM);
    caja(cx - 0.31, cx + 0.31, 0.64, 4.98, -0.28, 0, 'concreto', TRIM);
    arco(cx, 0.26, 0.13, 0.21, 0, Math.PI * 2, 12, -0.43, -0.4, 'liso', TRIM);
    arco(cx, 0.26, 0.02, 0.07, 0, Math.PI * 2, 8, -0.42, -0.4, 'liso', JOINT);
    caja(cx - 0.36, cx + 0.36, 4.98, 5.12, -0.33, 0, 'liso', TRIM);
    caja(cx - 0.42, cx + 0.42, 5.12, 5.3, -0.4, 0, 'liso', TRIM);
    caja(cx - 0.42, cx + 0.42, 5.3, 5.62, -0.42, 0, 'liso', TRIM);
    caja(cx - 0.33, cx + 0.33, 5.62, 7.6, -0.2, 0, 'concreto', TRIM);
    caja(cx - 0.37, cx + 0.37, 7.6, 7.74, -0.25, 0, 'liso', TRIM);
    caja(cx - 0.42, cx + 0.42, 7.74, 8, -0.3, 0, 'liso', TRIM);
    for (let i = 0; i < 5; i++) {
      const x = cx - 0.22 + i * 0.11;
      pano('frente', x - 0.018, x + 0.018, 0.75, 4.88, -0.286, 'liso', JOINT);
      pano('frente', x - 0.018, x + 0.018, 5.72, 7.52, -0.206, 'liso', JOINT);
    }
  }

  // ---------- main cornice and pediment ----------
  caja(0, W, 8, 8.14, -0.34, 0.4, 'liso', TRIM);
  caja(0, W, 8.14, 8.3, -0.48, 0.4, 'liso', TRIM);
  const E0 = 8.75, A0 = 10.33, TH = 0.32;
  const py = x => E0 + (A0 - E0) * (1 - Math.abs(x - C) / C);
  for (const e of [0, W]) {
    cuad([e, 8.3, 0], [C, 8.3, 0], [C, A0, 0], [e, E0, 0], 'concreto', STONE);
    cuad([e, 8.3, 0.4], [C, 8.3, 0.4], [C, A0 + TH, 0.4], [e, E0 + TH, 0.4], 'concreto', SIDE);
    // raking cornice in two steps
    const paso = (b, t, z) => {
      cuad([e, E0 + b, z], [C, A0 + b, z], [C, A0 + t, z], [e, E0 + t, z], 'liso', TRIM);
      cuad([e, E0 + b, z], [C, A0 + b, z], [C, A0 + b, 0], [e, E0 + b, 0], 'liso', JOINT);
      cuad([e, E0 + b, z], [e, E0 + t, z], [e, E0 + t, 0.4], [e, E0 + b, 0.4], 'liso', TRIM);
    };
    paso(0, 0.15, -0.2);
    paso(0.15, TH, -0.42);
    cuad([e, E0 + TH, -0.42], [C, A0 + TH, -0.42], [C, A0 + TH, 0.4], [e, E0 + TH, 0.4], 'liso', 0xa79c86);
    pano(e === 0 ? 'izq' : 'der', 0, 0.4, 8.3, E0, e, 'concreto', STONE);
  }
  for (const y of [8.72, 9.1, 9.48, 9.86]) {
    const h = y < E0 ? 0 : C * (y + 0.02 - E0) / (A0 - E0);
    pano('frente', h, W - h, y, y + 0.02, -0.006, 'liso', JOINT);
  }

  // ---------- clock ----------
  const CY = 9.3;
  arco(C, CY, 0.02, 0.43, 0, Math.PI * 2, 20, -0.06, 0, 'liso', 0xe9e5d8);
  arco(C, CY, 0.43, 0.56, 0, Math.PI * 2, 20, -0.12, 0, 'liso', TRIM);
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * i / 6, c = Math.cos(a), s = Math.sin(a);
    barra(C + 0.31 * c, CY + 0.31 * s, C + 0.39 * c, CY + 0.39 * s, 0.035, -0.07, 'liso', 0x4a4740);
  }
  barra(C, CY, C + 0.2, CY - 0.05, 0.045, -0.075, 'liso', 0x33312d);
  barra(C, CY, C + 0.27, CY + 0.12, 0.03, -0.08, 'liso', 0x33312d);

  // ---------- red sign ----------
  caja(5.72, W - 5.72, 6.12, 7.55, -0.2, 0, 'liso', RED);
  aviso('frente', 7.1, W - 7.1, 6.44, 7.06, -0.21, 'PARQUEADERO', {fondo: RED, tinta: 0x2a1c1b});
  aviso('frente', 8.0, W - 8.0, 6.18, 6.43, -0.21, 'Exclusivo para clientes', {fondo: RED, tinta: 0x2a1c1b});
  const placa = (h, y0, y1, k, z, col) => {
    pano('frente', C - h + k, C + h - k, y0, y1, z, 'liso', col);
    const m = (y1 - y0) * 0.28;
    cuad([C - h, y0 + m, z], [C - h + k, y0, z], [C - h + k, y1, z], [C - h, y1 - m, z], 'liso', col);
    cuad([C + h - k, y0, z], [C + h, y0 + m, z], [C + h, y1 - m, z], [C + h - k, y1, z], 'liso', col);
  };
  placa(1.42, 7.07, 7.47, 0.2, -0.21, 0x231f1e);
  placa(1.37, 7.11, 7.43, 0.18, -0.218, 0xf4f1ea);
  aviso('frente', C - 1.15, C + 1.15, 7.13, 7.41, -0.226, 'PANAMERICANA', {fondo: 0xf4f1ea, tinta: 0x231f1e});

  // ---------- recessed vehicle entrance ----------
  techo(OA, OB, 0, REC, 0.02, 'concreto', 0x77756f);
  pano('der', 0.4, REC, 0, 5.3, OA + 0.01, 'liso', 0x8f8d85);
  pano('izq', 0.4, REC, 0, 5.3, OB - 0.01, 'liso', 0xa9a69c);
  pano('frente', OA, OB, 0, 5.3, REC - 0.01, 'liso', 0x55585a);
  cuad([OA, 5.28, 0], [OB, 5.28, 0], [OB, 5.28, REC], [OA, 5.28, REC], 'liso', 0xa5a49d);
  for (const z of [2.6, 5, 7.4]) caja(OA, OB, 4.95, 5.3, z, z + 0.2, 'liso', 0xc2c1b9);
  for (const x of [7.4, 10.4]) caja(x, x + 0.28, 0, 5.3, 7.4, 7.68, 'metal', 0x23508f);
  caja(OA, OB, 4.2, 4.5, REC - 0.12, REC, 'metal', 0x23508f);
  pano('frente', 8, 10.1, 1.2, 3.6, REC - 0.03, 'liso', 0xb8bab4);
  caja(OA, OA + 0.06, 2.1, 3.3, 5.6, 7.4, 'liso', 0xd3d2ca);
  caja(OB - 0.06, OB, 0, 2.2, 5.2, 6.2, 'liso', 0x7a4a34);
  caja(OB - 0.06, OB, 0, 2.2, 7.8, 8.8, 'liso', 0xd3d2ca);

  // dark ornamental lattice over the opening
  caja(OA, OB, 4.68, 5.3, 0.2, 0.26, 'metal', 0x1e2120);
  caja(OA, OB, 4.66, 4.74, 0.12, 0.28, 'metal', 0x353a37);
  const M = 18, mw = (OB - OA) / M;
  for (let i = 0; i < M; i++) {
    const x = OA + mw * i;
    barra(x, 4.76, x + mw, 5.26, 0.03, 0.19, 'metal', 0x555b55);
    barra(x, 5.26, x + mw, 4.76, 0.03, 0.188, 'metal', 0x555b55);
    arco(x + mw / 2, 5.01, 0.1, 0.135, 0, Math.PI * 2, 8, 0.185, null, 'metal', 0x555b55);
  }

  // open iron gate leaves folded inwards
  for (const x of [OA + 0.01, OB - 0.09]) {
    for (let i = 0; i <= 14; i++) {
      const z = 0.4 + i * 0.2;
      caja(x + 0.02, x + 0.06, 0.05, 4.62, z, z + 0.04, 'metal', 0x191c1b);
    }
    for (const y of [0.03, 0.9, 2.4, 3.8, 4.58]) {
      caja(x, x + 0.08, y, y + 0.08, 0.38, 3.26, 'metal', 0x191c1b);
    }
    caja(x, x + 0.08, 0.02, 0.9, 0.4, 3.24, 'metal', 0x222624);
  }
  // security camera beside the entrance
  caja(12.3, 12.6, 5.08, 5.2, -0.3, 0.2, 'metal', 0xe4e4df);

  // ---------- blank party walls: slight structural bands ----------
  for (let k = 0; k < 6; k++) {
    const z = 0.6 + k * 6.6;
    pano('izq', z, z + 0.35, 0, 8, -0.0, 'concreto', 0xa79d8b);
    pano('der', z, z + 0.35, 0, 8, W, 'concreto', 0xa79d8b);
  }

  // ---------- back facade (inferred) ----------
  rejilla(0.8, W - 0.8, 5.2, 6.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x6f8088, marco: 0x4a4d4c, saliente: 0.06, nx: 4, ny: 1});
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D, 'vidrio', 0x6f8088);
  }, {margenX: 0.6, margenY: 0});
  pano('fondo', 7.6, 10.9, 0, 3.4, D, 'metal', 0x6b6f70);
}
