export const medidas = { ancho: 12.3, fondo: 36, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8583c, LAD2 = 0x8f4a35, CON = 0x8b877d, CON2 = 0x77736a;
  const ACERO = 0x5d6265, MALLA = 0x8d9395, NEGRO = 0x17191c, MENTA = 0x9db7ae;
  const HM = 4.2, HF = 6.3, HA = 6.85, HC = 6.6;

  // ---------- Local frame of one perimeter stretch (s along, y up, d inward) ----------
  const marco = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az);
    const ux = (bx - ax) / L, uz = (bz - az) / L;
    return { L, P: (s, y, d) => [ax + ux * s - uz * d, y, az + uz * s + ux * d] };
  };
  const barra = (m, s0, y0, s1, y1, d, w, mat, col) => {
    const l = Math.hypot(s1 - s0, y1 - y0);
    if (l < 0.01) return;
    const ox = -(y1 - y0) / l * w / 2, oy = (s1 - s0) / l * w / 2;
    cuad(m.P(s0 + ox, y0 + oy, d), m.P(s1 + ox, y1 + oy, d),
         m.P(s1 - ox, y1 - oy, d), m.P(s0 - ox, y0 - oy, d), mat, col);
  };
  const prisma = (m, s0, s1, y0, y1, d0, d1, mat, col) => {
    const P = m.P;
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y1, d0), P(s0, y1, d0), mat, col);
    cuad(P(s1, y0, d1), P(s0, y0, d1), P(s0, y1, d1), P(s1, y1, d1), mat, col);
    cuad(P(s0, y0, d1), P(s0, y0, d0), P(s0, y1, d0), P(s0, y1, d1), mat, col);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), mat, col);
    cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), mat, col);
  };

  // ---------- Brick wall + coping + chain-link fence + razor wire ----------
  const tramo = (m, e0, e1, gruesos, finos, columnas, paso, pasoAro) => {
    const a = -e0, b = m.L + e1;
    prisma(m, a, b, 0, HM - 0.35, 0.1, 0.3, 'ladrillo', LAD);
    prisma(m, a, b, 0, 0.3, 0.085, 0.31, 'concreto', CON2);
    prisma(m, a, b, HM - 0.35, HM, 0.04, 0.36, 'concreto', CON);
    columnas.forEach(c => prisma(m, Math.max(a, c - 0.17), Math.min(b, c + 0.17), 0, HM - 0.35, 0.088, 0.32, 'concreto', CON));
    // rails
    barra(m, a, HF, b, HF, 0.2, 0.06, 'metal', ACERO);
    barra(m, a, HM + 0.05, b, HM + 0.05, 0.2, 0.04, 'metal', ACERO);
    // posts
    gruesos.forEach(s => {
      prisma(m, s - 0.07, s + 0.07, HM, HF + 0.04, 0.14, 0.26, 'metal', ACERO);
      cuad(m.P(s - 0.05, HF, 0.2), m.P(s + 0.05, HF, 0.2), m.P(s + 0.17, HA, 0.42), m.P(s + 0.07, HA, 0.42), 'metal', ACERO);
      cuad(m.P(s, HF, 0.15), m.P(s, HF, 0.26), m.P(s + 0.12, HA, 0.47), m.P(s + 0.12, HA, 0.37), 'metal', ACERO);
    });
    finos.forEach(s => prisma(m, s - 0.03, s + 0.03, HM, HF, 0.17, 0.23, 'metal', MALLA));
    // mesh diagonals
    const H = HF - HM;
    for (let s = a - H + paso / 2; s < b; s += paso) {
      const t0 = Math.max(a, s), t1 = Math.min(b, s + H);
      if (t1 - t0 < 0.05) continue;
      barra(m, t0, HM + (t0 - s), t1, HM + (t1 - s), 0.2, 0.014, 'metal', MALLA);
      barra(m, t0, HF - (t0 - s), t1, HF - (t1 - s), 0.2, 0.014, 'metal', MALLA);
    }
    // razor wire coil with its carrying wire
    barra(m, a, HC, b, HC, 0.32, 0.02, 'metal', MALLA);
    cuad(m.P(a, HF, 0.2), m.P(a + 0.05, HF, 0.2), m.P(a + 0.05, HC, 0.32), m.P(a, HC, 0.32), 'metal', ACERO);
    for (let s = a + 0.2; s < b - 0.15; s += pasoAro) {
      for (let k = 0; k < 6; k++) {
        const t0 = k * Math.PI / 3, t1 = (k + 1) * Math.PI / 3;
        barra(m, s + 0.15 * Math.cos(t0), HC + 0.27 * Math.sin(t0),
              s + 0.15 * Math.cos(t1), HC + 0.27 * Math.sin(t1), 0.32, 0.018, 'metal', 0xa5a9aa);
      }
    }
  };
  const cada = (L, ini, paso) => {
    const r = [];
    for (let s = ini; s < L - 0.3; s += paso) r.push(s);
    return r;
  };

  const A = marco(0, 2.5, 7, 2.1);
  const R = marco(7, 2.1, 7, 0.1);
  const B = marco(7, 0.1, 12.3, 0);
  tramo(A, -0.1, 0.1, [1.0, 5.3], [3.1], [0.27, 4.7], 0.3, 0.3);
  tramo(R, 0.1, -0.1, [], [1.0], [], 0.3, 0.3);
  tramo(B, -0.1, -0.1, [2.6], [0.4, 4.7], [1.2, 5.03], 0.3, 0.3);

  const lados = [
    [12.3, 0, 11.8, 10.5, -0.1, -0.1],
    [11.8, 10.5, 9.5, 10.6, -0.1, 0.1],
    [9.5, 10.6, 9.9, 35.6, 0.1, -0.1],
    [9.9, 35.6, 0, 36, -0.1, -0.1],
    [0, 36, 0, 2.5, -0.1, -0.1]
  ];
  lados.forEach(q => {
    const m = marco(q[0], q[1], q[2], q[3]);
    tramo(m, q[4], q[5], cada(m.L, 1, 4.3), cada(m.L, 3.15, 4.3), cada(m.L, 0.8, 4.3), 0.9, 0.9);
  });

  // ---------- Graffiti on the street wall (positions measured on photo 4) ----------
  const px = u => (u - 110) / 42.7;
  const py = v => HM - (v - 622) / 54.3;
  const tinta = (pts, w, col, d) => {
    for (let i = 0; i < pts.length - 1; i++) {
      let p = [px(pts[i][0]), py(pts[i][1])], q = [px(pts[i + 1][0]), py(pts[i + 1][1])];
      if (p[0] > q[0]) { const t = p; p = q; q = t; }
      const mg = 0.12;
      const trozo = (m, off, x0, x1) => {
        const lo = Math.max(p[0], x0), hi = Math.min(q[0], x1);
        if (hi < lo) return;
        const dx = q[0] - p[0];
        const f = x => dx < 0.001 ? 0 : (x - p[0]) / dx;
        const ya = p[1] + (q[1] - p[1]) * f(lo);
        const yb = dx < 0.001 ? q[1] : p[1] + (q[1] - p[1]) * f(hi);
        barra(m, lo - off, ya, hi - off, yb, d, w, 'liso', col);
      };
      trozo(A, 0, 0.1 + mg, 7 - mg);
      trozo(B, 7, 7 + mg, 12.2 - mg);
    }
  };
  const mancha = (m, pts, col, d) =>
    cuad(m.P(pts[0][0], pts[0][1], d), m.P(pts[1][0], pts[1][1], d),
         m.P(pts[2][0], pts[2][1], d), m.P(pts[3][0], pts[3][1], d), 'liso', col);

  // mint background, ragged pale blue top edge
  mancha(A, [[0.12, 0.35], [7.0, 0.35], [7.0, 3.52], [0.12, 3.52]], MENTA, 0.08);
  mancha(B, [[0.03, 0.35], [5.15, 0.35], [5.15, 3.52], [0.03, 3.52]], MENTA, 0.08);
  mancha(R, [[0.02, 0.35], [1.9, 0.35], [1.9, 3.52], [0.02, 3.52]], MENTA, 0.08);
  for (let i = 0; i < 5; i++) {
    mancha(A, [[0.9 + i * 1.2, 3.5], [1.8 + i * 1.2, 3.5], [1.65 + i * 1.2, 3.63 + (i % 2) * 0.06], [1.05 + i * 1.2, 3.66]], 0x8fb0cc, 0.078);
    if (i < 4) mancha(B, [[0.15 + i * 1.2, 3.5], [1.2 + i * 1.2, 3.5], [1.0 + i * 1.2, 3.68], [0.3 + i * 1.2, 3.62]], 0x8fb0cc, 0.078);
  }
  // concrete joints showing through the paint
  [[A, 4.55], [A, 4.87], [B, 1.05], [B, 1.37]].forEach(j =>
    barra(j[0], j[1], 0.35, j[1], 3.5, 0.075, 0.04, 'liso', 0x6d7d77));
  // dark purple shapes at the left end
  mancha(A, [[0.13, 1.6], [0.45, 1.6], [0.7, 2.75], [0.13, 2.75]], 0x2b2a4a, 0.074);
  mancha(A, [[0.95, 2.6], [1.6, 2.6], [2.15, 3.45], [0.95, 3.45]], 0x20202c, 0.074);
  // white lettering at the left end
  tinta([[116, 662], [116, 686], [128, 686], [128, 662], [116, 662]], 0.13, 0xe4e4e0, 0.066);
  tinta([[146, 662], [134, 664], [134, 673], [145, 676], [145, 686], [133, 687]], 0.13, 0xe4e4e0, 0.066);
  // black outlines of the big letters
  const trazos = [
    [[150, 658], [260, 660], [372, 657], [450, 660], [534, 659], [625, 661]],
    [[207, 660], [180, 700], [150, 700], [118, 770]],
    [[150, 660], [150, 692], [180, 692]],
    [[205, 705], [195, 772], [250, 772]],
    [[265, 662], [258, 755], [300, 755]],
    [[300, 660], [316, 705], [330, 722], [360, 755], [312, 757]],
    [[375, 660], [375, 716], [328, 716]],
    [[385, 742], [420, 790], [466, 842]],
    [[440, 660], [462, 745], [474, 838]],
    [[466, 660], [492, 748], [530, 748]],
    [[532, 660], [545, 700], [540, 752], [612, 752]],
    [[560, 690], [600, 684], [622, 705]]
  ];
  trazos.forEach(t => tinta(t, 0.11, NEGRO, 0.068));
  mancha(A, [[4.95, 2.35], [6.1, 2.35], [6.1, 2.55], [5.0, 2.95]], NEGRO, 0.07);
  mancha(B, [[0.75, 2.7], [1.3, 2.7], [1.0, 3.45], [0.6, 3.45]], NEGRO, 0.07);
  // torn white posters: irregular band across the wall
  const papel = [0xd9d9d4, 0xc4c8c5, 0xe5e4df, 0xb3b8b8];
  for (let i = 0; i < 15; i++) {
    const s = 0.35 + i * 0.43, h = ((i * 7) % 5) * 0.13, b = ((i * 3) % 4) * 0.07;
    mancha(A, [[s, 1.5 + b], [s + 0.34, 1.45 + b], [s + 0.27, 1.95 + h], [s + 0.07, 1.85 + h]], papel[i % 4], 0.062);
  }
  for (let i = 0; i < 11; i++) {
    const s = 0.1 + i * 0.45, h = ((i * 7 + 2) % 5) * 0.15, b = ((i * 3) % 4) * 0.07;
    mancha(B, [[s, 1.55 + b], [s + 0.4, 1.5 + b], [s + 0.32, 2.15 + h], [s + 0.05, 2.0 + h]], papel[(i + 1) % 4], 0.062);
  }
  for (let i = 0; i < 6; i++) {
    const s = 2.0 + i * 0.75;
    mancha(A, [[s, 2.2], [s + 0.12, 2.15], [s + 0.24, 2.85], [s + 0.05, 2.8]], papel[(i + 2) % 4], 0.064);
  }
  // small "2024" and the potted plant drawing
  aviso('frente', 2.5, 3.25, 2.82, 3.12, 2.36, '2024', { fondo: MENTA, tinta: 0x24302c });
  tinta([[226, 700], [255, 700], [255, 752], [226, 752], [226, 700]], 0.03, 0x26332f, 0.055);
  tinta([[231, 731], [249, 731], [246, 746], [234, 746], [231, 731]], 0.04, 0x26332f, 0.055);
  tinta([[240, 731], [240, 712], [233, 717]], 0.04, 0x26332f, 0.055);
  tinta([[240, 718], [248, 712]], 0.04, 0x26332f, 0.055);

  // ---------- Yard slab ----------
  caja(0.2, 9.35, 0, 0.1, 2.65, 35.4, 'concreto', 0x7d7a72);
  caja(7.15, 11.65, 0, 0.1, 0.25, 10.3, 'concreto', 0x7d7a72);

  // ---------- Low front brick volume ----------
  caja(3.8, 11.3, 0, 5.35, 7, 10.1, 'ladrillo', LAD2);
  caja(3.72, 11.38, 5.35, 5.5, 6.92, 10.15, 'concreto', 0x75594c);
  techo(3.95, 11.15, 7.15, 10, 5.51, 'concreto', 0x6f6b65);
  rejilla(4.1, 9.5, 1.1, 2.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 7, { vidrio: 0x3d4c54, marco: 0x4a4d4f, nx: 3, ny: 2 });
  }, { margenX: 0.2, margenY: 0 });
  caja(9.8, 10.8, 0.1, 2.4, 6.95, 7.02, 'metal', 0x565b5e);
  ventana('der', 7.8, 9.2, 1.2, 2.5, 11.3, { vidrio: 0x3d4c54, marco: 0x4a4d4f, nx: 2 });

  // ---------- Taller rear brick volume ----------
  caja(1.5, 9, 0, 6.3, 9.5, 35.1, 'ladrillo', LAD);
  caja(1.42, 9.08, 6.3, 6.42, 9.42, 35.18, 'concreto', 0x6e5046);
  techo(1.6, 8.9, 9.6, 35, 6.43, 'concreto', 0x67645f);
  // parapet around the roof
  caja(1.5, 9, 6.42, 6.65, 9.5, 9.7, 'ladrillo', LAD2);
  caja(1.5, 9, 6.42, 6.65, 34.9, 35.1, 'ladrillo', LAD2);
  caja(1.5, 1.7, 6.42, 6.65, 9.7, 34.9, 'ladrillo', LAD2);
  caja(8.8, 9, 6.42, 6.65, 9.7, 34.9, 'ladrillo', LAD2);
  // small dark opening seen above the fence
  ventana('frente', 7.75, 8.3, 5.68, 6.12, 9.5, { vidrio: 0x2a3238, marco: 0x8b8c88 });
  // light downpipe near the left corner
  caja(4.35, 4.55, 5.5, 6.3, 9.42, 9.52, 'metal', 0x9a9a96);
  // sides and back
  for (let i = 0; i < 6; i++) {
    const z = 11.5 + i * 3.9;
    ventana('izq', z, z + 1.8, 4.5, 5.5, 1.5, { vidrio: 0x3d4c54, marco: 0x4a4d4f, nx: 3 });
    ventana('der', z, z + 1.8, 4.5, 5.5, 9, { vidrio: 0x3d4c54, marco: 0x4a4d4f, nx: 3 });
  }
  ventana('fondo', 2.6, 4.4, 4.5, 5.5, 35.1, { vidrio: 0x3d4c54, marco: 0x4a4d4f, nx: 3 });
  ventana('fondo', 6.1, 7.9, 4.5, 5.5, 35.1, { vidrio: 0x3d4c54, marco: 0x4a4d4f, nx: 3 });

  // ---------- Concrete pole at the left edge ----------
  caja(0.6, 0.92, 0, 5.4, 4.04, 4.36, 'concreto', 0x7f7b72);
  caja(0.64, 0.88, 5.4, 8.35, 4.08, 4.32, 'concreto', 0x86827a);
  caja(0.54, 0.98, 5.5, 5.68, 3.98, 4.42, 'metal', 0x5a5c5c);
  caja(0.5, 0.94, 8.35, 8.45, 4.14, 4.26, 'metal', 0x3a3c3d);
  caja(0.68, 0.76, 8.45, 8.6, 4.16, 4.24, 'liso', 0x3a2f2b);

  // ---------- Twin poles with tilted crossarms and insulators ----------
  caja(2.4, 2.6, 0, 5.4, 5.1, 5.3, 'concreto', 0x5e5850);
  caja(3.15, 3.35, 0, 5.6, 5.1, 5.3, 'concreto', 0x5e5850);
  [5.08, 5.32].forEach(z => {
    cuad([1.95, 4.98, z], [4.0, 5.42, z], [4.0, 5.58, z], [1.95, 5.14, z], 'metal', 0x4a4540);
  });
  cuad([1.95, 5.14, 5.08], [4.0, 5.58, 5.08], [4.0, 5.58, 5.32], [1.95, 5.14, 5.32], 'metal', 0x4a4540);
  cuad([1.95, 4.98, 5.08], [4.0, 5.42, 5.08], [4.0, 5.42, 5.32], [1.95, 4.98, 5.32], 'metal', 0x4a4540);
  for (let i = 0; i < 7; i++) {
    const x = 2.02 + i * 0.3, y = 5.13 + i * 0.0644;
    caja(x, x + 0.1, y - 0.04, y + 0.2, 5.15, 5.25, 'liso', 0x39332f);
  }
}
