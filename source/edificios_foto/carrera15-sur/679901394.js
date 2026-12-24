export const medidas = { ancho: 9.7, fondo: 23.3, alto: 10.45 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.65, BL = 0xdfddd5, BL2 = 0xcfcdc5, GRIS = 0xb9b6ad, NEGRO = 0x1b1c1f;
  const ALU = 0xb4b8b3, OSC = 0x24282b, ROOF = 0x8c8a84, TINTA = 0xf0f0ee;
  const FL = 3.2, RF = 8.25, TOP = 8.6;

  // ---------- massing ----------
  caja(0, W, FL, RF, 0, 7.7, 'liso', BL);
  caja(0, 7.0, 0, FL, 0.3, 7.7, 'liso', BL2);
  caja(7.0, W, 0, FL, 4, 7.7, 'liso', BL2);
  caja(9.45, W, 0, FL, 0, 4, 'liso', BL);
  caja(3.6, W, 0, RF, 7.7, 8.3, 'liso', BL2);
  caja(3.6, 7.4, 0, RF, 8.3, 11.4, 'liso', BL2);
  caja(0.1, 9.6, 0, RF, 11.4, 22.9, 'liso', BL2);

  // roofs
  techo(0, W, 0, 7.7, RF + 0.01, 'concreto', ROOF);
  techo(3.6, 7.4, 7.7, 11.4, RF + 0.01, 'concreto', ROOF);
  techo(0.1, 9.6, 11.4, 22.9, RF + 0.01, 'concreto', ROOF);

  // parapets
  caja(0, W, RF, TOP, 0, 0.18, 'liso', BL);
  caja(0, W, TOP, TOP + 0.05, -0.05, 0.22, 'concreto', GRIS);
  caja(0, 0.15, RF, TOP, 0.18, 7.7, 'liso', BL2);
  caja(W - 0.15, W, RF, TOP, 0.18, 8.3, 'liso', BL2);
  caja(0, 3.6, RF, TOP, 7.55, 7.7, 'liso', BL2);
  caja(7.4, W - 0.15, RF, TOP, 8.15, 8.3, 'liso', BL2);
  caja(3.6, 3.75, RF, TOP, 7.7, 11.4, 'liso', BL2);
  caja(7.25, 7.4, RF, TOP, 8.3, 11.4, 'liso', BL2);
  caja(0.1, 0.25, RF, TOP, 11.4, 22.9, 'liso', BL2);
  caja(9.45, 9.6, RF, TOP, 11.4, 22.9, 'liso', BL2);
  caja(0.25, 9.45, RF, TOP, 22.75, 22.9, 'liso', BL2);
  caja(0.25, 3.6, RF, TOP, 11.4, 11.55, 'liso', BL2);
  caja(7.4, 9.45, RF, TOP, 11.4, 11.55, 'liso', BL2);

  // ---------- vaulted dark skylight on a white curb ----------
  const cx = 4.8, rx = 1.3, ry = 0.85, yb = 9.5, z0 = 1.6, z1 = 5.6, N = 16;
  caja(cx - rx - 0.08, cx + rx + 0.08, RF, yb, z0 - 0.06, z1 + 0.06, 'liso', BL);
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const xa = cx - rx * Math.cos(a), xb = cx - rx * Math.cos(b);
    const ya = yb + ry * Math.sin(a), yc = yb + ry * Math.sin(b);
    const c = i % 2 ? 0x34332f : 0x45433e;
    cuad([xa, ya, z0], [xb, yc, z0], [xb, yc, z1], [xa, ya, z1], 'metal', c);
    for (const z of [z0, z1]) cuad([xa, yb, z], [xb, yb, z], [xb, yc, z], [xa, ya, z], 'metal', c);
  }
  // brick rooftop volume
  caja(6.2, 9.4, RF, 10.2, 2.8, 6.4, 'ladrillo', 0xa66a4c);
  caja(6.15, 9.45, 10.2, 10.3, 2.75, 6.45, 'concreto', GRIS);
  ventana('fondo', 7.1, 8.5, 9.0, 9.8, 6.4, {vidrio: 0x59656a, marco: ALU, nx: 2});

  // ---------- upper windows, main facade ----------
  const franja = (xs, y0, y1, vid) => {
    for (let i = 0; i < xs.length - 1; i++)
      ventana('frente', xs[i], xs[i + 1], y0, y1, 0, {vidrio: vid, marco: ALU, grosor: 0.045, saliente: 0.06});
    caja(xs[0] - 0.05, xs[xs.length - 1] + 0.05, y0 - 0.06, y0, -0.09, 0, 'liso', GRIS);
  };
  const f3 = [[0.5, 0.97, 2.87, 4.72, 5.2], [6.2, 6.45, 7.6, 8.8, 9.1]];
  const f2 = [[0.38, 0.83, 2.83, 4.8, 5.25], [6.28, 6.53, 7.68, 8.86, 9.16]];
  for (const xs of f3) {
    franja(xs, 6.5, 8.1, 0x9ca89f);
    for (let i = 0; i < 4; i++) {
      if (i === 0 && xs[0] < 1) continue;
      pano('frente', xs[i] + 0.05, xs[i + 1] - 0.05, 6.98, 7.06, -0.035, 'liso', 0x3a403e);
      pano('frente', xs[i] + 0.05, xs[i + 1] - 0.05, 7.56, 7.6, -0.035, 'liso', 0x59615d);
    }
  }
  for (const xs of f2) {
    franja(xs, 3.75, 5.55, 0x87928e);
    for (let i = 0; i < 4; i++) {
      const a = xs[i] + 0.06, b = xs[i + 1] - 0.06;
      const n = Math.max(1, Math.round((b - a) / 0.2)), s = (b - a) / n;
      for (let k = 0; k < n; k++)
        pano('frente', a + s * (k + 0.3), a + s * (k + 0.7), 3.82, 5.2, -0.035, 'liso', 0xb4bab5);
      pano('frente', a, b, 4.62, 4.67, -0.045, 'liso', 0x4c5451);
    }
  }
  // thin joint between storeys
  pano('frente', 0, W, 5.67, 5.69, -0.008, 'liso', GRIS);

  // ---------- ground floor ----------
  caja(0, 0.15, 0, FL, 0, 0.3, 'liso', BL);
  caja(5.25, 5.65, 0, FL, 0, 0.3, 'liso', BL);
  caja(6.7, 7.0, 0, FL, 0, 0.3, 'liso', BL);
  caja(0.15, 5.25, 0, 0.1, 0.1, 0.3, 'concreto', 0x77756f);
  // shopfront
  pano('frente', 0.15, 5.25, 0.1, FL, 0.29, 'liso', NEGRO);
  ventana('frente', 0.2, 1.02, 0.1, 2.6, 0.28, {vidrio: 0x39434a, marco: NEGRO, grosor: 0.09});
  ventana('frente', 1.04, 1.9, 0.1, 2.6, 0.28, {vidrio: 0x56636a, marco: NEGRO, grosor: 0.09});
  ventana('frente', 2.0, 3.8, 0.1, 2.6, 0.28, {vidrio: 0x2b3338, marco: NEGRO, grosor: 0.05, nx: 2});
  ventana('frente', 3.88, 5.2, 0.1, 2.6, 0.28, {vidrio: 0x4b585f, marco: NEGRO, grosor: 0.09});
  pano('frente', 1.92, 1.98, 0.5, 1.9, 0.26, 'liso', 0xd9c22e);
  for (const y of [0.75, 1.25, 1.75]) pano('frente', 3.98, 5.1, y, y + 0.04, 0.235, 'metal', 0xc5cbcc);
  caja(1.12, 1.15, 0.9, 1.5, 0.17, 0.28, 'metal', ALU);
  caja(0.92, 0.95, 0.9, 1.5, 0.17, 0.28, 'metal', ALU);
  // school entrance: dark door
  pano('frente', 5.65, 6.7, 0, FL, 0.29, 'liso', 0x2c2c2e);
  caja(5.75, 6.6, 0, 2.3, 0.22, 0.3, 'metal', 0x151618);
  caja(6.42, 6.47, 0.95, 1.2, 0.16, 0.22, 'metal', ALU);
  // graffiti on the pier
  const gr = [[5.36, 2.2], [5.55, 2.05], [5.37, 1.8], [5.54, 1.6], [5.36, 1.4], [5.55, 1.2], [5.38, 0.95], [5.5, 0.6]];

  // garage recess
  pano('frente', 7.0, 9.45, 0, FL, 3.99, 'liso', 0x202124);
  pano('der', 0.3, 4, 0, FL, 7.01, 'liso', 0x55544f);
  pano('izq', 0, 4, 0, FL, 9.44, 'liso', 0x55544f);
  techo(7.0, 9.45, 0, 4, 0.02, 'concreto', 0x4a4947);
  caja(7.0, 9.45, 2.75, FL, 0.1, 0.4, 'metal', 0x3a3b3d);
  // yellow / black corner guards
  for (const x of [7.0, 9.29]) {
    caja(x, x + 0.16, 0, 1.05, -0.04, 0.14, 'liso', 0xd8a92a);
    for (let k = 0; k < 4; k++) {
      const y = 0.06 + k * 0.25;
      cuad([x, y, -0.05], [x + 0.16, y + 0.1, -0.05], [x + 0.16, y + 0.21, -0.05], [x, y + 0.11, -0.05], 'liso', NEGRO);
    }
  }

  // ---------- black awning ----------
  const ya = 3.6, yv = 2.7, yf = 2.48, za = -1.1, L = Math.sqrt(0.81 + 1.21);
  cuad([0, yv, za], [W, yv, za], [W, ya, 0], [0, ya, 0], 'liso', NEGRO);
  caja(0, W, yf, yv, za, za + 0.03, 'liso', NEGRO);
  for (const x of [0, 5.18, 7.1, W])
    cuad([x, ya, 0], [x, yv, za], [x, yf, za], [x, yf, 0], 'liso', 0x151619);
  aviso('frente', 0.1, 5.15, yf + 0.03, yv - 0.03, za - 0.012, 'EXAMEN VISUAL • REPARACIÓN • ACCESORIOS • 301 7677620', {fondo: NEGRO, tinta: TINTA});
  aviso('frente', 7.15, 9.55, yf + 0.03, yv - 0.03, za - 0.012, 'artebacata@hotmail.com', {fondo: NEGRO, tinta: TINTA});

  // stroke lettering, on the slope or on the wall
  const enToldo = (x, t) => [x, yv + 0.9 * t / L + 0.012, za + 1.1 * t / L - 0.01];
  const enMuro = (x, y) => [x, y, -0.015];
  const trazo = (m, x0, y0, x1, y1, g, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / l * g / 2, uy = dy / l * g / 2;
    cuad(m(x0 - ux + uy, y0 - uy - ux), m(x1 + ux + uy, y1 + uy - ux),
         m(x1 + ux - uy, y1 + uy + ux), m(x0 - ux - uy, y0 - uy + ux), 'liso', col);
  };
  const O = [[0, 0.2, 0, 0.8, 0.2, 1, 0.8, 1, 1, 0.8, 1, 0.2, 0.8, 0, 0.2, 0, 0, 0.2]];
  const F = {
    C: [[1, 1, 0.2, 1, 0, 0.8, 0, 0.2, 0.2, 0, 1, 0]],
    U: [[0, 1, 0, 0.2, 0.2, 0, 0.8, 0, 1, 0.2, 1, 1]],
    A: [[0, 0, 0.5, 1, 1, 0], [0.22, 0.35, 0.78, 0.35]],
    T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]],
    R: [[0, 0, 0, 1, 0.8, 1, 1, 0.8, 0.8, 0.45, 0, 0.45], [0.5, 0.45, 1, 0]],
    O: O,
    J: [[1, 1, 1, 0.2, 0.8, 0, 0.2, 0, 0, 0.25]],
    S: [[1, 1, 0.2, 1, 0, 0.75, 0.2, 0.5, 0.8, 0.5, 1, 0.25, 0.8, 0, 0, 0]],
    B: [[0, 0, 0, 1, 0.8, 1, 0.9, 0.75, 0.75, 0.52, 0, 0.52], [0.75, 0.52, 1, 0.25, 0.8, 0, 0, 0]],
    v: [[0, 1, 0.5, 0, 1, 1]],
    a: [[0.1, 1, 0.9, 1, 1, 0.85, 1, 0, 0.1, 0, 0, 0.28, 0.1, 0.55, 1, 0.55]],
    n: [[0, 0, 0, 1, 0.8, 1, 1, 0.8, 1, 0]],
    t: [[0.35, 1.4, 0.35, 0.15, 0.5, 0, 1, 0], [0, 1, 1, 1]],
    e: [[0, 0.52, 1, 0.52, 1, 0.85, 0.85, 1, 0.15, 1, 0, 0.8, 0, 0.2, 0.15, 0, 1, 0]]
  };
  const texto = (m, s, x, y, w, h, sep, g, col) => {
    for (let i = 0; i < s.length; i++) {
      const ox = x + i * (w + sep);
      for (const p of F[s[i]])
        for (let k = 0; k + 3 < p.length; k += 2)
          trazo(m, ox + p[k] * w, y + p[k + 1] * h, ox + p[k + 2] * w, y + p[k + 3] * h, g, col);
    }
  };
  // cannon logo: the wheel plays the part of the letter A
  const canon = (m, x, y, r, col) => {
    const n = 14, g = r * 0.2;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      trazo(m, x + r * Math.cos(a), y + r * Math.sin(a), x + r * Math.cos(b), y + r * Math.sin(b), g, col);
    }
    for (let i = 0; i < 4; i++) {
      const a = Math.PI * i / 4 + 0.2, c = r * Math.cos(a), s = r * Math.sin(a);
      trazo(m, x - c, y - s, x + c, y + s, g * 0.6, col);
    }
    trazo(m, x + r * 0.1, y + r * 0.65, x + r * 1.45, y + r * 1.35, r * 0.42, col);
    trazo(m, x + r * 1.3, y + r * 1.05, x + r * 1.12, y + r * 1.5, r * 0.16, col);
    trazo(m, x + r * 0.7, y - r * 0.7, x + r * 1.3, y - r * 0.95, r * 0.25, col);
  };

  // CUATRO OJOS
  texto(enToldo, 'CUATRO', 2.25, 0.8, 0.2, 0.3, 0.09, 0.07, TINTA);
  texto(enToldo, 'OJOS', 2.25, 0.36, 0.2, 0.3, 0.09, 0.07, TINTA);
  trazo(enToldo, 3.5, 0.38, 4.15, 0.38, 0.05, TINTA);
  // four eyes emblem
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const ex = 1.58 + i * 0.36, et = 0.52 + j * 0.42;
    cuad(enToldo(ex - 0.16, et), enToldo(ex, et - 0.14), enToldo(ex + 0.16, et), enToldo(ex, et + 0.14), 'liso', TINTA);
    const q = (x, t) => { const p = enToldo(x, t); return [p[0], p[1] + 0.008, p[2] - 0.007]; };
    cuad(q(ex - 0.05, et - 0.05), q(ex + 0.05, et - 0.05), q(ex + 0.05, et + 0.05), q(ex - 0.05, et + 0.05), 'liso', NEGRO);
  }
  // Avante on the awning
  canon(enToldo, 5.55, 0.72, 0.17, TINTA);
  texto(enToldo, 'vante', 5.8, 0.6, 0.13, 0.2, 0.05, 0.035, TINTA);
  trazo(enToldo, 5.45, 0.44, 6.65, 0.44, 0.035, TINTA);
  // BACATA on the awning
  texto(enToldo, 'BACATA', 7.7, 0.55, 0.17, 0.26, 0.08, 0.04, TINTA);
  trazo(enToldo, 7.85, 0.39, 9.05, 0.39, 0.035, TINTA);
  for (const s of [-1, 0, 1]) {
    const x = 8.41 + s * 0.13;
    cuad(enToldo(x - 0.08, 1.05), enToldo(x, 0.95), enToldo(x + 0.08, 1.05), enToldo(x, 1.15), 'liso', TINTA);
  }

  // Avante on the wall
  canon(enMuro, 5.62, 6.25, 0.33, NEGRO);
  texto(enMuro, 'vante', 6.06, 6.02, 0.22, 0.3, 0.09, 0.055, NEGRO);
  aviso('frente', 5.4, 7.55, 5.71, 5.86, -0.015, 'Escuela de la Marina Mercante', {fondo: BL, tinta: NEGRO});

  for (let i = 0; i < gr.length - 1; i++)
    trazo(enMuro, gr[i][0], gr[i][1], gr[i + 1][0], gr[i + 1][1], 0.025, 0x4a4a4c);

  // ---------- light wells and back ----------
  const op = {vidrio: 0x65747a, marco: ALU, nx: 2};
  for (const y of [3.95, 6.6]) {
    ventana('fondo', 0.8, 2.8, y, y + 1.4, 7.7, op);
    ventana('izq', 8.5, 10.6, y, y + 1.4, 3.6, op);
    ventana('der', 8.9, 10.6, y, y + 1.4, 7.4, op);
    ventana('frente', 0.8, 2.8, y, y + 1.4, 11.4, op);
    ventana('frente', 7.9, 9.1, y, y + 1.4, 11.4, op);
    rejilla(0.5, 9.2, y, y + 1.5, 3, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 22.9, {vidrio: 0x65747a, marco: ALU, nx: 3});
    }, {margenX: 0.3, margenY: 0});
    pano('fondo', 0.1, 9.6, y - 0.55, y - 0.45, 22.91, 'liso', GRIS);
  }
  ventana('fondo', 0.9, 3.4, 0.9, 2.5, 22.9, op);
  ventana('fondo', 6.2, 8.8, 0.9, 2.5, 22.9, op);
  caja(4.3, 5.3, 0, 2.2, 22.9, 22.96, 'metal', 0x55595b);
}
