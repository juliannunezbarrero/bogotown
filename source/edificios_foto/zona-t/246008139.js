export const medidas = { ancho: 10.0, fondo: 13.6, alto: 10.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9674a, BR2 = 0x95563c, BR3 = 0xb87657;
  const GL = 0x56636b, FR = 0xd4d6d4, REV = 0xaaa595, WH = 0xd9d6cc;
  const MAR = 0x4d1c26, PIPE = 0x3f322d;
  const W = 10, H = 8.9;

  // ---------- helpers ----------
  // regular polygon facing the street
  const disco = (cx, cy, r, z, n, mat, col) => {
    for (let i = 0; i < n; i += 2) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, c = (i + 2) / n * Math.PI * 2;
      cuad([cx, cy, z], [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + r * Math.cos(c), cy + r * Math.sin(c), z], mat, col);
    }
  };
  const anillo = (cx, cy, r, g, z, n, col) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, q = r - g;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + q * Math.cos(b), cy + q * Math.sin(b), z], [cx + q * Math.cos(a), cy + q * Math.sin(a), z], 'liso', col);
    }
  };
  // round tube section between two heights
  const tubo = (xa, ya, xb, yb, zc, ra, rb, col) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([xa + ra * Math.cos(a), ya, zc + ra * Math.sin(a)], [xa + ra * Math.cos(b), ya, zc + ra * Math.sin(b)],
           [xb + rb * Math.cos(b), yb, zc + rb * Math.sin(b)], [xb + rb * Math.cos(a), yb, zc + rb * Math.sin(a)], 'metal', col);
    }
  };

  // ---------- main volumes ----------
  caja(0, W, 0, 8.55, 2.5, 13.5, 'concreto', REV);
  caja(0, W, 2.8, 8.55, 0.15, 2.5, 'ladrillo', BR);
  caja(0, W, 0, 2.8, 0.6, 2.5, 'ladrillo', BR);
  caja(4.95, W, 0, 2.8, 0.15, 0.6, 'ladrillo', BR);
  cuad([0, 2.79, 0], [W, 2.79, 0], [W, 2.79, 0.6], [0, 2.79, 0.6], 'liso', 0x55504b);

  // ---------- roof and parapets ----------
  techo(0.2, 9.8, 0.2, 13.3, 8.57, 'concreto', 0x8b8780);
  caja(0, W, 8.5, H, 0, 0.2, 'ladrillo', BR);
  caja(0, 0.2, 8.5, H, 0.2, 2.5, 'ladrillo', BR);
  caja(9.8, W, 8.5, H, 0.2, 2.5, 'ladrillo', BR);
  caja(0, 0.2, 8.5, H, 2.5, 13.5, 'concreto', REV);
  caja(9.8, W, 8.5, H, 2.5, 13.5, 'concreto', REV);
  caja(0.2, 9.8, 8.5, H, 13.3, 13.5, 'concreto', REV);
  caja(0, W, H, H + 0.05, -0.04, 0.24, 'ladrillo', BR2);
  caja(3.9, 6.1, 8.55, 9.15, 7.5, 9.7, 'concreto', 0x9d998e);
  inclinado(3.8, 6.2, 9.15, 7.4, 9.3, 9.8, 'metal', 0x8e9494);
  caja(3.9, 6.1, 9.1, 9.17, 7.5, 9.7, 'metal', 0x8e9494);

  // ---------- brick frame of the upper storeys ----------
  const L0 = 0.6, L1 = 4.6, R0 = 5.15, R1 = 9.45;
  caja(0, L0, 0, 8.5, 0, 0.15, 'ladrillo', BR);
  caja(L1, R0, 2.8, 8.5, 0, 0.15, 'ladrillo', BR);
  caja(R1, W, 2.8, 8.5, 0, 0.15, 'ladrillo', BR);
  for (const [a, b] of [[L0, L1], [R0, R1]]) {
    caja(a, b, 2.8, 3.6, 0, 0.15, 'ladrillo', BR);
    caja(a, b, 6.1, 6.65, 0, 0.15, 'ladrillo', BR);
    caja(a, b, 8.45, 8.5, 0, 0.15, 'ladrillo', BR);
    // soldier-course sills
    caja(a - 0.05, b + 0.05, 3.5, 3.6, -0.05, 0.13, 'ladrillo', BR3);
    caja(a - 0.05, b + 0.05, 6.55, 6.65, -0.05, 0.13, 'ladrillo', BR3);
  }
  caja(0, W, 8.5, 8.56, -0.03, 0.02, 'ladrillo', BR2);

  // ---------- windows: narrow / wide / wide / narrow with a top transom ----------
  const P = 0.13;
  const flores = [0xd9a3a6, 0xeadfcd, 0xb9707f, 0xe6c8b4, 0xc98a8f, 0xf0e8da];
  const vano = (x0, x1, y0, y1, floral) => {
    const m = (x0 + x1) / 2, yt = y1 - 0.48;
    const xs = [x0, x0 + 0.42, m, x1 - 0.42, x1];
    for (let i = 0; i < 4; i++) {
      ventana('frente', xs[i], xs[i + 1], y0, yt, P, {vidrio: GL, marco: FR, grosor: 0.045, saliente: 0.07});
      ventana('frente', xs[i], xs[i + 1], yt, y1, P, {vidrio: floral ? 0x8a8078 : 0x65727a, marco: FR, grosor: 0.045, saliente: 0.07});
    }
    if (!floral) return;
    for (let i = 0; i < 4; i++) {
      pano('frente', xs[i] + 0.05, xs[i + 1] - 0.05, yt + 0.05, y1 - 0.05, P - 0.035, 'liso', 0xcfc2ae);
    }
    const n = 13;
    for (let k = 0; k < n; k++) {
      const cx = x0 + 0.24 + k * (x1 - x0 - 0.48) / (n - 1);
      const cy = yt + 0.24 + ((k * 5) % 3 - 1) * 0.045;
      const r = 0.13 + (k % 3) * 0.02;
      disco(cx + 0.09, cy - 0.06, r * 0.85, P - 0.04, 6, 'liso', k % 2 ? 0x6f8052 : 0x8a9468);
      disco(cx, cy, r, P - 0.045, 8, 'liso', flores[k % 6]);
      disco(cx, cy, r * 0.4, P - 0.05, 6, 'liso', k % 2 ? 0x8c4354 : 0xc99a55);
    }
    // flowers trailing down at both ends
    for (const s of [0, 1]) {
      const cx = s ? x1 - 0.21 : x0 + 0.21;
      disco(cx, yt - 0.2, 0.13, P - 0.04, 8, 'liso', 0xd4a0a4);
      disco(cx, yt - 0.42, 0.09, P - 0.04, 6, 'liso', 0x71834f);
    }
    // round "Bloom" vinyl
    const bx = x0 + 0.42 + (m - x0 - 0.42) * 0.5;
    anillo(bx, y0 + 1.1, 0.5, 0.025, P - 0.04, 20, 0x24282a);
    aviso('frente', bx - 0.42, bx + 0.42, y0 + 0.98, y0 + 1.25, P - 0.045, 'Bloom', {fondo: 0x59636a, tinta: 0x15181a});
  };
  vano(L0, L1, 3.6, 6.1, true);
  vano(R0, R1, 3.6, 6.1, true);
  vano(L0, L1, 6.65, 8.45, false);
  vano(R0, R1, 6.65, 8.45, false);

  // letting signs stuck on the top-floor glass
  aviso('frente', 1.55, 2.4, 7.3, 7.85, P - 0.045, 'ARRIENDA 601 4800', {fondo: 0xd5dde2, tinta: 0x2d68a8});
  aviso('frente', 5.68, 6.4, 6.8, 7.75, P - 0.045, 'LOCAL 3 PISOS', {fondo: 0xe1e1df, tinta: 0xb04a48});

  // ---------- ground floor, left: access door and diving shop ----------
  caja(0.6, 1.0, 0, 2.8, 0, 0.6, 'ladrillo', BR);
  caja(0, 0.6, 0, 2.8, 0.15, 0.6, 'ladrillo', BR);
  caja(0.12, 0.85, 0, 2.15, -0.03, 0.05, 'metal', 0x6b7074);
  pano('frente', 0.2, 0.77, 0.1, 2.05, -0.04, 'liso', 0x7f868a);
  caja(0.68, 0.72, 0.95, 1.15, -0.08, -0.02, 'metal', 0xc9c9c4);
  caja(4.3, 5.05, 0, 2.8, 0, 0.6, 'ladrillo', BR);
  // recessed shopfront
  ventana('frente', 1.0, 2.55, 0.12, 2.3, 0.6, {vidrio: 0x39474a, marco: 0xc4c7c5, grosor: 0.06, nx: 2});
  ventana('frente', 2.55, 3.45, 0.02, 2.3, 0.6, {vidrio: 0x263033, marco: 0xc4c7c5, grosor: 0.06});
  ventana('frente', 3.45, 4.3, 0.12, 2.3, 0.6, {vidrio: 0x39474a, marco: 0xc4c7c5, grosor: 0.06});
  caja(1.0, 2.55, 0, 0.12, 0.5, 0.62, 'concreto', 0x8a8379);
  caja(3.45, 4.3, 0, 0.12, 0.5, 0.62, 'concreto', 0x8a8379);
  baranda('frente', 1.75, 3.05, 0, 0.45, {alto: 1.0, color: 0xa32b26, cada: 0.12});
  // rolled-up shutter housing
  caja(1.0, 4.3, 2.3, 2.8, 0.05, 0.6, 'metal', 0x77736d);
  for (let i = 0; i < 5; i++) caja(1.0, 4.3, 2.33 + i * 0.09, 2.37 + i * 0.09, 0.02, 0.06, 'metal', 0x9a968e);
  // shop sign
  caja(0.75, 4.42, 2.82, 3.45, -0.14, 0.02, 'metal', 0x1c2f78);
  aviso('frente', 0.8, 3.65, 3.07, 3.42, -0.15, 'BUCEO & PESCA', {fondo: 0x1f3a93, tinta: 0xf2df3a});
  aviso('frente', 0.8, 3.65, 2.85, 3.07, -0.15, 'NATACIÓN - TRIATLÓN - APNEA', {fondo: 0x1f3a93, tinta: 0xf4f4f4});
  pano('frente', 3.65, 4.4, 2.85, 3.42, -0.15, 'liso', 0x1f3a93);
  pano('frente', 3.76, 4.32, 3.02, 3.36, -0.16, 'liso', 0xc92f35);
  cuad([3.76, 3.36, -0.17], [3.87, 3.36, -0.17], [4.32, 3.02, -0.17], [4.21, 3.02, -0.17], 'liso', 0xf4f4f4);
  // vertical swimming sign on the central pier
  caja(4.42, 4.92, 0.5, 2.25, -0.05, 0.02, 'metal', 0x3f7fc0);
  pano('frente', 4.44, 4.9, 0.52, 2.23, -0.06, 'liso', 0x4a8fd2);
  const letras = 'NATACIÓN';
  for (let i = 0; i < 8; i++) {
    aviso('frente', 4.54, 4.8, 1.76 - i * 0.165, 1.92 - i * 0.165, -0.07, letras[i], {fondo: 0x4a8fd2, tinta: 0xf1f0d0});
  }
  disco(4.67, 2.07, 0.1, -0.07, 8, 'liso', 0xe8d64a);

  // ---------- ground floor, right: Ciao Bella ----------
  const S0 = 5.05, S1 = 8.65;
  caja(S1, W, 0, 2.8, 0, 0.15, 'ladrillo', BR);
  caja(S0, S1, 2.4, 2.8, 0, 0.15, 'liso', 0x3a2c2c);
  pano('frente', S0, S1, 0, 2.4, 0.14, 'metal', 0x9b9c98);
  const ns = 18;
  for (let i = 0; i < ns; i++) {
    const y = 0.04 + i * 2.34 / ns;
    caja(S0 + 0.08, S1 - 0.08, y, y + 0.098, 0.1, 0.145, 'metal', i % 2 ? 0xc6c6c0 : 0xbcbcb7);
  }
  caja(S0, S0 + 0.08, 0, 2.4, 0.04, 0.15, 'metal', 0x4a4643);
  caja(S1 - 0.08, S1, 0, 2.4, 0.04, 0.15, 'metal', 0x4a4643);
  // mural: woman on a scooter
  const Z = 0.09;
  const q = (a, b, c, d, col, z) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  const piel = 0xc99378;
  disco(7.06, 2.2, 0.13, Z, 8, 'liso', 0x6a3a2c);
  disco(7.06, 2.17, 0.09, Z - 0.01, 8, 'liso', piel);
  q([6.86, 1.98], [7.25, 1.98], [7.2, 1.4], [6.9, 1.4], piel, Z);
  q([6.88, 1.9], [7.23, 1.9], [7.2, 1.62], [6.91, 1.62], 0xb8383a, Z - 0.01);
  q([7.2, 1.96], [7.28, 1.92], [7.4, 1.5], [7.32, 1.48], piel, Z);
  q([6.88, 1.94], [6.82, 1.88], [6.6, 1.55], [6.68, 1.53], piel, Z);
  q([6.85, 1.42], [7.24, 1.42], [7.28, 1.08], [6.7, 1.05], 0x3f7a48, Z - 0.01);
  q([6.75, 1.28], [6.75, 1.05], [6.36, 1.05], [6.38, 1.22], piel, Z);
  q([6.36, 1.2], [6.52, 1.16], [6.56, 0.5], [6.46, 0.5], piel, Z);
  q([6.95, 1.1], [6.78, 1.06], [6.86, 0.45], [6.95, 0.45], piel, Z);
  q([6.27, 1.4], [6.31, 1.4], [6.41, 0.45], [6.36, 0.45], 0x4b4f50, Z);
  anillo(6.4, 0.75, 0.24, 0.04, Z - 0.015, 12, 0x3b3d3f);
  anillo(7.25, 0.36, 0.2, 0.05, Z - 0.015, 12, 0x3b3d3f);
  q([7.3, 1.12], [7.56, 1.12], [7.56, 0.98], [7.3, 0.98], 0xb8383a, Z);
  q([7.14, 0.86], [7.36, 0.86], [7.36, 0.72], [7.14, 0.72], 0x3f7a48, Z);
  aviso('frente', 7.34, 7.9, 1.3, 1.46, Z, 'CIAO', {fondo: 0xc2c2bd, tinta: 0xc56f86});

  // small barred window and meter box
  ventana('frente', 8.95, 9.42, 1.3, 2.2, 0, {vidrio: 0x4b4f4e, marco: 0xcac5b5, grosor: 0.05, saliente: 0.05, nx: 3, ny: 3});
  caja(8.8, 9.27, 0.08, 0.62, -0.05, 0.02, 'metal', 0xb9b7ae);
  pano('frente', 8.86, 9.21, 0.14, 0.56, -0.06, 'metal', 0x8f908b);
  pano('frente', 8.95, 9.12, 0.32, 0.5, -0.07, 'liso', 0x3a3d3e);

  // maroon awning and pale flashing above it
  caja(4.8, 9.5, 2.5, 2.62, -0.5, 0.02, 'liso', MAR);
  caja(4.8, 9.5, 2.62, 2.78, -0.48, 0.02, 'liso', 0x5a222d);
  inclinado(4.8, 9.5, 2.78, -0.5, 2.9, 0, 'liso', 0x642935);
  pano('frente', 4.8, 9.5, 2.44, 2.79, -0.51, 'liso', MAR);
  cuad([4.8, 2.5, -0.5], [9.5, 2.5, -0.5], [9.5, 2.5, 0], [4.8, 2.5, 0], 'liso', 0x35141b);
  aviso('frente', 4.95, 6.5, 2.5, 2.74, -0.52, 'Specialitá Italiane', {fondo: MAR, tinta: 0xe4d6d2});
  caja(4.95, W, 2.88, 2.98, -0.1, 0.02, 'liso', WH);

  // illuminated script sign, on brick
  aviso('frente', 5.75, 8.45, 3.0, 3.49, -0.03, 'Ciao Bella', {fondo: BR, tinta: 0x2b1b16});
  caja(5.85, 8.35, 3.0, 3.03, -0.07, 0.02, 'metal', 0x2f211c);
  for (let i = 0; i < 14; i++) {
    const x = 5.9 + i * 0.18;
    caja(x, x + 0.04, 3.02, 3.07, -0.09, -0.04, 'liso', 0xd9b27a);
  }

  // ---------- extractor duct on the central pier ----------
  const zc = -0.19;
  tubo(4.68, 2.55, 4.68, 2.85, zc, 0.13, 0.13, 0xb8aea0);
  tubo(4.68, 2.85, 4.86, 3.2, zc, 0.13, 0.13, 0xb8aea0);
  caja(4.58, 4.78, 2.45, 2.62, -0.3, 0.02, 'metal', 0xb8aea0);
  tubo(4.86, 3.2, 4.88, 8.75, zc, 0.13, 0.13, PIPE);
  tubo(4.88, 8.75, 5.05, 9.15, zc, 0.13, 0.13, PIPE);
  tubo(5.05, 9.15, 5.05, 9.8, zc, 0.13, 0.13, PIPE);
  tubo(5.05, 9.8, 5.05, 9.9, zc, 0.13, 0.22, PIPE);
  tubo(5.05, 9.9, 5.05, 9.98, zc, 0.22, 0.16, 0x4b3c35);
  techo(4.93, 5.17, zc - 0.12, zc + 0.12, 9.98, 'metal', 0x4b3c35);
  for (const y of [3.4, 4.6, 5.8, 7.0, 8.2]) {
    caja(4.71, 5.03, y, y + 0.05, -0.34, 0.02, 'metal', 0x2f2723);
  }

  // satellite dish beside the duct
  caja(4.44, 4.5, 3.4, 3.76, -0.24, 0.02, 'metal', 0x6d6f70);
  disco(4.47, 3.8, 0.27, -0.25, 12, 'metal', 0x8b8d8f);
  caja(4.45, 4.49, 3.62, 3.66, -0.45, -0.22, 'metal', 0x55585a);

  // ---------- back facade ----------
  for (const y of [3.7, 6.6]) {
    rejilla(0.7, 9.3, y, y + 1.5, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 13.5, {vidrio: GL, marco: 0xbfc1bf, nx: 2});
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, 13.45, 13.58, 'concreto', 0x99958a);
    }, {margenX: 0.3, margenY: 0});
  }
  ventana('fondo', 1.2, 3.2, 1.1, 2.3, 13.5, {vidrio: GL, marco: 0xbfc1bf, nx: 2});
  ventana('fondo', 6.6, 8.6, 1.1, 2.3, 13.5, {vidrio: GL, marco: 0xbfc1bf, nx: 2});
  caja(4.4, 5.4, 0, 2.2, 13.45, 13.56, 'metal', 0x6b7074);
}
