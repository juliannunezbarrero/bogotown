export const medidas = { ancho: 21.6, fondo: 29.0, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5f646b, GRIS_LAT = 0x8f9190, JUNTA = 0x3c4045, JUNTA_CLARA = 0x9a9c9c;
  const ROJO = 0xd3231f, ROJO_OSC = 0x8f1614, REMATE = 0x6c7269, CUBIERTA = 0x85898a;
  const H = 8.5, HR = 8.0, HP = 8.75, YB = 6.3;
  const XC = 4.4, XP = 5.9, XL = 8.7, XD = 21.54, ZR = 0.6;
  const juntas = [1.15, 2.35, 3.55, 4.75, 5.95, 7.15];

  // ---------- main masses ----------
  caja(0.78, 17.8, 0, HR - 0.05, 0.65, 28.6, 'concreto', GRIS);
  caja(17.8, 20.4, 0, HR - 0.05, 0.2, 11.5, 'concreto', GRIS);

  // perimeter walls following the oblique outline
  const P = [[0.05, 0], [0.75, 28.64], [18.24, 28.93], [17.84, 11.54], [20.44, 11.64], [XD, 0]];
  const normal = (p, q) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.sqrt(dx * dx + dz * dz);
    return [-dz / l, dx / l];
  };
  const parche = (p, q, t0, t1, y0, y1, d, mat, col) => {
    const n = normal(p, q);
    const a = [p[0] + (q[0] - p[0]) * t0 + n[0] * d, p[1] + (q[1] - p[1]) * t0 + n[1] * d];
    const b = [p[0] + (q[0] - p[0]) * t1 + n[0] * d, p[1] + (q[1] - p[1]) * t1 + n[1] * d];
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  for (let i = 0; i < 5; i++) {
    const p = P[i], q = P[i + 1], n = normal(p, q);
    const col = i >= 2 ? GRIS_LAT : GRIS;
    parche(p, q, 0, 1, 0, H, 0, 'concreto', col);
    for (const y of juntas) parche(p, q, 0, 1, y - 0.02, y + 0.02, 0.015, 'liso', i >= 2 ? 0x6a6c6c : JUNTA);
    parche(p, q, 0, 1, H - 0.16, H, 0.025, 'metal', REMATE);
    // coping top
    cuad([p[0], H, p[1]], [q[0], H, q[1]],
      [q[0] - n[0] * 0.25, H, q[1] - n[1] * 0.25], [p[0] - n[0] * 0.25, H, p[1] - n[1] * 0.25], 'metal', REMATE);
  }
  // rear service doors
  parche(P[1], P[2], 0.55, 0.75, 0, 3.4, 0.03, 'metal', 0x8b8f92);
  for (let k = 1; k < 9; k++) parche(P[1], P[2], 0.55, 0.75, k * 0.38 - 0.015, k * 0.38 + 0.015, 0.04, 'liso', 0x5c6063);
  parche(P[1], P[2], 0.82, 0.875, 0, 2.2, 0.03, 'metal', 0x4a4e52);

  // ---------- roof ----------
  cuad([0.05, HR, 0], [XD, HR, 0], [20.44, HR, 11.64], [0.335, HR, 11.64], 'metal', CUBIERTA);
  cuad([0.335, HR, 11.6], [17.84, HR, 11.6], [18.24, HR, 28.93], [0.75, HR, 28.64], 'metal', CUBIERTA);
  for (let x = 1.5; x < 17.5; x += 1.6) caja(x, x + 0.06, HR - 0.02, HR + 0.06, 0.9, 28.3, 'metal', 0x74797b);
  for (let k = 0; k < 3; k++) {
    caja(3.3, 5.1, HR - 0.02, HR + 0.12, 8 + k * 6, 11 + k * 6, 'vidrio', 0xa9b8bd);
    caja(11.4, 13.0, HR - 0.02, HR + 0.12, 8 + k * 6, 11 + k * 6, 'vidrio', 0xa9b8bd);
  }
  caja(7.4, 9.4, HR - 0.02, HR + 1.1, 19, 20.8, 'metal', 0xa4a8a9);
  caja(7.4, 9.4, HR - 0.02, HR + 1.1, 22, 23.8, 'metal', 0xa4a8a9);

  // ---------- blind grey wall (right) ----------
  pano('frente', XL, XD, 0, H, 0, 'concreto', GRIS);
  juntas.forEach((y, i) => {
    pano('frente', XL, XD, y - 0.02, y + 0.02, -0.012, 'liso', i < 3 ? JUNTA_CLARA : JUNTA);
  });
  caja(XL - 0.05, XD, H - 0.12, H + 0.04, -0.1, 0.25, 'metal', REMATE);
  pano('izq', 0, 0.2, 0, H, XL, 'concreto', GRIS);

  // ---------- louvre bay ----------
  pano('frente', XP, XL, 0, H, 0.18, 'liso', 0x25272a);
  caja(XP, XL, 0, 0.95, 0.04, 0.2, 'concreto', GRIS);
  const nl = 44, y0l = 1.0, pasoL = (H - 0.2 - y0l) / nl;
  for (let i = 0; i < nl; i++) {
    const y = y0l + i * pasoL;
    caja(XP + 0.02, XL - 0.03, y, y + pasoL * 0.56, 0.05, 0.18, 'metal', 0x9a9587);
  }
  caja(XP, XL, H - 0.18, H - 0.04, -0.03, 0.25, 'metal', REMATE);
  pano('frente', 6.5, 6.75, 0.6, 0.78, 0.03, 'liso', 0xe4e4e0);

  // ---------- red portal, front leaning outwards at the top ----------
  const zf = y => -0.15 - 0.85 * y / HP;
  const frenteRojo = (x0, x1, y0, y1, d, mat, col) =>
    cuad([x0, y0, zf(y0) - d], [x1, y0, zf(y0) - d], [x1, y1, zf(y1) - d], [x0, y1, zf(y1) - d], mat, col);
  const ladoRojo = (x, y0, y1, zb, col) =>
    cuad([x, y0, zf(y0)], [x, y0, zb], [x, y1, zb], [x, y1, zf(y1)], 'liso', col);
  frenteRojo(0, XP, YB, HP, 0, 'liso', ROJO);
  frenteRojo(XC, XP, 0, YB, 0, 'liso', ROJO);
  ladoRojo(XP, 0, HP, 0.25, ROJO);
  ladoRojo(XC, 0, YB, ZR, 0xb01c1a);
  ladoRojo(0, YB, HP, 0.25, ROJO);
  techo(0, XP, zf(HP), 0.25, HP, 'liso', 0xb8201d);
  pano('fondo', 0, XP, HR, HP, 0.25, 'liso', ROJO_OSC);
  cuad([0, YB, zf(YB)], [XC, YB, zf(YB)], [XC, YB, ZR], [0, YB, ZR], 'liso', 0x7c1c1b);
  // panel joints
  for (const x of [1.55, 3.0, XC]) frenteRojo(x - 0.012, x + 0.012, YB, HP, 0.012, 'liso', ROJO_OSC);
  for (const y of [2.8, 4.3, 5.75]) {
    frenteRojo(XC, XP, y - 0.014, y + 0.014, 0.012, 'liso', ROJO_OSC);
    cuad([XP + 0.01, y - 0.014, zf(y)], [XP + 0.01, y - 0.014, 0.04],
      [XP + 0.01, y + 0.014, 0.04], [XP + 0.01, y + 0.014, zf(y)], 'liso', ROJO_OSC);
  }
  // soffit lights
  for (let i = 0; i < 4; i++) caja(0.45 + i * 1.1, 0.75 + i * 1.1, YB - 0.05, YB + 0.02, -0.4, -0.1, 'liso', 0xf3f1e6);

  // ---------- recessed entrance wall ----------
  pano('frente', 0, XC, 0, YB, ZR, 'vidrio', 0x626a72);
  for (let i = 0; i <= 5; i++) {
    const x = Math.min(XC - 0.03, i * 0.88);
    caja(x, x + 0.03, i === 1 ? 2.6 : 0, YB, ZR - 0.03, ZR + 0.03, 'metal', 0x4b5157);
  }
  caja(0, XC, 3.2, 3.23, ZR - 0.03, ZR + 0.03, 'metal', 0x4b5157);
  caja(0, XC, 5.75, 5.78, ZR - 0.03, ZR + 0.03, 'metal', 0x4b5157);
  caja(2.3, XC, 0, 0.12, ZR - 0.05, ZR + 0.03, 'metal', 0x4b5157);
  ventana('frente', 0.12, 2.2, 0, 2.5, ZR - 0.03, {vidrio: 0x1d2328, marco: 0x2b2e31, grosor: 0.08, saliente: 0.06, nx: 2, ny: 1});
  aviso('frente', 0.75, 1.55, 2.72, 3.0, ZR - 0.035, 'ENTRADA', {fondo: 0xd3231f, tinta: 0xffffff});
  pano('frente', 2.36, 2.62, 1.4, 2.1, ZR - 0.035, 'liso', 0xd9dcdc);
  pano('frente', 2.8, 3.42, 1.3, 2.15, ZR - 0.035, 'liso', 0xd5e0e2);
  pano('frente', 2.88, 3.12, 1.6, 2.05, ZR - 0.045, 'liso', 0x8fb9cc);

  // ---------- OLIMPICA raised italic letters ----------
  const h = 0.74, ly = 7.12, lx = 0.35, dp = 0.12;
  const trazo = (c, q) => {
    const f = q.map(([u, v]) => {
      const y = ly + v * h;
      return [lx + (c + u + 0.2 * v) * h, y, zf(y) - dp];
    });
    const b = f.map(a => [a[0], a[1], a[2] + dp]);
    cuad(f[0], f[1], f[2], f[3], 'liso', 0xf1f1ef);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(f[i], f[j], b[j], b[i], 'liso', 0xb9babb);
    }
  };
  const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const aro = (w, omitir) => {
    const ext = [[w, 0.27], [w, 0.73], [w - 0.24, 1], [0.24, 1], [0, 0.73], [0, 0.27], [0.24, 0], [w - 0.24, 0]];
    const int = [[w - 0.27, 0.37], [w - 0.27, 0.63], [w - 0.36, 0.77], [0.36, 0.77], [0.27, 0.63], [0.27, 0.37], [0.36, 0.23], [w - 0.36, 0.23]];
    const r = [];
    for (let i = 0; i < 8; i++) {
      if (i === omitir) continue;
      const j = (i + 1) % 8;
      r.push([ext[i], ext[j], int[j], int[i]]);
    }
    return r;
  };
  const letraI = { w: 0.28, t: [rect(0, 0.28, 0, 1)] };
  const letras = [
    { w: 0.92, t: aro(0.92, -1) },
    { w: 0.64, t: [rect(0, 0.28, 0, 1), rect(0.28, 0.64, 0, 0.24)] },
    letraI,
    { w: 1.06, t: [rect(0, 0.25, 0, 1), rect(0.81, 1.06, 0, 1),
      [[0.25, 1], [0.25, 0.55], [0.45, 0], [0.53, 0.38]],
      [[0.81, 1], [0.81, 0.55], [0.61, 0], [0.53, 0.38]],
      [[0.45, 0], [0.61, 0], [0.57, 0.5], [0.49, 0.5]]] },
    { w: 0.8, t: [rect(0, 0.28, 0, 1), rect(0.28, 0.6, 0.78, 1), rect(0.28, 0.6, 0.32, 0.54),
      [[0.6, 0.32], [0.8, 0.5], [0.54, 0.6], [0.5, 0.54]],
      [[0.8, 0.5], [0.8, 0.82], [0.54, 0.72], [0.54, 0.6]],
      [[0.8, 0.82], [0.6, 1], [0.5, 0.78], [0.54, 0.72]]] },
    letraI,
    { w: 0.86, t: aro(0.86, 0) },
    { w: 0.96, t: [[[0, 0], [0.28, 0], [0.5, 0.74], [0.34, 1]],
      [[0.68, 0], [0.96, 0], [0.62, 1], [0.46, 0.74]],
      [[0.34, 1], [0.48, 0.7], [0.62, 1], [0.48, 1]],
      rect(0.27, 0.69, 0.18, 0.38)] }
  ];
  let cur = 0;
  for (const l of letras) {
    for (const q of l.t) trazo(cur, q);
    cur += l.w + 0.07;
  }

  // ---------- floodlights along the top ----------
  const foco = (x, y, z) => {
    caja(x - 0.04, x + 0.04, y - 0.03, y + 0.14, z, z + 0.08, 'metal', 0x44484a);
    caja(x - 0.19, x + 0.19, y + 0.1, y + 0.2, z - 0.2, z + 0.14, 'metal', 0x55595a);
  };
  foco(0.6, HP, -0.7);
  foco(5.1, HP, -0.7);
  foco(7.3, H - 0.04, 0.08);
  foco(11.5, H + 0.04, 0.05);
  foco(18.2, H + 0.04, 0.05);

  // corner equipment and camera
  caja(20.9, 21.45, H, H + 0.2, 0.0, 0.3, 'metal', 0x4c4f4e);
  caja(20.45, 20.6, 8.1, 8.2, -0.18, 0.02, 'liso', 0xe6e6e2);

  // lightning rod beside the portal
  caja(5.98, 6.01, HR - 0.02, 9.5, 0.4, 0.43, 'metal', 0x8b8e90);

  // mobile antenna on the roof
  caja(12.7, 13.3, HR - 0.02, HR + 0.15, 2.2, 2.8, 'concreto', 0x8c8e8d);
  caja(12.96, 13.04, HR, 10.1, 2.46, 2.54, 'metal', 0x9da1a3);
  caja(12.74, 13.26, 9.0, 9.05, 2.47, 2.53, 'metal', 0x8b8f91);
  caja(12.74, 13.26, 9.5, 9.55, 2.47, 2.53, 'metal', 0x8b8f91);
  caja(12.66, 12.8, 8.85, 9.7, 2.42, 2.56, 'liso', 0xc3c7c8);
  caja(13.2, 13.34, 8.85, 9.7, 2.42, 2.56, 'liso', 0xc3c7c8);
  caja(12.93, 13.07, 8.85, 9.7, 2.34, 2.47, 'liso', 0xc3c7c8);
}
