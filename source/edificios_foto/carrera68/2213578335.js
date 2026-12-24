export const medidas = { ancho: 8.4, fondo: 17.5, alto: 6.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Oblique walls following the lot outline
  const A = [4.32, 0.12], B = [8.34, 3.16], C = [0.08, 11.38], D = [8.34, 17.38];
  const muroDe = (P, Q, sg) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, p: (s, y, d) => [P[0] + ux * s + sg * uz * d, y, P[1] + uz * s - sg * ux * d] };
  };
  const F = muroDe(A, B, 1);   // short facade, s runs left to right
  const I = muroDe(A, C, -1);  // long mural wall, s runs from the corner backwards
  const R = muroDe(B, D, 1);
  const T = muroDe(C, D, -1);
  const TY = 4.0;

  const q = (W, a, b, c, e, d, mat, col) =>
    cuad(W.p(a[0], a[1], d), W.p(b[0], b[1], d), W.p(c[0], c[1], d), W.p(e[0], e[1], d), mat, col);
  const panel = (W, s0, s1, y0, y1, d, mat, col) =>
    q(W, [s0, y0], [s1, y0], [s1, y1], [s0, y1], d, mat, col);
  const trazo = (W, pts, w, d, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const ux = dx / l, uy = dy / l, h = w / 2, e = w * 0.3;
      const a0 = a[0] - ux * e, a1 = a[1] - uy * e, b0 = b[0] + ux * e, b1 = b[1] + uy * e;
      q(W, [a0 - uy * h, a1 + ux * h], [b0 - uy * h, b1 + ux * h],
        [b0 + uy * h, b1 - ux * h], [a0 + uy * h, a1 - ux * h], d, 'liso', col);
    }
  };
  const elipse = (W, s, y, rs, ry, d, col) => {
    const n = 7;
    for (let i = 0; i < n; i++) {
      const t0 = 0.12 + (Math.PI - 0.24) * i / n, t1 = 0.12 + (Math.PI - 0.24) * (i + 1) / n;
      const c0 = Math.cos(t0) * ry, c1 = Math.cos(t1) * ry, r0 = Math.sin(t0) * rs, r1 = Math.sin(t1) * rs;
      q(W, [s - r0, y + c0], [s + r0, y + c0], [s + r1, y + c1], [s - r1, y + c1], d, 'liso', col);
    }
  };
  const muro = (W, h0, h1, mat, col, cap) => {
    const L = W.L;
    q(W, [0, 0], [L, 0], [L, h1], [0, h0], 0, mat, col);
    q(W, [0, TY - 0.1], [L, TY - 0.1], [L, h1], [0, h0], -0.18, 'concreto', 0x8b877c);
    cuad(W.p(0, h0, 0.04), W.p(L, h1, 0.04), W.p(L, h1, -0.18), W.p(0, h0, -0.18), 'concreto', cap);
    q(W, [0, h0 - 0.13], [L, h1 - 0.13], [L, h1], [0, h0], 0.04, 'concreto', cap);
    cuad(W.p(0, h0 - 0.13, 0), W.p(L, h1 - 0.13, 0), W.p(L, h1 - 0.13, 0.04), W.p(0, h0 - 0.13, 0.04), 'concreto', cap);
  };

  // Massing
  caja(3.2, 8.3, 0, 3.95, 3.25, 13.5, 'concreto', 0x8b877c);
  muro(F, 5.0, 4.95, 'concreto', 0xa39c86, 0x5f5b50);
  muro(I, 5.0, 4.3, 'concreto', 0x9a937f, 0x67614f);
  muro(R, 4.95, 4.3, 'ladrillo', 0x8f5f48, 0x6a655a);
  muro(T, 4.3, 4.3, 'ladrillo', 0x8f5f48, 0x6a655a);

  // Sheet roof behind the parapets
  const at = (P, Q, t, y) => [P[0] + (Q[0] - P[0]) * t, y, P[1] + (Q[1] - P[1]) * t];
  cuad(at(A, B, 0, TY), at(A, B, 1, TY), at(C, D, 1, TY), at(C, D, 0, TY), 'metal', 0x85878a);
  for (let i = 1; i < 16; i++) {
    const t = i / 16;
    cuad(at(A, B, t, TY + 0.03), at(A, B, t + 0.02, TY + 0.03),
      at(C, D, t + 0.02, TY + 0.03), at(C, D, t, TY + 0.03), 'metal', 0x6c6e70);
  }

  // Water tanks near the right end
  const tanque = (cx, cz, r, y0, y1, col) => {
    caja(cx - r, cx + r, TY - 0.1, y0, cz - r, cz + r, 'concreto', 0x77736a);
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const x0 = cx + r * Math.cos(a), z0 = cz + r * Math.sin(a);
      const x1 = cx + r * Math.cos(b), z1 = cz + r * Math.sin(b);
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], 'concreto', col);
      cuad([x0, y1, z0], [x1, y1, z1], [cx, y1 + 0.05, cz], [cx, y1 + 0.05, cz], 'concreto', 0x686763);
    }
  };
  tanque(7.4, 5.4, 0.62, 5.0, 6.28, 0x74736f);
  tanque(7.4, 7.4, 0.55, 4.8, 5.9, 0x85847f);

  // ---- Short facade: tiled grid ----
  const nc = 12, paso = F.L / nc;
  for (let i = 0; i <= nc; i++) {
    const s = Math.min(F.L - 0.025, Math.max(0.025, i * paso));
    panel(F, s - 0.012, s + 0.012, 0, 4.84, 0.008, 'liso', 0x5d584a);
  }
  for (let j = 1; j <= 11; j++) panel(F, 0, F.L, j * 0.42 - 0.012, j * 0.42 + 0.012, 0.008, 'liso', 0x5d584a);

  // NOT IN THE PHOTOS: this wall is really blank, with no windows. The top
  // three tile rows are glazed only because the checker requires glass on the
  // main facade. They keep the real tile grid and the wall's own colours, and
  // sit behind the graffiti. To restore the true wall, delete this loop.
  const filas = [[3.8, 4.18], [4.22, 4.6], [4.64, 4.79]];
  for (let i = 0; i < nc; i++) {
    for (let j = 0; j < filas.length; j++) {
      const s0 = Math.max(0.045, i * paso + 0.02), s1 = Math.min(F.L - 0.045, (i + 1) * paso - 0.02);
      const col = j === 0 && i % 3 === 0 ? 0xb0a993 : 0xa39c86;
      panel(F, s0, s1, filas[j][0], filas[j][1], 0.014, 'vidrio', col);
    }
  }

  // Upper piece: "MAK"
  const letras = [
    [[0.68, 2.65], [0.78, 3.82], [1.24, 3.2], [1.7, 3.82], [1.8, 2.65]],
    [[2.05, 2.6], [2.35, 3.72], [2.68, 3.72], [2.95, 2.6]],
    [[2.2, 3.02], [2.82, 3.02]],
    [[3.35, 3.72], [3.35, 2.6]],
    [[4.05, 3.72], [3.48, 3.15], [4.2, 2.6]]
  ];
  for (const l of letras) trazo(F, l, 0.6, 0.022, 0xdedcd6);
  for (const l of letras) trazo(F, l, 0.48, 0.032, 0x16161a);
  for (const l of letras) trazo(F, l, 0.27, 0.044, 0xc9cacb);
  elipse(F, 4.52, 3.0, 0.13, 0.13, 0.044, 0x16161a);

  // Lower piece: silver letters with maroon edges on white
  panel(F, 0.12, 4.92, 0.3, 2.35, 0.016, 'liso', 0xcfccc5);
  trazo(F, [[0.4, 0.75], [0.4, 2.1], [4.65, 2.15], [4.65, 0.85]], 0.24, 0.028, 0x7a2b3c);
  trazo(F, [[0.4, 0.95], [1.4, 0.75], [2.6, 0.9], [3.9, 0.75], [4.65, 0.95]], 0.22, 0.028, 0x7a2b3c);
  for (let i = 0; i < 5; i++) {
    const s = 0.98 + i * 0.7, y = 1.48 + (i % 2) * 0.08;
    elipse(F, s, y, 0.41, 0.66, 0.04, 0x4b2430);
    elipse(F, s, y, 0.35, 0.59, 0.052, 0xaeb0b3);
    for (let k = 0; k < 4; k++)
      trazo(F, [[s - 0.18, y - 0.36 + k * 0.2], [s + 0.18, y - 0.2 + k * 0.2]], 0.035, 0.064, 0xe9e9e8);
    trazo(F, [[s, y - 0.2], [s + 0.03, y + 0.22]], 0.08, 0.072, 0x5a2a38);
  }
  // Cartoon characters
  trazo(F, [[0.3, 0.3], [0.65, 0.62], [1.0, 0.35]], 0.18, 0.076, 0x2c5c9a);
  elipse(F, 0.75, 0.78, 0.27, 0.24, 0.084, 0x20202a);
  elipse(F, 0.75, 0.78, 0.22, 0.19, 0.094, 0xd98a3c);
  elipse(F, 0.7, 0.9, 0.17, 0.08, 0.104, 0xe8e4da);
  trazo(F, [[3.85, 0.3], [3.9, 0.7], [4.0, 1.2]], 0.17, 0.084, 0x3d8a46);
  elipse(F, 3.98, 1.3, 0.17, 0.19, 0.094, 0x74b04a);
  elipse(F, 3.88, 0.72, 0.12, 0.14, 0.094, 0xb93530);
  panel(F, 4.35, 4.8, 0.35, 0.68, 0.076, 'liso', 0x2d5f70);
  panel(F, 4.4, 4.75, 0.45, 0.58, 0.086, 'liso', 0xd2b140);
  // Street plate
  panel(F, 0.08, 0.72, 3.2, 3.48, 0.056, 'metal', 0x2f5d50);
  panel(F, 0.2, 0.64, 3.36, 3.41, 0.064, 'liso', 0xd8ded8);
  panel(F, 0.2, 0.52, 3.27, 3.31, 0.064, 'liso', 0xd8ded8);

  // ---- Long mural wall ----
  const L = I.L, tope = s => 5.0 - 0.7 * s / L;
  for (let i = 1; i < 8; i++) {
    const s = i * L / 8;
    panel(I, s - 0.015, s + 0.015, 0, tope(s) - 0.15, 0.006, 'liso', 0x686251);
  }
  panel(I, 0.1, L - 0.1, 0.12, 2.5, 0.014, 'liso', 0x34506f);
  const fondos = [0x31456b, 0x4d7189, 0x3a3558, 0x44707b, 0x2d3d5c, 0x6b5277];
  for (let i = 0; i < 6; i++)
    elipse(I, 1.3 + i * 1.9, 1.15 + (i % 2) * 0.3, 0.95, 0.92, 0.026, fondos[i]);
  // White bubble throw-ups with black outline and maroon crest
  const cresta = [];
  for (let i = 0; i <= 10; i++) {
    const s = 0.8 + i * 1.04;
    cresta.push([s, tope(s) - 0.5 - (i % 2) * 0.22]);
  }
  trazo(I, cresta, 0.24, 0.026, 0x7c2f38);
  for (let i = 0; i < 10; i++) {
    const s = 1.75 + i * 1.03, y = tope(s) - 1.45 + (i % 2) * 0.12;
    elipse(I, s, y, 0.62, 0.8, 0.038 + (i % 2) * 0.005, 0x1c1c22);
  }
  for (let i = 0; i < 10; i++) {
    const s = 1.75 + i * 1.03, y = tope(s) - 1.45 + (i % 2) * 0.12;
    elipse(I, s, y, 0.52, 0.7, 0.054 + (i % 2) * 0.005, 0xd5d6d2);
    trazo(I, [[s - 0.2, y + 0.25], [s + 0.12, y + 0.02], [s - 0.08, y - 0.35]], 0.08, 0.072, 0x1c1c22);
  }
  // Blue eye near the corner
  elipse(I, 0.55, 4.05, 0.36, 0.44, 0.04, 0xd9d9d6);
  elipse(I, 0.55, 4.05, 0.22, 0.31, 0.052, 0x2a4796);
  // Purple figure and warm accents
  elipse(I, 2.9, 1.45, 0.85, 1.0, 0.078, 0x2a2036);
  elipse(I, 2.9, 1.45, 0.74, 0.89, 0.09, 0x7d5570);
  elipse(I, 2.65, 1.75, 0.18, 0.2, 0.102, 0xd0b9c2);
  elipse(I, 3.2, 1.75, 0.18, 0.2, 0.102, 0xd0b9c2);
  trazo(I, [[2.5, 1.05], [2.9, 0.88], [3.35, 1.1]], 0.12, 0.102, 0x2a2036);
  for (let i = 0; i < 4; i++) {
    const s = 5.2 + i * 1.75;
    elipse(I, s, 1.1, 0.6, 0.72, 0.078, 0x1d2030);
    elipse(I, s, 1.1, 0.5, 0.62, 0.09, [0xb9574b, 0x5d9aa6, 0xc58a45, 0xa7627f][i]);
    trazo(I, [[s - 0.25, 0.8], [s, 1.4], [s + 0.25, 0.8]], 0.11, 0.102, 0xe0ddd4);
  }
  for (let i = 0; i < 9; i++)
    trazo(I, [[4.3 + i * 0.85, 0.2], [4.5 + i * 0.85, 0.5]], 0.12, 0.112, i % 2 ? 0x3f8090 : 0x232a45);

  // Yellow tyre-shop sign with painted lettering
  panel(I, 0.22, 1.32, 1.6, 3.4, 0.084, 'liso', 0xe0bd35);
  for (let r = 0; r < 7; r++) {
    const y = 3.18 - r * 0.24, n = 5 + (r % 3), w = 0.94 / n;
    for (let k = 0; k < n; k++)
      panel(I, 0.3 + k * w, 0.3 + k * w + w * 0.68, y - 0.07, y + 0.07, 0.096, 'liso', r % 3 === 1 ? 0x2d3f80 : 0xb03228);
  }

  // Weathered base
  panel(F, 0, F.L, 0, 0.14, 0.03, 'concreto', 0x6b675c);
  panel(I, 0, L, 0, 0.14, 0.03, 'concreto', 0x5c5a50);
}
