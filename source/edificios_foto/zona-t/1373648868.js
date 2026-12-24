export const medidas = { ancho: 8.4, fondo: 10.8, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262a, GRIS = 0x3a3d42, BLANCO = 0xd6d5d0, VID = 0x30363d, ACERO = 0x8d9296;
  const CREMA = 0xe6dcc0, ROJO = 0xb8323a, MADERA = 0x6b2f2b, LONA = 0x8f877d;
  const X0 = 0.12, X1 = 8.28;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 4.0, 0.6, 10.8, 'liso', 0x4a4643);
  caja(X0, X1, 3.7, 8.6, 0, 7.2, 'liso', BLANCO);
  caja(X0, X1, 3.9, 8.2, 7.2, 10.8, 'concreto', 0xa3a09a);
  techo(X0 + 0.15, X1 - 0.15, 1.3, 7.1, 8.62, 'concreto', 0x77756f);
  techo(X0 + 0.15, X1 - 0.15, 7.3, 10.65, 8.22, 'concreto', 0x7d7b75);
  // low parapets of the roof
  caja(X0, X0 + 0.15, 8.55, 8.95, 1.2, 7.2, 'concreto', 0xb9b7b1);
  caja(X1 - 0.15, X1, 8.55, 8.95, 1.2, 7.2, 'concreto', 0xb9b7b1);
  caja(X0, X1, 8.55, 8.95, 7.05, 7.2, 'concreto', 0xb9b7b1);
  caja(X0, X0 + 0.15, 8.15, 8.5, 7.2, 10.8, 'concreto', 0xa3a09a);
  caja(X1 - 0.15, X1, 8.15, 8.5, 7.2, 10.8, 'concreto', 0xa3a09a);
  caja(X0, X1, 8.15, 8.5, 10.65, 10.8, 'concreto', 0xa3a09a);
  // dark crown: projecting band and set-back upper strip
  caja(0, 8.4, 8.5, 9.12, -0.5, 1.2, 'metal', GRIS);
  caja(0, 8.4, 9.08, 9.15, -0.54, 1.2, 'metal', 0x55585c);
  caja(0.12, 8.28, 9.12, 9.7, -0.2, 1.1, 'metal', NEGRO);
  for (let i = 1; i < 5; i++) caja(0.12 + i * 1.632 - 0.012, 0.12 + i * 1.632 + 0.012, 9.15, 9.68, -0.215, -0.2, 'metal', 0x44474b);
  // roof equipment
  caja(5.6, 6.7, 8.6, 9.3, 4.2, 5.2, 'metal', 0x9a9c9c);
  caja(2.0, 2.9, 8.6, 9.2, 5.0, 5.8, 'metal', 0xa9aaa8);

  // ---------- glass curtain wall, 5 x 3 ----------
  const P = -0.15;
  caja(X0, X1, 4.28, 8.52, P, 0.02, 'liso', NEGRO);
  caja(X0, X1, 4.08, 4.3, -0.24, 0.02, 'concreto', 0xb5b3ad);
  const ys = [4.3, 5.68, 7.1, 8.5], cw = (X1 - X0) / 5;
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) {
    const a = X0 + i * cw, b = a + cw;
    const v = j === 2 ? 0x25282e : j === 1 ? VID : (i === 0 ? 0x32383e : 0x596066);
    ventana('frente', a, b, ys[j], ys[j + 1], P, { vidrio: v, marco: j === 2 ? 0x4b4f55 : ACERO, grosor: 0.022, saliente: 0.03 });
  }
  // glass fins and spider fittings
  for (let i = 1; i < 5; i++) {
    const x = X0 + i * cw;
    caja(x - 0.025, x + 0.025, 4.3, 7.1, P - 0.05, P, 'metal', 0xa5aaac);
    for (let j = 0; j < 3; j++) {
      const y = [4.45, 5.68, 7.1][j];
      caja(x - 0.09, x + 0.09, y - 0.02, y + 0.02, P - 0.07, P, 'metal', 0xc4c7c8);
      caja(x - 0.02, x + 0.02, y - 0.09, y + 0.09, P - 0.07, P, 'metal', 0xc4c7c8);
    }
  }
  // art-deco line ornaments in the upper corners
  for (let s = 0; s < 2; s++) {
    const bar = (a, b, y0, y1) => {
      const l = s ? 8.4 - b : a, r = s ? 8.4 - a : b;
      caja(l, r, y0, y1, P - 0.045, P, 'liso', 0x858a90);
    };
    bar(0.22, 1.5, 8.32, 8.36);
    bar(0.22, 1.2, 8.2, 8.24);
    bar(0.22, 1.5, 8.08, 8.12);
    bar(0.35, 0.95, 7.96, 8.0);
    bar(0.3, 0.34, 7.6, 8.36);
    bar(0.44, 0.48, 7.75, 8.36);
    bar(0.58, 0.62, 7.6, 8.24);
    bar(0.74, 0.78, 7.85, 8.36);
  }

  // ---------- XI ELEVEN logo: extruded strokes ----------
  const zf = -0.36, zb = P;
  const prisma = (q, c) => {
    cuad([q[0][0], q[0][1], zf], [q[1][0], q[1][1], zf], [q[2][0], q[2][1], zf], [q[3][0], q[3][1], zf], 'liso', c);
    for (let k = 0; k < 4; k++) {
      const a = q[k], b = q[(k + 1) % 4];
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], zb], [a[0], a[1], zb], 'liso', 0xa08a55);
    }
  };
  // diagonal or vertical stroke with horizontal ends
  const trazo = (xb, yb, xt, yt, w) => prisma([[xb, yb], [xb + w, yb], [xt + w, yt], [xt, yt]], CREMA);
  trazo(4.42, 6.35, 3.92, 7.25, 0.24);
  trazo(4.0, 6.35, 4.27, 6.78, 0.2);
  trazo(4.4, 6.88, 4.62, 7.25, 0.2);
  trazo(4.78, 6.35, 4.82, 7.25, 0.2);
  const y0 = 5.72, y1 = 6.24, lw = 0.27, paso = 0.335, L0 = 3.42;
  const palabra = 'ELEVEN';
  for (let i = 0; i < 6; i++) {
    const x = L0 + i * paso, c = palabra[i];
    if (c === 'V') {
      trazo(x + 0.09, y0, x - 0.01, y1, 0.09);
      trazo(x + 0.11, y0, x + 0.2, y1, 0.09);
    } else if (c === 'N') {
      trazo(x, y0, x, y1, 0.08);
      trazo(x + 0.19, y0, x + 0.19, y1, 0.08);
      trazo(x + 0.17, y0, x + 0.02, y1, 0.09);
    } else {
      trazo(x, y0, x, y1, 0.09);
      caja(x + 0.08, x + lw, y0, y0 + 0.1, zf, zb, 'liso', CREMA);
      if (c === 'E') {
        caja(x + 0.08, x + lw - 0.03, 5.93, 6.03, zf, zb, 'liso', CREMA);
        caja(x + 0.08, x + lw, y1 - 0.1, y1, zf, zb, 'liso', CREMA);
      }
    }
  }
  // ring of small lights
  for (let k = 0; k < 40; k++) {
    const t = k / 40 * Math.PI * 2, x = 4.42 + Math.cos(t) * 1.13, y = 6.5 + Math.sin(t) * 0.93;
    if (y < 5.72) continue;
    caja(x - 0.022, x + 0.022, y - 0.022, y + 0.022, P - 0.07, P, 'liso', 0xe3cf86);
  }
  aviso('frente', 3.8, 4.95, 5.4, 5.64, P - 0.055, 'Rooftop', { fondo: 0x33373c, tinta: 0xc9a9a0 });

  // rental banner
  caja(5.25, 8.15, 5.98, 6.86, P - 0.09, P, 'liso', 0xe6e6e4);
  aviso('frente', 5.27, 8.13, 6.57, 6.85, P - 0.1, 'SE ARRIENDA', { fondo: 0xe6e6e4, tinta: 0xd4574f });
  aviso('frente', 5.27, 8.13, 6.14, 6.57, P - 0.1, '313 491 0988', { fondo: 0xe6e6e4, tinta: 0x50565b });
  aviso('frente', 5.27, 8.13, 5.99, 6.14, P - 0.1, 'NO DISCOTECA - NO BAR', { fondo: 0xe6e6e4, tinta: 0x50565b });

  // ---------- ground floor behind the terrace ----------
  const G = 0.6;
  caja(X0, X0 + 0.2, 0, 3.75, 0, G, 'liso', GRIS);
  caja(X1 - 0.2, X1, 0, 3.75, 0, G, 'liso', GRIS);
  pano('frente', X0 + 0.2, X1 - 0.2, 0, 3.7, G - 0.01, 'liso', 0x2c2826);
  // yellow wall with dark slats, left
  pano('frente', 0.35, 1.7, 0, 1.5, G - 0.02, 'liso', 0xc6a243);
  for (let k = 0; k < 5; k++) caja(0.35, 1.7, 0.2 + k * 0.28, 0.3 + k * 0.28, G - 0.08, G, 'liso', 0x2a2422);
  ventana('frente', 0.4, 1.7, 1.65, 3.1, G - 0.01, { vidrio: 0x2a3230, marco: 0x2e2a28, nx: 2 });
  ventana('frente', 2.05, 3.0, 0.1, 3.0, G - 0.01, { vidrio: 0x2b3034, marco: 0x4a2f25, nx: 2, ny: 2 });
  ventana('frente', 3.3, 4.5, 0.02, 2.75, G - 0.01, { vidrio: 0x2b3034, marco: 0x5d3425, grosor: 0.11, nx: 2 });
  ventana('frente', 4.8, 5.8, 0.6, 3.0, G - 0.01, { vidrio: 0x30363a, marco: 0x4a2f25, nx: 2 });
  ventana('frente', 6.2, 7.9, 0.6, 3.0, G - 0.01, { vidrio: 0x2b3034, marco: 0x4a2f25, nx: 3 });
  for (const x of [1.78, 3.05, 4.55, 5.88]) caja(x, x + 0.22, 0, 3.75, 0.25, G, 'liso', 0x776650);

  // ---------- terrace canopy ----------
  const A = 0.05, B = 8.35;
  const yC = z => 3.25 + (z + 1.46) / 1.46 * 0.75;
  inclinado(A, B, 3.25, -1.46, 4.0, 0, 'liso', LONA);
  cuad([A, 3.21, -1.46], [B, 3.21, -1.46], [B, 3.96, 0], [A, 3.96, 0], 'liso', 0x6d665f);
  caja(A, B, 3.05, 3.27, -1.46, -1.38, 'metal', 0x2f3032);
  // pale panel strip next to the glass, with joints
  cuad([A, yC(-0.6) + 0.03, -0.6], [B, yC(-0.6) + 0.03, -0.6], [B, 4.12, -0.1], [A, 4.12, -0.1], 'metal', 0xaaa9a4);
  for (let i = 0; i <= 6; i++) {
    const x = A + 0.02 + i * (B - A - 0.08) / 6;
    cuad([x, yC(-0.62) + 0.045, -0.62], [x + 0.04, yC(-0.62) + 0.045, -0.62], [x + 0.04, 4.14, -0.1], [x, 4.14, -0.1], 'metal', 0x5c5d5d);
    cuad([x, 3.265, -1.45], [x + 0.04, 3.265, -1.45], [x + 0.04, yC(-0.6) + 0.015, -0.6], [x, yC(-0.6) + 0.015, -0.6], 'liso', 0xb0a48f);
  }
  // black bar carried on top of the canopy
  caja(1.7, 7.5, 3.94, 4.0, -0.78, -0.7, 'metal', 0x1f2022);
  for (const x of [1.7, 3.6, 5.55, 7.44]) caja(x, x + 0.06, 3.5, 3.96, -0.78, -0.72, 'metal', 0x1f2022);
  // posts and side beams
  for (const x of [A, 2.75, 5.55, B - 0.09]) caja(x, x + 0.09, 0, 3.1, -1.44, -1.35, 'metal', 0x2f3032);
  for (const x of [A, B - 0.07]) caja(x, x + 0.07, 3.05, 3.17, -1.4, 0.1, 'metal', 0x2f3032);

  // red slatted enclosure, open at the entrance
  for (const [a, b] of [[A, 2.84], [3.95, B]]) {
    for (let k = 0; k < 5; k++) caja(a, b, 0.12 + k * 0.25, 0.25 + k * 0.25, -1.47, -1.43, 'liso', MADERA);
    for (let x = a; x < b - 0.05; x += 1.1) caja(x, x + 0.07, 0, 1.28, -1.43, -1.36, 'liso', 0x3a2422);
  }
  for (const x of [A, B - 0.05]) for (let k = 0; k < 5; k++) caja(x, x + 0.05, 0.12 + k * 0.25, 0.25 + k * 0.25, -1.43, 0.05, 'liso', MADERA);

  // MECA sign hanging from the canopy
  caja(0.2, 1.75, 2.0, 2.85, -1.42, -1.37, 'liso', ROJO);
  for (const x of [0.4, 1.5]) caja(x, x + 0.03, 2.8, 3.1, -1.42, -1.39, 'metal', NEGRO);
  aviso('frente', 0.25, 1.7, 2.38, 2.8, -1.43, 'MECA', { fondo: ROJO, tinta: 0xf0e8e4 });
  aviso('frente', 0.25, 1.7, 2.06, 2.36, -1.43, 'PUB & MUSIC', { fondo: ROJO, tinta: 0xf0e8e4 });

  // heart garland along the canopy edge
  for (let i = 0; i < 12; i++) {
    const x = 2.1 + i * 0.53, w = i % 4 === 3 ? 0.14 : 0.21, c = i % 3 === 1 ? 0xc93a40 : 0xddd6d0;
    const z = -1.475, h = w * 1.75;
    for (const s of [-1, 1]) {
      cuad([x, 3.03, z], [x + s * w * 0.55, 3.08, z], [x + s * w, 3.0, z], [x + s * w * 0.9, 3.08 - h * 0.5, z], 'liso', c);
      cuad([x, 3.03, z], [x + s * w * 0.9, 3.08 - h * 0.5, z], [x + s * w * 0.35, 3.08 - h * 0.85, z], [x, 3.08 - h, z], 'liso', c);
    }
  }

  // ---------- left side: white party wall ----------
  caja(X0 - 0.03, X0, 4.1, 8.5, -0.15, 0.35, 'metal', GRIS);
  for (const z of [1.5, 3.4]) {
    caja(X0 - 0.04, X0, 7.6, 7.95, z, z + 0.4, 'liso', 0xbdbbb5);
    pano('izq', z + 0.05, z + 0.35, 7.65, 7.9, X0 - 0.05, 'liso', 0x25272a);
  }
  caja(X0 - 0.05, X0, 8.42, 8.56, 1.2, 7.2, 'metal', 0x9da3a7);
  // ---------- right side: blank party wall ----------
  caja(X1, X1 + 0.03, 4.1, 8.5, -0.15, 0.35, 'metal', GRIS);
  caja(X1, X1 + 0.05, 8.42, 8.56, 1.2, 7.2, 'metal', 0x9da3a7);

  // ---------- back ----------
  rejilla(X0 + 0.4, X1 - 0.4, 4.4, 8.0, 3, 2, (a, b, c, d) => {
    ventana('fondo', a + 0.35, b - 0.35, c + 0.35, d - 0.2, 10.74, { vidrio: 0x3b454c, marco: 0x6c7072, nx: 2, saliente: 0.05 });
    caja(a + 0.3, b - 0.3, c + 0.27, c + 0.35, 10.7, 10.8, 'concreto', 0xb5b3ad);
  }, { margenX: 0, margenY: 0 });
  pano('fondo', 1.0, 2.0, 0, 2.2, 10.8, 'metal', 0x55585a);
  pano('fondo', 3.2, 5.0, 1.1, 2.4, 10.8, 'vidrio', 0x3b454c);
  pano('fondo', 5.8, 7.4, 1.1, 2.4, 10.8, 'vidrio', 0x3b454c);
}
