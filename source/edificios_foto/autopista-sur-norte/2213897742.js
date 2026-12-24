export const medidas = { ancho: 10.1, fondo: 22.4, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 22.4, H = 14.6;
  const GRIS = 0xaab0b6, GRIS2 = 0x8d949b, BEIGE = 0x9c9680, OSC = 0x34363b, NEGRO = 0x1b1d26;
  const NAVY = 0x1c2450, AZUL = 0x27408f, ROJO = 0xc23a40, BLANCO = 0xf0f1f3, VID = 0x2b333c, MARCO = 0xb4b9be;
  // the upper facade leans out over the street
  const s = y => -0.055 * y;

  // ---------- helpers ----------
  const tilt = (a0, a1, y0, y1, d, mat, col) => cuad(
    [a0, y0, s(y0) - d], [a1, y0, s(y0) - d], [a1, y1, s(y1) - d], [a0, y1, s(y1) - d], mat, col);
  const elipse = (cx, cy, rx, ry, zf, col) => {
    const n = 28;
    const P = k => {
      const t = k / n * Math.PI * 2, y = cy + ry * Math.sin(t);
      return [cx + rx * Math.cos(t), y, zf(y)];
    };
    for (let k = 0; k < n; k += 2) cuad([cx, cy, zf(cy)], P(k), P(k + 1), P(k + 2), 'liso', col);
  };
  const estrella = (cx, cy, r, zf, col) => {
    const P = (k, q) => {
      const t = Math.PI / 2 + k * Math.PI / 5, y = cy + q * Math.sin(t);
      return [cx + q * Math.cos(t), y, zf(y)];
    };
    for (let k = 0; k < 10; k += 2)
      cuad([cx, cy, zf(cy)], P(k - 1, r * 0.42), P(k, r), P(k + 1, r * 0.42), 'liso', col);
  };
  const F = {
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.35,.8,.35]],
    M: [[0,0,0,1],[0,1,.5,.3],[.5,.3,1,1],[1,1,1,0]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    R: [[0,0,0,1],[0,1,.85,1],[.85,1,.95,.75],[.95,.75,.85,.5],[.85,.5,0,.5],[.45,.5,1,0]],
    I: [[.5,0,.5,1]],
    C: [[1,.85,.75,1],[.75,1,.25,1],[.25,1,0,.75],[0,.75,0,.25],[0,.25,.25,0],[.25,0,.75,0],[.75,0,1,.15]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    F: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5]],
    O: [[.25,0,.75,0],[.75,0,1,.25],[1,.25,1,.75],[1,.75,.75,1],[.75,1,.25,1],[.25,1,0,.75],[0,.75,0,.25],[0,.25,.25,0]],
    T: [[0,1,1,1],[.5,0,.5,1]],
    W: [[0,1,.25,0],[.25,0,.5,.7],[.5,.7,.75,0],[.75,0,1,1]],
    H: [[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],
    S: [[1,.85,.7,1],[.7,1,.2,1],[.2,1,0,.75],[0,.75,.2,.52],[.2,.52,.8,.48],[.8,.48,1,.25],[1,.25,.8,0],[.8,0,.2,0],[.2,0,0,.15]],
    c: [[1,.5,.3,.6],[.3,.6,0,.3],[0,.3,.3,0],[.3,0,1,.1]],
    h: [[0,0,0,1],[0,.45,.5,.6],[.5,.6,.9,.45],[.9,.45,.9,0]],
    o: [[.5,.6,0,.3],[0,.3,.5,0],[.5,0,1,.3],[1,.3,.5,.6]],
    l: [[.5,0,.5,1]],
    a: [[.9,.6,.3,.6],[.3,.6,0,.3],[0,.3,.3,0],[.3,0,.9,.2],[.9,.6,.95,0]],
    y: [[0,.6,.5,.05],[1,.6,.3,-.35]],
    ',': [[.5,.1,.3,-.2]]
  };
  const letras = (txt, x0, x1, yf, h, zf, w, col) => {
    const paso = (x1 - x0) / txt.length, lw = paso * 0.68;
    for (let i = 0; i < txt.length; i++) {
      const g = F[txt[i]];
      if (!g) continue;
      const ox = x0 + i * paso + paso * 0.16, oy = yf(ox + lw / 2);
      for (const q of g) {
        let ax = ox + q[0] * lw, ay = oy + q[1] * h, bx = ox + q[2] * lw, by = oy + q[3] * h;
        const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L * w / 2, uy = (by - ay) / L * w / 2;
        ax -= ux * 0.7; ay -= uy * 0.7; bx += ux * 0.7; by += uy * 0.7;
        const p = (x, y) => [x, y, zf(y)];
        cuad(p(ax + uy, ay - ux), p(bx + uy, by - ux), p(bx - uy, by + ux), p(ax - uy, ay + ux), 'liso', col);
      }
    }
  };

  // ---------- main volumes ----------
  caja(0.04, W - 0.04, 0, 3.05, 1.3, D, 'concreto', BEIGE);
  caja(0.04, W - 0.04, 3.05, 13.6, 0.3, D, 'concreto', BEIGE);
  // parapets and roof
  caja(0.04, 0.26, 13.6, 14.5, 0.3, D, 'concreto', BEIGE);
  caja(W - 0.26, W - 0.04, 13.6, 14.5, 0.3, D, 'concreto', BEIGE);
  caja(0.26, W - 0.26, 13.6, 14.5, D - 0.22, D, 'concreto', BEIGE);
  techo(0.26, W - 0.26, 0.3, D - 0.22, 13.63, 'concreto', 0x77777a);
  caja(0.02, 0.3, 14.5, 14.56, 0.3, D, 'metal', GRIS2);
  caja(W - 0.3, W - 0.02, 14.5, 14.56, 0.3, D, 'metal', GRIS2);
  caja(0.3, W - 0.3, 14.5, 14.56, D - 0.28, D, 'metal', GRIS2);
  // low rooftop elements
  caja(1.2, 3.6, 13.6, 14.35, 13, 16.5, 'concreto', 0x8f8d84);
  caja(6.2, 7.6, 13.6, 14.3, 9, 10.4, 'metal', 0xa9adb0);
  // light grey front return on both sides
  caja(W - 0.04, W, 0, H, 0.3, 2.6, 'liso', GRIS);
  caja(0, 0.04, 0, H, 0.3, 4.5, 'liso', GRIS);

  // ---------- leaning side fins ----------
  const aleta = (x0, x1, y0, y1) => {
    tilt(x0, x1, y0, y1, 0, 'liso', GRIS);
    for (const x of [x0, x1])
      cuad([x, y0, s(y0)], [x, y0, 0.3], [x, y1, 0.3], [x, y1, s(y1)], 'liso', x === x0 ? GRIS : GRIS2);
  };
  aleta(0, 0.4, 0, 13.3);
  aleta(9.6, W, 0, 13.3);
  aleta(1.5, 1.85, 6.2, 13.3);
  for (const x of [0, W])
    cuad([x, 13.3, s(13.3)], [x, 13.3, 0.3], [x, H, 0.3], [x, H, s(H)], 'liso', GRIS);
  caja(0, 0.4, 0, 3.05, 0.02, 1.3, 'liso', GRIS);
  caja(9.6, W, 0, 3.05, 0.02, 1.3, 'liso', GRIS);

  // ---------- dark crown ----------
  caja(0.03, W - 0.03, 13.3, H - 0.01, -0.7, -0.4, 'liso', OSC);
  caja(0.03, W - 0.03, 13.3, 13.62, -0.4, 0.32, 'liso', OSC);
  tilt(0, W, 13.3, H, 0, 'liso', OSC);
  techo(0, W, s(H), -0.4, H, 'metal', 0x4a4d52);
  for (const x of [2.5, 5.05, 7.6]) tilt(x - 0.012, x + 0.012, 13.3, H - 0.02, 0.01, 'liso', 0x24262a);

  // ---------- upper glazing ----------
  tilt(0.4, 1.5, 6.7, 13.3, -0.1, 'vidrio', VID);
  tilt(1.85, 9.6, 6.7, 13.3, -0.1, 'vidrio', VID);
  for (const y of [7.35, 9.55, 10.5, 12.0]) tilt(0.4, 1.5, y, y + 0.07, -0.06, 'metal', MARCO);
  tilt(0.92, 0.97, 6.7, 13.3, -0.06, 'metal', MARCO);
  for (const y of [6.7, 8.2, 9.75, 10.05, 11.5, 13.2]) tilt(1.85, 9.6, y, y + 0.08, -0.06, 'metal', 0x54585e);
  for (const x of [2.95, 4.05, 5.15, 6.25, 7.35, 8.4, 9.05]) tilt(x - 0.03, x + 0.03, 6.7, 13.3, -0.055, 'metal', 0x54585e);
  // dark fascia between banner and screen
  caja(0.4, 9.6, 6.2, 6.7, -0.36, 0.3, 'liso', OSC);
  cuad([0.4, 6.2, -0.36], [9.6, 6.2, -0.36], [9.6, 6.2, 0.3], [0.4, 6.2, 0.3], 'liso', 0x55585d);
  caja(0.4, 9.6, 6.2, 6.27, -0.4, -0.36, 'metal', MARCO);

  // ---------- perforated panel screen, 7 x 7 checkerboard ----------
  const X0 = 1.95, CW = 1.01, Y0 = 6.7, CH = 0.93;
  const vacios = { '5,0':1, '5,2':1, '5,4':1, '6,1':1, '6,3':1, '6,5':1, '4,5':1, '5,6':1, '6,6':1, '4,3':1 };
  for (let j = 0; j < 7; j++) {
    const y1 = Y0 + (7 - j) * CH, y0 = y1 - CH, zc = s((y0 + y1) / 2);
    for (let i = 0; i < 7; i++) {
      const a0 = X0 + i * CW, a1 = a0 + CW;
      if (vacios[i + ',' + j]) {
        // open cell: only the supporting tubes
        caja(a0, a1, y0 + 0.28, y0 + 0.32, zc - 0.12, zc - 0.08, 'metal', MARCO);
        caja(a0 + 0.2, a0 + 0.24, y0, y1, zc - 0.12, zc - 0.08, 'metal', MARCO);
      } else if ((i + j) % 2 === 0) {
        caja(a0, a1, y0, y1, zc - 0.40, zc + 0.08, 'metal', 0xc2c5c8);
        pano('frente', a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, zc - 0.41, 'liso', 0xb3b7bb);
        cuad([a0, y0, zc - 0.4], [a1, y0, zc - 0.4], [a1, y0, zc + 0.08], [a0, y0, zc + 0.08], 'metal', 0x8b9095);
      } else {
        caja(a0, a1, y0, y1, zc - 0.10, zc + 0.08, 'metal', 0xaeb2b6);
        pano('frente', a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, zc - 0.11, 'liso', 0x989da2);
      }
    }
    caja(1.85, 9.1, y0 - 0.02, y0 + 0.02, zc - 0.13, zc + 0.1, 'metal', MARCO);
  }
  // rails carrying the lettering
  for (const y of [9.28, 10.02, 10.78])
    caja(3.1, 8.0, y, y + 0.04, s(y) - 0.46, s(y) - 0.08, 'metal', MARCO);

  // ---------- AMERICAN School Way logo ----------
  const zl = d => (y => s(y) - d);
  caja(4.8, 6.1, 11.4, 12.0, s(11.7) - 0.45, s(11.7) - 0.05, 'metal', 0x6d2a35);
  elipse(5.82, 11.78, 1.0, 0.78, zl(0.50), 0x8c2830);
  elipse(5.80, 11.80, 1.0, 0.78, zl(0.53), ROJO);
  elipse(5.50, 11.74, 0.94, 0.70, zl(0.55), 0xb9bdc1);
  elipse(5.24, 11.68, 0.97, 0.69, zl(0.57), 0x1b2c66);
  elipse(5.22, 11.70, 0.97, 0.69, zl(0.60), AZUL);
  estrella(5.22, 11.70, 0.43, zl(0.62), BLANCO);
  letras('AMERICAN', 3.23, 7.93, () => 10.12, 0.62, zl(0.48), 0.17, 0x1a2857);
  letras('AMERICAN', 3.2, 7.9, () => 10.14, 0.62, zl(0.53), 0.15, AZUL);
  letras('School Way', 4.4, 7.3, () => 9.42, 0.52, zl(0.52), 0.09, ROJO);

  // ---------- first floor: vinyl banner on glazing ----------
  caja(0.4, 9.6, 3.05, 6.2, 0, 0.3, 'liso', NAVY);
  pano('frente', 2.9, 9.6, 3.9, 6.2, -0.008, 'liso', 0x1d2536);
  aviso('frente', 3.05, 9.3, 5.08, 6.08, -0.018, 'ACADEMIA', { fondo: 0x1d2536, tinta: BLANCO });
  aviso('frente', 3.05, 9.3, 4.12, 5.08, -0.018, 'DE INGLÉS', { fondo: 0x1d2536, tinta: BLANCO });
  const ola = x => 3.32 + 0.24 * Math.sin((x - 2.2) * 0.85);
  for (let k = 0; k < 24; k++) {
    const a = 2.2 + k * 7.4 / 24, b = a + 7.4 / 24;
    cuad([a, ola(a) - 0.2, -0.022], [b, ola(b) - 0.2, -0.022], [b, ola(b) + 0.42, -0.022], [a, ola(a) + 0.42, -0.022], 'liso', 0xb8353f);
  }
  letras('IF NOT NOW, WHEN', 3.6, 9.4, x => ola(x) - 0.04, 0.3, () => -0.032, 0.065, BLANCO);
  // round logo at the left
  const zb = d => (() => -d);
  elipse(1.68, 4.68, 1.24, 1.42, zb(0.026), 0xe4e6ea);
  elipse(1.86, 5.24, 0.48, 0.42, zb(0.030), ROJO);
  elipse(1.70, 5.19, 0.45, 0.38, zb(0.033), 0xe4e6ea);
  elipse(1.60, 5.17, 0.45, 0.37, zb(0.036), NAVY);
  estrella(1.60, 5.17, 0.2, zb(0.040), BLANCO);
  letras('AMERICAN', 0.65, 2.75, () => 4.36, 0.28, zb(0.036), 0.06, NAVY);
  letras('School Way', 1.0, 2.4, () => 3.98, 0.24, zb(0.036), 0.035, ROJO);
  // mullions
  for (const x of [0.4, 1.6, 2.85, 3.98, 5.1, 6.22, 7.35, 8.48, 9.55])
    caja(x, x + 0.05, 3.05, 6.2, -0.075, 0, 'metal', MARCO);
  for (const y of [3.05, 3.86, 6.13])
    caja(0.4, 9.6, y, y + 0.06, -0.08, 0, 'metal', MARCO);

  // ---------- ground floor ----------
  caja(0.4, 4.3, 0, 3.05, 0.1, 1.3, 'liso', NEGRO);
  caja(5.7, 9.6, 0, 3.05, 0.1, 1.3, 'liso', NEGRO);
  caja(0.4, 9.6, 2.93, 3.05, -0.06, 0.1, 'metal', MARCO);
  cuad([4.3, 3.04, 0], [5.7, 3.04, 0], [5.7, 3.04, 1.3], [4.3, 3.04, 1.3], 'liso', 0x2a2c31);
  // recessed entrance
  ventana('frente', 4.35, 5.65, 0.05, 2.9, 1.3, { vidrio: 0x1d2329, marco: 0x3a3d42, nx: 2 });
  caja(4.3, 5.7, 0, 0.05, 0.1, 1.3, 'concreto', 0x8b8983);
  // panel joints and base
  for (const x of [0.4, 1.65, 2.95, 4.24, 5.7, 6.95, 8.2, 9.55])
    caja(x, x + 0.05, 0, 2.93, 0.06, 0.1, 'metal', 0x6d7278);
  caja(0.4, 4.3, 0, 0.12, 0.05, 0.1, 'metal', 0x5a5e63);
  caja(5.7, 9.6, 0, 0.12, 0.05, 0.1, 'metal', 0x5a5e63);
  // printed graphics
  const zg = 0.085;
  aviso('frente', 3.4, 4.2, 2.3, 2.6, zg, 'ACADEMIA DE INGLÉS', { fondo: NEGRO, tinta: BLANCO });
  aviso('frente', 5.8, 6.7, 2.4, 2.7, zg, 'ACADEMIA DE INGLÉS', { fondo: NEGRO, tinta: BLANCO });
  aviso('frente', 0.65, 1.55, 0.75, 1.05, zg, 'ACADEMIA DE INGLÉS', { fondo: NEGRO, tinta: BLANCO });
  aviso('frente', 7.05, 8.0, 0.8, 1.1, zg, 'ACADEMIA DE INGLÉS', { fondo: NEGRO, tinta: BLANCO });
  // red poster
  caja(2.2, 2.9, 0.3, 2.05, 0.05, 0.1, 'liso', 0xc9473c);
  aviso('frente', 2.26, 2.84, 1.6, 1.95, 0.04, 'INGLÉS', { fondo: 0xc9473c, tinta: BLANCO });
  for (let k = 0; k < 4; k++) pano('frente', 2.3, 2.75, 0.6 + k * 0.22, 0.68 + k * 0.22, 0.04, 'liso', 0xe9b9a8);
  // yellow notice
  aviso('frente', 7.1, 7.95, 2.15, 2.5, 0.07, 'AVISO', { fondo: 0xe3c55a, tinta: 0x8a2a22 });
  // dots, crosses, zigzags, chevrons
  const puntos = (x, y) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++)
      pano('frente', x + i * 0.12, x + i * 0.12 + 0.045, y + j * 0.12, y + j * 0.12 + 0.045, zg, 'liso', BLANCO);
  };
  puntos(3.45, 1.65); puntos(6.2, 1.5); puntos(1.0, 1.35);
  const trazo = (ax, ay, bx, by, col) => {
    const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L * 0.022, uy = (by - ay) / L * 0.022;
    cuad([ax + uy, ay - ux, zg], [bx + uy, by - ux, zg], [bx - uy, by + ux, zg], [ax - uy, ay + ux, zg], 'liso', col);
  };
  const zig = (x, y) => {
    for (let k = 0; k < 5; k++)
      trazo(x + k * 0.13, y + (k % 2) * 0.16, x + (k + 1) * 0.13, y + ((k + 1) % 2) * 0.16, BLANCO);
  };
  zig(1.8, 1.05); zig(7.1, 2.65); zig(7.15, 1.55); zig(5.85, 0.6);
  const cruz = (x, y) => { trazo(x - 0.09, y, x + 0.09, y, BLANCO); trazo(x, y - 0.09, x, y + 0.09, BLANCO); };
  cruz(1.95, 2.35); cruz(6.75, 2.1); cruz(3.2, 0.7); cruz(6.6, 0.9); cruz(8.05, 1.3);
  for (const x of [0.75, 0.95]) {
    trazo(x, 2.72, x + 0.15, 2.58, ROJO); trazo(x + 0.15, 2.58, x, 2.44, ROJO);
  }
  elipse(3.75, 1.2, 0.17, 0.17, () => zg, BLANCO);
  elipse(3.75, 1.2, 0.12, 0.12, () => zg - 0.004, NEGRO);
  // round white logo at the right
  elipse(8.88, 1.65, 0.64, 0.80, () => 0.056, BLANCO);
  elipse(8.88, 1.65, 0.59, 0.75, () => 0.052, NEGRO);
  elipse(8.88, 1.65, 0.55, 0.70, () => 0.048, BLANCO);
  elipse(8.98, 1.93, 0.25, 0.22, () => 0.044, ROJO);
  elipse(8.84, 1.90, 0.25, 0.21, () => 0.040, NAVY);
  estrella(8.84, 1.90, 0.12, () => 0.036, BLANCO);
  letras('AMERICAN', 8.4, 9.36, () => 1.42, 0.17, () => 0.044, 0.035, NAVY);
  letras('School Way', 8.55, 9.2, () => 1.2, 0.13, () => 0.044, 0.02, ROJO);

  // ---------- blank side party walls: slab lines ----------
  for (const y of [3.05, 6.4, 9.9, 13.4]) {
    pano('der', 2.6, D, y, y + 0.05, W - 0.03, 'concreto', 0x858068);
    pano('izq', 4.5, D, y, y + 0.05, 0.03, 'concreto', 0x858068);
  }

  // ---------- back facade (inferred) ----------
  for (const y of [4.0, 7.4, 10.8])
    rejilla(0.6, W - 0.6, y, y + 1.6, 4, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, D, { vidrio: 0x3a444d, marco: 0x8d9298, nx: 2, saliente: 0 }), { margenX: 0.25, margenY: 0 });
  pano('fondo', 4.2, 5.9, 0, 2.5, D, 'metal', 0x5b6066);
}
