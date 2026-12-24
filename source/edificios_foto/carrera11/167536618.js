export const medidas = { ancho: 12.9, fondo: 19.9, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2b5ba8, AZOSC = 0x1f4580, NAR = 0xc9582f, MAD = 0x9c4129, GRIS = 0xb9b7b0,
        TEJA = 0x9d7a65, TEJA2 = 0x7b5a4a, NEG = 0x17181c, ROJO = 0x8a3027, AMA = 0xe3c263,
        CEL = 0x8fc0e0, VER = 0x4fa04a, BLA = 0xe4e2dc, VID = 0x2c3338, GRANATE = 0x9c2f33;

  // ---------- helpers ----------
  const poly = (pts, z, col) => { // convex polygon on the front plane
    for (let i = 1; i < pts.length - 1; i += 2) {
      const a = pts[0], b = pts[i], c = pts[i + 1], d = pts[Math.min(i + 2, pts.length - 1)];
      cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
    }
  };
  const disco = (cx, cy, rx, ry, z, col, n = 10) => {
    const p = [];
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2;
      p.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    poly(p, z, col);
  };
  const anillo = (cx, cy, r0, r1, z, col, n = 14) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  const onda = (x0, x1, y, amp, ciclos, g, z, col, n = 12, sub = 0) => {
    const f = t => y + sub * t + amp * Math.sin(t * ciclos * Math.PI * 2);
    for (let i = 0; i < n; i++) {
      const a = i / n, b = (i + 1) / n, xa = x0 + (x1 - x0) * a, xb = x0 + (x1 - x0) * b;
      cuad([xa, f(a), z], [xb, f(b), z], [xb, f(b) + g, z], [xa, f(a) + g, z], 'liso', col);
    }
  };

  // ---------- volumes ----------
  caja(0.06, 8.75, 0, 6.4, 0.25, 10, 'ladrillo', AZUL);
  caja(0, 3.95, 0, 6.72, 0, 0.3, 'liso', AZUL);
  caja(3.95, 8.75, 0, 4.2, 0, 0.5, 'liso', AZUL);
  // right-hand single-storey annex, following the slanted lot edge
  caja(8.7, 12.25, 0, 3.6, 0.05, 8.1, 'liso', AZUL);
  pano('frente', 8.75, 12.88, 0, 3.65, 0, 'liso', AZUL);
  cuad([12.88, 0, 0], [12.27, 0, 8], [12.27, 3.65, 8], [12.88, 3.65, 0], 'ladrillo', AZUL);
  cuad([8.75, 3.65, 0], [12.88, 3.65, 0], [12.27, 3.65, 8], [8.75, 3.65, 8], 'concreto', 0x8b8a84);
  // low rear volume
  caja(0.15, 11.35, 0, 3.4, 8, 19.6, 'concreto', 0xb5b0a4);
  caja(0.15, 11.35, 3.4, 3.6, 19.4, 19.6, 'concreto', GRIS);
  caja(11.15, 11.35, 3.4, 3.6, 8.1, 19.4, 'concreto', GRIS);
  caja(0.15, 0.35, 3.4, 3.6, 10, 19.4, 'concreto', GRIS);

  // ---------- hipped tile roof ----------
  const P = 0.38, Y0 = 6.4, XR = 9.35, ZF = -0.6, ZB = 10.6, M = 4.675;
  const yF = z => Y0 + P * (z - ZF), yL = x => Y0 + P * x, yT = Y0 + P * M;
  const zA = ZF + M, zB = ZB - M;
  cuad([3.95, Y0, ZF], [XR, Y0, ZF], [M, yT, zA], [3.95, yL(3.95), 3.35], 'liso', TEJA);
  cuad([0.85, yF(0.25), 0.25], [3.95, yF(0.25), 0.25], [3.95, yL(3.95), 3.35], [3.95, yL(3.95), 3.35], 'liso', TEJA);
  cuad([XR, Y0, ZF], [XR, Y0, ZB], [M, yT, zB], [M, yT, zA], 'liso', TEJA);
  cuad([0.06, Y0, ZB], [XR, Y0, ZB], [M, yT, zB], [M, yT, zB], 'liso', TEJA);
  cuad([0.06, yL(0.06), 0.25], [0.85, yL(0.85), 0.25], [M, yT, zA], [M, yT, zB], 'liso', TEJA);
  cuad([0.06, yL(0.06), 0.25], [M, yT, zB], [0.06, yL(0.06), ZB], [0.06, yL(0.06), ZB], 'liso', TEJA);
  const e = 0.03;
  for (let x = 1.1; x < 9.2; x += 0.27) {
    const z0 = x < 3.95 ? 0.27 : ZF, z1 = Math.min(x - 0.6, 8.75 - x);
    if (z1 > z0 + 0.1) cuad([x, yF(z0) + e, z0], [x + 0.1, yF(z0) + e, z0], [x + 0.1, yF(z1) + e, z1], [x, yF(z1) + e, z1], 'liso', TEJA2);
  }
  for (let z = -0.35; z < 10.4; z += 0.27) {
    const d = Math.min(z + 0.6, ZB - z, M), y1 = Y0 + P * d + e;
    cuad([XR, Y0 + e, z], [XR, Y0 + e, z + 0.1], [XR - d, y1, z + 0.1], [XR - d, y1, z], 'liso', TEJA2);
  }
  // ridge and front hip tiles
  caja(M - 0.09, M + 0.09, yT - 0.05, yT + 0.02, zA, zB, 'liso', 0xb08a72);
  cuad([XR - 0.12, Y0 + 0.05, ZF], [XR, Y0 + 0.05, ZF + 0.12], [M + 0.06, yT + 0.02, zA + 0.06], [M - 0.06, yT + 0.02, zA - 0.06], 'liso', 0xb08a72);
  // white eaves and gutters
  caja(3.95, XR, 6.2, 6.4, ZF, 0.3, 'liso', BLA);
  caja(8.7, XR, 6.2, 6.4, 0.3, ZB, 'liso', BLA);
  caja(0.06, 8.7, 6.2, 6.4, 9.95, ZB, 'liso', BLA);
  caja(3.95, XR, 6.29, 6.42, -0.68, -0.6, 'metal', 0xd2d2ce);

  // ---------- left bay parapet with curved pediment ----------
  const cx = 2.0, cy = 6.62, R = 0.72;
  pano('frente', 0, 3.95, 6.38, 6.7, -0.02, 'liso', NAR);
  anillo(cx, cy, 0, R, 0, 'x' ? NAR : NAR);
  anillo(cx, cy, 0, R, 0.3, NAR);
  anillo(cx, cy, 0.56, 0.74, -0.1, GRIS);
  anillo(cx, cy, 0, 0.32, -0.03, NEG);
  for (let i = 0; i < 14; i++) {
    const a = Math.PI * i / 14, b = Math.PI * (i + 1) / 14, r = 0.74;
    const xa = cx + r * Math.cos(a), ya = cy + r * Math.sin(a), xb = cx + r * Math.cos(b), yb = cy + r * Math.sin(b);
    cuad([xa, ya, -0.1], [xb, yb, -0.1], [xb, yb, 0.32], [xa, ya, 0.32], 'liso', GRIS);
  }
  caja(0, cx - 0.62, 6.68, 6.82, -0.1, 0.32, 'liso', GRIS);
  caja(cx + 0.62, 3.95, 6.68, 6.82, -0.1, 0.32, 'liso', GRIS);
  for (let i = 0; i < 3; i++) caja(cx - 0.22 + i * 0.16, cx - 0.1 + i * 0.16, 6.64, 6.74, -0.06, 0, 'liso', TEJA);

  // ---------- small tiled canopies ----------
  const tejadillo = (x0, x1, y, s) => {
    caja(x0, x1, y - 0.06, y, -s + 0.05, 0, 'liso', ROJO);
    inclinado(x0, x1, y, -s, y + 0.17, 0, 'liso', 0xa4533b);
    const n = Math.round((x1 - x0) / 0.19), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.03, b = a + w * 0.62;
      caja(a, b, y - 0.03, y + 0.06, -s - 0.03, -s + 0.1, 'liso', 0xc0694c);
      cuad([a, y + 0.06, -s - 0.03], [b, y + 0.06, -s - 0.03], [b, y + 0.22, 0], [a, y + 0.22, 0], 'liso', 0xb96348);
    }
  };
  tejadillo(1.0, 2.95, 5.78, 0.28);
  tejadillo(0.2, 3.45, 2.93, 0.38);

  // ---------- left bay windows ----------
  ventana('frente', 1.3, 2.6, 4.25, 5.6, 0, {vidrio: 0x59636a, marco: MAD, nx: 2, ny: 2});
  const reja = (x0, x1) => {
    ventana('frente', x0, x1, 1.08, 2.62, -0.02, {vidrio: VID, marco: NAR, grosor: 0.08});
    for (let i = 0; i <= 7; i++) {
      const x = x0 + (x1 - x0 - 0.035) * i / 7;
      caja(x, x + 0.035, 1.05, 2.65, -0.16, -0.12, 'metal', 0xd0673a);
    }
    for (let j = 0; j <= 5; j++) {
      const y = 1.05 + 1.565 * j / 5;
      caja(x0, x1, y, y + 0.035, -0.15, -0.11, 'metal', 0xd0673a);
    }
    for (const x of [x0, x1 - 0.04]) for (const y of [1.05, 2.61]) caja(x, x + 0.04, y, y + 0.04, -0.13, 0, 'metal', NAR);
  };
  reja(0.5, 1.72);
  reja(2.05, 3.22);
  // niche and lamp
  pano('frente', 0.12, 0.36, 4.3, 4.72, -0.015, 'liso', NAR);
  pano('frente', 0.17, 0.31, 4.35, 4.66, -0.025, 'liso', 0x5a2a1c);
  caja(0.1, 0.14, 5.72, 5.76, -0.5, 0, 'metal', NEG);
  caja(0.04, 0.2, 5.62, 5.76, -0.62, -0.42, 'metal', NEG);

  // ---------- timber glazed gallery, upper floor ----------
  caja(3.95, 8.8, 4.14, 4.3, -0.08, 0.3, 'liso', MAD);
  caja(3.95, 8.75, 5.98, 6.2, -0.02, 0.3, 'liso', MAD);
  ventana('frente', 4.02, 4.5, 4.3, 5.98, 0.22, {vidrio: VID, marco: MAD, nx: 2, ny: 4});
  ventana('frente', 4.68, 5.65, 4.3, 5.98, 0.22, {vidrio: VID, marco: MAD, nx: 2, ny: 4});
  ventana('frente', 5.65, 6.75, 4.3, 5.98, 0.22, {vidrio: VID, marco: MAD, nx: 3, ny: 4});
  ventana('frente', 6.75, 7.72, 4.3, 5.98, 0.22, {vidrio: VID, marco: MAD, nx: 2, ny: 4});
  ventana('frente', 7.9, 8.56, 4.3, 5.98, 0.22, {vidrio: VID, marco: MAD, nx: 2, ny: 4});
  for (const x of [4.03, 4.59, 7.81, 8.66]) {
    caja(x - 0.06, x + 0.06, 4.3, 5.98, 0.0, 0.14, 'liso', 0xa9482c);
    caja(x - 0.09, x + 0.09, 4.3, 4.48, -0.03, 0.2, 'liso', 0xb9512f);
    caja(x - 0.085, x + 0.085, 4.95, 5.05, -0.03, 0.17, 'liso', 0xb9512f);
    caja(x - 0.09, x + 0.09, 5.8, 5.98, -0.03, 0.2, 'liso', 0xb9512f);
  }

  // ---------- entrance ----------
  caja(4.78, 4.93, 0, 2.95, -0.14, 0, 'liso', BLA);
  caja(7.09, 7.24, 0, 2.95, -0.14, 0, 'liso', BLA);
  caja(4.78, 7.24, 2.82, 2.97, -0.14, 0, 'liso', BLA);
  caja(4.93, 5.1, 0, 2.82, -0.11, 0, 'liso', NAR);
  caja(6.92, 7.09, 0, 2.82, -0.11, 0, 'liso', NAR);
  caja(5.1, 6.92, 2.62, 2.82, -0.11, 0, 'liso', NAR);
  pano('frente', 5.1, 6.92, 0, 2.62, -0.01, 'liso', 0x8f3a2b);
  pano('frente', 5.1, 6.92, 0.08, 0.75, -0.015, 'liso', 0xb9a03c);
  const ropa = [ROJO, 0x2f6b4a, AMA, 0xb5482f, 0x33508c, 0xc77a35, VER, GRANATE];
  for (let i = 0; i < 8; i++) {
    const x = 5.24 + i * 0.22, h = 1.55 + 0.12 * ((i * 3) % 4), b = 0.3 + 0.12 * ((i * 5) % 3);
    poly([[x - 0.12, b], [x + 0.12, b], [x + 0.06, h], [x - 0.06, h]], -0.02 - 0.001 * i, i % 2 ? NEG : 0x3a1c18);
    poly([[x - 0.1, b + 0.12], [x + 0.1, b + 0.12], [x + 0.05, h - 0.3], [x - 0.05, h - 0.3]], -0.032, ropa[i]);
    disco(x, h + 0.08, 0.07, 0.1, -0.032, NEG, 8);
  }
  caja(5.995, 6.025, 0, 2.62, -0.045, 0, 'metal', 0x4b211a);
  caja(6.05, 6.09, 1.1, 1.3, -0.07, 0, 'metal', GRIS);
  caja(5.85, 6.15, 2.99, 3.09, -0.04, 0, 'liso', BLA);

  // ---------- mural, left and centre ----------
  poly([[0, 0.12], [1.02, 0.12], [1.12, 0.95], [0, 0.95]], -0.01, 0xe9d79a);
  for (let i = 0; i < 4; i++) onda(0.02, 1.02, 0.22 + i * 0.19, 0.035, 2, 0.05, -0.018, 0xd2a13c);
  poly([[1.02, 0.12], [2.1, 0.12], [1.98, 0.78], [1.14, 0.78]], -0.01, NEG);
  poly([[1.08, 0.12], [2.02, 0.12], [1.92, 0.7], [1.2, 0.7]], -0.018, 0xd9dfcf);
  for (let i = 0; i < 3; i++) onda(1.22, 1.9, 0.2 + i * 0.17, 0.035, 2, 0.05, -0.024, 0x3a78b8);
  poly([[1.72, 0.8], [2.05, 0.8], [2.05, 1.4], [1.72, 1.2]], -0.012, CEL);
  poly([[1.74, 1.5], [2.03, 1.3], [2.03, 2.2], [1.74, 2.0]], -0.012, NEG);
  for (let i = 0; i < 3; i++) poly([[1.76, 1.55 + i * 0.18], [2.02, 1.42 + i * 0.18], [2.02, 1.52 + i * 0.18], [1.76, 1.65 + i * 0.18]], -0.018, VER);
  // skirt
  poly([[2.02, 0.12], [3.72, 0.12], [3.4, 1.03], [2.2, 1.03]], -0.012, NEG);
  poly([[2.08, 0.12], [2.72, 0.12], [2.62, 1.0], [2.24, 1.0]], -0.018, ROJO);
  for (let i = 0; i < 4; i++) poly([[2.86 + i * 0.21, 0.12], [2.96 + i * 0.21, 0.12], [2.76 + i * 0.18, 1.0], [2.67 + i * 0.18, 1.0]], -0.018, AMA);
  // zigzag panel
  poly([[3.72, 0.12], [4.78, 0.12], [4.78, 1.8], [4.4, 1.8], [3.6, 0.8]], -0.01, 0xe0a63e);
  for (let i = 0; i < 5; i++) for (let k = 0; k < 4; k++) {
    const x = 3.75 + k * 0.25, y = 0.18 + i * 0.16, u = k % 2 ? 0.1 : 0, v = 0.1 - u;
    cuad([x, y + u, -0.016], [x + 0.25, y + v, -0.016], [x + 0.25, y + v + 0.05, -0.016], [x, y + u + 0.05, -0.016], 'liso', 0x5b2a1c);
  }
  // dotted light-blue cloth
  poly([[3.26, 1.0], [4.62, 0.88], [4.5, 1.88], [3.24, 1.88]], -0.02, NEG);
  poly([[3.36, 1.05], [4.52, 0.95], [4.42, 1.8], [3.3, 1.8]], -0.026, CEL);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++)
    disco(3.5 + i * 0.2 + (j % 2) * 0.06, 1.18 + j * 0.23, 0.055, 0.045, -0.032, 0x2f68ad, 6);
  // drummer's body and arms
  poly([[3.3, 1.9], [4.5, 1.9], [4.3, 3.2], [4.75, 4.12], [2.7, 4.12], [3.35, 3.0]], -0.008, NEG);
  poly([[3.42, 1.92], [4.38, 1.92], [4.18, 3.2], [4.55, 4.1], [2.85, 4.1], [3.48, 3.0]], -0.014, ROJO);
  poly([[2.62, 4.1], [3.9, 4.1], [3.9, 4.35], [2.75, 4.5]], -0.012, 0x7c3a33);
  // mask
  disco(3.22, 5.2, 0.5, 0.34, -0.012, NEG, 14);
  for (let i = 0; i < 7; i++) {
    const t = Math.PI * (0.16 + i * 0.113);
    const c = Math.cos(t), s = Math.sin(t);
    cuad([3.2 + 0.26 * c, 5.22 + 0.15 * s, -0.018], [3.26 + 0.26 * c, 5.22 + 0.15 * s, -0.018],
         [3.27 + 0.46 * c, 5.22 + 0.3 * s, -0.018], [3.18 + 0.46 * c, 5.22 + 0.3 * s, -0.018], 'liso', VER);
  }
  for (const x of [3.06, 3.38]) { disco(x, 5.2, 0.08, 0.08, -0.02, BLA, 8); disco(x, 5.2, 0.04, 0.04, -0.026, NEG, 6); }
  for (const x of [2.8, 3.64]) { disco(x, 5.08, 0.09, 0.1, -0.02, 0xd99a3a, 8); disco(x, 5.08, 0.04, 0.05, -0.026, NEG, 6); }
  disco(3.22, 4.68, 0.56, 0.24, -0.018, NEG, 14);
  disco(3.22, 4.68, 0.5, 0.19, -0.024, 0xd9bb45, 14);
  disco(3.22, 4.68, 0.35, 0.09, -0.03, NEG, 12);
  // small figure at the left
  poly([[0.38, 4.6], [0.95, 4.55], [1.0, 5.05], [0.35, 5.05]], -0.012, NEG);
  disco(0.62, 4.85, 0.07, 0.07, -0.018, AMA, 8);
  poly([[0.62, 4.62], [0.9, 4.6], [0.88, 4.7], [0.64, 4.72]], -0.018, 0xd9a03a);
  poly([[0.55, 4.05], [1.2, 4.2], [1.15, 4.36], [0.5, 4.5]], -0.012, NEG);
  poly([[0.62, 4.16], [1.08, 4.25], [1.06, 4.31], [0.6, 4.32]], -0.018, 0x2f7f6b);
  // band above the entrance
  poly([[5.75, 3.3], [7.3, 3.2], [7.0, 4.12], [6.0, 4.12]], -0.008, CEL);
  for (let i = 0; i < 5; i++) disco(6.1 + i * 0.22, 4.05 - (i % 2) * 0.08, 0.05, 0.04, -0.014, BLA, 6);
  poly([[4.9, 3.25], [6.2, 3.05], [6.7, 3.3], [5.2, 4.1]], -0.012, NEG);
  poly([[5.15, 3.28], [6.1, 3.12], [6.4, 3.28], [5.3, 3.42]], -0.016, 0xb5482f);
  poly([[7.2, 3.15], [8.6, 3.2], [8.3, 3.45], [7.3, 3.4]], -0.012, ROJO);
  // green striped figure
  poly([[7.27, 0.8], [8.42, 0.72], [8.3, 3.1], [7.27, 3.1]], -0.01, NEG);
  poly([[7.3, 1.05], [8.34, 0.85], [8.22, 3.03], [7.3, 3.03]], -0.016, 0x58a848);
  for (let i = 0; i < 6; i++) poly([[7.42 + i * 0.15, 1.02], [7.455 + i * 0.15, 1.02], [7.425 + i * 0.135, 3.03], [7.39 + i * 0.135, 3.03]], -0.022, 0x173a20);
  for (let i = 0; i < 5; i++) disco(8.2 + (i % 2) * 0.16, 0.2 + i * 0.13, 0.05, 0.05, -0.018, VER, 6);

  // raised lettering
  aviso('frente', 0.6, 8.15, 3.42, 4.12, -0.05, 'salsa camará', {fondo: AZUL, tinta: 0xe0603a});
  caja(0.62, 8.13, 3.44, 4.1, -0.045, 0, 'liso', AZUL);

  // blue ornamental cabinet
  caja(7.3, 8.15, 0, 0.78, -0.3, 0, 'liso', 0x1f5f94);
  pano('frente', 7.4, 8.05, 0.12, 0.66, -0.31, 'liso', 0x123a5c);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const x = 7.49 + i * 0.157, y = 0.21 + j * 0.18;
    poly([[x - 0.07, y], [x, y - 0.08], [x + 0.07, y], [x, y + 0.08]], -0.318, 0x3c9ba3);
  }

  // ---------- annex front ----------
  pano('frente', 8.75, 10.35, 3.38, 3.62, -0.02, 'liso', NAR);
  pano('frente', 11.0, 12.88, 3.38, 3.62, -0.02, 'liso', NAR);
  pano('frente', 10.35, 11.0, 3.38, 3.62, -0.02, 'liso', AZUL);
  caja(8.75, 12.88, 3.62, 3.76, -0.12, 0.12, 'concreto', GRIS);
  cuad([12.89, 3.45, 0], [12.28, 3.45, 8], [12.28, 3.72, 8], [12.89, 3.72, 0], 'concreto', GRIS);
  cuad([12.89, 3.72, 0], [12.28, 3.72, 8], [12.05, 3.72, 8], [12.66, 3.72, 0], 'concreto', GRIS);
  cuad([12.66, 3.6, 0], [12.05, 3.6, 8], [12.05, 3.72, 8], [12.66, 3.72, 0], 'concreto', GRIS);
  // coloured hills
  onda(9.2, 12.85, 2.86, 0.13, 1.5, 0.36, -0.008, NEG, 18);
  onda(9.2, 12.85, 2.9, 0.13, 1.5, 0.15, -0.014, 0xd9803a, 18);
  onda(9.2, 12.85, 3.07, 0.12, 1.5, 0.12, -0.014, 0x6fa83f, 18);
  // red dotted figure with animal head
  poly([[8.5, 0.1], [9.15, 0.1], [9.3, 1.9], [9.0, 2.3], [8.45, 2.1]], -0.012, NEG);
  poly([[8.56, 0.1], [9.1, 0.1], [9.22, 1.85], [8.95, 2.2], [8.5, 2.0]], -0.018, GRANATE);
  for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++)
    disco(8.72 + j * 0.24 + (i % 2) * 0.08, 0.45 + i * 0.22, 0.045, 0.045, -0.024, 0xe9d9c8, 6);
  poly([[8.4, 2.3], [9.6, 1.95], [10.0, 2.3], [9.3, 2.95], [8.6, 3.05]], -0.02, NEG);
  poly([[8.5, 2.35], [9.55, 2.05], [9.85, 2.3], [9.25, 2.82], [8.65, 2.92]], -0.026, 0x9a4a30);
  poly([[8.75, 2.32], [9.7, 2.17], [9.72, 2.23], [8.78, 2.4]], -0.032, 0xe0c9a0);
  disco(9.0, 2.68, 0.08, 0.06, -0.032, AMA, 8);
  for (let i = 0; i < 4; i++) poly([[8.6 + i * 0.14, 2.95], [8.7 + i * 0.14, 2.93], [8.62 + i * 0.14, 3.3], [8.56 + i * 0.14, 3.3]], -0.028, i % 2 ? VER : NEG);

  // slatted shutters
  const persiana = (x0, x1, y1, col, osc) => {
    caja(x0, x1, 0.08, y1, -0.05, 0, 'liso', osc);
    const n = Math.round((y1 - 0.2) / 0.115);
    for (let i = 0; i < n; i++) {
      const y = 0.14 + i * (y1 - 0.2) / n;
      inclinado(x0 + 0.06, x1 - 0.06, y, -0.1, y + 0.085, -0.052, 'liso', col);
    }
    caja(x0, x0 + 0.06, 0.08, y1, -0.1, 0, 'liso', col);
    caja(x1 - 0.06, x1, 0.08, y1, -0.1, 0, 'liso', col);
    caja(x0, x1, y1 - 0.06, y1, -0.1, 0, 'liso', col);
  };
  persiana(9.3, 10.1, 1.95, 0x9e3034, 0x5e1c20);
  persiana(10.1, 11.4, 2.45, 0x2c68ac, 0x183f70);
  persiana(11.48, 12.15, 2.72, 0x2f77ad, 0x1b4a75);
  caja(9.2, 11.42, 2.5, 2.6, -0.14, 0, 'metal', 0x7f8c96);
  // painted light-blue blocks
  for (let i = 0; i < 4; i++) {
    const y = 0.2 + i * 0.42;
    poly([[12.22, y], [12.78 - i * 0.03, y], [12.74 - i * 0.03, y + 0.33], [12.22, y + 0.33]], -0.012, i % 2 ? 0x5b9fd0 : CEL);
    pano('frente', 12.32, 12.6, y + 0.12, y + 0.17, -0.018, 'liso', AZOSC);
  }

  // dark plinth
  caja(0, 4.78, 0, 0.12, -0.04, 0, 'liso', 0x25313f);
  caja(8.15, 12.88, 0, 0.09, -0.04, 0, 'liso', 0x25313f);

  // ---------- right side, upper floor ----------
  const lateral = (z0, z1) => {
    ventana('der', z0, z1, 4.4, 5.75, 8.75, {vidrio: VID, marco: AZOSC, nx: 2, ny: 1});
    caja(8.75, 8.85, 4.3, 4.4, z0 - 0.08, z1 + 0.08, 'liso', AZOSC);
  };
  lateral(3.3, 4.5);
  lateral(7.8, 8.9);
  pano('der', 0.9, 2.1, 4.2, 5.0, 8.765, 'liso', AZOSC);
  pano('der', 0.98, 2.02, 4.2, 4.92, 8.775, 'liso', AZUL);
  caja(8.75, 8.83, 3.65, 6.2, 9.7, 9.78, 'metal', AZOSC);

  // ---------- back ----------
  rejilla(0.8, 8.2, 4.2, 5.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 10, {vidrio: VID, marco: MAD, nx: 2, ny: 2});
  }, {margenX: 0.45, margenY: 0.1});
  ventana('fondo', 1.2, 3.0, 1.1, 2.4, 19.6, {vidrio: VID, marco: MAD, nx: 3});
  ventana('fondo', 7.6, 9.4, 1.1, 2.4, 19.6, {vidrio: VID, marco: MAD, nx: 3});
  caja(4.8, 5.9, 0, 2.2, 19.6, 19.65, 'metal', AZOSC);
}
