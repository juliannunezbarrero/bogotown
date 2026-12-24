export const medidas = { ancho: 16.5, fondo: 23.3, alto: 10.2 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xaeaeaa, BLANCO = 0xe2e2df, ROJO = 0x9c2b2a, NEGRO = 0x26272b;
  const MARCO = 0xc6cacb, VALTO = 0x929d9f, VBAJO = 0x2e393e, LATERAL = 0xb9b8b3;
  const W = 16.5, D = 23.3, G = 0.45, F = -0.3, XR = 16.1;

  // ---------- Main volumes ----------
  caja(0, W, 3.35, 8.2, G, D, 'concreto', LATERAL);
  caja(0, 6.2, 0, 3.35, G, D, 'concreto', LATERAL);
  caja(9.45, W, 0, 3.35, G, D, 'concreto', LATERAL);
  caja(6.2, 9.45, 0, 3.35, 3.4, D, 'concreto', LATERAL);

  // Open showroom entrance, actually recessed
  pano('frente', 6.2, 9.45, 0, 3.35, 3.38, 'liso', 0x24272a);
  pano('frente', 6.2, 9.45, 2.35, 2.6, 3.36, 'liso', 0x7c2426);
  pano('der', G, 3.4, 0, 3.35, 6.215, 'liso', 0x34383a);
  pano('izq', G, 3.4, 0, 3.35, 9.435, 'liso', 0x34383a);
  caja(6.2, 9.45, 0, 0.05, 0.3, 3.4, 'liso', 0x55575a);
  caja(6.2, 9.45, 3.22, 3.36, 0.38, 3.4, 'liso', 0x3b3e40);
  caja(7.3, 7.65, 0.05, 3.25, 2.2, 2.55, 'liso', 0xc9c9c6);
  caja(6.16, 6.24, 0, 3.3, 0.36, 0.5, 'metal', MARCO);
  caja(9.41, 9.49, 0, 3.3, 0.36, 0.5, 'metal', MARCO);

  // ---------- White columns ----------
  const cols = [[0, 0.95], [4.86, 5.5], [10.4, 10.85], [15.6, XR]];
  for (const c of cols) {
    caja(c[0], c[1], 0, 5.95, 0, G + 0.02, 'liso', BLANCO);
    caja(c[0], c[1], 0, 0.13, -0.03, 0.05, 'liso', 0x5c6063);
  }
  const zoc = [[0.95, 4.86], [5.5, 6.2], [9.45, 10.4], [10.85, 15.6]];
  for (const s of zoc) caja(s[0], s[1], 0, 0.1, 0.34, G + 0.02, 'liso', 0x55595c);

  // ---------- Upper glazing ----------
  const alto = [
    [0.95, 1.45, 2.95, 4.4, 4.86],
    [5.5, 6.35, 8.0, 9.6, 10.4],
    [10.85, 11.85, 13.25, 15.6]
  ];
  alto.forEach((b, k) => {
    for (let i = 0; i < b.length - 1; i++) {
      ventana('frente', b[i], b[i + 1], k === 0 ? 3.7 : 3.42, 5.92, G,
        { vidrio: VALTO, marco: MARCO, grosor: 0.045, saliente: 0.06 });
    }
    // transom between both levels
    caja(b[0], b[b.length - 1], k === 0 ? 3.36 : 3.31, k === 0 ? 3.7 : 3.42, 0.35, G + 0.02,
      'metal', k === 0 ? 0xd5d8d6 : MARCO);
  });

  // ---------- Ground floor glazing ----------
  const bajo = [
    [0.95, 1.45], [1.45, 2.8], [2.8, 4.15], [4.15, 4.86],
    [5.5, 6.18],
    [9.47, 10.4],
    [10.85, 11.85], [11.85, 15.6]
  ];
  for (const b of bajo) {
    ventana('frente', b[0], b[1], 0.1, 3.33, G, { vidrio: VBAJO, marco: MARCO, grosor: 0.045, saliente: 0.06 });
    pano('frente', b[0] + 0.05, b[1] - 0.05, 0.98, 1.14, 0.41, 'liso', 0x9eadac);
  }
  // Door handles
  for (const x of [2.68, 2.9, 6.05, 11.0, 11.7]) {
    caja(x - 0.02, x + 0.02, 0.8, 1.5, 0.35, G, 'metal', 0xd9dcdc);
  }
  // Posters and vinyls
  pano('frente', 1.02, 1.38, 0.45, 2.1, 0.4, 'liso', 0x2f6fa6);
  pano('frente', 5.6, 6.08, 0.2, 0.92, 0.4, 'liso', 0xb9c4c6);
  pano('frente', 9.86, 10.28, 1.2, 2.6, 0.4, 'liso', 0xd3dee2);
  pano('frente', 9.92, 10.22, 1.65, 1.8, 0.39, 'liso', 0x5e9cc0);
  aviso('frente', 9.58, 10.3, 0.3, 0.85, 0.39, 'THE NEW REAL', { fondo: 0x20262a, tinta: 0xf0f0f0 });

  // ---------- Grey panelled fascia ----------
  caja(0, XR, 5.95, 8.84, F, G + 0.02, 'liso', GRIS);
  caja(0, XR, 8.84, 8.9, F - 0.04, G + 0.05, 'metal', 0x7d8284);
  caja(0, XR, 5.9, 5.98, F - 0.02, G, 'liso', 0x3a3b3e);
  for (const x of [3.5, 6.65, 9.2, 11.8, 14.4]) {
    pano('frente', x - 0.012, x + 0.012, x < 9 ? 6.2 : 7.5, 8.84, F - 0.008, 'liso', 0x8f908d);
  }
  pano('frente', 0, XR, 7.62, 7.642, F - 0.008, 'liso', 0x979895);

  // Red line, S curve and striped area below it
  const C0 = 8.9, C1 = 11.6, Y0 = 6.06, Y1 = 7.32;
  const curva = (x) => {
    const t = Math.max(0, Math.min(1, (x - C0) / (C1 - C0)));
    return Y0 + (Y1 - Y0) * t * t * (3 - 2 * t);
  };
  const inversa = (y) => {
    let a = C0, b = C1;
    for (let i = 0; i < 24; i++) {
      const m = (a + b) / 2;
      if (curva(m) < y) a = m; else b = m;
    }
    return (a + b) / 2;
  };
  const Q = (xa, ya0, ya1, xb, yb0, yb1, z, col) =>
    cuad([xa, ya0, z], [xb, yb0, z], [xb, yb1, z], [xa, ya1, z], 'liso', col);

  caja(0, C0, Y0 - 0.08, Y0 + 0.08, F - 0.05, F + 0.02, 'liso', ROJO);
  caja(C1, XR, Y1 - 0.08, Y1 + 0.08, F - 0.05, F + 0.02, 'liso', ROJO);
  const N = 20;
  for (let i = 0; i < N; i++) {
    const xa = C0 + (C1 - C0) * i / N, xb = C0 + (C1 - C0) * (i + 1) / N;
    const ya = curva(xa), yb = curva(xb);
    Q(xa, 5.98, ya, xb, 5.98, yb, F - 0.015, NEGRO);
    Q(xa, ya - 0.08, ya + 0.08, xb, yb - 0.08, yb + 0.08, F - 0.05, ROJO);
    cuad([xa, ya + 0.08, F - 0.05], [xb, yb + 0.08, F - 0.05], [xb, yb + 0.08, F], [xa, ya + 0.08, F], 'liso', ROJO);
  }
  Q(C1, 5.98, Y1, XR, 5.98, Y1, F - 0.015, NEGRO);
  for (const s of [[6.96, 7.11], [6.67, 6.84], [6.38, 6.55], [6.08, 6.25]]) {
    const xb = inversa(s[0] + 0.14), xt = inversa(s[1] + 0.14);
    cuad([xb, s[0], F - 0.026], [XR, s[0], F - 0.026], [XR, s[1], F - 0.026], [xt, s[1], F - 0.026], 'liso', 0xe6e8e8);
  }
  // Return of the fascia graphics on the right end
  pano('der', F, 0.1, 5.98, Y1, XR + 0.01, 'liso', NEGRO);
  pano('der', F, 0.1, Y1 - 0.08, Y1 + 0.08, XR + 0.02, 'liso', ROJO);

  // ---------- Stroke lettering ----------
  const trazo = (pts, ox, oy, g, z, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
      if (L < 1e-6) continue;
      const ux = dx / L, uy = dy / L, h = g / 2, e = g * 0.2;
      const ax = ox + a[0] - ux * e, ay = oy + a[1] - uy * e;
      const bx = ox + b[0] + ux * e, by = oy + b[1] + uy * e;
      cuad([ax + uy * h, ay - ux * h, z], [bx + uy * h, by - ux * h, z],
        [bx - uy * h, by + ux * h, z], [ax - uy * h, ay + ux * h, z], 'liso', col);
    }
  };
  const arco = (cx, cy, rx, ry, a0, a1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      r.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return r;
  };
  const PI = Math.PI;
  const letO = [arco(0.2, 0.21, 0.18, 0.2, 0, 2 * PI, 14)];
  const letS = [[[0.3, 0.36], [0.22, 0.42], [0.1, 0.42], [0.04, 0.33], [0.1, 0.24], [0.22, 0.19], [0.28, 0.1], [0.2, 0.01], [0.08, 0.01], [0.01, 0.07]]];
  const texto = [
    [[[[0.03, 0.65], [0.03, 0.02], [0.3, 0.02]]], 0.36],
    [letO, 0.46],
    [letS, 0.58],
    [[arco(0.29, 0.32, 0.28, 0.32, 0.75, 2 * PI - 0.75, 14)], 0.58],
    [letO, 0.46],
    [[arco(0.2, 0.21, 0.18, 0.2, 0.8, 2 * PI - 0.8, 11)], 0.42],
    [[[[0.03, 0.66], [0.03, 0]], arco(0.17, 0.25, 0.14, 0.17, PI, 0, 7).concat([[0.31, 0]])], 0.42],
    [[[[0.03, 0.22], [0.37, 0.22]], arco(0.2, 0.21, 0.18, 0.2, 0, 2 * PI - 0.7, 13)], 0.46],
    [letS, 0.38]
  ];
  let tx = 11.65;
  for (const l of texto) {
    for (const p of l[0]) {
      trazo(p, tx + 0.025, 6.375, 0.15, F - 0.042, 0x45484c);
      trazo(p, tx, 6.4, 0.095, F - 0.065, 0xd2d5d6);
    }
    tx += l[1];
  }

  // ---------- MG octagonal badge ----------
  const LX = 2.8, LY = 7.45;
  const oct = (r, z) => {
    const v = [];
    for (let k = 0; k < 8; k++) {
      const a = PI / 8 + k * PI / 4;
      v.push([LX + r * Math.cos(a), LY + r * Math.sin(a), z]);
    }
    return v;
  };
  const cara8 = (v, col) => {
    cuad(v[0], v[1], v[2], v[3], 'liso', col);
    cuad(v[0], v[3], v[4], v[7], 'liso', col);
    cuad(v[4], v[5], v[6], v[7], 'liso', col);
  };
  const o1 = oct(0.93, F - 0.15), o0 = oct(0.93, F);
  for (let k = 0; k < 8; k++) {
    const n = (k + 1) % 8;
    cuad(o0[k], o0[n], o1[n], o1[k], 'liso', 0xc9caca);
  }
  cara8(o1, 0xf0f0ee);
  cara8(oct(0.79, F - 0.165), 0x8c2f2d);
  trazo([[-0.54, -0.33], [-0.43, 0.35], [-0.27, -0.12], [-0.07, 0.35], [-0.07, -0.35]], LX, LY, 0.115, F - 0.182, 0xf2f2f0);
  trazo([[0.53, 0.2], [0.42, 0.37], [0.2, 0.37], [0.1, 0.25], [0.1, -0.25], [0.2, -0.37], [0.42, -0.37], [0.53, -0.24], [0.53, -0.01], [0.32, -0.01]],
    LX, LY, 0.115, F - 0.182, 0xf2f2f0);

  // ---------- Tall concrete fins at the right boundary ----------
  caja(XR, W, 0, 10.2, 0.05, 0.75, 'concreto', 0xc2c1bb);
  caja(XR, W, 8.1, 9.95, 3.0, 3.5, 'concreto', 0xaaa9a3);

  // ---------- Parapets and roof ----------
  caja(0, 0.2, 8.2, 8.7, G, D, 'concreto', LATERAL);
  caja(W - 0.2, W, 8.2, 8.7, 0.7, D, 'concreto', LATERAL);
  caja(0.2, W - 0.2, 8.2, 8.7, D - 0.2, D, 'concreto', LATERAL);
  const zm = 11.8, zf = D - 0.2, yr = 8.6;
  inclinado(0.2, W - 0.2, 8.22, G, yr, zm, 'metal', 0x9da2a3);
  inclinado(0.2, W - 0.2, yr, zm, 8.22, zf, 'metal', 0x9da2a3);
  caja(0.2, W - 0.2, 8.5, 8.64, zm - 0.15, zm + 0.15, 'metal', 0x868b8d);
  const yT = (z) => z < zm ? 8.22 + (yr - 8.22) * (z - G) / (zm - G) : yr - (yr - 8.22) * (z - zm) / (zf - zm);
  for (let i = 0; i < 4; i++) {
    const x = 2.4 + i * 3.6;
    inclinado(x, x + 0.9, yT(3) + 0.03, 3, yT(10) + 0.03, 10, 'liso', 0xcfd6d6);
    inclinado(x, x + 0.9, yT(13.5) + 0.03, 13.5, yT(20.5) + 0.03, 20.5, 'liso', 0xcfd6d6);
  }
  for (const x of [4.2, 11.4]) {
    caja(x, x + 1.2, 8.2, 9.15, 20.9, 21.9, 'metal', 0xb4b8b8);
    pano('fondo', x + 0.15, x + 1.05, 8.5, 9.05, 21.91, 'metal', 0x55595b);
  }

  // ---------- Blank party walls: structural joints and coping ----------
  for (let i = 1; i < 5; i++) {
    const z = i * D / 5;
    pano('izq', z - 0.02, z + 0.02, 0, 8.2, -0.0, 'liso', 0x9b9a95);
    pano('der', z - 0.02, z + 0.02, 0, 8.2, W, 'liso', 0x9b9a95);
  }

  // ---------- Back facade ----------
  rejilla(0.8, W - 0.8, 4.6, 6.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.0, { vidrio: 0x56656b, marco: 0x8f9496, saliente: 0, nx: 3 });
  }, { margenX: 0.4, margenY: 0 });
  pano('fondo', 2.0, 5.2, 0, 3.2, D, 'metal', 0x858b8d);
  pano('fondo', 11.6, 12.6, 0, 2.2, D, 'metal', 0x6b7173);
}
