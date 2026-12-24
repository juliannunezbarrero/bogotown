export const medidas = { ancho: 20.4, fondo: 27.6, alto: 28.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CX = 10.2, CZ = 10.2, R = 10.1, PASO = Math.PI / 24, G = Math.PI / 180;
  const BLANCO = 0xe6e7e8, BLANCO2 = 0xdcdee0, JUNTA = 0x85888b, BEIGE = 0x9c8d7b, NEGRO = 0x1d1e21;
  const NAVY = 0x17233f, ROJO = 0xd0262b, VID = 0x2c3238, VID2 = 0x463c33, VID3 = 0x3b434b;

  // ---------- helpers on the cylinder (angle 0 = front, + = right) ----------
  const P = (a, r, y) => [CX + r * Math.sin(a), y, CZ - r * Math.cos(a)];
  const T = (a, r, s, y) => [CX + r * Math.sin(a) + s * Math.cos(a), y, CZ - r * Math.cos(a) + s * Math.sin(a)];
  const faceta = (i, r, y0, y1, mat, col, rTop) => {
    const a = (i - 0.5) * PASO, b = (i + 0.5) * PASO, q = rTop === undefined ? r : rTop;
    cuad(P(a, r, y0), P(b, r, y0), P(b, q, y1), P(a, q, y1), mat, col);
  };
  const placa = (a, r, s0, s1, y0, y1, mat, col) =>
    cuad(T(a, r, s0, y0), T(a, r, s1, y0), T(a, r, s1, y1), T(a, r, s0, y1), mat, col);
  const anillo = (i, r0, r1, y, mat, col) => {
    const a = (i - 0.5) * PASO, b = (i + 0.5) * PASO;
    cuad(P(a, r0, y), P(b, r0, y), P(b, r1, y), P(a, r1, y), mat, col);
  };
  const circulo = (r) => {
    const l = [];
    for (let k = 0; k < 48; k++) { const p = P((k - 23.5) * PASO, r, 0); l.push([p[0], p[2]]); }
    return l;
  };
  const tapa = (pts, y, mat, col) => {
    const n = pts.length - 1, v = (k) => [pts[k][0], y, pts[k][1]];
    for (let k = 0; k < Math.floor(n / 2); k++) cuad(v(k), v(k + 1), v(n - k - 1), v(n - k), mat, col);
  };

  // ---------- stroke lettering that follows the curve ----------
  const C = [[2,2,0,2],[0,2,0,0],[0,0,2,0]];
  const PP = [[0,0,0,2],[0,2,2,2],[2,2,2,1],[2,1,0,1]];
  const L = {
    C: C, O: C.concat([[2,0,2,2]]), G: C.concat([[2,0,2,1],[2,1,1,1]]),
    E: C.concat([[0,1,1.6,1]]), P: PP, R: PP.concat([[0.8,1,2,0]]),
    B: PP.concat([[2,1,2,0],[2,0,0,0]]),
    M: [[0,0,0,2],[0,2,1,1],[1,1,2,2],[2,2,2,0]],
    D: [[0,0,0,2],[0,2,1.4,2],[1.4,2,2,1.4],[2,1.4,2,0.6],[2,0.6,1.4,0],[1.4,0,0,0]],
    I: [[1,0,1,2]], S: [[2,2,0,2],[0,2,0,1],[0,1,2,1],[2,1,2,0],[2,0,0,0]],
    N: [[0,0,0,2],[0,2,2,0],[2,0,2,2]], A: [[0,0,1,2],[1,2,2,0],[0.5,0.8,1.5,0.8]],
    H: [[0,0,0,2],[2,0,2,2],[0,1,2,1]], L: [[0,2,0,0],[0,0,2,0]],
    Y: [[0,2,1,1],[2,2,1,1],[1,1,1,0]], W: [[0,2,0.5,0],[0.5,0,1,1.4],[1,1.4,1.5,0],[1.5,0,2,2]]
  };
  const trazo = (a, r, x0, y0, x1, y1, t, col) => {
    const d = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / d * t, uy = (y1 - y0) / d * t;
    cuad(T(a, r, x0 - ux + uy, y0 - uy - ux), T(a, r, x1 + ux + uy, y1 + uy - ux),
         T(a, r, x1 + ux - uy, y1 + uy + ux), T(a, r, x0 - ux - uy, y0 - uy + ux), 'liso', col);
  };
  const texto = (txt, ang, r, y, alto, paso, t, col) => {
    const w = paso * 0.68;
    for (let k = 0; k < txt.length; k++) {
      const g = L[txt[k]];
      if (!g) continue;
      const a = ang + (k - (txt.length - 1) / 2) * paso / r;
      for (const s of g) trazo(a, r, (s[0] / 2 - 0.5) * w, y + s[1] / 2 * alto, (s[2] / 2 - 0.5) * w, y + s[3] / 2 * alto, t, col);
    }
  };

  // ---------- solid cores ----------
  caja(4.3, 16.1, 0, 18.5, 4.3, 16.1, 'concreto', 0x8d8c88);
  caja(4.3, 16.1, 0, 18.0, 16.1, 25.5, 'concreto', 0x8d8c88);

  // ---------- ground floor ----------
  for (let i = -17; i <= 17; i++) {
    const navy = i >= -4 && i <= 13;
    faceta(i, 10.0, 0, 0.42, 'concreto', 0x9a8c7a);
    anillo(i, 10.0, 9.8, 0.42, 'concreto', 0xa89a88);
    if (i === 0) {
      const h = 9.9 * Math.sin(PASO / 2), z = CZ - 9.9 * Math.cos(PASO / 2);
      ventana('frente', CX - h, CX + h, 0.42, 2.45, z, { vidrio: 0x59636a, marco: 0x8d9296, grosor: 0.04, saliente: 0.03 });
    } else if (!navy && (i < -13 || i % 4 === 0)) {
      faceta(i, 9.9, 0.42, 2.5, 'liso', 0x8a7866);
    } else {
      faceta(i, 9.9, 0.42, 2.5, 'vidrio', navy ? 0x59636a : 0x4a423c);
    }
    placa((i + 0.5) * PASO, 9.93, -0.03, 0.03, 0.42, 2.5, 'metal', navy ? 0x9da2a5 : 0x55483d);
    faceta(i, 9.99, 2.4, 3.02, 'liso', navy ? NAVY : BEIGE);
    anillo(i, 9.99, 9.85, 2.4, 'liso', 0x55504a);
    // terrace slab edge
    faceta(i, 10.15, 3.0, 3.45, 'concreto', 0xa39583);
    anillo(i, 10.15, 9.9, 3.0, 'concreto', 0x857a6c);
  }
  tapa(circulo(10.15), 3.45, 'concreto', 0x9b9184);
  for (const g of [-8, 22, 56]) {
    const a = g * G;
    texto('COMODISIMOS', a, 10.04, 2.52, 0.24, 0.245, 0.024, 0xffffff);
    trazo(a, 10.06, -0.75, 2.84, -0.3, 2.95, 0.015, 0xffffff);
    trazo(a, 10.06, -0.3, 2.95, 0.1, 2.86, 0.015, 0xffffff);
    trazo(a, 10.06, 0.1, 2.86, 0.3, 2.92, 0.015, 0xffffff);
    trazo(a, 10.06, 0.3, 2.92, 0.75, 2.83, 0.015, 0xffffff);
  }
  texto('HOLLYWOOD', -56 * G, 10.05, 2.56, 0.28, 0.24, 0.026, 0xe0408c);
  // posters on the shop windows
  placa(-26 * G, 9.96, -0.4, 0.4, 0.65, 2.15, 'liso', 0xd9d3de);
  placa(-26 * G, 9.98, -0.28, 0.28, 0.8, 1.45, 'liso', 0x9a7f95);
  placa(26 * G, 9.96, -0.36, 0.36, 0.75, 2.2, 'liso', 0x23285c);
  placa(26 * G, 9.98, -0.2, 0.2, 1.25, 1.85, 'liso', 0x6f7fc0);
  placa(41 * G, 9.96, -0.24, 0.24, 0.95, 1.75, 'liso', 0xf0ead8);
  placa(-49 * G, 9.96, -0.4, 0.4, 0.9, 2.1, 'liso', 0xc9b58e);
  placa(-64 * G, 9.96, -0.4, 0.4, 0.9, 2.1, 'liso', 0xe3dccb);

  // ---------- terrace railing ----------
  for (let i = -16; i <= 16; i++) {
    for (const y of [3.75, 4.08, 4.4]) faceta(i, 10.0, y, y + 0.04, 'metal', NEGRO);
    const p = P((i + 0.5) * PASO, 10.0, 0);
    caja(p[0] - 0.025, p[0] + 0.025, 3.44, 4.48, p[2] - 0.025, p[2] + 0.025, 'metal', NEGRO);
  }

  // ---------- recessed second floor ----------
  const R2 = 8.75;
  for (let i = -18; i <= 18; i++) {
    const vid = (i >= -7 && i <= 15) || i === -13 || i === -12;
    faceta(i, R2, 3.45, 5.3, vid ? 'vidrio' : 'liso', vid ? 0x5b6566 : 0xe2e2e0);
    if (vid) {
      placa((i + 0.5) * PASO, R2 + 0.02, -0.025, 0.025, 3.45, 5.3, 'metal', 0x8b9092);
      faceta(i, R2 + 0.03, 3.45, 3.55, 'metal', 0x6d7072);
    }
    faceta(i, R2 + 0.06, 5.2, 5.85, 'liso', i >= -7 ? NEGRO : 0xe2e2e0);
  }
  placa(-7.5 * PASO, R2 + 0.08, -0.35, 0.35, 3.45, 5.2, 'liso', 0xe9e9e7);
  for (const g of [-46, -8, 30]) texto('SPRING', g * G, R2 + 0.12, 5.3, 0.36, 0.3, 0.036, ROJO);
  aviso('frente', 8.1, 11.2, 4.35, 4.72, CZ - R2 - 0.08, 'LO QUE TE HACE FALTA', { fondo: 0x1a1a1c, tinta: 0xffffff });
  placa(14 * G, R2 + 0.05, -0.6, 0.6, 4.75, 5.12, 'liso', 0xf2eeee);
  placa(14 * G, R2 + 0.07, -0.5, 0.5, 4.95, 5.07, 'liso', ROJO);
  placa(23 * G, R2 + 0.05, -0.25, 0.25, 4.5, 4.9, 'liso', 0x2c4c9a);

  // ---------- main drum: white panel bands and ribbon windows ----------
  tapa(circulo(R - 0.35), 5.82, 'liso', 0x8f9090);
  const bandas = [[6.0, 7.4], [9.4, 12.4], [13.9, 15.8], [17.1, 19.1]];
  bandas.forEach((b, n) => {
    const m = n === 3 ? 23 : 18;
    for (let i = -m; i <= (n === 3 ? 24 : 18); i++) {
      faceta(i, R, b[0], b[1], 'liso', (i * 5 + n * 3 + 200) % 7 < 2 ? BLANCO2 : BLANCO);
      placa((i + 0.5) * PASO, R + 0.015, -0.018, 0.018, b[0], b[1], 'liso', JUNTA);
      if (n === 0) faceta(i, R - 0.35, 5.82, 6.0, 'liso', 0xc4c6c8, R);
    }
  });
  const franjas = [[7.4, 9.4], [12.4, 13.9], [15.8, 17.1]];
  franjas.forEach((f, n) => {
    for (let i = -18; i <= 18; i++) {
      const k = (i * 7 + n * 5 + 700) % 11;
      const col = k < 3 ? (n === 0 ? VID2 : VID3) : (k === 5 ? 0x4b5054 : VID);
      faceta(i, R - 0.13, f[0] - 0.2, f[1] + 0.25, 'vidrio', col);
      placa((i + 0.5) * PASO, R - 0.09, -0.03, 0.03, f[0] - 0.1, f[1] + 0.12, 'metal', NEGRO);
      faceta(i, R - 0.08, f[0] - 0.02, f[0] + 0.06, 'metal', 0x2a2b2d);
      faceta(i, R - 0.08, f[1] - 0.06, f[1] + 0.1, 'metal', 0x2a2b2d);
      // narrow opening lights with paler frames
      if ((i + n + 60) % 5 === 0) {
        const a = i * PASO, r = R - 0.085;
        placa(a, r, -0.22, -0.17, f[0], f[1], 'metal', 0x9a9488);
        placa(a, r, 0.17, 0.22, f[0], f[1], 'metal', 0x9a9488);
        const ym = f[0] + (f[1] - f[0]) * 0.6;
        placa(a, r, -0.17, 0.17, ym, ym + 0.05, 'metal', 0x9a9488);
      }
    }
  });
  // drum roof and parapet
  tapa(circulo(R - 0.2), 18.6, 'concreto', 0x9a9a96);
  for (let i = -23; i <= 24; i++) {
    anillo(i, R, R - 0.22, 19.1, 'liso', 0xd2d4d6);
    faceta(i, R - 0.22, 18.6, 19.1, 'liso', 0xc2c4c6);
  }

  // ---------- penthouse ----------
  const RP = 7.2;
  for (let i = -23; i <= 24; i++) {
    faceta(i, RP, 18.55, 21.6, 'liso', BLANCO);
    placa((i + 0.5) * PASO, RP + 0.015, -0.015, 0.015, 18.6, 21.6, 'liso', JUNTA);
    faceta(i, RP + 0.03, 20.75, 20.8, 'liso', JUNTA);
  }
  tapa(circulo(RP), 21.6, 'concreto', 0xa3a39f);

  // ---------- curved billboard, front to left ----------
  const RB = 8.6;
  for (let i = -14; i <= 0; i++) {
    const col = i > -5 ? 0x9cc43a : (i > -9 ? 0x5fa53a : 0x8db832);
    faceta(i, RB, 18.55, 22.1, 'liso', col);
    faceta(i, RB + 0.02, 18.6, 19.35, 'liso', 0x3f8a35);
    if (i % 3 === 0) {
      const p = P(i * PASO, RB, 0), q = P(i * PASO, RB + 0.8, 0), c = 0x3a3c3e;
      caja(p[0] - 0.03, p[0] + 0.03, 21.9, 22.75, p[2] - 0.03, p[2] + 0.03, 'metal', c);
      cuad([p[0], 22.65, p[2]], [q[0], 22.75, q[2]], [q[0], 22.81, q[2]], [p[0], 22.72, p[2]], 'metal', c);
      caja(q[0] - 0.13, q[0] + 0.13, 22.7, 22.83, q[2] - 0.13, q[2] + 0.13, 'metal', c);
      cuad([p[0], 21.2, p[2]], [p[0], 21.3, p[2]], P(i * PASO, RP, 21.3), P(i * PASO, RP, 21.2), 'metal', c);
    }
  }
  texto('LA', -11 * G, RB + 0.07, 21.35, 0.45, 0.42, 0.045, 0xffffff);
  texto('ESPECIAL', -13 * G, RB + 0.07, 20.55, 0.6, 0.42, 0.055, 0xffffff);
  texto('CON', -13 * G, RB + 0.07, 19.95, 0.35, 0.32, 0.035, ROJO);
  texto('SABOR', -86 * G, RB + 0.07, 20.5, 0.85, 0.62, 0.08, 0xffffff);
  placa(-94 * G, RB + 0.06, -0.55, 0.55, 21.45, 21.85, 'liso', ROJO);
  // juice bottle
  {
    const a = -36 * G, r = RB + 0.07;
    placa(a, r, -0.42, 0.42, 19.3, 21.5, 'liso', 0x9a4028);
    placa(a, r, -0.25, 0.25, 21.5, 22.0, 'liso', 0x8a3622);
    placa(a, r + 0.02, -0.27, 0.27, 21.95, 22.35, 'liso', 0xe9e4dc);
    placa(a, r + 0.02, -0.42, 0.42, 20.2, 21.1, 'liso', 0xd8dcc8);
    trazo(a, r + 0.04, -0.28, 20.5, 0.28, 20.8, 0.09, 0x2f8a3c);
    placa(-25 * G, r, -0.35, 0.35, 20.9, 21.4, 'liso', 0xd9622b);
  }
  // snack bag
  {
    const a = -61 * G, r = RB + 0.08;
    cuad(T(a, r, -1.0, 21.9), T(a, r, -0.45, 19.3), T(a, r, 1.1, 19.7), T(a, r, 0.75, 22.6), 'liso', 0x2a7f3b);
    cuad(T(a, r + 0.02, -0.6, 20.3), T(a, r + 0.02, -0.42, 19.45), T(a, r + 0.02, 1.02, 19.82), T(a, r + 0.02, 0.88, 21.0), 'liso', 0xc4302b);
    trazo(a, r + 0.04, -0.5, 20.9, 0.6, 21.3, 0.1, 0xffffff);
    trazo(a, r + 0.04, -0.4, 20.45, 0.7, 20.85, 0.1, 0xffffff);
    placa(a, r + 0.04, 0.25, 0.6, 21.8, 22.15, 'liso', 0x1b1d1c);
  }

  // ---------- rear volume with rounded corners ----------
  const camino = (d) => {
    const x0 = 1.7 + d, x1 = 18.7 - d, z1 = 27.4 - d, r = 3.5, l = [];
    for (let k = 0; k <= 7; k++) l.push([x0, 15 + (z1 - r - 15) * k / 7]);
    for (let k = 1; k <= 5; k++) { const t = k * Math.PI / 10; l.push([x0 + r - r * Math.cos(t), z1 - r + r * Math.sin(t)]); }
    for (let k = 1; k <= 7; k++) l.push([x0 + r + (x1 - x0 - 2 * r) * k / 7, z1]);
    for (let k = 1; k <= 5; k++) { const t = k * Math.PI / 10; l.push([x1 - r + r * Math.sin(t), z1 - r + r * Math.cos(t)]); }
    for (let k = 1; k <= 7; k++) l.push([x1, z1 - r + (15 - z1 + r) * k / 7]);
    return l;
  };
  const muro = (pts, y0, y1, mat, fcol) => {
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, fcol(k));
    }
  };
  const juntas = (pts, y0, y1, h, col) => {
    for (let k = 1; k < pts.length - 1; k++) {
      const a = pts[k - 1], b = pts[k + 1], p = pts[k];
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uz = (b[1] - a[1]) / d;
      const ox = p[0] - uz * 0.02, oz = p[1] + ux * 0.02;
      cuad([ox - ux * h, y0, oz - uz * h], [ox + ux * h, y0, oz + uz * h],
           [ox + ux * h, y1, oz + uz * h], [ox - ux * h, y1, oz - uz * h], 'liso', col);
    }
  };
  const ext = camino(0), vidr = camino(0.13), bajo = camino(0.4);
  muro(bajo, 0, 5.3, 'liso', () => 0xd6d5d1);
  tapa(ext, 5.25, 'liso', 0x8f9090);
  for (const b of [[5.25, 7.15], [9.0, 12.1], [13.6, 15.5], [16.8, 18.6]]) {
    muro(ext, b[0], b[1], 'liso', (k) => k % 4 === 1 ? BLANCO2 : BLANCO);
    juntas(ext, b[0], b[1], 0.018, JUNTA);
  }
  for (const f of [[7.15, 9.0], [12.1, 13.6], [15.5, 16.8]]) {
    muro(vidr, f[0] - 0.2, f[1] + 0.25, 'vidrio', (k) => k % 5 === 2 ? VID3 : VID);
    juntas(vidr, f[0] - 0.1, f[1] + 0.12, 0.03, NEGRO);
  }
  tapa(vidr, 18.15, 'concreto', 0x999894);

  // right side shops of the rear volume
  const XD = 18.3;
  pano('der', 16.6, 23.2, 2.45, 3.05, XD + 0.03, 'liso', BEIGE);
  ventana('der', 16.8, 19.6, 0.15, 2.4, XD, { vidrio: 0x3c3f42, marco: 0x4c4a48, nx: 3 });
  ventana('der', 20.0, 22.9, 0.15, 2.4, XD, { vidrio: 0x3c3f42, marco: 0x4c4a48, nx: 3 });
  aviso('der', 16.9, 19.5, 2.5, 3.0, XD + 0.06, 'PROMOCIONES', { fondo: 0xe9e4e4, tinta: 0xb8265a });
  aviso('der', 20.1, 22.8, 2.5, 3.0, XD + 0.06, '$14.000', { fondo: 0xb8265a, tinta: 0xffffff });
  pano('der', 17.0, 17.6, 0.6, 2.1, XD + 0.08, 'liso', 0xc23a5d);
  pano('der', 20.2, 20.9, 0.6, 2.1, XD + 0.08, 'liso', 0xd8506f);
  ventana('der', 17.0, 22.8, 3.6, 5.0, XD, { vidrio: VID3, marco: 0x6d7072, nx: 5 });
  // left side access from the ramp
  ventana('izq', 17.2, 18.8, 3.45, 5.1, 2.1, { vidrio: VID3, marco: 0x77797a, nx: 2 });
  ventana('izq', 19.6, 21.6, 3.45, 5.1, 2.1, { vidrio: VID3, marco: 0x77797a, nx: 2 });
  // back: service door and small windows
  ventana('fondo', 6.2, 8.2, 1.2, 2.4, 27.0, { vidrio: VID, marco: 0x6d7072, nx: 2 });
  ventana('fondo', 12.2, 14.2, 1.2, 2.4, 27.0, { vidrio: VID, marco: 0x6d7072, nx: 2 });
  pano('fondo', 9.4, 11.0, 0, 2.4, 27.03, 'metal', 0x6a6d70);

  // rooftop equipment
  caja(5.0, 6.6, 18.1, 19.4, 22.5, 24.0, 'metal', 0xb4b6b6);
  caja(7.2, 8.6, 18.1, 19.2, 22.5, 24.0, 'metal', 0xa6a9aa);
  caja(12.6, 15.4, 18.1, 20.0, 20.8, 23.6, 'liso', 0xcfd0cf);

  // ---------- telecom tower ----------
  {
    const tx = 9.6, tz = 15.0, h = 0.5, e = 0.045, Y0 = 21.55;
    for (let k = 0; k < 5; k++) {
      const y0 = Y0 + k, y1 = y0 + 1, col = k % 2 ? 0xe8e6e2 : 0xc8432f;
      for (const sx of [-h, h]) for (const sz of [-h, h])
        caja(tx + sx - e, tx + sx + e, y0, y1, tz + sz - e, tz + sz + e, 'metal', col);
      for (const s of [-h, h]) {
        caja(tx - h, tx + h, y1 - 0.06, y1, tz + s - 0.03, tz + s + 0.03, 'metal', col);
        caja(tx + s - 0.03, tx + s + 0.03, y1 - 0.06, y1, tz - h, tz + h, 'metal', col);
        const u = k % 2 ? h : -h;
        cuad([tx - u, y0, tz + s], [tx + u, y1 - 0.08, tz + s], [tx + u, y1, tz + s], [tx - u, y0 + 0.08, tz + s], 'metal', col);
        cuad([tx + s, y0, tz - u], [tx + s, y1 - 0.08, tz + u], [tx + s, y1, tz + u], [tx + s, y0 + 0.08, tz - u], 'metal', col);
      }
    }
    caja(tx - h, tx + h, 26.5, 26.57, tz - h, tz + h, 'metal', 0xb0b0ae);
    caja(tx - 0.03, tx + 0.03, 26.5, 28.2, tz - 0.03, tz + 0.03, 'metal', 0xc8432f);
    for (const s of [-1, 1]) {
      const xa = tx + s * h, xb = tx + s * 1.25;
      for (const y of [25.0, 25.9])
        caja(Math.min(xa, xb), Math.max(xa, xb), y, y + 0.06, tz - 0.03, tz + 0.03, 'metal', 0x8b8d8e);
      caja(xb - 0.13, xb + 0.13, 24.7, 26.3, tz - 0.1, tz + 0.1, 'liso', 0xe4e5e4);
    }
    caja(tx - 0.03, tx + 0.03, 25.2, 25.26, tz - 1.1, tz - h, 'metal', 0x8b8d8e);
    caja(tx - 0.13, tx + 0.13, 24.6, 26.0, tz - 1.25, tz - 1.05, 'liso', 0xe4e5e4);
  }
}
