export const medidas = { ancho: 9.0, fondo: 16.5, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.98, ZF = -0.5;            // upper floors project over the ground floor
  const JUNTA = 0x86765c, CORNISA = 0x8d826d, REPISA = 0x9a8d75;
  const MARRON = 0x4a382b, MARRON2 = 0x5c4736, OSCURO = 0x2b211b;
  const VID = 0x39424a, MARCO = 0x4b3a2c, REVOQUE = 0xb3a586, LADR = 0xb06a42;
  const PIEDRAS = [0xc2ae88, 0xb7a27c, 0xcbb892, 0xad9873, 0xbfa678, 0xc7b18a, 0xb08c5c, 0xb9a988, 0xa8946f];

  // deterministic pseudo-noise 0..1
  const h = (a, b, c) => {
    const s = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
    return s - Math.floor(s);
  };
  let semilla = 0;
  // irregular flagstone cladding with straight outer edges
  const piedra = (x0, x1, y0, y1, p, t = 0.42) => {
    semilla++;
    const s = semilla;
    const nx = Math.max(1, Math.round((x1 - x0) / t));
    const ny = Math.max(1, Math.round((y1 - y0) / (t * 0.85)));
    const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny, g = 0.012;
    const P = (i, j) => [
      x0 + dx * (i + (i > 0 && i < nx ? (h(i, j, s) - 0.5) * 0.62 : 0)),
      y0 + dy * (j + (j > 0 && j < ny ? (h(i, j, s + 50) - 0.5) * 0.62 : 0))
    ];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1);
      const col = PIEDRAS[Math.floor(h(i + 3, j + 7, s + 90) * PIEDRAS.length) % PIEDRAS.length];
      cuad([a[0] + g, a[1] + g, p], [d[0] + g, d[1] - g, p], [c[0] - g, c[1] - g, p], [b[0] - g, b[1] + g, p], 'liso', col);
    }
  };

  // ---------- Volumes ----------
  caja(0, W, 0, 2.7, 0.2, 15.5, 'concreto', REVOQUE);
  caja(0, W, 2.7, 8.0, ZF, 15.5, 'concreto', JUNTA);

  // oblique rear wedge following the lot
  cuad([0, 0, 15.45], [6.2, 0, 16.42], [6.2, 8, 16.42], [0, 8, 15.45], 'concreto', REVOQUE);
  cuad([6.2, 0, 15.5], [6.2, 0, 16.42], [6.2, 8, 16.42], [6.2, 8, 15.5], 'concreto', REVOQUE);
  cuad([0, 8, 15.45], [6.2, 8, 16.42], [6.2, 8, 15.5], [3.1, 8, 15.5], 'concreto', 0x8b8780);

  // ---------- Side walls ----------
  pano('izq', ZF, 15.5, 2.7, 8.0, -0.005, 'liso', 0xbcaa80);
  pano('der', 0.3, 15.5, 2.7, 8.0, 9.0, 'ladrillo', LADR);
  // brick side parapets rising to the back
  cuad([0.01, 8, -0.3], [0.01, 8, 15.5], [0.01, 9.1, 15.5], [0.01, 8.4, -0.3], 'ladrillo', LADR);
  cuad([0.16, 8, -0.3], [0.16, 8, 15.5], [0.16, 9.1, 15.5], [0.16, 8.4, -0.3], 'ladrillo', LADR);
  cuad([0.01, 8.4, -0.3], [0.16, 8.4, -0.3], [0.16, 9.1, 15.5], [0.01, 9.1, 15.5], 'concreto', CORNISA);
  cuad([8.99, 8, -0.3], [8.99, 8, 15.5], [8.99, 9.1, 15.5], [8.99, 8.4, -0.3], 'ladrillo', LADR);
  cuad([8.84, 8, -0.3], [8.84, 8, 15.5], [8.84, 9.1, 15.5], [8.84, 8.4, -0.3], 'ladrillo', LADR);
  cuad([8.84, 8.4, -0.3], [8.99, 8.4, -0.3], [8.99, 9.1, 15.5], [8.84, 9.1, 15.5], 'concreto', CORNISA);
  // whitish graffiti patch on the brick party wall
  cuad([9.0, 6.75, 0.5], [9.0, 6.7, 2.7], [9.0, 7.75, 2.5], [9.0, 7.9, 0.7], 'liso', 0xb9b5ae);

  // ---------- Roof ----------
  inclinado(0.16, 8.84, 8.02, -0.3, 8.9, 15.45, 'concreto', 0x85827b);
  caja(0.01, 8.99, 8.0, 9.1, 15.35, 15.5, 'ladrillo', LADR);

  // ---------- Front cornice and ledges ----------
  caja(0, 9, 7.95, 8.36, -0.68, -0.28, 'concreto', CORNISA);
  caja(0, 9, 8.36, 8.42, -0.73, -0.28, 'concreto', 0x7b725f);
  caja(0, 9, 6.53, 6.62, -0.6, ZF, 'concreto', REPISA);
  caja(0, 9, 5.62, 5.72, -0.6, ZF, 'concreto', REPISA);
  caja(0, 9, 2.62, 2.86, -0.57, 0.2, 'concreto', REPISA);

  // ---------- Upper windows ----------
  const pz = ZF - 0.02;
  const v3 = [[0.4, 2.85, 6.66, 7.84], [4.25, 4.62, 6.66, 7.84], [5.9, 7.45, 6.66, 7.84], [7.82, 8.66, 7.28, 7.84]];
  const v2 = [[0.4, 2.9, 4.0, 5.42], [4.3, 4.72, 4.0, 5.42], [5.98, 7.6, 4.0, 5.42], [7.92, 8.72, 5.0, 5.42]];
  for (const fila of [v3, v2]) {
    fila.forEach((v, k) => {
      ventana('frente', v[0], v[1], v[2], v[3], ZF, {
        vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.08, nx: 1, ny: 1
      });
      // uneven mullions: narrow side lights with a wide centre
      const w = v[1] - v[0];
      const cortes = k === 0 ? [0.16, 0.5, 0.86] : k === 2 ? [0.22, 0.8] : [];
      for (const c of cortes) {
        const x = v[0] + w * c;
        caja(x - 0.03, x + 0.03, v[2] + 0.04, v[3] - 0.04, ZF - 0.06, ZF, 'metal', MARCO);
      }
    });
  }
  // pale curtains seen in the glass
  pano('frente', 1.72, 2.42, 6.75, 7.76, ZF - 0.025, 'vidrio', 0xa9aaa4);
  pano('frente', 0.9, 1.58, 4.09, 5.3, ZF - 0.025, 'vidrio', 0x8f97a8);
  pano('frente', 1.72, 2.46, 4.09, 5.3, ZF - 0.025, 'vidrio', 0x7f879a);
  // security bars, second floor
  for (let i = 1; i < 10; i++) {
    const x = 6.34 + i * 0.094;
    caja(x - 0.008, x + 0.008, 4.06, 5.36, ZF - 0.045, ZF, 'metal', 0x8b8478);
  }
  for (let i = 1; i < 14; i++) {
    const x = 0.82 + i * 0.12;
    caja(x - 0.007, x + 0.007, 4.06, 5.36, ZF - 0.045, ZF, 'metal', 0x8b8d95);
  }

  // ---------- Flagstone cladding, upper floors ----------
  // third floor
  piedra(0, 0.4, 6.62, 7.95, pz);
  piedra(2.85, 4.25, 6.62, 7.95, pz);
  piedra(4.62, 5.9, 6.62, 7.95, pz);
  piedra(7.45, 7.82, 6.62, 7.95, pz);
  piedra(7.82, 8.66, 6.62, 7.28, pz);
  piedra(8.66, W, 6.62, 7.95, pz);
  // band between the ledges
  piedra(0, W, 5.72, 6.53, pz);
  // second floor
  piedra(0, 0.4, 4.0, 5.62, pz);
  piedra(2.9, 4.3, 4.0, 5.62, pz);
  piedra(4.72, 5.98, 4.0, 5.62, pz);
  piedra(7.6, 7.92, 4.0, 5.62, pz);
  piedra(7.92, 8.72, 4.0, 5.0, pz);
  piedra(8.72, W, 4.0, 5.62, pz);
  piedra(0, W, 2.86, 4.0, pz);
  // concrete lintels above second-floor windows
  for (const v of v2) caja(v[0], v[1], 5.42, 5.62, ZF - 0.02, ZF, 'concreto', 0xa39473);

  // blue graffiti under the second-floor windows
  const azul = 0x6f8fb5, zg = ZF - 0.03;
  const trazo = (x0, y0, x1, y1, z, col, g) => {
    const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l * g / 2, ny = (x1 - x0) / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  [[0.9, 3.1, 0.9, 3.52], [0.9, 3.52, 1.2, 3.42], [1.2, 3.42, 0.95, 3.32], [0.95, 3.32, 1.25, 3.2], [1.25, 3.2, 0.9, 3.1],
   [1.42, 3.12, 1.42, 3.46], [1.58, 3.46, 1.98, 3.46], [1.76, 3.12, 1.76, 3.46], [2.05, 3.3, 2.3, 3.3],
   [2.6, 3.12, 2.6, 3.46], [2.6, 3.46, 2.85, 3.46], [2.85, 3.46, 2.85, 3.12], [2.85, 3.12, 2.6, 3.12],
   [3.0, 3.12, 3.0, 3.46], [3.0, 3.46, 3.24, 3.12], [3.24, 3.12, 3.24, 3.46],
   [3.4, 3.12, 3.4, 3.46], [3.4, 3.46, 3.68, 3.46], [3.4, 3.3, 3.62, 3.3], [3.4, 3.12, 3.68, 3.12], [3.68, 3.46, 4.2, 3.5]
  ].forEach(t => trazo(t[0], t[1], t[2], t[3], zg, azul, 0.065));

  // ---------- Ground floor: stone piers ----------
  const pilares = [[0, 0.35], [2.9, 3.2], [4.3, 4.55], [5.8, 5.98], [8.6, W]];
  for (const q of pilares) {
    caja(q[0], q[1], 0, 2.65, 0, 0.2, 'concreto', JUNTA);
    piedra(q[0], q[1], 0, 2.62, -0.015, 0.36);
  }

  // brown metal doors with vertical glass strips and ornamental transom
  const puerta = (x0, x1, yb, hojas, tiras, yv) => {
    caja(x0, x1, yb, 2.65, 0.12, 0.2, 'metal', MARRON);
    pano('frente', x0 + 0.05, x1 - 0.05, 2.3, 2.58, 0.11, 'vidrio', 0x22262a);
    caja(x0, x1, 2.2, 2.28, 0.06, 0.12, 'metal', MARRON2);
    const n = Math.round((x1 - x0) / 0.16);
    for (let i = 0; i < n; i++) {
      const a = x0 + 0.05 + (x1 - x0 - 0.1) * i / n, b = x0 + 0.05 + (x1 - x0 - 0.1) * (i + 1) / n;
      const u = i % 2 === 0;
      trazo(a, u ? 2.32 : 2.56, b, u ? 2.56 : 2.32, 0.1, MARRON2, 0.022);
    }
    const w = (x1 - x0) / hojas;
    for (let k = 0; k < hojas; k++) {
      const a = x0 + k * w, b = a + w;
      caja(a, a + 0.05, yb, 2.2, 0.07, 0.12, 'metal', MARRON2);
      caja(b - 0.05, b, yb, 2.2, 0.07, 0.12, 'metal', MARRON2);
      const s = (w - 0.14) / tiras;
      for (let i = 0; i < tiras; i++) {
        const c = a + 0.07 + s * (i + 0.5), m = s * 0.27;
        const dy = i % 2 ? 0.1 : 0;
        pano('frente', c - m, c + m, yv + dy, 2.12 - dy * 0.5, 0.11, 'vidrio', 0xb4b8b5);
        caja(c + s * 0.42, c + s * 0.48, yb + 0.08, 2.16, 0.095, 0.12, 'metal', OSCURO);
      }
      if (yv - yb > 0.5) {
        caja(a + 0.09, b - 0.09, yb + 0.12, yb + 0.16, 0.09, 0.12, 'metal', MARRON2);
        caja(a + 0.09, b - 0.09, yv - 0.12, yv - 0.08, 0.09, 0.12, 'metal', MARRON2);
      }
    }
  };
  puerta(0.35, 2.9, 0.04, 4, 3, 0.95);     // left garage
  puerta(3.2, 4.3, 0.12, 1, 5, 0.8);       // entrance door
  puerta(4.55, 5.8, 0.58, 1, 7, 0.68);     // barred window
  puerta(5.98, 8.6, 0.04, 4, 3, 0.95);     // right garage

  // entrance step, handles, papers, intercom
  caja(3.2, 4.3, 0, 0.12, -0.05, 0.2, 'concreto', 0x9b968c);
  caja(0.35, 2.9, 0, 0.04, 0.05, 0.2, 'concreto', 0x8c877d);
  caja(5.98, 8.6, 0, 0.04, 0.05, 0.2, 'concreto', 0x8c877d);
  caja(4.12, 4.17, 1.0, 1.25, 0.02, 0.12, 'metal', 0xa08a5a);
  pano('frente', 3.62, 3.92, 1.18, 1.42, 0.065, 'liso', 0xe2dfd6);
  cuad([2.18, 0.5, 0.065], [2.46, 0.44, 0.065], [2.5, 0.68, 0.065], [2.2, 0.72, 0.065], 'liso', 0xdedcd6);
  caja(2.97, 3.13, 1.35, 1.65, -0.05, 0, 'metal', 0x2f2c29);
  pano('frente', 3.0, 3.1, 1.5, 1.6, -0.055, 'liso', 0xc9c6bd);

  // utility meters under the barred window
  caja(4.55, 5.8, 0, 0.58, 0.08, 0.2, 'concreto', 0x9c8c6e);
  rejilla(4.68, 5.68, 0.12, 0.5, 4, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.04, 0.08, 'metal', 0x25221f);
    pano('frente', a0 + 0.04, a1 - 0.04, y0 + 0.16, y1 - 0.05, 0.035, 'vidrio', 0x6a6f70);
  }, { margenX: 0.03, margenY: 0.02 });

  // black tags on the right garage door
  const tag = (x, y, n, s) => {
    for (let i = 0; i < n; i++) {
      const a = x + i * s, u = i % 2 === 0;
      trazo(a, y + (u ? 0 : 0.26), a + s * 1.25, y + (u ? 0.3 : 0.02), 0.06, 0x15130f, 0.04);
    }
    trazo(x - 0.05, y + 0.1, x + n * s, y + 0.16, 0.058, 0x15130f, 0.03);
  };
  tag(6.2, 0.5, 8, 0.125);
  tag(7.55, 0.5, 6, 0.13);

  // ---------- Back facade (inferred) ----------
  const zo = x => 15.45 + 0.97 * x / 6.2;
  const obl = (x0, x1, y0, y1, d, mat, col) =>
    cuad([x0, y0, zo(x0) + d], [x1, y0, zo(x1) + d], [x1, y1, zo(x1) + d], [x0, y1, zo(x0) + d], mat, col);
  for (const y of [1.0, 3.9, 6.55]) {
    for (const x of [1.0, 3.8]) {
      obl(x - 0.07, x + 1.47, y - 0.07, y + 1.27, 0.015, 'metal', MARCO);
      obl(x, x + 0.67, y, y + 1.2, 0.03, 'vidrio', VID);
      obl(x + 0.73, x + 1.4, y, y + 1.2, 0.03, 'vidrio', VID);
    }
    if (y > 2) ventana('fondo', 7.0, 8.2, y, y + 1.2, 15.5, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05 });
  }
  caja(7.1, 8.0, 0, 2.1, 15.5, 15.54, 'metal', MARRON);
}
